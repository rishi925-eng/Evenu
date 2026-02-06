# Evenuo - Quick Setup Script
# Run this to install all dependencies for next-level features

Write-Host "🎉 Welcome to Evenuo Next-Level Setup!" -ForegroundColor Cyan
Write-Host "Installing all dependencies for 21 new features..." -ForegroundColor Yellow
Write-Host ""

# Backend Setup
Write-Host "📦 Installing Backend Dependencies..." -ForegroundColor Green
Set-Location backend
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Backend dependencies installed!" -ForegroundColor Green
} else {
    Write-Host "❌ Backend installation failed!" -ForegroundColor Red
}
Set-Location ..

Write-Host ""

# Frontend Setup
Write-Host "📦 Installing Frontend Dependencies..." -ForegroundColor Green
Set-Location frontend
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Frontend dependencies installed!" -ForegroundColor Green
} else {
    Write-Host "❌ Frontend installation failed!" -ForegroundColor Red
}
Set-Location ..

Write-Host ""

# AI Services Setup
Write-Host "📦 Installing AI Service Dependencies..." -ForegroundColor Green
Set-Location ai-services
python -m pip install --upgrade pip
pip install -r requirements.txt
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ AI Services dependencies installed!" -ForegroundColor Green
} else {
    Write-Host "❌ AI Services installation failed!" -ForegroundColor Red
}
Set-Location ..

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "🎊 Installation Complete!" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. Copy .env.example files and configure environment variables" -ForegroundColor White
Write-Host "   - backend/.env.example → backend/.env" -ForegroundColor Gray
Write-Host "   - frontend/.env.example → frontend/.env" -ForegroundColor Gray
Write-Host "   - ai-services/.env.example → ai-services/.env" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Start Redis (required for chat & caching):" -ForegroundColor White
Write-Host "   redis-server" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Start the services:" -ForegroundColor White
Write-Host "   Terminal 1: cd backend && npm run dev" -ForegroundColor Gray
Write-Host "   Terminal 2: cd frontend && npm run dev" -ForegroundColor Gray
Write-Host "   Terminal 3: cd ai-services && python app.py" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Open http://localhost:3000 in your browser" -ForegroundColor White
Write-Host ""
Write-Host "📚 Documentation:" -ForegroundColor Yellow
Write-Host "   - FEATURE_SUMMARY.md - Overview of all features" -ForegroundColor Gray
Write-Host "   - IMPLEMENTATION_COMPLETE.md - Technical details" -ForegroundColor Gray
Write-Host "   - NEXT_LEVEL_FEATURES.md - Feature roadmap" -ForegroundColor Gray
Write-Host ""
Write-Host "🚀 Happy Building!" -ForegroundColor Cyan
