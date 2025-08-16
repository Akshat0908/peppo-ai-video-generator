# 🚀 Quick Deployment Guide

## Immediate Steps (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Get API Key
- Visit [fal.ai](https://fal.ai/) 
- Sign up for free account
- Get your API key

### 3. Create Environment File
```bash
cp env.example .env.local
# Edit .env.local and add: FAL_API_KEY=your_key_here
```

### 4. Test Locally
```bash
npm run dev
# Open http://localhost:3000
```

### 5. Deploy to Vercel
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repo
4. Add environment variable: `FAL_API_KEY`
5. Deploy!

## Alternative APIs

If you want true video generation (not just images):

### Pika Labs (Recommended)
- Visit [pika.art](https://pika.art)
- Get free API key
- Add to `.env.local`: `PIKA_LABS_API_KEY=your_key`

### Stability AI
- Visit [stability.ai](https://stability.ai)
- Get API key
- Add to `.env.local`: `STABILITY_AI_API_KEY=your_key`

## Demo Mode

The app works without API keys using demo videos. Perfect for testing deployment! 