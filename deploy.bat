@echo off
echo 🚀 Preparing Solead Rock LOGISTICS for deployment...

echo 📦 Building frontend...
cd frontend
call npm run build
if %errorlevel% neq 0 (
    echo ❌ Frontend build failed
    exit /b 1
)
echo ✅ Frontend built successfully

echo 📦 Preparing backend...
cd ../backend
echo ✅ Backend ready

echo 🎉 Ready for deployment!
echo.
echo Next steps:
echo 1. Push code to GitHub
echo 2. Deploy backend to Railway/Render/Heroku
echo 3. Deploy frontend to Vercel/Netlify
echo 4. Update frontend .env with backend URL
echo.
echo See DEPLOYMENT.md for detailed instructions