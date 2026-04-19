@echo off
REM SliceCode Development Setup Script for Windows

echo 🚀 SliceCode Development Setup
echo ==============================
echo.

REM Check Node.js
echo ✓ Checking Node.js...
for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo   Node.js version: %NODE_VERSION%

REM Check pnpm
echo.
echo ✓ Checking pnpm...
where pnpm >nul 2>nul
if errorlevel 1 (
    echo   pnpm not found. Installing...
    call npm install -g pnpm
) else (
    for /f "tokens=*" %%i in ('pnpm -v') do set PNPM_VERSION=%%i
    echo   pnpm version: %PNPM_VERSION%
)

REM Install dependencies
echo.
echo ✓ Installing dependencies...
call pnpm install

REM Create .env file if it doesn't exist
if not exist .env (
    echo.
    echo ✓ Creating .env file...
    copy .env.example .env
    echo   Please add your ANTHROPIC_API_KEY to .env
)

echo.
echo ✅ Setup complete!
echo.
echo Next steps:
echo 1. Add your Anthropic API key to .env (if not done yet^)
echo 2. Run 'pnpm dev' to start the development server
echo 3. Open http://localhost:3000 in your browser
echo.
pause
