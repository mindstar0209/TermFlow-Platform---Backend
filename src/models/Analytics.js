import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    workflowId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Workflow',
    },
    scheduleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Schedule',
    },
    event: {
      type: String,
      enum: ['execution_start', 'execution_complete', 'execution_failed', 'workflow_created', 'schedule_triggered'],
    },
    duration: Number, // in milliseconds
    status: String,
    metadata: mongoose.Schema.Types.Mixed,
    timestamp: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  { timestamps: false }
);

const Analytics = mongoose.model('Analytics', analyticsSchema);
export default Analytics;
