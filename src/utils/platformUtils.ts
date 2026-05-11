import { Platform, PLATFORMS } from '@/types';

export function getPlatformInfo(platformId: string) {
  return PLATFORMS.find((p) => p.id === platformId);
}

export const PLATFORM_SCAMS: Record<string, { title: string; scams: string[]; description: string }> = {
  twitter: {
    title: 'X (Twitter) Scams',
    description: 'Common scam patterns on X/Twitter',
    scams: [
      'Fake payment screenshots',
      'Crypto giveaway scams',
      'Impersonation of celebrities',
      'Phishing links in DMs',
    ],
  },
  instagram: {
    title: 'Instagram Scams',
    description: 'Common scam patterns on Instagram',
    scams: [
      'Fake shop/scam e-commerce',
      'Romance scams',
      'Fake influencer collaborations',
      'Account verification scams',
    ],
  },
  facebook: {
    title: 'Facebook Scams',
    description: 'Common scam patterns on Facebook',
    scams: [
      'Marketplace fraud',
      'Friend impersonation',
      'Fake charity scams',
      'Survey/data theft',
    ],
  },
  tiktok: {
    title: 'TikTok Scams',
    description: 'Common scam patterns on TikTok',
    scams: [
      'Fake product promotions',
      'Money-making schemes',
      'Fake follower services',
      'Phishing in bio links',
    ],
  },
  threads: {
    title: 'Threads Scams',
    description: 'Common scam patterns on Threads',
    scams: [
      'Cross-platform phishing',
      'Impersonation from Instagram',
      'Fake Meta verification',
      'Link shortener scams',
    ],
  },
  linkedin: {
    title: 'LinkedIn Scams',
    description: 'Common scam patterns on LinkedIn',
    scams: [
      'Fake job offers',
      'Recruitment fraud',
      'Business email compromise',
      'Investment pitch scams',
    ],
  },
};
