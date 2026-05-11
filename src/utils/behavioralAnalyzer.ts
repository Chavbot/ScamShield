import { RiskLevel } from '@/types';

export interface BehavioralAnalysis {
  riskScore: number;
  riskLevel: RiskLevel;
  flags: string[];
  details: string[];
  autoScore: number;
}

export function analyzeBehavioralPatterns(params: {
  followers?: number;
  following?: number;
  postsCount?: number;
  accountAgeDays?: number;
  hasProfilePhoto: boolean;
  hasBio: boolean;
  usernamePattern: string;
  engagementRate?: number;
  postFrequency?: number;
}): BehavioralAnalysis {
  const flags: string[] = [];
  const details: string[] = [];
  let riskScore = 0;

  // Follower analysis
  if (params.followers !== undefined) {
    if (params.followers < 100) {
      riskScore += 20;
      flags.push('Low follower count (< 100)');
      details.push(`Account has only ${params.followers} followers`);
    }
    if (params.followers < 10) {
      riskScore += 10;
      details.push('Extremely low follower count suggests new or throwaway account');
    }
  }

  // Following ratio
  if (params.followers !== undefined && params.following !== undefined && params.followers > 0) {
    const ratio = params.following / params.followers;
    if (ratio > 10) {
      riskScore += 15;
      flags.push('Unnatural following/follower ratio');
      details.push(`Following ${params.following} accounts but only ${params.followers} followers (ratio: ${ratio.toFixed(1)}x)`);
    }
  }

  // Account age
  if (params.accountAgeDays !== undefined) {
    if (params.accountAgeDays < 14) {
      riskScore += 25;
      flags.push('Account is less than 14 days old');
      details.push(`Account created only ${params.accountAgeDays} days ago`);
    } else if (params.accountAgeDays < 30) {
      riskScore += 15;
      flags.push('Account is less than 30 days old');
      details.push(`Account age: ${params.accountAgeDays} days`);
    }
  }

  // Profile completeness
  if (!params.hasProfilePhoto) {
    riskScore += 15;
    flags.push('No profile photo');
    details.push('Account uses default/generic profile picture');
  }
  if (!params.hasBio) {
    riskScore += 10;
    flags.push('No bio/description');
    details.push('Account has no bio or description');
  }

  // Username pattern analysis
  const usernameLower = params.usernamePattern.toLowerCase();
  if (/\d{4,}$/.test(usernameLower)) {
    riskScore += 10;
    flags.push('Username ends with numbers (bot-like pattern)');
    details.push('Username ending with 4+ digits suggests auto-generated account');
  }
  if (/([a-z0-9])\1{3,}/.test(usernameLower)) {
    riskScore += 5;
    details.push('Username contains repetitive characters');
  }

  // Engagement rate
  if (params.engagementRate !== undefined && params.engagementRate < 0.5 && params.followers! > 100) {
    riskScore += 15;
    flags.push('Abnormally low engagement rate');
    details.push(`Engagement rate of ${params.engagementRate}% is suspiciously low for ${params.followers} followers`);
  }

  // Post frequency
  if (params.postFrequency !== undefined) {
    if (params.postFrequency > 50 && params.accountAgeDays! < 30) {
      riskScore += 15;
      flags.push('Abnormally high posting frequency for new account');
      details.push(`${params.postFrequency}+ posts in less than 30 days suggests bot behavior`);
    }
  }

  const autoScore = riskScore;
  let riskLevel: RiskLevel;
  if (riskScore < 25) riskLevel = 'Low Risk';
  else if (riskScore < 50) riskLevel = 'Medium Risk';
  else if (riskScore < 75) riskLevel = 'High Risk';
  else riskLevel = 'Critical';

  return {
    riskScore,
    riskLevel,
    flags,
    details,
    autoScore,
  };
}

export async function checkUrlReputation(url: string): Promise<{
  safe: boolean;
  threats: string[];
  sources: string[];
  score: number;
}> {
  const threats: string[] = [];
  const sources: string[] = [];

  // Check for known malicious patterns
  const urlLower = url.toLowerCase();

  // Check against common phishing domains
  const phishingIndicators = [
    'login', 'verify', 'secure', 'account', 'update', 'confirm',
    'paypal', 'facebook', 'instagram', 'google', 'apple', 'microsoft',
    'bank', 'bca', 'bni', 'mandiri', 'bri',
  ];

  let score = 0;
  const domain = extractDomain(url);

  // Suspicious TLDs
  const suspiciousTLDs = ['.xyz', '.top', '.club', '.online', '.site', '.live', '.work', '.loan', '.win', '.bid'];
  if (suspiciousTLDs.some(tld => domain.endsWith(tld))) {
    threats.push(`Suspicious TLD: ${domain}`);
    score += 30;
  }

  // URL shorteners are inherently risky
  const shorteners = ['bit.ly', 'tinyurl', 't.co', 'goo.gl', 'shorturl', 'buff.ly', 'ow.ly', 'is.gd', 'short.link'];
  if (shorteners.some(s => domain.includes(s))) {
    threats.push('URL shortener detected (cannot verify destination)');
    sources.push('Internal scanner');
    score += 20;
  }

  // Typosquatting detection
  const popularDomains = ['facebook', 'instagram', 'twitter', 'google', 'youtube', 'whatsapp', 'telegram'];
  popularDomains.forEach(popular => {
    if (domain.includes(popular) && !domain.startsWith(popular)) {
      threats.push(`Possible typosquatting: ${domain} resembles ${popular}`);
      sources.push('Typosquatting detector');
      score += 35;
    }
  });

  return {
    safe: score < 40,
    threats,
    sources: sources.length > 0 ? sources : ['URL pattern check - no threats found'],
    score,
  };
}

function extractDomain(url: string): string {
  try {
    const urlObj = new URL(url.startsWith('http') ? url : `https://${url}`);
    return urlObj.hostname.replace('www.', '');
  } catch {
    return url.replace('www.', '').split('/')[0].split('?')[0];
  }
}
