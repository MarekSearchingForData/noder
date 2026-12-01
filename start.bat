@echo off
cd /d "%~dp0"
start "" /b cmd /c "timeout /t 25 /nobreak >nul & start http://localhost:8080"
call npm start
pause
