# 🚀 Netlify Deployment Guide

## Quick Deploy to Netlify

Your Article Search Engine is ready for deployment! Here are the steps:

## Method 1: Deploy via Netlify UI (Recommended)

### Step 1: Push to GitHub
```bash
git add .
git commit -m "Ready for Netlify deployment"
git push origin main
```

### Step 2: Deploy on Netlify
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your GitHub account
4. Select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
6. Click "Deploy site"

## Method 2: Deploy via Netlify CLI

### Step 1: Install Netlify CLI
```bash
npm install -g netlify-cli
```

### Step 2: Build and Deploy
```bash
# Build the project
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=build
```

## Method 3: Manual Upload

### Step 1: Build the Project
```bash
npm run build
```

### Step 2: Upload to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the `build` folder
3. Your site will be live instantly!

## Configuration Files

The project includes these deployment files:

### `netlify.toml`
- Build configuration
- Redirects for React Router
- Security headers
- Caching rules

### `public/_redirects`
- SPA routing support
- All routes redirect to index.html

### `package.json`
- Added `homepage: "."` for correct asset paths
- Added deployment scripts

## Environment Variables (Optional)

You can add these to your Netlify environment:

```bash
REACT_APP_SITE_NAME=Article Search
REACT_APP_API_URL=https://api.duckduckgo.com/
```

## Custom Domain Setup

1. Go to your Netlify dashboard
2. Navigate to "Domain settings"
3. Add your custom domain
4. Configure DNS settings as instructed

## Performance Optimizations

The deployment includes:
- ✅ Static asset caching (1 year)
- ✅ Gzip compression
- ✅ Security headers
- ✅ HTTPS enforcement
- ✅ CDN distribution

## Troubleshooting

### Build Fails
- Check Node.js version (18+ recommended)
- Ensure all dependencies are installed
- Check for TypeScript errors

### Assets Not Loading
- Verify `homepage: "."` in package.json
- Check `public/_redirects` file
- Ensure build completed successfully

### Routing Issues
- Verify `netlify.toml` redirects
- Check `public/_redirects` file
- Test with `npm run build` locally

## Support

If you encounter issues:
1. Check the build logs in Netlify
2. Test locally with `npm run build`
3. Verify all files are committed to Git

Your Article Search Engine will be live in minutes! 🎉 