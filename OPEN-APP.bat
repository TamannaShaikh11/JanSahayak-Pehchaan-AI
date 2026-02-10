@echo off
title JanSahayak Pehchaan AI - Quick Launcher
color 0B

echo.
echo ╔══════════════════════════════════════════════════════════════════╗
echo ║                                                                  ║
echo ║         JanSahayak Pehchaan AI - Quick Launcher                 ║
echo ║                                                                  ║
echo ╚══════════════════════════════════════════════════════════════════╝
echo.
echo.

:menu
echo Please select an option:
echo.
echo [1] Start Frontend Only (if backend is already running)
echo [2] Start Backend Only
echo [3] Start Both (Frontend + Backend)
echo [4] Open Application in Browser
echo [5] View Documentation
echo [6] Exit
echo.
set /p choice="Enter your choice (1-6): "

if "%choice%"=="1" goto frontend
if "%choice%"=="2" goto backend
if "%choice%"=="3" goto both
if "%choice%"=="4" goto browser
if "%choice%"=="5" goto docs
if "%choice%"=="6" goto end

echo Invalid choice! Please try again.
echo.
goto menu

:frontend
echo.
echo Starting Frontend...
echo.
start cmd /k "cd /d "%~dp0frontend" && echo Starting Frontend Server... && npx vite"
echo.
echo Frontend server is starting in a new window...
echo Once started, open: http://localhost:5173
echo.
pause
goto menu

:backend
echo.
echo Starting Backend...
echo.
start cmd /k "cd /d "%~dp0backend" && venv\Scripts\activate && echo Starting Backend Server... && python -m uvicorn main:app --reload"
echo.
echo Backend server is starting in a new window...
echo Backend will run on: http://localhost:8000
echo.
pause
goto menu

:both
echo.
echo Starting Both Servers...
echo.
echo [1/2] Starting Backend...
start cmd /k "cd /d "%~dp0backend" && venv\Scripts\activate && echo Starting Backend Server... && python -m uvicorn main:app --reload"
timeout /t 3 /nobreak >nul
echo.
echo [2/2] Starting Frontend...
start cmd /k "cd /d "%~dp0frontend" && echo Starting Frontend Server... && npx vite"
echo.
echo ✓ Both servers are starting!
echo.
echo Wait 10-15 seconds, then the browser will open automatically...
timeout /t 12 /nobreak >nul
start http://localhost:5173
echo.
echo ✓ Application opened in browser!
echo.
pause
goto menu

:browser
echo.
echo Opening application in browser...
start http://localhost:5173
echo.
echo ✓ Browser opened!
echo.
echo If you see a blank page, make sure:
echo   1. Backend is running on http://localhost:8000
echo   2. Frontend is running on http://localhost:5173
echo.
pause
goto menu

:docs
echo.
echo Opening documentation...
echo.
start notepad HOW-TO-START.txt
echo.
pause
goto menu

:end
echo.
echo Thank you for using JanSahayak Pehchaan AI!
echo.
timeout /t 2 /nobreak >nul
exit
