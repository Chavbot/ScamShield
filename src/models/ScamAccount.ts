import mongoose, { Schema, Document } from 'mongoose';

export interface IScamAccount extends Document {
  username: string;
  platform: string;
  displayName?: string;
  bio?: string;
  riskLevel: string;
  riskScore: number;
  autoRiskScore: number;
  behavioralRiskScore: number;
  communityRiskScore: number;
  redFlags: string[];
  reportCount: number;
  verifiedReportCount: number;
  lastAnalyzed?: Date;
  isVerified: boolean;
  isAppealed: boolean;
  appealStatus?: string;
  crossPlatformAccounts: Array<{ platform: string; username: string; riskLevel: string }>;
  connectedEmails: string[];
  connectedPhones: string[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CrossPlatformSchema = new Schema({
  platform: { type: String, required: true },
  username: { type: String, required: true },
  riskLevel: { type: String, default: 'medium' },
}, { _id: false });

const ScamAccountSchema = new Schema<IScamAccount>(
  {
    username: { type: String, required: true, trim: true, lowercase: true },
    platform: {
      type: String,
      required: true,
      enum: ['twitter', 'instagram', 'facebook', 'tiktok', 'threads', 'linkedin'],
    },
    displayName: { type: String, trim: true },
    bio: { type: String, trim: true },
    riskLevel: {
      type: String,
      required: true,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium',
    },
    riskScore: { type: Number, required: true, default: 0 },
    autoRiskScore: { type: Number, default: 0 },
    behavioralRiskScore: { type: Number, default: 0 },
    communityRiskScore: { type: Number, default: 0 },
    redFlags: [{ type: String }],
    reportCount: { type: Number, default: 0 },
    verifiedReportCount: { type: Number, default: 0 },
    lastAnalyzed: { type: Date },
    isVerified: { type: Boolean, default: false },
    isAppealed: { type: Boolean, default: false },
    appealStatus: { type: String, enum: ['pending', 'under_review', 'approved', 'rejected'] },
    crossPlatformAccounts: [CrossPlatformSchema],
    connectedEmails: [{ type: String, lowercase: true }],
    connectedPhones: [{ type: String }],
    notes: { type: String },
  },
  { timestamps: true }
);

ScamAccountSchema.index({ username: 1, platform: 1 }, { unique: true });
ScamAccountSchema.index({ riskLevel: 1 });
ScamAccountSchema.index({ reportCount: -1 });

export default mongoose.models.ScamAccount || mongoose.model<IScamAccount>('ScamAccount', ScamAccountSchema);
