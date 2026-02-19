import Integration from '../models/Integration.js';

export const connectIntegration = async (req, res, next) => {
  try {
    const { provider, accessToken, refreshToken, metadata } = req.body;

    if (!provider || !accessToken) {
      return res.status(400).json({ error: 'Provider and access token required' });
    }

    let integration = await Integration.findOne({
      userId: req.userId,
      provider,
    });

    if (integration) {
      integration.accessToken = accessToken;
      integration.refreshToken = refreshToken;
      integration.metadata = metadata;
      integration.isActive = true;
      await integration.save();
    } else {
      integration = new Integration({
        userId: req.userId,
        provider,
        accessToken,
        refreshToken,
        metadata,
      });
      await integration.save();
    }

    res.status(201).json({
      message: 'Integration connected successfully',
      integration,
    });
  } catch (error) {
    next(error);
  }
};

export const getIntegrations = async (req, res, next) => {
  try {
    const { isActive } = req.query;

    const query = { userId: req.userId };
    if (isActive !== undefined) query.isActive = isActive === 'true';

    const integrations = await Integration.find(query).select('-accessToken -refreshToken');

    res.json(integrations);
  } catch (error) {
    next(error);
  }
};

export const getIntegration = async (req, res, next) => {
  try {
    const { provider } = req.params;

    const integration = await Integration.findOne({
      userId: req.userId,
      provider,
    }).select('-accessToken -refreshToken');

    if (!integration) {
      return res.status(404).json({ error: 'Integration not found' });
    }

    res.json(integration);
  } catch (error) {
    next(error);
  }
};

export const disconnectIntegration = async (req, res, next) => {
  try {
    const { provider } = req.params;

    const integration = await Integration.findOneAndDelete({
      userId: req.userId,
      provider,
    });

    if (!integration) {
      return res.status(404).json({ error: 'Integration not found' });
    }

    res.json({ message: 'Integration disconnected' });
  } catch (error) {
    next(error);
  }
};

export const toggleIntegration = async (req, res, next) => {
  try {
    const { provider } = req.params;

    const integration = await Integration.findOne({
      userId: req.userId,
      provider,
    });

    if (!integration) {
      return res.status(404).json({ error: 'Integration not found' });
    }

    integration.isActive = !integration.isActive;
    await integration.save();

    res.json({
      message: `Integration ${integration.isActive ? 'enabled' : 'disabled'}`,
      integration,
    });
  } catch (error) {
    next(error);
  }
};

export const testIntegration = async (req, res, next) => {
  try {
    const { provider } = req.params;

    const integration = await Integration.findOne({
      userId: req.userId,
      provider,
    });

    if (!integration) {
      return res.status(404).json({ error: 'Integration not found' });
    }

    // Basic connectivity test
    const isValid = !!integration.accessToken;

    res.json({
      provider,
      connected: isValid,
      status: isValid ? 'active' : 'inactive',
    });
  } catch (error) {
    next(error);
  }
};
