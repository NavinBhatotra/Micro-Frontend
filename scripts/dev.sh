#!/bin/bash

echo "🚀 Starting Micro Frontend Development Environment..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm 8+ first."
    exit 1
fi

echo "✅ Node.js and npm are available"
echo ""

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing root dependencies..."
    npm install
    echo ""
fi

# Install shell dependencies
if [ ! -d "shell/node_modules" ]; then
    echo "📦 Installing shell dependencies..."
    cd shell && npm install && cd ..
    echo ""
fi

# Install remote1 dependencies
if [ ! -d "remote-apps/remote1/node_modules" ]; then
    echo "📦 Installing remote1 dependencies..."
    cd remote-apps/remote1 && npm install && cd ../..
    echo ""
fi

# Install remote2 dependencies
if [ ! -d "remote-apps/remote2/node_modules" ]; then
    echo "📦 Installing remote2 dependencies..."
    cd remote-apps/remote2 && npm install && cd ../..
    echo ""
fi

echo "🎯 Starting all applications..."
echo ""
echo "📱 Shell App: http://localhost:3000"
echo "🔧 Remote App 1: http://localhost:3001"
echo "🌤️ Remote App 2: http://localhost:3002"
echo ""
echo "Press Ctrl+C to stop all applications"
echo ""

# Start all applications concurrently
npm run dev
