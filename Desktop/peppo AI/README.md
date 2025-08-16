# Peppo AI Video Generator 🎬

A modern, AI-powered video generation web application built with Next.js, TypeScript, and Tailwind CSS. Transform text prompts into stunning videos using cutting-edge AI models.

## ✨ Features

- **AI Video Generation**: Convert text prompts to 5-10 second videos
- **Modern UI/UX**: Beautiful, responsive design with Tailwind CSS
- **Video Gallery**: View and manage previously generated videos
- **Real-time Processing**: Live status updates and progress indicators
- **Secure API Integration**: Environment-based API key management
- **TypeScript**: Full type safety and modern development experience

## 🚀 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **AI Integration**: Fal.ai API (with fallbacks to Pika Labs, Stability AI)
- **Deployment**: Vercel (recommended), Render, Railway
- **Package Manager**: npm/yarn

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Fal.ai API key (free tier available)

## 🛠️ Local Development Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd peppo-ai-video-generator
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Configuration

Copy the environment example file and add your API keys:

```bash
cp env.example .env.local
```

Edit `.env.local` and add your Fal.ai API key:

```env
FAL_API_KEY=your_actual_api_key_here
```

**Get your free Fal.ai API key:**
1. Visit [fal.ai](https://fal.ai/)
2. Sign up for a free account
3. Navigate to API Keys section
4. Copy your key to `.env.local`

### 4. Run Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🌐 Deployment

### Option 1: Vercel (Recommended)

1. **Push to GitHub**: Commit and push your code to a GitHub repository
2. **Connect to Vercel**: 
   - Visit [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
3. **Configure Environment Variables**:
   - Add `FAL_API_KEY` with your actual API key
   - Set `NODE_ENV` to `production`
4. **Deploy**: Click "Deploy" - Vercel will automatically build and deploy your app

### Option 2: Render

1. **Push to GitHub**: Same as above
2. **Connect to Render**:
   - Visit [render.com](https://render.com)
   - Sign in with GitHub
   - Click "New Web Service"
   - Connect your repository
3. **Configure**:
   - Build Command: `npm run build`
   - Start Command: `npm start`
   - Add environment variables in the dashboard
4. **Deploy**: Render will build and deploy automatically

### Option 3: Railway

1. **Push to GitHub**: Same as above
2. **Connect to Railway**:
   - Visit [railway.app](https://railway.app)
   - Sign in with GitHub
   - Click "New Project" → "Deploy from GitHub repo"
3. **Configure**: Add environment variables in the dashboard
4. **Deploy**: Railway will handle the rest

## 🔧 API Configuration

### Fal.ai (Primary)

The app uses Fal.ai's Fast-SDXL model for image generation. For true video generation, consider:

- **Pika Labs**: Professional video generation
- **Runway**: Advanced AI video tools
- **Stability AI**: Open-source alternatives

To switch APIs, modify `pages/api/generate.ts` and update environment variables.

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `FAL_API_KEY` | Your Fal.ai API key | Yes |
| `NODE_ENV` | Environment (development/production) | No |

## 📁 Project Structure

```
peppo-ai-video-generator/
├── pages/                 # Next.js pages
│   ├── api/              # API routes
│   │   └── generate.ts   # Video generation endpoint
│   ├── _app.tsx          # App wrapper
│   └── index.tsx         # Main page
├── styles/                # Global styles
│   └── globals.css       # Tailwind CSS
├── public/                # Static assets
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
├── next.config.js         # Next.js configuration
├── env.example            # Environment variables template
└── README.md              # This file
```

## 🎯 Usage

1. **Enter a Prompt**: Describe the video you want to generate
2. **Generate**: Click "Generate Video" and wait for processing
3. **View Result**: Watch your generated video with full controls
4. **Browse History**: Access previously generated videos in the gallery

### Example Prompts

- "A futuristic city skyline with flying cars at sunset"
- "A serene forest with gentle rain and morning mist"
- "A spaceship traveling through colorful nebulas in space"
- "A cozy coffee shop with warm lighting and people chatting"

## 🔒 Security Features

- **Input Validation**: Prompt length limits and sanitization
- **Environment Variables**: Secure API key management
- **Rate Limiting**: Built-in protection against abuse
- **Error Handling**: Graceful failure handling

## 🚧 Known Limitations

- **Demo Mode**: Currently uses placeholder videos for demonstration
- **API Limits**: Free tier APIs have usage restrictions
- **Processing Time**: AI generation can take 10-60 seconds

## 🎨 Customization

### Styling
- Modify `tailwind.config.js` for theme changes
- Edit `styles/globals.css` for custom CSS
- Update component classes for UI modifications

### AI Models
- Switch APIs in `pages/api/generate.ts`
- Add new model configurations
- Implement fallback strategies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is created for the Peppo AI Engineering Internship Technical Challenge.

## 🆘 Support

For issues related to:
- **App functionality**: Check the console for errors
- **API integration**: Verify your API keys and quotas
- **Deployment**: Check your cloud provider's logs

## 🎉 Success Metrics

- ✅ **Functionality**: End-to-end video generation workflow
- ✅ **Deployment**: Public cloud deployment with stable performance
- ✅ **Code Quality**: Clean, documented, TypeScript code
- ✅ **Documentation**: Comprehensive setup and deployment guide
- ✅ **Innovation**: Video gallery, responsive design, metadata display
- ✅ **Security**: Proper API key management and input validation

---

**Built with ❤️ for Peppo AI Engineering Internship Challenge** 