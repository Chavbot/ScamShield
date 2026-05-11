import mongoose, { Schema, Document } from 'mongoose';

export interface IDeveloperKey extends Document {
  userId: mongoose.Types.ObjectId;
  key: string;
  name: string;
  tier: string;
  requestsPerDay: number;
  requestsUsed: number;
  isActive: boolean;
  createdAt: Date;
  expiresAt: Date;
}

const DeveloperKeySchema = new Schema<IDeveloperKey>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    key: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    tier: {
      type: String,
      enum: ['free', 'pro', 'enterprise'],
      default: 'free',
    },
    requestsPerDay: { type: Number, default: 100 },
    requestsUsed: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true }
);

DeveloperKeySchema.index({ key: 1 });

export default mongoose.models.DeveloperKey || mongoose.model<IDeveloperKey>('DeveloperKey', DeveloperKeySchema);
