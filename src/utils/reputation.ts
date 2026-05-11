import { IScamAccount } from '@/models/ScamAccount';
import { IReport } from '@/models/Report';

export interface ReputationResult {
  weight: number;
  trustLevel: string;
  reason: string;
}

export function calculateReputationWeight(user: {
  reputation: number;
  reportsSubmitted: number;
  reportsVerified: number;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isModerator: boolean;
}): ReputationResult {
  let weight = 1;
  const factors: string[] = [];

  // Base reputation
  if (user.reputation >= 1000) { weight = 3; factors.push('High reputation (1000+)'); }
  else if (user.reputation >= 500) { weight = 2.5; factors.push('Good reputation (500+)'); }
  else if (user.reputation >= 100) { weight = 2; factors.push('Established reputation (100+)'); }
  else if (user.reputation < 0) { weight = 0.5; factors.push('Negative reputation'); }

  // Verified reports ratio
  if (user.reportsSubmitted > 0) {
    const ratio = user.reportsVerified / user.reportsSubmitted;
    if (ratio > 0.8) { weight *= 1.5; factors.push('High verification rate'); }
    else if (ratio < 0.2 && user.reportsSubmitted > 10) { weight *= 0.5; factors.push('Low verification rate'); }
  }

  // Verification bonuses
  if (user.isEmailVerified) { weight *= 1.2; factors.push('Email verified'); }
  if (user.isPhoneVerified) { weight *= 1.3; factors.push('Phone verified'); }

  // Moderator bonus
  if (user.isModerator) { weight *= 2; factors.push('Trusted moderator'); }

  return {
    weight: Math.round(weight * 10) / 10,
    trustLevel: weight >= 3 ? 'highly_trusted' : weight >= 2 ? 'trusted' : weight >= 1 ? 'standard' : 'low_trust',
    reason: factors.join(', '),
  };
}

export function calculateCommunityRiskScore(reports: IReport[]): {
  score: number;
  totalReports: number;
  verifiedCount: number;
  uniqueReporters: number;
  reportConsistency: number;
} {
  const totalReports = reports.length;
  const verifiedCount = reports.filter(r => r.status === 'verified' || r.verifiedBy.length >= 3).length;
  const uniqueReporters = new Set(reports.map(r => r.reporterEmail || r.userId?.toString())).size;
  const sameScamTypeCount = new Set(reports.map(r => r.scamType)).size;

  // Score calculation
  let score = 0;
  score += Math.min(totalReports * 5, 30); // Max 30 from volume
  score += Math.min(verifiedCount * 10, 30); // Max 30 from verifications
  score += Math.min(uniqueReporters * 5, 20); // Max 20 from unique reporters
  if (sameScamTypeCount <= 2) score += 10; // Consistency bonus

  const reportConsistency = sameScamTypeCount <= 2 ? 0.8 : 0.4;

  return {
    score: Math.min(score, 100),
    totalReports,
    verifiedCount,
    uniqueReporters,
    reportConsistency,
  };
}

export function calculateReputationChange(
  reportWeight: number,
  wasVerified: boolean,
  wasSpam: boolean
): number {
  if (wasSpam) return -20;
  if (wasVerified) return Math.round(10 * reportWeight);
  return 2; // Small bonus for any report
}
