@echo off
cd /d "%~dp0"
echo Starting MythicMastery AI on http://127.0.0.1:8765 ...
echo   Landing page: http://127.0.0.1:8765/
echo   Lab studio:   http://127.0.0.1:8765/app.html
start "" http://127.0.0.1:8765/
python server.py 8765
pause
