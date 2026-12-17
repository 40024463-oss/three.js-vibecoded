@echo off
setlocal
cd /d "%~dp0"

where py >nul 2>nul
if not errorlevel 1 (
  start "Sun Explorer local server" /D "%~dp0" py -m http.server 8000 --bind 127.0.0.1
) else (
  where python >nul 2>nul
  if errorlevel 1 (
    echo Python is required. Install Python or use a local static server extension.
    pause
    exit /b 1
  )
  start "Sun Explorer local server" /D "%~dp0" python -m http.server 8000 --bind 127.0.0.1
)

timeout /t 2 /nobreak >nul
start "" "http://localhost:8000/"
echo WebXR requires a supported headset browser. Close the server window to stop this server.
