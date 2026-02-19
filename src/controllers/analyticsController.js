import Analytics from '../models/Analytics.js';
import Workflow from '../models/Workflow.js';

export const getAnalytics = async (req, res, next) => {
  try {
    const { workflowId, scheduleId, startDate, endDate, limit = 100 } = req.query;

    const query = { userId: req.userId };
    if (workflowId) query.workflowId = workflowId;
    if (scheduleId) query.scheduleId = scheduleId;

    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) query.timestamp.$gte = new Date(startDate);
      if (endDate) query.timestamp.$lte = new Date(endDate);
    }

    const analytics = await Analytics.find(query)
      .limit(parseInt(limit))
      .sort({ timestamp: -1 });

    res.json(analytics);
  } catch (error) {
    next(error);
  }
};

export const getStats = async (req, res, next) => {
  try {
    const { workflowId, days = 30 } = req.query;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const query = {
      userId: req.userId,
      timestamp: { $gte: startDate },
    };

    if (workflowId) query.workflowId = workflowId;

    const analytics = await Analytics.find(query);

    const executions = analytics.filter(a => a.event.includes('execution'));
    const successCount = executions.filter(a => a.status === 'success').length;
    const failureCount = executions.filter(a => a.status === 'failed').length;
    const avgDuration = executions.reduce((sum, a) => sum + (a.duration || 0), 0) / executions.length || 0;

    const eventCounts = {};
    analytics.forEach(a => {
      eventCounts[a.event] = (eventCounts[a.event] || 0) + 1;
    });

    res.json({
      period: { startDate, endDate: new Date() },
      executions: executions.length,
      successCount,
      failureCount,
      successRate: executions.length ? (successCount / executions.length * 100).toFixed(2) : 0,
      avgDuration: avgDuration.toFixed(2),
      events: eventCounts,
    });
  } catch (error) {
    next(error);
  }
};

export const getTopWorkflows = async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;

    const topWorkflows = await Analytics.aggregate([
      { $match: { userId: req.userId, event: 'execution_complete' } },
      { $group: { _id: '$workflowId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: parseInt(limit) },
      { $lookup: { from: 'workflows', localField: '_id', foreignField: '_id', as: 'workflow' } },
    ]);

    res.json(topWorkflows);
  } catch (error) {
    next(error);
  }
};
