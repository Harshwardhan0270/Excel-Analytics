# 🚀 Deployment Guide: Vercel + Railway

This guide will help you deploy your Excel Analytics Platform using **Vercel** for the frontend and **Railway** for the backend.

## 📋 Prerequisites

- GitHub account with your repository
- Vercel account (free tier available)
- Railway account (free tier available)
- MongoDB Atlas account (for production database)

## 🚂 Step 1: Deploy Backend to Railway

### 1.1 Create Railway Account
1. Go to [Railway.app](https://railway.app)
2. Sign up with your GitHub account
3. Connect your GitHub repository

### 1.2 Deploy Backend
1. Click "New Project" in Railway dashboard
2. Select "Deploy from GitHub repo"
3. Choose your `Excel-Analytics` repository
4. Railway will auto-detect the Node.js backend

### 1.3 Configure Environment Variables
In Railway dashboard, go to your project → Variables tab and add:

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/excel-analytics
JWT_SECRET=your_super_secure_jwt_secret_for_production
JWT_EXPIRE=30d
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads
CLIENT_URL=https://your-vercel-app.vercel.app
```

### 1.4 Set Root Directory
1. Go to Settings → General
2. Set "Root Directory" to `backend`
3. Railway will automatically use the start command from package.json

### 1.5 Get Railway URL
After deployment, Railway will provide a URL like:
`https://your-app-name.up.railway.app`

## ⚡ Step 2: Deploy Frontend to Vercel

### 2.1 Create Vercel Account
1. Go to [Vercel.com](https://vercel.com)
2. Sign up with your GitHub account
3. Import your repository

### 2.2 Configure Project Settings
1. Click "Import" next to your repository
2. Set these configurations:
   - **Framework Preset**: Create React App
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

### 2.3 Environment Variables
In Vercel dashboard, go to Settings → Environment Variables:

```env
REACT_APP_API_URL=https://your-railway-app.up.railway.app/api
```

### 2.4 Deploy
1. Click "Deploy"
2. Vercel will build and deploy your frontend
3. You'll get a URL like: `https://your-app.vercel.app`

## 🔧 Step 3: Update CORS Settings

After getting your Vercel URL, update the backend CORS settings:

1. In Railway dashboard, update the `CLIENT_URL` environment variable:
   ```env
   CLIENT_URL=https://your-vercel-app.vercel.app
   ```

2. The backend server.js already handles CORS with this variable.

## 📊 Step 4: Set Up MongoDB Atlas (Production Database)

### 4.1 Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist IP addresses (0.0.0.0/0 for Railway)

### 4.2 Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. Update `MONGODB_URI` in Railway with this string

## 🎯 Step 5: Final Configuration

### 5.1 Update Railway Environment
Make sure all environment variables are set in Railway:
- ✅ NODE_ENV=production
- ✅ MONGODB_URI (Atlas connection string)
- ✅ JWT_SECRET (strong secret)
- ✅ CLIENT_URL (Vercel URL)

### 5.2 Update Vercel Environment
Make sure Vercel has:
- ✅ REACT_APP_API_URL (Railway backend URL)

### 5.3 Test Deployment
1. Visit your Vercel URL
2. Test user registration/login
3. Test file upload functionality
4. Test chart generation

## 🔄 Automatic Deployments

Both platforms support automatic deployments:

- **Railway**: Automatically deploys when you push to main branch
- **Vercel**: Automatically deploys when you push to main branch

## 📱 Custom Domains (Optional)

### Vercel Custom Domain
1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed

### Railway Custom Domain
1. Go to Project Settings → Networking
2. Add custom domain
3. Configure DNS records

## 🐛 Troubleshooting

### Common Issues:

1. **CORS Errors**: Make sure CLIENT_URL in Railway matches your Vercel URL
2. **Database Connection**: Verify MongoDB Atlas connection string and IP whitelist
3. **Build Failures**: Check build logs in both platforms
4. **Environment Variables**: Ensure all required variables are set

### Useful Commands:

```bash
# Check Railway logs
railway logs

# Redeploy Railway
railway up

# Check Vercel deployment
vercel --prod
```

## 🎉 Success!

Your Excel Analytics Platform should now be live:
- **Frontend**: https://your-app.vercel.app
- **Backend**: https://your-app.up.railway.app
- **Database**: MongoDB Atlas

## 📈 Monitoring

- **Railway**: Built-in metrics and logs
- **Vercel**: Analytics and performance monitoring
- **MongoDB Atlas**: Database monitoring and alerts

---

🚀 **Your full-stack application is now deployed and ready for users!**