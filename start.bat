@echo off
echo ====================================
echo  Watch Together - Quick Start
echo ====================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo.

REM Check if dependencies are installed
if not exist "server\node_modules\" (
    echo Installing server dependencies...
    cd server
    call npm install
    cd ..
    echo.
)

if not exist "client\node_modules\" (
    echo Installing client dependencies...
    cd client
    call npm install
    cd ..
    echo.
)

echo ====================================
echo  Starting Watch Together App
echo ====================================
echo.
echo Server will start on: http://localhost:3001
echo Client will start on: http://localhost:5173
echo.
echo Press Ctrl+C to stop both servers
echo.

REM Start both server and client
start "Watch Together Server" cmd /k "cd server && npm start"
timeout /t 3 /nobreak >nul
start "Watch Together Client" cmd /k "cd client && npm run dev"

echo.
echo Both servers are starting...
echo Check the new windows that opened!
echo.
pause
