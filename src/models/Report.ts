import mongoose, { Schema, Document } from 'mongoose';

export interface IReport extends Document {
  userId?: mongoose.Types.ObjectId;
  platform: string;
  scamType: string;
  accountUsername: string;
  accountUrl?: string;
  description: string;
  evidenceUrls: string[];
  evidenceEncrypted: boolean;
  evidenceExpiresAt?: Date;
  reporterEmail?: string;
  reporterReputation: number;
  status: string;
  riskScore: number;
  weight: number;
  reportsCount: number;
  verifiedBy: mongoose.Types.ObjectId[];
  appealId?: mongoose.Types.ObjectId;
  crossPlatformMatches: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ReportSchema = new Schema<IReport>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    platform: {
      type: String,
      required: true,
      enum: ['twitter', 'instagram', 'facebook', 'tiktok', 'threads', 'linkedin'],
    },
    scamType: {
      type: String,
      required: true,
      enum: ['impersonation', 'phishing', 'payment_fraud', 'romance', 'investment', 'fake_shop', 'job_fraud', 'crypto_scam', 'other'],
    },
    accountUsername: { type: String, required: true, trim: true },
    accountUrl: { type: String, trim: true },
    description: { type: String, required: true },
    evidenceUrls: [{ type: String }],
    evidenceEncrypted: { type: Boolean, default: false },
    evidenceExpiresAt: { type: Date },
    reporterEmail: { type: String, trim: true },
    reporterReputation: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['pending', 'under_review', 'verified', 'resolved', 'spam', 'appealed'],
      default: 'pending',
    },
    riskScore: { type: Number, default: 0 },
    weight: { type: Number, default: 1 },
    reportsCount: { type: Number, default: 1 },
    verifiedBy: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    appealId: { type: Schema.Types.ObjectId, ref: 'Appeal' },
    crossPlatformMatches: [{ type: String }],
  },
  { timestamps: true }
);

ReportSchema.index({ platform: 1, status: 1 });
ReportSchema.index({ accountUsername: 1 });
ReportSchema.index({ status: 1, weight: -1 });

export default mongoose.models.Report || mongoose.model<IReport>('Report', ReportSchema);
