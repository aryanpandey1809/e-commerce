# 🚀 QuickKart Deployment Guide

## Deploy to Production in 5 Minutes

### Step 1: MongoDB Atlas Setup
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Add your IP address to whitelist (or allow 0.0.0.0/0 for development)
4. Create database user
5. Get your connection string

### Step 2: Update Environment Variables
Replace in `server/.env.production`:
```
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_random_secure_secret_here
FRONTEND_URL=https://your-app.vercel.app
```

### Step 3: Deploy Backend to Render
1. Go to [Render](https://render.com)
2. Create new Web Service
3. Connect your GitHub repository
4. Set:
   - Build command: `npm install`
   - Start command: `npm start`
   - Environment variables from `.env.production`

### Step 4: Deploy Frontend to Vercel
1. Install Vercel CLI: `npm install -g vercel`
2. From client directory: `vercel --prod`
3. Or use Vercel dashboard to connect GitHub repo

### Step 5: Update API URLs
In production, update `client/src/api/api.js`:
```javascript
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-backend-render-url.onrender.com/api'
  : '/api';
```

## 🎯 Alternative: Single Vercel Deployment

For monorepo deployment to Vercel:

1. Create `vercel.json` in root:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server/server.js",
      "use": "@vercel/node"
    },
    {
      "src": "client/package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/server/server.js"
    },
    {
      "src": "/(.*)",
      "dest": "/client/$1"
    }
  ]
}
```

## 🔧 Post-Deployment Checklist

- [ ] Update MongoDB connection string
- [ ] Set strong JWT secret
- [ ] Configure payment gateway keys
- [ ] Test all API endpoints
- [ ] Verify user registration/login
- [ ] Test order placement flow
- [ ] Check admin dashboard access
- [ ] Monitor logs for errors

## 🚨 Important Notes

1. **Security**: Never commit `.env` files to git
2. **Performance**: Enable CDN for images
3. **Monitoring**: Set up error tracking (Sentry)
4. **Backup**: Regular database backups
5. **SSL**: Both platforms provide HTTPS automatically

## 💡 Pro Tips

- Use separate staging and production environments
- Implement proper logging
- Set up automated CI/CD
- Monitor performance metrics
- Plan for scaling (database indexing, caching)

Your QuickKart platform is ready for the world! 🌍