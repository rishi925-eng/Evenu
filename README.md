# 🎉 EVENUO – AI-Powered Event Space Marketplace

## 🚀 Overview
Evenuo is an intelligent platform connecting homeowners with event organizers, powered by AI for smart matching, dynamic pricing, visual previews, and risk detection.

## 🌟 Key Features
- **AI Space Matcher**: NLP-based intelligent space recommendations
- **Event Visualizer**: AI-generated decor and layout previews
- **Dynamic Pricing Engine**: Smart pricing based on demand, location, and events
- **Risk Detection**: Predict and prevent potential damages
- **Seamless Booking**: End-to-end booking and payment flow
- **Host Dashboard**: Manage listings, bookings, and analytics

## 🏗️ Architecture
```
Evenuo/
├── frontend/          # Next.js web application
├── backend/           # Node.js/FastAPI backend
├── ai-services/       # Python AI microservices
├── database/          # PostgreSQL schemas
├── docs/              # Documentation
└── deployment/        # Deployment configs
```

## 🛠️ Tech Stack
- **Frontend**: Next.js, React, Tailwind CSS
- **Backend**: Node.js, Express, FastAPI
- **AI/ML**: Python, TensorFlow, OpenAI, HuggingFace
- **Database**: PostgreSQL, MongoDB
- **Payments**: Razorpay
- **Deployment**: Vercel, Render, AWS

## 📦 Installation

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
npm start
```

### AI Services
```bash
cd ai-services
pip install -r requirements.txt
python app.py
```

## 🔧 Environment Variables
Copy `.env.sample` files and configure:
- Database credentials
- API keys (OpenAI, Razorpay, Google Maps)
- JWT secrets

## 🎯 Hackathon USP
"Evenuo doesn't just list spaces — it intelligently matches, visualizes, prices, and protects every booking using AI."

## 👥 Team
Built for [Hackathon Name] by Team Evenuo

## 📄 License
MIT License
