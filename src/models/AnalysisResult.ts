import mongoose, { Schema, Document } from 'mongoose';

export interface IAnalysisResult extends Document {
  userId?: mongoose.Types.ObjectId;
  accountUsername: string;
  platform: string;
  riskScore: number;
  riskLevel: string;
  redFlagsFound: string[];
  flagsCount: number;
  analysisData: Record<string, unknown>;
  createdAt: Date;
}

const AnalysisResultSchema = new Schema<IAnalysisResult>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    accountUsername: { type: String, required: true, trim: true },
    platform: {
      type: String,
      required: true,
      enum: ['twitter', 'instagram', 'facebook', 'tiktok', 'threads', 'linkedin'],
    },
    riskScore: { type: Number, required: true },
    riskLevel: { type: String, required: true },
    redFlagsFound: [{ type: String }],
    flagsCount: { type: Number, default: 0 },
    analysisData: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

AnalysisResultSchema.index({ accountUsername: 1, platform: 1 });

export default mongoose.models.AnalysisResult || mongoose.model<IAnalysisResult>('AnalysisResult', AnalysisResultSchema);
