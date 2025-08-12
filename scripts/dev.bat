@echo off
echo 🚀 Starting Micro Frontend Development Environment...
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 16+ first.
    pause
    exit /b 1
)

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm 8+ first.
    pause
    exit /b 1
)

echo ✅ Node.js and npm are available
echo.

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo 📦 Installing root dependencies...
    npm install
    echo.
)

REM Install shell dependencies
if not exist "shell\node_modules" (
    echo 📦 Installing shell dependencies...
    cd shell && npm install && cd ..
    echo.
)

REM Install remote1 dependencies
if not exist "remote-apps\remote1\node_modules" (
    echo 📦 Installing remote1 dependencies...
    cd remote-apps\remote1 && npm install && cd ..\..
    echo.
)

REM Install remote2 dependencies
if not exist "remote-apps\remote2\node_modules" (
    echo 📦 Installing remote2 dependencies...
    cd remote-apps\remote2 && npm install && cd ..\..
    echo.
)

echo 🎯 Starting all applications...
echo.
echo 📱 Shell App: http://localhost:3000
echo 🔧 Remote App 1: http://localhost:3001
echo 🌤️ Remote App 2: http://localhost:3002
echo.
echo Press Ctrl+C to stop all applications
echo.

REM Start all applications concurrently
npm run dev

pause
