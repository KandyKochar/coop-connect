@echo off
TITLE Co-op Tracker - Setup & Launch
COLOR 0A

echo ============================================
echo   Preparing Project Dependencies
echo ============================================
echo.

:: 1. Install Backend Dependencies
echo [1/4] Verifying Backend Packages (Express, Mongoose, JWT)... 
cd backend
call npm install
cd ..
echo ✅ Backend dependencies successfully installed.
echo.

:: 2. Install Frontend Dependencies
echo [2/4] Verifying Frontend Packages (React, Vite, Axios)...
cd frontend
call npm install
cd ..
echo ✅ Frontend dependencies successfully installed.
echo.

echo ============================================
echo   Launching Servers
echo ============================================
echo.

:: 3. Start the Backend API
echo [3/4] Launching Backend API...
start "Backend API" cmd /k "cd backend && node server.js"

:: 4. Start the Frontend (Vite)
timeout /t 3 /nobreak > nul
echo [4/4] Launching Frontend (Vite)...
start "Frontend (Vite)" cmd /k "cd frontend && npm run dev"

echo.
echo ============================================
echo   All Systems Ready and Running
echo ============================================
echo.
pause