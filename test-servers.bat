@echo off
echo Testing JanSahayak Pehchaan AI Servers...
echo.

echo Testing Backend (http://localhost:8000)...
curl http://localhost:8000
echo.
echo.

echo Testing Frontend (http://localhost:5173)...
curl http://localhost:5173
echo.
echo.

echo If you see HTML/JSON responses above, servers are running!
echo.
echo Open in browser:
echo - Backend API: http://localhost:8000
echo - Frontend App: http://localhost:5173
echo.
pause
