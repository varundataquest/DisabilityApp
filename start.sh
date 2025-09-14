#!/bin/bash

# AccessiMap Quick Start Script
# Zero Boundaries Hackathon 2025

echo "🚀 Starting AccessiMap - Accessibility Mapping Platform"
echo "=================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    echo "   Please upgrade Node.js: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

# Create environment files
echo "⚙️  Setting up environment files..."

# Frontend .env.local
if [ ! -f "frontend/.env.local" ]; then
    echo "REACT_APP_MAPBOX_TOKEN=your_mapbox_token_here" > frontend/.env.local
    echo "✅ Created frontend/.env.local"
    echo "   ⚠️  Please add your Mapbox token to frontend/.env.local"
fi

# Backend .env
if [ ! -f "backend/.env" ]; then
    cp backend/env.example backend/.env
    echo "✅ Created backend/.env"
    echo "   ⚠️  Please configure your database and API keys in backend/.env"
fi

echo ""
echo "🎉 Setup complete! Next steps:"
echo ""
echo "1. Configure environment variables:"
echo "   - Add your Mapbox token to frontend/.env.local"
echo "   - Configure database settings in backend/.env"
echo ""
echo "2. Start the development servers:"
echo "   npm run dev"
echo ""
echo "3. Or start individually:"
echo "   Frontend: npm run dev:frontend"
echo "   Backend:  npm run dev:backend"
echo ""
echo "4. Open your browser:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5000"
echo ""
echo "📚 Documentation:"
echo "   - README.md - Project overview"
echo "   - docs/DEVELOPMENT.md - Development guide"
echo "   - docs/API.md - API documentation"
echo "   - docs/DEMO_SCRIPT.md - Demo video script"
echo ""
echo "🌟 Happy coding! Building a more accessible world together."
