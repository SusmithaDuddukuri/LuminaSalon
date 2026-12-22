@echo off
cd /d "%~dp0"
echo.
echo   Lumina Salon - local server
echo   Open: http://localhost:8080
echo   Press Ctrl+C to stop
echo.
python -m http.server 8080 2>nul || python3 -m http.server 8080 2>nul || py -m http.server 8080
pause
