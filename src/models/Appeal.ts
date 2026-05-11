import mongoose, { Schema, Document } from 'mongoose';

export interface IAppeal extends Document {
  reportId: mongoose.Types.ObjectId;
  accountUsername: string;
  platform: string;
  appellantEmail: string;
  reason: string;
  evidenceUrls: string[];
  status: string;
  moderatorNotes?: string;
  reviewedBy?: mongoose.Types.ObjectId;
  reviewedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AppealSchema = new Schema<IAppeal>(
  {
    reportId: { type: Schema.Types.ObjectId, ref: 'Report', required: true },
    accountUsername: { type: String, required: true, trim: true },
    platform: {
      type: String,
      required: true,
      enum: ['twitter', 'instagram', 'facebook', 'tiktok', 'threads', 'linkedin'],
    },
    appellantEmail: { type: String, required: true, trim: true },
    reason: { type: String, required: true },
    evidenceUrls: [{ type: String }],
    status: {
      type: String,
      enum: ['pending', 'under_review', 'approved', 'rejected'],
      default: 'pending',
    },
    moderatorNotes: { type: String },
    reviewedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    reviewedAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.models.Appeal || mongoose.model<IAppeal>('Appeal', AppealSchema);
