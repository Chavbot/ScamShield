import { AnalysisResult, RiskLevel } from '@/types';

export interface AnalyzeInput {
  platform: string;
  username: string;
  createdDate?: string;
  followerCount?: number;
  redFlags: string[];
}

export function calculateRiskScore(input: AnalyzeInput): AnalysisResult {
  let riskScore = 0;
  const flagsFound: string[] = [];

  // Base score from red flags (15 points each)
  input.redFlags.forEach((flag) => {
    riskScore += 15;
  });

  // Check account age
  if (input.createdDate) {
    const accountAge = (new Date().getTime() - new Date(input.createdDate).getTime()) / (1000 * 60 * 60 * 24);
    if (accountAge < 30) {
      riskScore += 20;
      flagsFound.push('Account is less than 30 days old');
    }
  }

  // Check follower count
  if (input.followerCount !== undefined && input.followerCount > 0) {
    if (input.followerCount < 50) {
      riskScore += 10;
      flagsFound.push('Very low follower count');
    }
  }

  // Cap at 100
  riskScore = Math.min(riskScore, 100);

  // Determine risk level
  let riskLevel: RiskLevel;
  let recommendation: string;

  if (riskScore < 30) {
    riskLevel = 'Low Risk';
    recommendation = 'This account appears to be legitimate. However, always exercise caution when interacting with unknown accounts.';
  } else if (riskScore < 60) {
    riskLevel = 'Medium Risk';
    recommendation = 'Exercise caution with this account. Some warning signs detected. Verify information through official channels.';
  } else {
    riskLevel = 'High Risk';
    recommendation = 'High risk detected! We strongly recommend avoiding interaction with this account and reporting it immediately.';
  }

  // Add red flags to flagsFound
  input.redFlags.forEach((flag) => {
    const flagLabels: Record<string, string> = {
      flag1: 'Asking for money/personal info',
      flag2: 'Too good to be true offers',
      flag3: 'Urgency tactics',
      flag4: 'Suspicious links',
      flag5: 'Generic profile photo',
      flag6: 'Low engagement rate',
    };
    if (flagLabels[flag]) {
      flagsFound.push(flagLabels[flag]);
    }
  });

  return {
    riskScore,
    riskLevel,
    autoScore: riskScore,
    communityScore: 0,
    behavioralScore: 0,
    flagsFound,
    flagsCount: input.redFlags.length + (input.createdDate && new Date().getTime() - new Date(input.createdDate).getTime() < 30 * 24 * 60 * 60 * 1000 ? 1 : 0),
    recommendation,
    isAppealed: false,
  };
}
