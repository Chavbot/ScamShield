export interface ParsedProfile {
  platform: string | null;
  username: string;
  rawInput: string;
}

// Deteksi platform dari domain URL
const DOMAIN_PATTERNS = [
  { domain: /(?:twitter\.com|x\.com)/i, id: 'twitter' as const },
  { domain: /instagram\.com/i, id: 'instagram' as const },
  { domain: /(?:facebook\.com|fb\.com)/i, id: 'facebook' as const },
  { domain: /tiktok\.com/i, id: 'tiktok' as const },
  { domain: /threads\.(?:net|com)/i, id: 'threads' as const },
  { domain: /linkedin\.com/i, id: 'linkedin' as const },
];

// Regex untuk ekstrak username dari profile URL
const USERNAME_PATTERNS: Array<{ id: string; patterns: RegExp[] }> = [
  {
    id: 'twitter',
    patterns: [
      /(?:https?:\/\/)?(?:www\.)?(?:twitter\.com|x\.com)\/([a-zA-Z0-9_]{1,30})(?:\/.*)?$/i,
    ],
  },
  {
    id: 'instagram',
    patterns: [
      /(?:https?:\/\/)?(?:www\.)?instagram\.com\/([a-zA-Z0-9_.]{1,30})(?:\/.*)?$/i,
    ],
  },
  {
    id: 'facebook',
    patterns: [
      /(?:https?:\/\/)?(?:www\.)?facebook\.com\/([a-zA-Z0-9.]{1,50})(?:\/.*)?$/i,
      /(?:https?:\/\/)?(?:www\.)?fb\.com\/([a-zA-Z0-9.]{1,50})(?:\/.*)?$/i,
    ],
  },
  {
    id: 'tiktok',
    patterns: [
      /(?:https?:\/\/)?(?:www\.)?tiktok\.com\/@?([a-zA-Z0-9_.]{1,30})(?:\/.*)?$/i,
    ],
  },
  {
    id: 'threads',
    patterns: [
      /(?:https?:\/\/)?(?:www\.)?threads\.(?:net|com)\/@?([a-zA-Z0-9_.]{1,30})(?:[/?].*)?$/i,
    ],
  },
  {
    id: 'linkedin',
    patterns: [
      /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/(?:in|company)\/([a-zA-Z0-9-]{1,100})(?:\/.*)?$/i,
    ],
  },
];

// Daftar path prefix yang BUKAN username (post, video, dll)
const NON_USERNAME_PATHS = new Set(['p', 'reel', 'tv', 'stories', 'explore', 'post', 'video', 'status', 'photo']);

/**
 * Mengekstrak username dari path URL social media.
 * Khusus domain fallback: skip path yang bukan profile (post, reel, dll).
 */
function extractUsernameFromUrl(url: string): string | null {
  const pathname = url
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./, '')
    .replace(/\/+$/, '');
  const match = pathname.match(/^[^/]+\/([^/?]+)/);
  if (match) {
    const firstSegment = match[1].replace(/^@/, '');
    // Jika path pertama bukan username (post/reel/etc), jangan ekstrak
    if (NON_USERNAME_PATHS.has(firstSegment.toLowerCase())) {
      return null;
    }
    return `@${firstSegment}`;
  }
  return null;
}

/**
 * Mendeteksi platform dari domain URL untuk link yang tidak match
 * regex username (post links, dll).
 */
function detectPlatformFromDomain(url: string): ParsedProfile | null {
  if (!/^https?:\/\//i.test(url)) return null;
  for (const { domain, id } of DOMAIN_PATTERNS) {
    if (domain.test(url)) {
      const username = extractUsernameFromUrl(url);
      return {
        platform: id,
        username: username ?? url,
        rawInput: url,
      };
    }
  }
  return null;
}

export function parseProfileInput(input: string): ParsedProfile {
  const trimmed = input.trim().replace(/\/+$/, '');

  // 1. Coba ekstrak username dengan regex lengkap
  for (const platform of USERNAME_PATTERNS) {
    for (const regex of platform.patterns) {
      const match = trimmed.match(regex);
      if (match && match[1]) {
        const username = match[1];
        // Skip jika username termasuk non-username path (misal: instagram.com/p/xxx)
        if (NON_USERNAME_PATHS.has(username.toLowerCase())) {
          // Fallback ke domain detection
          const domainFallback = detectPlatformFromDomain(trimmed);
          if (domainFallback) return domainFallback;
          return {
            platform: platform.id,
            username: trimmed,
            rawInput: trimmed,
          };
        }
        return {
          platform: platform.id,
          username: `@${username.replace(/^@/, '')}`,
          rawInput: trimmed,
        };
      }
    }
  }

  // 2. Deteksi platform dari domain (untuk link post/query/redirect)
  const domainResult = detectPlatformFromDomain(trimmed);
  if (domainResult) return domainResult;

  // 3. Fallback: @username atau username biasa
  const clean = trimmed.replace(/^@/, '');
  if (/^[a-zA-Z0-9_.-]{1,50}$/.test(clean)) {
    return {
      platform: null,
      username: `@${clean}`,
      rawInput: trimmed,
    };
  }

  // 4. Tidak bisa di-parse
  return {
    platform: null,
    username: trimmed,
    rawInput: trimmed,
  };
}

export function isSocialMediaUrl(input: string): boolean {
  const result = parseProfileInput(input);
  return result.platform !== null;
}
