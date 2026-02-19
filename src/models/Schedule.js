import mongoose from 'mongoose';

const scheduleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    workflowId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Workflow',
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    cronExpression: {
      type: String,
      required: true, // e.g., '0 * * * *' for every hour
    },
    timezone: {
      type: String,
      default: 'UTC',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    nextExecution: Date,
    lastExecution: Date,
    executionHistory: [
      {
        executedAt: Date,
        status: String,
        duration: Number,
        output: mongoose.Schema.Types.Mixed,
        error: String,
      },
    ],
  },
  { timestamps: true }
);

const Schedule = mongoose.model('Schedule', scheduleSchema);
export default Schedule;
