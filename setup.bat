@echo off
echo 🛡️ Stego Secure Setup Script
echo ==========================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is not installed. Please install Python 3.8+ first.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd frontend
call npm install

if %errorlevel% neq 0 (
    echo ❌ Failed to install frontend dependencies
    pause
    exit /b 1
)
echo ✅ Frontend dependencies installed successfully

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd ..\backend
pip install -r requirements.txt

if %errorlevel% neq 0 (
    echo ❌ Failed to install backend dependencies
    pause
    exit /b 1
)
echo ✅ Backend dependencies installed successfully

REM Create environment file
echo ⚙️ Setting up environment configuration...
cd ..\frontend

if not exist ".env.local" (
    echo # NextAuth.js Configuration > .env.local
    echo NEXTAUTH_URL=http://localhost:3000 >> .env.local
    echo NEXTAUTH_SECRET=your-secret-key-here-change-this-in-production >> .env.local
    echo. >> .env.local
    echo # Google OAuth Configuration >> .env.local
    echo # Get these from: https://console.cloud.google.com/ >> .env.local
    echo GOOGLE_CLIENT_ID=your-google-client-id >> .env.local
    echo GOOGLE_CLIENT_SECRET=your-google-client-secret >> .env.local
    echo. >> .env.local
    echo # GitHub OAuth Configuration >> .env.local
    echo # Get these from: https://github.com/settings/developers >> .env.local
    echo GITHUB_CLIENT_ID=your-github-client-id >> .env.local
    echo GITHUB_CLIENT_SECRET=your-github-client-secret >> .env.local
    echo. >> .env.local
    echo # Backend API URL >> .env.local
    echo NEXT_PUBLIC_API_URL=http://localhost:5000 >> .env.local
    echo ✅ Created .env.local file
    echo ⚠️  Please update the OAuth credentials in .env.local
) else (
    echo ℹ️  .env.local already exists
)

echo.
echo 🎉 Setup completed successfully!
echo.
echo Next steps:
echo 1. Update OAuth credentials in frontend\.env.local
echo 2. Start the backend: cd backend ^&^& python app.py
echo 3. Start the frontend: cd frontend ^&^& npm run dev
echo 4. Open http://localhost:3000 in your browser
echo.
echo For detailed setup instructions, see README.md
pause
