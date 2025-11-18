# Deployment Guide for Flux LoRA Generator

This guide provides detailed, step-by-step instructions for deploying your Flux LoRA Generator to Vercel.

## Prerequisites Checklist

Before deploying, ensure you have:

- ✅ A completed Next.js application (all files in place)
- ✅ A GitHub account
- ✅ A Vercel account (free tier is sufficient)
- ✅ Your fal.ai API key from [fal.ai/dashboard/keys](https://fal.ai/dashboard/keys)
- ✅ Git installed on your computer

## Step-by-Step Deployment

### Part 1: Prepare Your Code for GitHub

#### 1.1 Initialize Git Repository (if not already done)

Open your terminal in the project directory:

```bash
# Initialize git repository
git init

# Add all files to staging
git add .

# Create your first commit
git commit -m "Initial commit - Flux LoRA Generator"
```

#### 1.2 Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click the "+" icon in the top right
3. Select "New repository"
4. Fill in the details:
   - **Repository name**: `flux-lora-generator` (or your preferred name)
   - **Description**: "AI image generator using fal.ai Flux LoRA API"
   - **Visibility**: Public or Private (your choice)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

#### 1.3 Push Code to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add GitHub as remote origin (replace with YOUR repository URL)
git remote add origin https://github.com/YOUR_USERNAME/flux-lora-generator.git

# Rename branch to main (if needed)
git branch -M main

# Push your code
git push -u origin main
```

**Verify**: Refresh your GitHub repository page. You should see all your files!

### Part 2: Deploy to Vercel

#### 2.1 Sign Up / Login to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" (or "Login" if you have an account)
3. Choose "Continue with GitHub"
4. Authorize Vercel to access your GitHub account

#### 2.2 Import Your Project

1. From Vercel dashboard, click "Add New..."
2. Select "Project"
3. You'll see a list of your GitHub repositories
4. Find `flux-lora-generator` and click "Import"

#### 2.3 Configure Project Settings

Vercel will show configuration options:

**Framework Preset**: 
- Should auto-detect "Next.js" ✅

**Root Directory**: 
- Leave as "./" (default)

**Build Command**: 
- Leave as "next build" (default)

**Output Directory**: 
- Leave as ".next" (default)

**Install Command**: 
- Leave as "npm install" (default)

#### 2.4 Add Environment Variables

This is the **most important step**!

1. Expand the "Environment Variables" section
2. Click "Add"
3. Fill in:
   - **Name**: `FAL_KEY`
   - **Value**: Your actual fal.ai API key (paste it here)
   - **Environments**: Check all three boxes:
     - ✅ Production
     - ✅ Preview
     - ✅ Development

4. Click "Add" to confirm

**⚠️ Critical**: Without this step, your app will not work!

#### 2.5 Deploy

1. Click the "Deploy" button
2. Watch the deployment process:
   - Installing dependencies
   - Building application
   - Deploying to Vercel's edge network
3. Wait for completion (usually 1-3 minutes)

#### 2.6 Success! 🎉

Once deployment completes:

1. You'll see a success screen with confetti 🎊
2. Your live URL will be displayed: `https://your-project.vercel.app`
3. Click "Visit" to see your live application!

### Part 3: Test Your Deployed Application

#### 3.1 Basic Functionality Test

1. Open your Vercel URL
2. Enter a simple prompt: "A cute cat wearing sunglasses"
3. Click "Generate Image"
4. Wait for the image to generate
5. Verify the image displays correctly
6. Test the download button

#### 3.2 Advanced Features Test

1. **Test LoRA**: Add a LoRA model and adjust scale
2. **Test sizes**: Try different image sizes
3. **Test safety checker**: Toggle on/off
4. **Mobile test**: Open on your phone to verify responsive design

### Part 4: Custom Domain (Optional)

#### 4.1 Add a Custom Domain

If you have a domain name:

1. In Vercel dashboard, go to your project
2. Click "Settings" tab
3. Click "Domains" in sidebar
4. Enter your domain (e.g., `myapp.com`)
5. Follow Vercel's instructions to:
   - Add DNS records at your domain registrar
   - Verify domain ownership
   - Enable automatic HTTPS

#### 4.2 Update Domain

Changes may take a few minutes to propagate. Vercel will:
- Automatically provision SSL certificate
- Configure CDN
- Set up automatic redirects

### Part 5: Continuous Deployment

#### 5.1 Automatic Deployments

Now that you're connected, **every push to GitHub automatically deploys**:

```bash
# Make changes to your code
# Then commit and push:
git add .
git commit -m "Update: improved UI"
git push
```

Vercel will:
1. Detect the push
2. Automatically build
3. Deploy to production
4. Send you a notification

#### 5.2 Preview Deployments

For branches other than `main`:

```bash
# Create a new branch
git checkout -b feature/new-feature

# Make changes, commit, and push
git add .
git commit -m "Add new feature"
git push -u origin feature/new-feature
```

Vercel creates a **preview deployment** with a unique URL:
- Test changes before merging
- Share with others for feedback
- Automatically deleted after merge

### Part 6: Managing Your Deployment

#### 6.1 View Deployment Logs

If something goes wrong:

1. Go to Vercel dashboard
2. Select your project
3. Click on the failed deployment
4. View "Build Logs" or "Function Logs"
5. Find error messages and fix issues

#### 6.2 Update Environment Variables

To change your API key or add new variables:

1. Go to project settings
2. Click "Environment Variables"
3. Edit existing or add new variables
4. Redeploy to apply changes

#### 6.3 Rollback Deployment

If a deployment breaks something:

1. Go to "Deployments" tab
2. Find a previous working deployment
3. Click "..." menu
4. Select "Promote to Production"

### Part 7: Performance Optimization

#### 7.1 Monitor Performance

Vercel provides analytics:

1. Go to "Analytics" tab
2. View metrics:
   - Page load times
   - Core Web Vitals
   - Geographic distribution
   - Traffic volume

#### 7.2 Speed Insights

Enable Speed Insights for detailed metrics:

1. Go to project settings
2. Enable "Speed Insights"
3. View real-time performance data

### Part 8: Common Issues and Solutions

#### Issue 1: "FAL_KEY is not configured"

**Solution**:
- Check environment variables in Vercel
- Ensure variable name is exactly `FAL_KEY`
- Redeploy after adding variables

#### Issue 2: Build Fails

**Solution**:
- Check build logs for specific errors
- Ensure `package.json` has all dependencies
- Verify TypeScript types are correct

#### Issue 3: Images Not Loading

**Solution**:
- Check `next.config.js` has `fal.media` in domains
- Verify API key is valid
- Check browser console for CORS errors

#### Issue 4: Slow Performance

**Solution**:
- Enable Vercel's Edge Functions
- Optimize images
- Use caching strategies

### Part 9: Cost Considerations

#### Vercel Costs

**Free Tier Includes**:
- 100 GB bandwidth per month
- Unlimited deployments
- Automatic HTTPS
- Preview deployments

**Paid Plans** (if you exceed free tier):
- Pro: $20/month
- More bandwidth and features

#### fal.ai Costs

Check [fal.ai pricing](https://fal.ai/pricing) for API costs:
- Each image generation counts toward your quota
- Monitor usage in fal.ai dashboard

### Part 10: Maintenance and Updates

#### 10.1 Keep Dependencies Updated

Regularly update packages:

```bash
# Check for updates
npm outdated

# Update all packages
npm update

# Or update specific package
npm install @fal-ai/serverless-client@latest
```

#### 10.2 Security Updates

- Enable Dependabot on GitHub
- Review security alerts
- Apply patches promptly

#### 10.3 Backup Your Work

- GitHub serves as your backup
- Consider exporting Vercel settings
- Document any custom configurations

## Quick Reference Commands

```bash
# Local development
npm run dev

# Build for production
npm run build

# Start production server locally
npm start

# Deploy to Vercel (via CLI)
vercel

# Deploy to production
vercel --prod

# View logs
vercel logs
```

## Additional Resources

- **Vercel Documentation**: [vercel.com/docs](https://vercel.com/docs)
- **Next.js Deployment**: [nextjs.org/docs/deployment](https://nextjs.org/docs/deployment)
- **fal.ai Docs**: [fal.ai/docs](https://fal.ai/docs)

## Support

If you encounter issues:

1. Check deployment logs in Vercel dashboard
2. Review this guide's troubleshooting section
3. Consult Vercel support at [vercel.com/support](https://vercel.com/support)

---

**Congratulations!** You've successfully deployed your Flux LoRA Generator to Vercel! 🚀

