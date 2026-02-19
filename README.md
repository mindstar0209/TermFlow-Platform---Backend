# TermFlow Backend

  
Self-hosted terminal workflow management backend built with Node.js, Express, and MongoDB.

![enter image description here](https://olive-chemical-haddock-701.mypinata.cloud/ipfs/bafkreiax6lbg34e2dvewoywpna64l5i4nua3q2ssibxo6gqomcxpz7utoy)

<p align="center">

  <img src="https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Mongoose-880000?style=flat&logo=mongoose&logoColor=white" />
  <img src="https://img.shields.io/badge/JWT-000000?style=flat&logo=jsonwebtokens&logoColor=white" />
  <img src="https://img.shields.io/badge/Redis-DC382D?style=flat&logo=redis&logoColor=white" />


  <img src="https://img.shields.io/badge/Stripe-635BFF?style=flat&logo=stripe&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat&logo=github-actions&logoColor=white" />


  <img src="https://img.shields.io/badge/OpenAI-000000?style=flat&logo=openai&logoColor=white" />
  <img src="https://img.shields.io/badge/REST_API-02569B?style=flat" />
  <img src="https://img.shields.io/badge/Swagger-85EA2D?style=flat&logo=swagger&logoColor=black" />

</p>
  

## Project Structure

  

```
backend/
│
├── src/
│   ├── config/
│   │   ├── config.js
│   │   ├── database.js
│   │   └── logger.js              # Centralized logging (winston/pino)
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── workflow.controller.js
│   │   ├── schedule.controller.js
│   │   ├── analytics.controller.js
│   │   ├── subscription.controller.js
│   │   └── integration.controller.js
│   │
│   ├── services/                  # 🔥 Business logic layer (important)
│   │   ├── auth.service.js
│   │   ├── workflow.service.js
│   │   ├── schedule.service.js
│   │   ├── analytics.service.js
│   │   ├── subscription.service.js
│   │   └── integration.service.js
│   │
│   ├── models/
│   │   ├── user.model.js
│   │   ├── workflow.model.js
│   │   ├── schedule.model.js
│   │   ├── analytics.model.js
│   │   ├── subscription.model.js
│   │   └── integration.model.js
│   │
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   ├── error.middleware.js
│   │   ├── validate.middleware.js   # Request validation
│   │   └── rateLimit.middleware.js  # API protection
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── workflow.routes.js
│   │   ├── schedule.routes.js
│   │   ├── analytics.routes.js
│   │   ├── subscription.routes.js
│   │   └── integration.routes.js
│   │
│   ├── utils/
│   │   ├── jwt.js
│   │   ├── hash.js
│   │   ├── response.js
│   │   └── constants.js
│   │
│   ├── app.js                 # Express app config (middlewares, routes)
│   └── server.js              # Server bootstrap
│
├── tests/                     # Unit & integration tests
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

  

## Installation

  

### Prerequisites

  

- Node.js 16+

- MongoDB 4.4+ (local or cloud)

- npm or yarn

  

### Setup

  

1. Clone the repository

```bash

git  clone <https://github.com/Termflow/termflow-server>

cd  backend

```

  

2. Install dependencies

```bash

npm  install

```

  

3. Configure environment variables

```bash

cp  .env.example  .env

```

  

Edit `.env` and add your configuration:

  

```env

NODE_ENV=development

PORT=5000

MONGODB_URI=mongodb://localhost:27017/termflow

JWT_SECRET=your-super-secret-key-change-in-production

CLIENT_URL=http://localhost:3000

  

# Third-party services (optional)

STRIPE_SECRET_KEY=sk_...

STRIPE_PUBLISHABLE_KEY=pk_...

GITHUB_TOKEN=ghp_...

SLACK_BOT_TOKEN=xoxb_...

DISCORD_BOT_TOKEN=MTk4NjIyNDgzNDU4MTI4ODk2.Clwa7A...

FIGMA_TOKEN=figd_...

NOTION_TOKEN=secret_...

```

  

4. Start the server

  

**Development** (with auto-reload):

```bash

npm  run  dev

```

  

**Production**:

```bash

npm  start

```

  

Server will run on `http://localhost:5000`

  

## API Documentation

  

### Authentication

  

**Register**

```bash

POST  /api/auth/register

Content-Type:  application/json

  

{
	"name":  "John Doe",
	"email":  "john@example.com",
	"password":  "securePassword123"
}

  

# Response: 201

{
	"message":  "User registered successfully",
	"token":  "eyJhbGc...",
	"user":  {
	"_id":  "...",
	"name":  "John Doe",
	"email":  "john@example.com",
	"role":  "user"
}

}

```

  

**Login**

```bash

POST  /api/auth/login

Content-Type:  application/json

  

{
	"email":  "john@example.com",
	"password":  "securePassword123"
}

  

# Response: 200

{
	"message":  "Login successful",
	"token":  "eyJhbGc...",
	"user":  {  ...  }
}

```

  

**Get Profile**

```bash

GET  /api/auth/profile

Authorization:  Bearer <token>

```

  

**Update Profile**

```bash

PATCH  /api/auth/profile

Authorization:  Bearer <token>

Content-Type:  application/json

  

{
	"name":  "Jane Doe",
	"avatar":  "https://example.com/avatar.jpg"
}

```

  

### Workflows

  

**Create Workflow**

```bash

POST  /api/workflows

Authorization:  Bearer <token>

Content-Type:  application/json

  

{
"name":  "Deploy Pipeline",
"description":  "Automated deployment workflow",
"tasks": [
		{
		"id":  "task-1",
		"name":  "Run Tests",
		"type":  "script",
		"config":  {  "script":  "npm test"  },
		"order":  1
		},
		{
		"id":  "task-2",
		"name":  "Deploy",
		"type":  "api",
		"config":  {  "url":  "https://api.example.com/deploy"  },
		"order":  2
		}
],
"tags": ["deployment", "ci-cd"]
}

```

  

**Get All Workflows**

```bash

GET  /api/workflows?page=1&limit=10&status=active

Authorization:  Bearer <token>

```

  

**Get Single Workflow**

```bash

GET  /api/workflows/:id

Authorization:  Bearer <token>

```

  

**Update Workflow**

```bash

PATCH  /api/workflows/:id

Authorization:  Bearer <token>

Content-Type:  application/json

  

{
	"name":  "Updated Name",
	"status":  "inactive"
}

```

  

**Delete Workflow**

```bash

DELETE  /api/workflows/:id

Authorization:  Bearer <token>

```

  

**Execute Workflow**

```bash

POST  /api/workflows/:id/execute

Authorization:  Bearer <token>

```

  

### Schedules

  

**Create Schedule**

```bash

POST  /api/schedules

Authorization:  Bearer <token>

Content-Type:  application/json

  

{
	"name":  "Daily Backup",
	"workflowId":  "...",
	"cronExpression":  "0 2 * * *",
	"timezone":  "UTC"
}

```

  

**Get All Schedules**

```bash

GET  /api/schedules?page=1&limit=10&workflowId=...

Authorization:  Bearer <token>

```

  

**Get Single Schedule**

```bash

GET  /api/schedules/:id

Authorization:  Bearer <token>

```

  

**Update Schedule**

```bash

PATCH  /api/schedules/:id

Authorization:  Bearer <token>

Content-Type:  application/json

  

{

"cronExpression":  "0 3 * * *"

}

```

  

**Toggle Schedule**

```bash

PATCH  /api/schedules/:id/toggle

Authorization:  Bearer <token>

```

  

**Get Execution History**

```bash

GET  /api/schedules/:scheduleId/history?limit=20

Authorization:  Bearer <token>

```

  

**Delete Schedule**

```bash

DELETE  /api/schedules/:id

Authorization:  Bearer <token>

```

  

### Analytics

  

**Get Analytics**

```bash

GET  /api/analytics?workflowId=...&startDate=2024-01-01&endDate=2024-01-31&limit=100

Authorization:  Bearer <token>

```

  

**Get Stats**

```bash

GET  /api/analytics/stats/overview?workflowId=...&days=30

Authorization:  Bearer <token>

  

# Response

{
	"period":  {  "startDate":  "...",  "endDate":  "..."  },
	"executions":  42,
	"successCount":  40,
	"failureCount":  2,
	"successRate":  "95.24",
	"avgDuration":  "1250.50",
	"events":  {  ...  }
}

```

  

**Get Top Workflows**

```bash

GET  /api/analytics/workflows/top?limit=10

Authorization:  Bearer <token>

```

  

### Subscriptions

  

**Get Subscription**

```bash

GET  /api/subscriptions

Authorization:  Bearer <token>

```

  

**Create Subscription**

```bash

POST  /api/subscriptions

Authorization:  Bearer <token>

Content-Type:  application/json

  

{
	"plan":  "pro",
	"billingCycle":  "monthly"
}

```

  

**Upgrade Plan**

```bash

PATCH  /api/subscriptions/upgrade

Authorization:  Bearer <token>

Content-Type:  application/json

  

{
	"newPlan":  "enterprise"
}

```

  

**Check Plan Limits**

```bash

GET  /api/subscriptions/limits/check

Authorization:  Bearer <token>

```

  

**Cancel Subscription**

```bash

DELETE  /api/subscriptions/cancel

Authorization:  Bearer <token>

```

  

### Integrations

  

**Connect Integration**

```bash

POST  /api/integrations

Authorization:  Bearer <token>

Content-Type:  application/json

  

{
	"provider":  "github",
	"accessToken":  "ghp_...",
	"metadata":  {  "username":  "john"  }
}

```

  

**Get All Integrations**

```bash

GET  /api/integrations?isActive=true

Authorization:  Bearer <token>

```

  

**Get Single Integration**

```bash

GET  /api/integrations/:provider

Authorization:  Bearer <token>

```

  

**Toggle Integration**

```bash

PATCH  /api/integrations/:provider/toggle

Authorization:  Bearer <token>

```

  

**Test Integration**

```bash

POST  /api/integrations/:provider/test

Authorization:  Bearer <token>

```

  

**Disconnect Integration**

```bash

DELETE  /api/integrations/:provider

Authorization:  Bearer <token>

```

  

## Available Plans

  

### Free

- 5 workflows

- 10 schedules

- 2 integrations

- 30-day analytics retention

  

### Pro

- 50 workflows

- 100 schedules

- 10 integrations

- 365-day analytics retention

- API access

  

### Enterprise

- Unlimited workflows

- Unlimited schedules

- Unlimited integrations

- 999-day analytics retention

- API access

- Custom branding

  

## Cron Expression Examples

  

```

0 * * * * Every hour

0 0 * * * Daily at midnight

0 0 * * 0 Weekly on Sunday

0 0 1 * * Monthly on 1st

0 0 1 1 * Yearly on Jan 1

*/5 * * * * Every 5 minutes

0 9-17 * * * Every hour 9am-5pm

```

  

## Database Models

  

### User

-  `name` - Full name

-  `email` - Email address (unique)

-  `password` - Hashed password

-  `role` - user, admin, or team-lead

-  `subscription` - Reference to Subscription

-  `integrations` - Array of Integration references

-  `lastLogin` - Last login timestamp

-  `isActive` - Account status

  

### Workflow

-  `name` - Workflow name

-  `description` - Description

-  `userId` - Owner user ID

-  `tasks` - Array of task configurations

-  `status` - active, inactive, or archived

-  `isPublic` - Public visibility

-  `executions` - Execution stats

-  `tags` - Workflow tags

  

### Schedule

-  `name` - Schedule name

-  `workflowId` - Reference to Workflow

-  `userId` - Owner user ID

-  `cronExpression` - Cron schedule

-  `timezone` - Timezone

-  `isActive` - Active status

-  `executionHistory` - Array of past executions

  

### Analytics

-  `userId` - User ID

-  `workflowId` - Workflow ID (optional)

-  `scheduleId` - Schedule ID (optional)

-  `event` - Event type

-  `duration` - Execution duration

-  `status` - Status

-  `timestamp` - Event timestamp

  

### Subscription

-  `userId` - User ID

-  `plan` - free, pro, or enterprise

-  `status` - active, canceled, or expired

-  `stripeCustomerId` - Stripe customer ID

-  `stripeSubscriptionId` - Stripe subscription ID

-  `features` - Plan features

-  `billingCycle` - monthly or yearly

-  `currentPeriodStart` - Period start

-  `currentPeriodEnd` - Period end

  

### Integration

-  `userId` - User ID

-  `provider` - Service provider

-  `accessToken` - Auth token

-  `refreshToken` - Refresh token (optional)

-  `metadata` - Provider-specific data

-  `isActive` - Connection status

  

## Security Features

  

- Password hashing with bcryptjs

- JWT-based authentication

- Role-based access control

- Environment variable management

- CORS configuration

- Input validation

- Error handling middleware

  

## Error Handling

  

All endpoints return consistent error responses:

  

```json

{

"error": "Error message"

}

```

  

HTTP Status Codes:

-  `200` - OK

-  `201` - Created

-  `400` - Bad Request

-  `401` - Unauthorized

-  `403` - Forbidden

-  `404` - Not Found

-  `500` - Server Error

  

## Deployment

  

### Docker

  

```dockerfile

FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5000

CMD ["npm", "start"]

```

  

### Environment Setup

  

For production:

1. Use a strong JWT_SECRET

2. Set NODE_ENV=production

3. Configure MongoDB Atlas or similar

4. Use environment-specific credentials

5. Enable HTTPS

6. Configure CORS for frontend domain

7. Set up monitoring and logging

  

### Database Backups

  

MongoDB provides built-in backup solutions:

- Use MongoDB Atlas automated backups

- Or set up mongodump/mongorestore cron jobs

  

## Contributing

  

1. Create a feature branch

2. Make your changes

3. Test thoroughly

4. Submit a pull request

  

## License

  

MIT