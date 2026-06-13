# ⚡ Quick Start Guide

Get MealMind AI running in 5 minutes!

## 1️⃣ Get Your Gemini API Key (2 minutes)

1. Visit https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key (starts with `AIza...`)

## 2️⃣ Set Up Project (1 minute)

```bash
# Create .env.local file
cp .env.example .env.local

# Edit .env.local and paste your API key
# GEMINI_API_KEY=AIza_your_actual_key_here
```

## 3️⃣ Install & Run (2 minutes)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## 4️⃣ Test It! (1 minute)

1. Open http://localhost:3000
2. Fill in the form:
   - Diet: **Vegetarian**
   - Budget: **₹500**
   - Cooking Time: **30 min**
   - People: **2**
3. Click **"Generate Meal Plan"**
4. See your personalized meal plan! 🎉

---

## 🧪 Run Tests

```bash
npm test:ci
```

Expected output:
```
✓ 36 tests passed
```

## 🏗️ Build for Production

```bash
npm run build
```

Expected output:
```
✓ Compiled successfully
```

## 🚀 Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Add your API key when prompted
vercel env add GEMINI_API_KEY

# Deploy to production
vercel --prod
```

---

## 🆘 Troubleshooting

### Issue: "GEMINI_API_KEY is not set"
**Solution:** Make sure `.env.local` exists and contains your API key

### Issue: "Cannot find module"
**Solution:** Run `npm install` again

### Issue: "Port 3000 is already in use"
**Solution:** Run on different port: `npm run dev -- -p 3001`

### Issue: Tests failing
**Solution:** Run `npm install` and try again

---

## 📖 Next Steps

- Read [README.md](./README.md) for full documentation
- Check [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment guide
- Review [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) for architecture details

---

**Need help?** Open an issue or check the documentation!

🎉 **You're all set! Start building amazing meal plans!**
