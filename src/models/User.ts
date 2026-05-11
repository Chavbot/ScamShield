import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  username: string;
  passwordHash: string;
  name?: string;
  avatarUrl?: string;
  phone?: string;
  reputation: number;
  reportsSubmitted: number;
  reportsVerified: number;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isModerator: boolean;
  moderatorRole?: 'trainee' | 'moderator' | 'senior_moderator' | 'admin';
  savedReports: mongoose.Types.ObjectId[];
  watchlist: mongoose.Types.ObjectId[];
  legalAccepted: string[];
  dataRetentionDays: number;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    username: { type: String, required: true, unique: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String, trim: true },
    avatarUrl: { type: String },
    phone: { type: String, trim: true },
    reputation: { type: Number, default: 0 },
    reportsSubmitted: { type: Number, default: 0 },
    reportsVerified: { type: Number, default: 0 },
    isEmailVerified: { type: Boolean, default: false },
    isPhoneVerified: { type: Boolean, default: false },
    isModerator: { type: Boolean, default: false },
    moderatorRole: { type: String, enum: ['trainee', 'moderator', 'senior_moderator', 'admin'] },
    savedReports: [{ type: Schema.Types.ObjectId, ref: 'Report' }],
    watchlist: [{ type: Schema.Types.ObjectId, ref: 'Watchlist' }],
    legalAccepted: [{ type: String }],
    dataRetentionDays: { type: Number, default: 90 },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
