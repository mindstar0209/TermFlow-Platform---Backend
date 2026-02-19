import mongoose from 'mongoose';

const workflowSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: String,
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    tasks: [
      {
        id: String,
        name: String,
        type: String, // script, api, manual, condition
        config: mongoose.Schema.Types.Mixed,
        order: Number,
      },
    ],
    status: {
      type: String,
      enum: ['active', 'inactive', 'archived'],
      default: 'active',
    },
    isPublic: {
      type: Boolean,
      default: false,
    },
    executions: {
      total: { type: Number, default: 0 },
      successful: { type: Number, default: 0 },
      failed: { type: Number, default: 0 },
    },
    tags: [String],
  },
  { timestamps: true }
);

const Workflow = mongoose.model('Workflow', workflowSchema);
export default Workflow;
