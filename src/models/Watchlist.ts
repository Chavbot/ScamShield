import mongoose, { Schema, Document } from 'mongoose';

export interface IWatchlist extends Document {
  userId: mongoose.Types.ObjectId;
  accountUsername: string;
  platform: string;
  notifyOnReport: boolean;
  notifyOnStatusChange: boolean;
  createdAt: Date;
}

const WatchlistSchema = new Schema<IWatchlist>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    accountUsername: { type: String, required: true, trim: true },
    platform: {
      type: String,
      required: true,
      enum: ['twitter', 'instagram', 'facebook', 'tiktok', 'threads', 'linkedin'],
    },
    notifyOnReport: { type: Boolean, default: true },
    notifyOnStatusChange: { type: Boolean, default: true },
  },
  { timestamps: true }
);

WatchlistSchema.index({ userId: 1, accountUsername: 1, platform: 1 }, { unique: true });

export default mongoose.models.Watchlist || mongoose.model<IWatchlist>('Watchlist', WatchlistSchema);
