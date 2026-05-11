import crypto from 'crypto';

const ALGORITHM = 'aes-256-gcm';
const KEY = crypto.scryptSync(process.env.ENCRYPTION_SECRET || 'scamshield-fallback-key-for-dev', 'salt', 32);

export interface EncryptedData {
  iv: string;
  encrypted: string;
  tag: string;
}

export function encrypt(text: string): EncryptedData {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const tag = cipher.getAuthTag().toString('hex');
  return { iv: iv.toString('hex'), encrypted, tag };
}

export function decrypt(data: EncryptedData): string {
  const decipher = crypto.createDecipheriv(ALGORITHM, KEY, Buffer.from(data.iv, 'hex'));
  decipher.setAuthTag(Buffer.from(data.tag, 'hex'));
  let decrypted = decipher.update(data.encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

export function shouldAutoDelete(createdAt: Date, retentionDays: number = 90): boolean {
  const age = (Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60 * 24);
  return age >= retentionDays;
}

export function getEvidenceRetentionDate(createdAt: Date): Date {
  const date = new Date(createdAt);
  date.setDate(date.getDate() + 90);
  return date;
}

export function anonymizeEmail(email: string): string {
  const [name, domain] = email.split('@');
  return `${name[0]}***${name[name.length - 1]}@${domain}`;
}

export function hashIdentifier(identifier: string): string {
  return crypto.createHash('sha256').update(identifier.toLowerCase().trim()).digest('hex');
}
