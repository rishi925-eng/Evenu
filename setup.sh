#!/bin/bash

# Evenuo - Quick Setup Script
# Run this to install all dependencies for next-level features

echo "🎉 Welcome to Evenuo Next-Level Setup!"
echo "Installing all dependencies for 21 new features..."
echo ""

# Backend Setup
echo "📦 Installing Backend Dependencies..."
cd backend
npm install
if [ $? -eq 0 ]; then
    echo "✅ Backend dependencies installed!"
else
    echo "❌ Backend installation failed!"
fi
cd ..

echo ""

# Frontend Setup
echo "📦 Installing Frontend Dependencies..."
cd frontend
npm install
if [ $? -eq 0 ]; then
    echo "✅ Frontend dependencies installed!"
else
    echo "❌ Frontend installation failed!"
fi
cd ..

echo ""

# AI Services Setup
echo "📦 Installing AI Service Dependencies..."
cd ai-services
python3 -m pip install --upgrade pip
pip3 install -r requirements.txt
if [ $? -eq 0 ]; then
    echo "✅ AI Services dependencies installed!"
else
    echo "❌ AI Services installation failed!"
fi
cd ..

echo ""
echo "============================================"
echo "🎊 Installation Complete!"
echo "============================================"
echo ""
echo "Next Steps:"
echo "1. Copy .env.example files and configure environment variables"
echo "   - backend/.env.example → backend/.env"
echo "   - frontend/.env.example → frontend/.env"
echo "   - ai-services/.env.example → ai-services/.env"
echo ""
echo "2. Start Redis (required for chat & caching):"
echo "   redis-server"
echo ""
echo "3. Start the services:"
echo "   Terminal 1: cd backend && npm run dev"
echo "   Terminal 2: cd frontend && npm run dev"
echo "   Terminal 3: cd ai-services && python app.py"
echo ""
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "📚 Documentation:"
echo "   - FEATURE_SUMMARY.md - Overview of all features"
echo "   - IMPLEMENTATION_COMPLETE.md - Technical details"
echo "   - NEXT_LEVEL_FEATURES.md - Feature roadmap"
echo ""
echo "🚀 Happy Building!"
