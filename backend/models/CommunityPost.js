import mongoose from 'mongoose';

const communityPostSchema = new mongoose.Schema({
  authorName: { type: String, required: true },
  category: { type: String, enum: ['tip', 'alert', 'question', 'rescue', 'adoption'], default: 'tip' },
  title: { type: String, required: true },
  body: { type: String, required: true },
  locality: String,
  safetyVerified: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('CommunityPost', communityPostSchema);
