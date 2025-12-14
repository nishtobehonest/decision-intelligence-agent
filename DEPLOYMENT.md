# Deployment Guide

This guide will help you deploy the Decision Intelligence Agent to GitHub Pages.

## Prerequisites

- A GitHub account
- Git installed on your machine
- Node.js and npm installed

## Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name it `decision-intelligence-agent` (or your preferred name)
5. Choose Public or Private
6. **Do NOT** initialize with README, .gitignore, or license (we already have these)
7. Click "Create repository"

## Step 2: Push to GitHub

Run these commands in your terminal (replace `YOUR_USERNAME` with your GitHub username):

```bash
cd /Users/nish/Technical/decision-intelligence-agent

# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/decision-intelligence-agent.git

# Push to GitHub
git push -u origin main
```

If you're using SSH instead of HTTPS:

```bash
git remote add origin git@github.com:YOUR_USERNAME/decision-intelligence-agent.git
git push -u origin main
```

## Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings** (top menu)
3. Scroll down to **Pages** in the left sidebar
4. Under **Source**, select:
   - **Branch**: `main`
   - **Folder**: `/ (root)`
5. Click **Save**

## Step 4: Enable GitHub Actions

1. Still in **Settings**, go to **Actions** → **General**
2. Under **Workflow permissions**, select:
   - **Read and write permissions**
   - ✅ **Allow GitHub Actions to create and approve pull requests**
3. Click **Save**

## Step 5: Automatic Deployment

The repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that will automatically:
- Build the app when you push to `main`
- Deploy to GitHub Pages

After you push your code, the workflow will run automatically. You can check the status:
1. Go to the **Actions** tab in your repository
2. You'll see the deployment workflow running
3. Once it completes, your app will be live at:
   `https://YOUR_USERNAME.github.io/decision-intelligence-agent/`

## Manual Deployment (Alternative)

If you prefer to deploy manually:

```bash
# Build the app
npm run build

# The dist folder contains the built files
# You can push the dist folder to a gh-pages branch
```

## Updating the Base Path

If your repository name is different from `decision-intelligence-agent`, update the `base` path in `vite.config.js`:

```javascript
base: process.env.NODE_ENV === 'production' ? '/YOUR_REPO_NAME/' : '/',
```

## Troubleshooting

### Build fails
- Check that all dependencies are installed: `npm install`
- Verify Node.js version (should be 18+)

### Pages not loading
- Wait a few minutes after deployment
- Check the Actions tab for errors
- Verify the base path in `vite.config.js` matches your repo name

### 404 errors
- Ensure the base path in `vite.config.js` is correct
- Clear browser cache
- Check that GitHub Pages is enabled in repository settings

## Custom Domain (Optional)

To use a custom domain:
1. Add a `CNAME` file in the `public` folder with your domain
2. Configure DNS settings as per GitHub Pages documentation
3. Update the domain in repository Settings → Pages

