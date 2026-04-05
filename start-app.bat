@echo off
TITLE Co-op Tracker - Setup & Launch
COLOR 0A

echo ============================================
echo   Preparing Project Dependencies
echo ============================================
echo.

:: 1. Install Backend Dependencies
echo [1/5] Verifying Backend Packages... 
cd backend
call npm install
cd ..
echo ✅ Backend dependencies successfully installed.
echo.

:: 2. Install Frontend Dependencies
echo [2/5] Verifying Frontend Packages...
cd frontend
call npm install
cd ..
echo ✅ Frontend dependencies successfully installed.
echo.

echo ============================================
echo   Launching Systems
echo ============================================
echo.

:: 3. Start Keycloak (Standalone Instance)
:: Note: Assumes Keycloak is installed in C:\Keycloak
echo [3/5] Launching Keycloak Server...
start "Keycloak Auth" cmd /k "cd C:\Keycloak\bin && kc.bat start-dev"

:: 4. Start the Backend API
timeout /t 5 /nobreak > nul
echo [4/5] Launching Backend API...
start "Backend API" cmd /k "cd backend && node server.js"

:: 5. Start the Frontend (Vite)
timeout /t 3 /nobreak > nul
echo [5/5] Launching Frontend (Vite)...
start "Frontend (Vite)" cmd /k "cd frontend && npm run dev"

echo.
echo ============================================
echo   All Systems Ready and Running
echo ============================================
echo.
pause