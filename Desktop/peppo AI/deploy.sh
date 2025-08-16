#!/bin/bash

# Peppo AI Video Generator - Deployment Script
# This script automates the deployment process for multiple platforms

set -e

echo "🚀 Peppo AI Video Generator - Deployment Script"
echo "================================================"

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check prerequisites
echo "📋 Checking prerequisites..."

if ! command_exists node; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

if ! command_exists npm; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

if ! command_exists git; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

echo "✅ All prerequisites are met!"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the project
echo "🔨 Building the project..."
npm run build

echo "✅ Build completed successfully!"

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "⚠️  Warning: .env.local not found."
    echo "📝 Please create .env.local with your API keys:"
    echo "   cp env.example .env.local"
    echo "   # Then edit .env.local with your actual API keys"
    echo ""
fi

# Deployment options
echo "🌐 Choose your deployment platform:"
echo "1) Vercel (Recommended - Free, Easy)"
echo "2) Render (Free tier available)"
echo "3) Railway (Free tier available)"
echo "4) Manual deployment instructions"
echo "5) Exit"

read -p "Enter your choice (1-5): " choice

case $choice in
    1)
        echo "🚀 Deploying to Vercel..."
        if command_exists vercel; then
            vercel --prod
        else
            echo "📥 Installing Vercel CLI..."
            npm install -g vercel
            vercel --prod
        fi
        ;;
    2)
        echo "🚀 Deploying to Render..."
        echo "📋 Manual steps for Render:"
        echo "1. Push your code to GitHub"
        echo "2. Go to https://render.com"
        echo "3. Create new Web Service"
        echo "4. Connect your GitHub repo"
        echo "5. Set build command: npm run build"
        echo "6. Set start command: npm start"
        echo "7. Add environment variables"
        echo "8. Deploy!"
        ;;
    3)
        echo "🚀 Deploying to Railway..."
        echo "📋 Manual steps for Railway:"
        echo "1. Push your code to GitHub"
        echo "2. Go to https://railway.app"
        echo "3. Create new project"
        echo "4. Deploy from GitHub repo"
        echo "5. Add environment variables"
        echo "6. Deploy!"
        ;;
    4)
        echo "📋 Manual Deployment Instructions:"
        echo ""
        echo "1. Push to GitHub:"
        echo "   git add ."
        echo "   git commit -m 'Initial commit'"
        echo "   git push origin main"
        echo ""
        echo "2. Deploy to Vercel:"
        echo "   - Visit https://vercel.com"
        echo "   - Sign in with GitHub"
        echo "   - Import your repository"
        echo "   - Add environment variables"
        echo "   - Deploy!"
        echo ""
        echo "3. Environment Variables:"
        echo "   - FAL_API_KEY: Your Fal.ai API key"
        echo "   - PIKA_LABS_API_KEY: Your Pika Labs API key (optional)"
        echo "   - STABILITY_AI_API_KEY: Your Stability AI API key (optional)"
        echo ""
        echo "4. Test your deployment:"
        echo "   - Visit your deployed URL"
        echo "   - Try generating a video"
        echo "   - Check that everything works"
        ;;
    5)
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo "❌ Invalid choice. Please run the script again."
        exit 1
        ;;
esac

echo ""
echo "🎉 Deployment process completed!"
echo ""
echo "📚 Next steps:"
echo "1. Test your deployed application"
echo "2. Share your live app link"
echo "3. Submit to Peppo AI challenge"
echo ""
echo "🔗 Useful links:"
echo "- Vercel: https://vercel.com"
echo "- Render: https://render.com"
echo "- Railway: https://railway.app"
echo "- Fal.ai: https://fal.ai (for API key)"
echo "- Pika Labs: https://pika.art (for video generation)"
echo ""
echo "Good luck with your Peppo AI challenge! 🚀" 