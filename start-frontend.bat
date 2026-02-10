@echo off
echo ========================================
echo   JanSahayak Pehchaan AI - Frontend
echo ========================================
echo.
cd /d "%~dp0"

echo [1/3] Checking Node.js installation...
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)
echo     Node.js found!
echo.

echo [2/3] Checking dependencies...
if not exist "node_modules" (
    echo     Dependencies not found. Installing...
    call npm install
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install dependencies!
        pause
        exit /b 1
    )
) else (
    echo     Dependencies found!
)
echo.

echo [3/3] Starting Vite development server...
echo.
echo ========================================
echo   Server will start on:
echo   http://localhost:5173
echo ========================================
echo.
echo Press Ctrl+C to stop the server
echo.

call npx vite

pause

