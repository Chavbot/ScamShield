import { Platform, ScamAccount } from '@/types';

export interface CrossPlatformMatch {
  platform: Platform;
  username: string;
  confidence: number;
  reason: string;
}

export function findCrossPlatformMatches(
  username: string,
  email?: string,
  phone?: string,
  allAccounts: ScamAccount[] = []
): CrossPlatformMatch[] {
  const matches: CrossPlatformMatch[] = [];
  const baseUsername = username.replace(/^@/, '').toLowerCase();

  allAccounts.forEach(account => {
    // Exact username match across platforms
    if (account.username.toLowerCase() === baseUsername) {
      matches.push({
        platform: account.platform as Platform,
        username: account.username,
        confidence: 90,
        reason: 'Exact username match',
      });
      return;
    }

    // Similar username (same base, different suffix)
    if (account.username.toLowerCase().startsWith(baseUsername) ||
        baseUsername.startsWith(account.username.toLowerCase())) {
      matches.push({
        platform: account.platform as Platform,
        username: account.username,
        confidence: 60,
        reason: 'Similar username pattern',
      });
    }
  });

  // Check connected emails
  if (email) {
    const emailBase = email.split('@')[0].toLowerCase();
    allAccounts.forEach(account => {
      if (account.connectedEmails?.some(e => e.includes(emailBase))) {
        matches.push({
          platform: account.platform as Platform,
          username: account.username,
          confidence: 85,
          reason: 'Connected email match',
        });
      }
    });
  }

  // Check connected phones
  if (phone) {
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length >= 6) {
      allAccounts.forEach(account => {
        if (account.connectedPhones?.some(p => p.replace(/\D/g, '').includes(phoneDigits))) {
          matches.push({
            platform: account.platform as Platform,
            username: account.username,
            confidence: 85,
            reason: 'Connected phone match',
          });
        }
      });
    }
  }

  // Deduplicate
  const seen = new Set<string>();
  return matches.filter(m => {
    const key = `${m.platform}:${m.username}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function suggestConnectedIdentifiers(profileText: string): { emails: string[]; phones: string[] } {
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
  const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{1,4}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}/g;

  const emails = Array.from(new Set((profileText.match(emailRegex) || []).map(e => e.toLowerCase())));
  const phones = Array.from(new Set(profileText.match(phoneRegex) || []));

  return { emails, phones };
}
