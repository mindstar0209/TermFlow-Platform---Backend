import Schedule from '../models/Schedule.js';
import Analytics from '../models/Analytics.js';

export const createSchedule = async (req, res, next) => {
  try {
    const { name, workflowId, cronExpression, timezone } = req.body;

    if (!name || !workflowId || !cronExpression) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const schedule = new Schedule({
      name,
      workflowId,
      userId: req.userId,
      cronExpression,
      timezone,
    });

    await schedule.save();

    res.status(201).json(schedule);
  } catch (error) {
    next(error);
  }
};

export const getSchedules = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, workflowId } = req.query;
    const skip = (page - 1) * limit;

    const query = { userId: req.userId };
    if (workflowId) query.workflowId = workflowId;

    const schedules = await Schedule.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 })
      .populate('workflowId');

    const total = await Schedule.countDocuments(query);

    res.json({
      schedules,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    next(error);
  }
};

export const getSchedule = async (req, res, next) => {
  try {
    const schedule = await Schedule.findById(req.params.id).populate('workflowId');

    if (!schedule) {
      return res.status(404).json({ error: 'Schedule not found' });
    }

    if (schedule.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json(schedule);
  } catch (error) {
    next(error);
  }
};

export const updateSchedule = async (req, res, next) => {
  try {
    const schedule = await Schedule.findById(req.params.id);

    if (!schedule) {
      return res.status(404).json({ error: 'Schedule not found' });
    }

    if (schedule.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    Object.assign(schedule, req.body);
    await schedule.save();

    res.json(schedule);
  } catch (error) {
    next(error);
  }
};

export const deleteSchedule = async (req, res, next) => {
  try {
    const schedule = await Schedule.findById(req.params.id);

    if (!schedule) {
      return res.status(404).json({ error: 'Schedule not found' });
    }

    if (schedule.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await Schedule.findByIdAndDelete(req.params.id);

    res.json({ message: 'Schedule deleted' });
  } catch (error) {
    next(error);
  }
};

export const toggleSchedule = async (req, res, next) => {
  try {
    const schedule = await Schedule.findById(req.params.id);

    if (!schedule) {
      return res.status(404).json({ error: 'Schedule not found' });
    }

    if (schedule.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    schedule.isActive = !schedule.isActive;
    await schedule.save();

    res.json({
      message: `Schedule ${schedule.isActive ? 'enabled' : 'disabled'}`,
      schedule,
    });
  } catch (error) {
    next(error);
  }
};

export const getExecutionHistory = async (req, res, next) => {
  try {
    const { scheduleId } = req.params;
    const { limit = 20 } = req.query;

    const schedule = await Schedule.findById(scheduleId);

    if (!schedule) {
      return res.status(404).json({ error: 'Schedule not found' });
    }

    if (schedule.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const history = schedule.executionHistory.slice(-parseInt(limit));

    res.json({
      scheduleId,
      history,
      total: schedule.executionHistory.length,
    });
  } catch (error) {
    next(error);
  }
};
