export type Platform = 'twitter' | 'instagram' | 'facebook' | 'tiktok' | 'threads' | 'linkedin';

export type RiskLevel = 'Low Risk' | 'Medium Risk' | 'High Risk' | 'Critical';

export type ScamType = 'impersonation' | 'phishing' | 'payment_fraud' | 'romance' | 'investment' | 'fake_shop' | 'job_fraud' | 'crypto_scam' | 'other';

export type ReportStatus = 'pending' | 'under_review' | 'verified' | 'resolved' | 'spam' | 'appealed';

export type AppealStatus = 'pending' | 'under_review' | 'approved' | 'rejected';

export type ModeratorRole = 'trainee' | 'moderator' | 'senior_moderator' | 'admin';

export type LegalCompliance = 'gdpr' | 'ccpa' | 'dmca' | 'terms_accepted';

export interface PlatformInfo {
  id: Platform;
  name: string;
  icon: string;
  color: string;
  bgColor: string;
}

export interface AnalysisResult {
  riskScore: number;
  riskLevel: RiskLevel;
  autoScore: number;
  communityScore: number;
  behavioralScore: number;
  flagsFound: string[];
  flagsCount: number;
  recommendation: string;
  isAppealed: boolean;
  appealUrl?: string;
}

export interface ScamReport {
  _id: string;
  userId?: string;
  platform: Platform;
  scamType: ScamType;
  accountUsername: string;
  accountUrl?: string;
  description: string;
  evidenceUrls: string[];
  evidenceEncrypted: boolean;
  evidenceExpiresAt?: string;
  reporterEmail?: string;
  reporterReputation: number;
  status: ReportStatus;
  riskScore: number;
  weight: number;
  verifiedBy: string[];
  appealId?: string;
  crossPlatformMatches: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ScamAccount {
  _id: string;
  username: string;
  platform: Platform;
  displayName?: string;
  bio?: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  riskScore: number;
  autoRiskScore: number;
  behavioralRiskScore: number;
  communityRiskScore: number;
  redFlags: string[];
  reportCount: number;
  verifiedReportCount: number;
  lastAnalyzed: string;
  isVerified: boolean;
  isAppealed: boolean;
  appealStatus?: AppealStatus;
  crossPlatformAccounts: Array<{ platform: Platform; username: string; riskLevel: string }>;
  connectedEmails: string[];
  connectedPhones: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  _id: string;
  email: string;
  username: string;
  name?: string;
  avatarUrl?: string;
  reputation: number;
  reportsSubmitted: number;
  reportsVerified: number;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isModerator: boolean;
  moderatorRole?: ModeratorRole;
  savedReports: string[];
  watchlist: string[];
  legalAccepted: LegalCompliance[];
  dataRetentionDays: number;
  createdAt: string;
  updatedAt: string;
}

export interface Appeal {
  _id: string;
  reportId: string;
  accountUsername: string;
  platform: Platform;
  appellantEmail: string;
  reason: string;
  evidenceUrls: string[];
  status: AppealStatus;
  moderatorNotes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WatchlistItem {
  _id: string;
  userId: string;
  accountUsername: string;
  platform: Platform;
  notifyOnReport: boolean;
  notifyOnStatusChange: boolean;
  createdAt: string;
}

export interface DeveloperKey {
  _id: string;
  userId: string;
  key: string;
  name: string;
  tier: 'free' | 'pro' | 'enterprise';
  requestsPerDay: number;
  requestsUsed: number;
  isActive: boolean;
  createdAt: string;
  expiresAt: string;
}

export interface TransparencyStats {
  totalReports: number;
  reportsThisMonth: number;
  verifiedReports: number;
  spamReports: number;
  appealsSubmitted: number;
  appealsApproved: number;
  averageResponseTime: string;
  moderatorCount: number;
  accuracyRate: string;
  platformBreakdown: Record<string, number>;
  monthlyReports: Array<{ month: string; count: number }>;
  riskDistribution: Record<string, number>;
}

export interface HeatmapPoint {
  lat: number;
  lng: number;
  city: string;
  region: string;
  scamType: ScamType;
  reportCount: number;
  riskLevel: string;
}

export const PLATFORMS: PlatformInfo[] = [
  { id: 'twitter', name: 'X/Twitter', icon: 'FaXTwitter', color: 'text-black', bgColor: 'bg-black' },
  { id: 'instagram', name: 'Instagram', icon: 'FaInstagram', color: 'text-pink-600', bgColor: 'bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500' },
  { id: 'facebook', name: 'Facebook', icon: 'FaFacebook', color: 'text-blue-600', bgColor: 'bg-blue-600' },
  { id: 'tiktok', name: 'TikTok', icon: 'FaTiktok', color: 'text-black', bgColor: 'bg-black' },
  { id: 'threads', name: 'Threads', icon: 'FaThreads', color: 'text-gray-700', bgColor: 'bg-gray-900' },
  { id: 'linkedin', name: 'LinkedIn', icon: 'FaLinkedin', color: 'text-blue-700', bgColor: 'bg-blue-700' },
];

export const RED_FLAGS = [
  { id: 'flag1', label: 'Asking for money/personal info' },
  { id: 'flag2', label: 'Too good to be true offers' },
  { id: 'flag3', label: 'Urgency tactics' },
  { id: 'flag4', label: 'Suspicious links' },
  { id: 'flag5', label: 'Generic profile photo' },
  { id: 'flag6', label: 'Low engagement rate' },
];

export const SCAM_KEYWORDS = {
  id: [
    'transfer', 'bayar dulu', 'klaim sekarang', 'investasi', 'profit 100%',
    'gratis', 'tanpa modal', 'rahasia', 'jangan bilang siapa-siapa',
    'urgent', 'sekarang juga', 'sebelum hangus', 'kesempatan terakhir',
    ' pin ', 'bni', 'bca', 'mandiri', 'bayar', 'top up',
    'dm admin', 'klik link', 'daftar sekarang',
  ],
  en: [
    'transfer', 'pay first', 'claim now', 'investment', '100% profit',
    'free money', 'no risk', 'secret', 'don\'t tell anyone',
    'urgent', 'right now', 'before it\'s too late', 'last chance',
    'bitcoin', 'crypto', 'wire transfer', 'gift card',
    'dm me', 'click link', 'sign up now', 'exclusive offer',
  ],
};

export const SCAM_SUSPICIOUS_PATTERNS = [
  { pattern: /\b(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})\b/g, label: 'Suspicious IP address' },
  { pattern: /(bit\.ly|tinyurl|t\.co|goo\.gl|shorturl|shortlink)/gi, label: 'URL shortener detected' },
  { pattern: /(\+?\d{1,3}[-.\s]?)?\(?\d{1,4}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}/g, label: 'Phone number in suspicious context' },
  { pattern: /(free|win|winner|lucky|selected|congratulations)/gi, label: 'Too-good-to-be-true language' },
  { pattern: /(password|login|verify|account.*suspend|security.*alert)/gi, label: 'Phishing language detected' },
  { pattern: /(western union|moneygram|gift card|crypto|bitcoin|ethereum)/gi, label: 'Payment method scam indicator' },
];
