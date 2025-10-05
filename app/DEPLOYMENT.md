# Deploying to Render

This guide will help you deploy your Next.js frontend application to Render.

## Prerequisites

1. A [Render account](https://render.com/) (free tier available)
2. Your code pushed to a Git repository (GitHub, GitLab, or Bitbucket)
3. MongoDB connection string (MongoDB Atlas recommended)

## Deployment Steps

### Option 1: Using Render Dashboard (Recommended for First Time)

1. **Push your code to GitHub/GitLab**
   ```bash
   git add .
   git commit -m "Prepare for Render deployment"
   git push origin main
   ```

2. **Create a New Web Service on Render**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "Web Service"
   - Connect your Git repository
   - Select your repository and branch

3. **Configure the Web Service**
   - **Name**: `traffic-monitoring-frontend` (or your preferred name)
   - **Region**: Choose closest to your users
   - **Branch**: `main` (or your deployment branch)
   - **Root Directory**: `app`
   - **Runtime**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start`
   - **Plan**: Free (or choose paid plan for better performance)

4. **Set Environment Variables**
   - Click "Advanced" → "Add Environment Variable"
   - Add the following:
     - `NODE_ENV` = `production`
     - `MONGODB_URI` = `your_mongodb_connection_string`

5. **Deploy**
   - Click "Create Web Service"
   - Render will automatically build and deploy your app
   - You'll get a URL like: `https://your-app-name.onrender.com`

### Option 2: Using render.yaml (Infrastructure as Code)

A `render.yaml` file has been created in your app directory.

1. **Push your code with render.yaml**
   ```bash
   git add app/render.yaml app/package.json
   git commit -m "Add Render configuration"
   git push origin main
   ```

2. **Create Blueprint on Render**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "Blueprint"
   - Connect your repository
   - Render will detect the `render.yaml` and configure automatically

3. **Add Environment Variables**
   - Before deploying, add your `MONGODB_URI` in the dashboard
   - Go to the service → "Environment" → Add `MONGODB_URI`

## Important Notes

### MongoDB Connection (Optional)

Your app can work with or without MongoDB:

- **With MongoDB**: Connect to a real database for production data
- **Without MongoDB**: The app automatically uses mock data for demo/testing

To connect MongoDB:

1. **MongoDB Atlas (Recommended)**
   - Create free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a cluster (free tier available)
   - Click "Connect" → "Connect your application"
   - Copy connection string
   - Replace `<password>` with your database password
   - Format: `mongodb+srv://username:password@cluster.mongodb.net/traffic_monitoring?retryWrites=true&w=majority`

2. **Whitelist IPs**
   - In MongoDB Atlas, go to "Network Access"
   - Add IP: `0.0.0.0/0` (allows all IPs - Render uses dynamic IPs)

### Build Configuration

- The build script has been updated to work with Render (removed `--turbopack`)
- Development still uses `--turbopack` for faster builds
- Production builds use standard Next.js build process

### Free Tier Limitations

Render's free tier:
- Apps spin down after 15 minutes of inactivity
- First request after spin-down takes ~30 seconds
- 750 hours/month free
- Upgrade to paid plan ($7/month) for always-on service

## Connecting Backend

If you have a backend service, make sure to:
1. Deploy your backend separately (e.g., the Python backend in `/backend`)
2. Update your frontend API endpoints to point to the deployed backend URL
3. Add CORS configuration on backend to allow requests from frontend domain

## Troubleshooting

### Build Fails
- Check build logs in Render dashboard
- Ensure all dependencies are in `package.json`
- Verify Node version compatibility

### Runtime Errors
- Check runtime logs in Render dashboard
- Verify all environment variables are set correctly
- Check MongoDB connection string format

### Connection Issues
- Verify MongoDB Atlas allows connections from all IPs
- Check if MongoDB URI is correctly set in environment variables
- Ensure database name in connection string is correct

## Monitoring

- View logs: Render Dashboard → Your Service → Logs
- Monitor performance: Render Dashboard → Your Service → Metrics
- Set up alerts: Render Dashboard → Your Service → Settings

## Custom Domain (Optional)

To use your own domain:
1. Go to Service Settings → Custom Domains
2. Add your domain
3. Update DNS records at your domain registrar
4. Render provides automatic HTTPS via Let's Encrypt

## Useful Commands

```bash
# Test production build locally
npm run build
npm run start

# View build output
ls -la .next/

# Check environment variables locally
node -e "console.log(process.env.MONGODB_URI)"
```

## Next Steps

After deployment:
1. Test all features on the live URL
2. Set up continuous deployment (auto-deploy on git push)
3. Monitor logs for errors
4. Consider upgrading to paid plan for production use
5. Set up custom domain if needed

## Support

- [Render Documentation](https://render.com/docs)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)

