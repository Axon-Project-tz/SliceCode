#!/bin/bash

# SliceCode Development Setup Script
# This script helps set up the development environment

echo "🚀 SliceCode Development Setup"
echo "=============================="
echo ""

# Check Node.js version
echo "✓ Checking Node.js..."
NODE_VERSION=$(node -v)
echo "  Node.js version: $NODE_VERSION"

# Check pnpm
echo ""
echo "✓ Checking pnpm..."
if ! command -v pnpm &> /dev/null
then
    echo "  pnpm not found. Installing..."
    npm install -g pnpm
else
    PNPM_VERSION=$(pnpm -v)
    echo "  pnpm version: $PNPM_VERSION"
fi

# Install dependencies
echo ""
echo "✓ Installing dependencies..."
pnpm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo ""
    echo "✓ Creating .env file..."
    cp .env.example .env
    echo "  Please add your ANTHROPIC_API_KEY to .env"
fi

# Check if .env has API key
if ! grep -q "sk-ant" .env; then
    echo ""
    echo "⚠️  No Anthropic API key found in .env"
    echo "   Please add your API key to continue development"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Add your Anthropic API key to .env (if not done yet)"
echo "2. Run 'pnpm dev' to start the development server"
echo "3. Open http://localhost:3000 in your browser"
echo ""
