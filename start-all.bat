@echo off
echo 🚀 Starting Evenuo Services...

REM Check if PostgreSQL is running
echo 📊 Checking PostgreSQL...
pg_isready -h localhost -p 5432 >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ❌ PostgreSQL is not running. Please start PostgreSQL first.
    pause
    exit /b 1
)
echo ✅ PostgreSQL is running

REM Start Backend
echo.
echo 🔧 Starting Backend Server...
cd backend
if not exist .env (
    echo ⚠️  Backend .env not found. Copying from .env.example...
    copy .env.example .env
)
start "Backend Server" cmd /k "npm run dev"
timeout /t 2 /nobreak >nul

REM Start AI Services
echo.
echo 🤖 Starting AI Services...
cd ..\ai-services
if not exist .env (
    echo ⚠️  AI Services .env not found. Copying from .env.example...
    copy .env.example .env
)
start "AI Services" cmd /k "python app.py"
timeout /t 2 /nobreak >nul

REM Start Frontend
echo.
echo 🎨 Starting Frontend...
cd ..\frontend
if not exist .env.local (
    echo ⚠️  Frontend .env.local not found. Copying from .env.local.example...
    copy .env.local.example .env.local
)
start "Frontend" cmd /k "npm run dev"

echo.
echo ================================================
echo ✅ All services started successfully!
echo.
echo 🌐 Frontend:     http://localhost:3000
echo 🔧 Backend:      http://localhost:5000
echo 🤖 AI Services:  http://localhost:8000
echo.
echo Check the opened terminal windows for logs
echo Close the terminal windows to stop services
echo ================================================
echo.
pause
