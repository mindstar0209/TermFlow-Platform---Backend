import Workflow from '../models/Workflow.js';
import Analytics from '../models/Analytics.js';

export const createWorkflow = async (req, res, next) => {
  try {
    const { name, description, tasks, tags } = req.body;

    const workflow = new Workflow({
      name,
      description,
      userId: req.userId,
      tasks,
      tags,
    });

    await workflow.save();

    await Analytics.create({
      userId: req.userId,
      workflowId: workflow._id,
      event: 'workflow_created',
      metadata: { name },
    });

    res.status(201).json(workflow);
  } catch (error) {
    next(error);
  }
};

export const getWorkflows = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const skip = (page - 1) * limit;

    const query = { userId: req.userId };
    if (status) query.status = status;

    const workflows = await Workflow.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Workflow.countDocuments(query);

    res.json({
      workflows,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    next(error);
  }
};

export const getWorkflow = async (req, res, next) => {
  try {
    const workflow = await Workflow.findById(req.params.id);

    if (!workflow) {
      return res.status(404).json({ error: 'Workflow not found' });
    }

    if (workflow.userId.toString() !== req.userId && !workflow.isPublic) {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json(workflow);
  } catch (error) {
    next(error);
  }
};

export const updateWorkflow = async (req, res, next) => {
  try {
    const workflow = await Workflow.findById(req.params.id);

    if (!workflow) {
      return res.status(404).json({ error: 'Workflow not found' });
    }

    if (workflow.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    Object.assign(workflow, req.body);
    await workflow.save();

    res.json(workflow);
  } catch (error) {
    next(error);
  }
};

export const deleteWorkflow = async (req, res, next) => {
  try {
    const workflow = await Workflow.findById(req.params.id);

    if (!workflow) {
      return res.status(404).json({ error: 'Workflow not found' });
    }

    if (workflow.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await Workflow.findByIdAndDelete(req.params.id);

    res.json({ message: 'Workflow deleted' });
  } catch (error) {
    next(error);
  }
};

export const executeWorkflow = async (req, res, next) => {
  try {
    const workflow = await Workflow.findById(req.params.id);

    if (!workflow) {
      return res.status(404).json({ error: 'Workflow not found' });
    }

    workflow.executions.total += 1;

    // Simulate execution
    const startTime = Date.now();
    const duration = Date.now() - startTime;

    await Analytics.create({
      userId: req.userId,
      workflowId: workflow._id,
      event: 'execution_complete',
      duration,
      status: 'success',
    });

    workflow.executions.successful += 1;
    await workflow.save();

    res.json({
      message: 'Workflow executed successfully',
      executionTime: duration,
    });
  } catch (error) {
    next(error);
  }
};
