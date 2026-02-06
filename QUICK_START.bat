@echo off
color 0A
title EVENUO - Quick Start

echo.
echo  ================================================
echo    EVENUO PLATFORM - QUICK START
echo  ================================================
echo.

REM Navigate to project directory
cd /d "%~dp0"

echo  [Step 1/3] Starting Backend Server...
start "EVENUO - Backend API [Port 5000]" cmd /k "cd /d "%~dp0backend" && npm run dev"
timeout /t 3 >nul

echo  [Step 2/3] Starting AI Services...
start "EVENUO - AI Services [Port 8000]" cmd /k "cd /d "%~dp0ai-services" && python app.py"
timeout /t 3 >nul

echo  [Step 3/3] Starting Frontend...
start "EVENUO - Frontend UI [Port 3000]" cmd /k "cd /d "%~dp0frontend" && npm run dev"
timeout /t 5 >nul

echo.
echo  ================================================
echo    ALL SERVICES STARTED SUCCESSFULLY!
echo  ================================================
echo.
echo   Frontend:     http://localhost:3000
echo   Backend API:  http://localhost:5000
echo   AI Services:  http://localhost:8000
echo.
echo  ================================================
echo.
echo  Opening frontend in browser...
timeout /t 5 >nul

REM Open frontend in default browser
start http://localhost:3000

echo.
echo  Platform is ready! Check the browser.
echo.
echo  To stop all services:
echo  - Close all command windows OR
echo  - Press Ctrl+C in each window
echo.
pause
