# 🚀 Quick Start Guide

## Before You Start

This project requires:
- Node.js 18+ (for frontend & backend)
- Python 3.8+ (for AI services)
- PostgreSQL 15+ (for database)
- OpenAI API Key (for AI features)

---

## Step 1: Setup Environment Files

### Frontend
```bash
cd frontend
cp .env.sample .env.local
# Edit .env.local with your values
```

### Backend
```bash
cd backend
cp .env.sample .env
# Edit .env with your database credentials
```

### AI Services
```bash
cd ai-services
cp .env.sample .env
# Edit .env with your OpenAI API key
```

---

## Step 2: Install Dependencies

### Frontend
```bash
cd frontend
npm install
```

### Backend
```bash
cd backend
npm install
```

### AI Services
```bash
cd ai-services
pip install -r requirements.txt
# Or use virtual environment:
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

---

## Step 3: Setup Database

```bash
# Create PostgreSQL database
psql -U postgres
CREATE DATABASE evenuo;
\q

# Run schema
psql -U postgres -d evenuo -f database/schemas/init.sql

# Optional: Seed sample data
psql -U postgres -d evenuo -f database/schemas/seed.sql
```

---

## Step 4: Start Services

Open 3 separate terminals:

### Terminal 1 - Frontend
```bash
cd frontend
npm run dev
```
→ http://localhost:3000

### Terminal 2 - Backend
```bash
cd backend
npm run dev
```
→ http://localhost:5000

### Terminal 3 - AI Services
```bash
cd ai-services
python app.py
```
→ http://localhost:8000

---

## Verify Setup

1. **Frontend**: Open http://localhost:3000 - Should see landing page
2. **Backend**: Visit http://localhost:5000/health - Should return `{"status":"OK"}`
3. **AI Services**: Visit http://localhost:8000/health - Should return `{"status":"healthy"}`

---

## Common Issues

### "Module not found"
```bash
# Frontend/Backend
npm install

# AI Services
pip install -r requirements.txt
```

### "Database connection failed"
- Ensure PostgreSQL is running
- Check credentials in .env file
- Verify database 'evenuo' exists

### "OpenAI API error"
- Check API key in ai-services/.env
- Verify you have API credits at https://platform.openai.com/

### Port already in use
- Frontend: Edit port in package.json
- Backend: Change PORT in .env
- AI: Edit port in app.py (line with uvicorn.run)

---

## Development Tips

- Frontend auto-reloads on file changes
- Backend needs restart for .env changes
- AI services auto-reload with --reload flag

---

## Next Steps

1. ✅ All services running
2. 🔑 Configure API keys
3. 🗄️ Database setup complete
4. 🧪 Test all features
5. 🚀 Start developing!

For full documentation, see [GETTING_STARTED.md](GETTING_STARTED.md)
