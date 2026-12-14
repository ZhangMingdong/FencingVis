@echo off
setlocal
cd /d %~dp0

if "%PORT%"=="" set PORT=8082
set URL=http://localhost:%PORT%/

echo ==================================================
echo  FencingVis
echo    main          : %URL%
echo    multi bouts   : %URL%MultiBouts
echo    basic tactics : %URL%basicTactics
echo ==================================================
echo.

netstat -ano | findstr /r /c:"LISTENING" | findstr /c:":%PORT% " >nul
if not errorlevel 1 (
    echo [run] Port %PORT% is already serving. Opening browser only.
    echo [run] To restart: close the other window / end node.exe, then run this again.
    echo [run] To use another port: set PORT=8090 and run again.
    start "" %URL%
    echo.
    pause
    exit /b 0
)

start "fencingvis-open" /min cmd /c "timeout /t 2 >nul & start "" %URL%"

where nodemon >nul 2>nul
if %errorlevel%==0 (
    echo [run] nodemon server.js  [hot reload]
    nodemon server.js
) else (
    echo [run] node server.js
    node server.js
)

echo.
echo [run] server stopped. Press any key to close.
pause >nul