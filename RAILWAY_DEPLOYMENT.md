# Railway Deployment Guide

This guide covers how to deploy the backend to [Railway](https://railway.app) and link your Vite frontend to it.

## 1. Prepare Backend for Railway

The backend directory contains all necessary files. We'll create a `Procfile` for Railway, although Railway often detects Node.js projects automatically.

Ensure your `backend/package.json` has a `"start"` script:
```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

## 2. Deploying Backend to Railway

1. Push your entire repository to GitHub.
2. Log into Railway and create a **New Project**.
3. Choose **Deploy from GitHub repo**.
4. Select your repository.
5. In the **Root Directory** setting on Railway (Settings -> General -> Root Directory), type `/backend`. This tells Railway to deploy only the backend folder as this service.
6. Under **Variables**, add your environment variables:
   - `PORT`: (Usually provided automatically by Railway, but you can set it if needed)
   - `MONGODB_URI`: Your MongoDB connection string (e.g., from MongoDB Atlas or a Railway MongoDB plugin).
   - `JWT_SECRET`: A strong random string for your JWT tokens.

## 3. Setting Up MongoDB

You can either:
- Create a **MongoDB plugin** within your Railway project, copy the connection URL provided, and add it as the `MONGODB_URI` environment variable to your Node.js service.
- Or use **MongoDB Atlas** (cloud.mongodb.com), create a free cluster, and use its connection string. Make sure to allow network access from anywhere (`0.0.0.0/0`) since Railway IPs are dynamic.

## 4. Deploying Frontend

You can deploy the Vite frontend to Railway, Vercel, or Netlify.

### If deploying to Railway:
1. Create another service in the same project from your GitHub repo.
2. Do not change the Root Directory (leave it as `/`).
3. Under **Variables**, set:
   - `VITE_API_URL`: The public URL of your deployed backend service on Railway (e.g., `https://your-backend-app.up.railway.app/api`).
4. Railway should automatically detect Vite and run `npm run build`.

### If deploying to Vercel/Netlify:
1. Import the GitHub repo.
2. Set the Environment Variable `VITE_API_URL` to your Railway backend URL.
3. Deploy.

## 5. Done!

Your React frontend is now talking to your Node/Express backend deployed on Railway!
