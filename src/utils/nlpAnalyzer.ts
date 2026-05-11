import { SCAM_KEYWORDS, SCAM_SUSPICIOUS_PATTERNS, ScamType } from '@/types';

export interface NLPAnalysisResult {
  scamDetected: boolean;
  confidence: number;
  detectedKeywords: string[];
  suspiciousPatterns: string[];
  language: 'id' | 'en' | 'other';
  scamType?: ScamType;
  urgencyScore: number;
  financialRisk: boolean;
  summary: string;
}

export function analyzeText(text: string): NLPAnalysisResult {
  const lowerText = text.toLowerCase();
  const detectedKeywords: string[] = [];
  const suspiciousPatterns: string[] = [];
  let urgencyScore = 0;
  let financialRisk = false;
  let totalScore = 0;

  // Determine language
  const idCount = SCAM_KEYWORDS.id.filter(k => lowerText.includes(k)).length;
  const enCount = SCAM_KEYWORDS.en.filter(k => lowerText.includes(k)).length;
  const language = idCount >= enCount && idCount > 0 ? 'id' : enCount > 0 ? 'en' : 'other';

  // Check keywords by language
  const keywords = language === 'id' ? SCAM_KEYWORDS.id : SCAM_KEYWORDS.en;
  keywords.forEach(keyword => {
    if (lowerText.includes(keyword)) {
      detectedKeywords.push(keyword);
      totalScore += 15;
    }
  });

  // Check suspicious patterns
  SCAM_SUSPICIOUS_PATTERNS.forEach(({ pattern, label }) => {
    if (pattern.test(text)) {
      suspiciousPatterns.push(label);
      totalScore += 20;
      // Reset lastIndex for next test
      pattern.lastIndex = 0;
    }
  });

  // Urgency detection
  const urgencyWords = language === 'id'
    ? ['urgent', 'sekarang', 'cepat', 'hangus', 'terakhir', 'limit', 'batas']
    : ['urgent', 'now', 'hurry', 'limited', 'last chance', 'expires', 'immediate'];
  urgencyWords.forEach(w => {
    if (lowerText.includes(w)) urgencyScore += 20;
  });

  // Financial risk detection
  const financialWords = ['transfer', 'bayar', 'bank', 'rekening', 'credit card', 'paypal',
    'western union', 'money', 'cash', 'gift card', 'crypto', 'btc', 'eth', 'wallet'];
  financialRisk = financialWords.some(w => lowerText.includes(w));

  // Determine scam type
  let scamType: ScamType | undefined;
  if (lowerText.includes('investasi') || lowerText.includes('investment') || lowerText.includes('profit') || lowerText.includes('crypto')) {
    scamType = 'investment';
  } else if (lowerText.includes('cinta') || lowerText.includes('love') || lowerText.includes('dating') || lowerText.includes('romance')) {
    scamType = 'romance';
  } else if (lowerText.includes('payment') || lowerText.includes('bayar') || lowerText.includes('payment') || lowerText.includes('invoice')) {
    scamType = 'payment_fraud';
  } else if (lowerText.includes('phishing') || lowerText.includes('login') || lowerText.includes('password') || lowerText.includes('verify')) {
    scamType = 'phishing';
  } else if (lowerText.includes('jual') || lowerText.includes('shop') || lowerText.includes('product') || lowerText.includes('beli')) {
    scamType = 'fake_shop';
  } else if (lowerText.includes('kerja') || lowerText.includes('job') || lowerText.includes('lowongan') || lowerText.includes('recruitment')) {
    scamType = 'job_fraud';
  }

  const scamDetected = totalScore >= 30;
  const confidence = Math.min(totalScore, 100);

  let summary = scamDetected
    ? `High likelihood of scam detected (${confidence}% confidence). ${detectedKeywords.length} scam keywords and ${suspiciousPatterns.length} suspicious patterns found.`
    : `Low risk of scam language detected. Standard communication patterns.`;

  if (urgencyScore > 30) summary += ' High urgency tactics detected.';
  if (financialRisk) summary += ' Financial risk indicators present.';

  return {
    scamDetected,
    confidence,
    detectedKeywords,
    suspiciousPatterns,
    language,
    scamType,
    urgencyScore,
    financialRisk,
    summary,
  };
}

export function analyzeScreenshotMetadata(text: string): {
  fakeDetected: boolean;
  reasons: string[];
  confidence: number;
} {
  const reasons: string[] = [];
  let confidence = 0;

  // Check for inconsistent date formats
  const datePatterns = text.match(/\d{1,2}[-/]\d{1,2}[-/]\d{2,4}/g);
  if (datePatterns && new Set(datePatterns).size > 1) {
    reasons.push('Inconsistent date formats detected');
    confidence += 25;
  }

  // Check for fake payment amounts
  const amountPatterns = text.match(/(?:Rp|USD|EUR|GBP|\$|€|£)\s*\d+[.,]?\d*/gi);
  if (amountPatterns && amountPatterns.length > 2) {
    reasons.push('Multiple payment amounts suggest fabricated transaction');
    confidence += 20;
  }

  // Check for font inconsistency indicators
  if (text.includes('***') || text.includes('---') || text.includes('___')) {
    reasons.push('Redacted or inconsistent text styling detected');
    confidence += 15;
  }

  // Check for typical scam screenshot text
  const scamPhrases = [
    'payment successful', 'transfer confirmed', 'you have won',
    'claim your prize', 'congratulations you are selected',
    'pembayaran berhasil', 'transfer dikonfirmasi', 'anda memenangkan',
  ];
  const matchedPhrases = scamPhrases.filter(p => text.toLowerCase().includes(p));
  if (matchedPhrases.length > 0) {
    reasons.push(`Scam screenshot patterns: ${matchedPhrases.join(', ')}`);
    confidence += matchedPhrases.length * 10;
  }

  return {
    fakeDetected: confidence >= 30,
    reasons,
    confidence: Math.min(confidence, 100),
  };
}
