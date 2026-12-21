@echo off
cd /d "%~dp0web"
start "" http://127.0.0.1:8777/index.html
python -m http.server 8777 --bind 127.0.0.1
if errorlevel 1 pause
