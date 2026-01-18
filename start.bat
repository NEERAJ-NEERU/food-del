@echo off
REM Food Delivery - Start Both Frontend and Backend

echo.
echo ===============================================
echo Starting Food Delivery Application...
echo ===============================================
echo.

REM Start Backend in a new window
echo Starting Backend Server on port 4000...
start "Backend Server" cmd /k "cd backend && npm start"

REM Wait for backend to initialize
timeout /t 3 /nobreak

REM Start Frontend in a new window
echo Starting Frontend Server on port 5173...
start "Frontend Server" cmd /k "cd frontend && npm run dev"

REM Wait a moment for frontend to start
timeout /t 2 /nobreak

echo.
echo ===============================================
echo Application is Ready!
echo ===============================================
echo.
echo Frontend:  http://localhost:5173
echo Backend:   http://localhost:4000
echo API:       http://localhost:4000/api
echo.
echo Close the terminal windows to stop servers.
echo.
pause
