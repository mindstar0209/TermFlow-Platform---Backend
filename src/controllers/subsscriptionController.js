import Subscription from '../models/Subscription.js';
import User from '../models/User.js';
import { PLANS, config } from '../config/config.js';

export const getSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findOne({ userId: req.userId });

    if (!subscription) {
      return res.status(404).json({ error: 'No subscription found' });
    }

    res.json(subscription);
  } catch (error) {
    next(error);
  }
};

export const createSubscription = async (req, res, next) => {
  try {
    const { plan, billingCycle } = req.body;

    if (!PLANS[plan]) {
      return res.status(400).json({ error: 'Invalid plan' });
    }

    const planDetails = PLANS[plan];

    const subscription = new Subscription({
      userId: req.userId,
      plan,
      billingCycle,
      features: {
        maxWorkflows: planDetails.workflows,
        maxSchedules: planDetails.schedules,
        maxIntegrations: planDetails.integrations,
        analyticsRetention: planDetails.analyticsRetention,
        apiAccess: plan !== 'free',
        customBranding: plan === 'enterprise',
      },
      currentPeriodStart: new Date(),
      currentPeriodEnd: new Date(Date.now() + (billingCycle === 'yearly' ? 31536000000 : 2592000000)),
    });

    await subscription.save();

    const user = await User.findByIdAndUpdate(
      req.userId,
      { subscription: subscription._id },
      { new: true }
    );

    res.status(201).json(subscription);
  } catch (error) {
    next(error);
  }
};

export const upgradePlan = async (req, res, next) => {
  try {
    const { newPlan } = req.body;

    if (!PLANS[newPlan]) {
      return res.status(400).json({ error: 'Invalid plan' });
    }

    const subscription = await Subscription.findOne({ userId: req.userId });

    if (!subscription) {
      return res.status(404).json({ error: 'No subscription found' });
    }

    const planDetails = PLANS[newPlan];

    subscription.plan = newPlan;
    subscription.features = {
      maxWorkflows: planDetails.workflows,
      maxSchedules: planDetails.schedules,
      maxIntegrations: planDetails.integrations,
      analyticsRetention: planDetails.analyticsRetention,
      apiAccess: newPlan !== 'free',
      customBranding: newPlan === 'enterprise',
    };

    await subscription.save();

    res.json({
      message: 'Plan upgraded successfully',
      subscription,
    });
  } catch (error) {
    next(error);
  }
};

export const cancelSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findOne({ userId: req.userId });

    if (!subscription) {
      return res.status(404).json({ error: 'No subscription found' });
    }

    subscription.status = 'canceled';
    subscription.canceledAt = new Date();
    await subscription.save();

    res.json({
      message: 'Subscription canceled',
      subscription,
    });
  } catch (error) {
    next(error);
  }
};

export const checkPlanLimits = async (req, res, next) => {
  try {
    const subscription = await Subscription.findOne({ userId: req.userId });

    if (!subscription) {
      return res.json({ free: true });
    }

    res.json(subscription.features);
  } catch (error) {
    next(error);
  }
};
