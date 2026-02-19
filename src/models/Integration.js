import mongoose from 'mongoose';

const integrationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    provider: {
      type: String,
      required: true,
      enum: ['github', 'slack', 'stripe', 'discord', 'figma', 'notion'],
    },
    accessToken: {
      type: String,
      required: true,
    },
    refreshToken: String,
    metadata: mongoose.Schema.Types.Mixed,
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Integration = mongoose.model('Integration', integrationSchema);
export default Integration;
