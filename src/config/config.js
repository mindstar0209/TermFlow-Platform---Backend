export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/termflow',
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
  jwtExpire: process.env.JWT_EXPIRE || '7d',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
  
  // Stripe Configuration
  stripeSecretKey: process.env.STRIPE_SECRET_KEY,
  stripePublishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
  
  // Integration Keys
  githubToken: process.env.GITHUB_TOKEN,
  slackBotToken: process.env.SLACK_BOT_TOKEN,
  discordBotToken: process.env.DISCORD_BOT_TOKEN,
  figmaToken: process.env.FIGMA_TOKEN,
  notionToken: process.env.NOTION_TOKEN,
};

export const PLANS = {
  free: {
    name: 'Free',
    price: 0,
    workflows: 5,
    schedules: 10,
    integrations: 2,
    analyticsRetention: 30,
  },
  pro: {
    name: 'Pro',
    price: 29,
    workflows: 50,
    schedules: 100,
    integrations: 10,
    analyticsRetention: 365,
  },
  enterprise: {
    name: 'Enterprise',
    price: 99,
    workflows: 999,
    schedules: 999,
    integrations: 999,
    analyticsRetention: 999,
  },
};
