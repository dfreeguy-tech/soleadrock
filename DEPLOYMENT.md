# Solead Rock LOGISTICS - Deployment Guide

## 🚀 Deployment Options

### Option 1: Vercel + Railway (Recommended - Free Tier Available)

#### 1. Deploy Backend to Railway
1. Go to [Railway.app](https://railway.app) and sign up
2. Click "New Project" → "Deploy from GitHub repo"
3. Connect your GitHub repo (push your code first)
4. Set environment variables in Railway:
   - `JWT_SECRET`: Generate a secure random string
   - `MONGO_URI`: Railway provides MongoDB automatically, or use MongoDB Atlas
   - `PORT`: 5000 (default)
5. Deploy - Railway will give you a URL like `https://your-app.up.railway.app`

#### 2. Deploy Frontend to Vercel
1. Go to [Vercel.com](https://vercel.com) and sign up
2. Click "New Project" → "Import Git Repository"
3. Connect your GitHub repo
4. Set build settings:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add environment variable:
   - `VITE_API_BASE_URL`: Your Railway backend URL (e.g., `https://your-app.up.railway.app`)
6. Deploy

### Option 2: Netlify + Heroku

#### 1. Deploy Backend to Heroku
1. Go to [Heroku.com](https://heroku.com) and sign up
2. Install Heroku CLI
3. In backend folder:
   ```bash
   heroku create your-app-name
   heroku config:set JWT_SECRET=your-secret-key
   heroku config:set MONGO_URI=your-mongodb-atlas-uri
   git push heroku main
   ```

#### 2. Deploy Frontend to Netlify
1. Go to [Netlify.com](https://netlify.com) and sign up
2. Drag & drop the `frontend/dist` folder or connect GitHub
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variable: `VITE_API_BASE_URL=https://your-heroku-app.herokuapp.com`

### Option 3: Single Deployment on Render

1. Go to [Render.com](https://render.com) and sign up
2. Create a new "Web Service"
3. Connect your GitHub repo
4. Set build settings:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variables as above
6. For frontend, you can deploy separately or serve it from the backend

## 📝 Pre-Deployment Checklist

- [x] Updated API calls to use environment variables
- [x] Created `.env` files for both frontend and backend
- [x] Updated package.json scripts for production
- [ ] Set up MongoDB database (Atlas recommended for production)
- [ ] Generate secure JWT secret
- [ ] Test the build locally (optional)

## 🔧 Environment Variables

### Backend (.env)
```
JWT_SECRET=your-super-secret-jwt-key
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/solead-logistics
PORT=5000
```

### Frontend (.env)
```
VITE_API_BASE_URL=https://your-backend-url.com
```

## 🌐 Domain & SSL

- All platforms provide free SSL certificates
- Custom domains available on paid plans
- Vercel and Netlify offer free custom domains for personal projects

## 📊 Database Setup

For production, use MongoDB Atlas:
1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a free cluster
3. Create database user and whitelist IP
4. Get connection string and update `MONGO_URI`

## 🧪 Testing Your Deployment

1. Frontend loads at your deployment URL
2. Registration/Login works
3. Parcel tracking works
4. Dashboard pages load
5. API calls work (check browser dev tools)

## 💰 Cost Comparison

- **Railway + Vercel**: Free tier sufficient for small projects
- **Heroku + Netlify**: Free tier with limitations
- **Render**: Free tier available
- **MongoDB Atlas**: Free tier up to 512MB

Need help with any specific platform?