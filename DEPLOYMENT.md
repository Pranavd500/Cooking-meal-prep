# 🚀 Deployment Guide

## Prerequisites

- GitHub account
- Vercel account (free tier is sufficient)
- Google Gemini API key

## Step 1: Prepare Your Repository

### Initialize Git (if not already done)
```bash
git init
git add .
git commit -m "feat: complete MealMind AI application"
```

### Push to GitHub
```bash
# Create a new repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/mealmind-ai.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel

### Option A: Vercel Dashboard (Recommended)

1. **Go to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Sign in with GitHub

2. **Import Project**
   - Click "Add New" → "Project"
   - Select your repository from the list
   - Click "Import"

3. **Configure Project**
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

4. **Add Environment Variables**
   Click "Environment Variables" and add:
   ```
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   NODE_ENV=production
   ```

5. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes for build to complete
   - Your app will be live at `https://your-project.vercel.app`

### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Select your account
# - Link to existing project? No
# - Project name? mealmind-ai
# - Directory? ./
# - Override settings? No

# Add environment variables
vercel env add GEMINI_API_KEY
# Paste your API key when prompted
# Select: Production, Preview, Development

# Deploy to production
vercel --prod
```

## Step 3: Verify Deployment

### Test the Application

1. **Visit your deployment URL**
   ```
   https://your-project.vercel.app
   ```

2. **Test the form**
   - Fill in all required fields
   - Click "Generate Meal Plan"
   - Verify meal plan is generated

3. **Test API endpoint**
   ```bash
   curl https://your-project.vercel.app/api/generate
   ```
   Should return health check response

### Check Logs

1. Go to Vercel Dashboard
2. Select your project
3. Click "Deployments"
4. Click on the latest deployment
5. View "Functions" logs to debug issues

## Step 4: Custom Domain (Optional)

1. **Go to Project Settings**
   - Domains tab
   - Add your custom domain

2. **Configure DNS**
   - Add CNAME record pointing to `cname.vercel-dns.com`
   - Or add A record pointing to Vercel's IP

3. **Wait for DNS propagation**
   - Usually takes 5-30 minutes
   - Can take up to 48 hours

## Step 5: Set Up Continuous Deployment

Vercel automatically sets up CI/CD:

- **Every push to `main`** → Production deployment
- **Every PR** → Preview deployment
- **Branch deployments** → Automatic preview URLs

### Disable Auto-Deployment (if needed)
```json
// vercel.json
{
  "git": {
    "deploymentEnabled": {
      "main": true,
      "develop": false
    }
  }
}
```

## Environment Variables Reference

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `GEMINI_API_KEY` | Yes | Google Gemini API key | `AIza...` |
| `NODE_ENV` | No | Node environment | `production` |

## Troubleshooting

### Build Fails

**Error: "Cannot find module '@google/generative-ai'"**
```bash
# Solution: Ensure dependencies are installed
npm install
git add package-lock.json
git commit -m "fix: update dependencies"
git push
```

**Error: "TypeScript compilation failed"**
```bash
# Solution: Check TypeScript locally
npm run build
# Fix errors, then push
```

### Runtime Errors

**Error: "GEMINI_API_KEY is not set"**
- Go to Vercel Dashboard → Project → Settings → Environment Variables
- Add `GEMINI_API_KEY` with your actual key
- Redeploy

**Error: "Rate limit exceeded"**
- Gemini free tier has rate limits
- Consider upgrading or implementing rate limiting

### Performance Issues

**Slow API responses**
- Gemini 1.5 Flash is the fastest model (already used)
- Consider caching common meal plans
- Implement request timeout handling

## Monitoring

### Vercel Analytics (Optional)

1. Go to Project Settings → Analytics
2. Enable Web Analytics
3. Monitor:
   - Page views
   - User engagement
   - Core Web Vitals

### Error Tracking

Consider integrating:
- Sentry for error tracking
- LogRocket for session replay
- PostHog for product analytics

## Scaling

### Free Tier Limits (Vercel)
- 100 GB bandwidth/month
- Unlimited deployments
- Unlimited team members
- 6,000 build minutes/month

### Upgrade to Pro ($20/month)
- 1 TB bandwidth
- Advanced analytics
- Custom deployment protection
- Priority support

## Security Checklist

- [ ] API key stored in environment variables ✅
- [ ] No secrets in code ✅
- [ ] Input validation enabled ✅
- [ ] Rate limiting configured (optional)
- [ ] HTTPS enforced (Vercel default) ✅
- [ ] Security headers configured (optional)

## Performance Checklist

- [ ] Images optimized ✅
- [ ] Code splitting enabled ✅
- [ ] Server-side rendering ✅
- [ ] Static generation where possible ✅
- [ ] API routes optimized ✅

## Post-Deployment Tasks

1. **Test all features**
   - Form submission
   - Meal generation
   - Grocery list
   - Copy/print functionality

2. **Monitor performance**
   - Check Vercel Analytics
   - Review function logs
   - Monitor API response times

3. **Share your project**
   - Add deployment URL to README
   - Share on social media
   - Submit for hackathon evaluation

## Support

- **Vercel Documentation**: https://vercel.com/docs
- **Next.js Documentation**: https://nextjs.org/docs
- **Gemini API Docs**: https://ai.google.dev/docs

## Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Project imported to Vercel
- [ ] Environment variables configured
- [ ] Deployment successful
- [ ] API endpoints tested
- [ ] Custom domain configured (optional)
- [ ] Analytics enabled (optional)
- [ ] Error tracking set up (optional)

---

**Your app is now live! 🎉**

Share your deployment URL and start helping users plan their meals!
