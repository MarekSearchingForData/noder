@echo off
setlocal
cd /d "%~dp0"
set NEED_RESTART=0

where ollama >nul 2>nul
if errorlevel 1 (
  echo Installing Ollama...
  winget install -e --id Ollama.Ollama --accept-source-agreements --accept-package-agreements
  set NEED_RESTART=1
)

set NODE_OK=0
where node >nul 2>nul
if not errorlevel 1 (
  node -e "process.exit(+process.versions.node.split('.')[0] >= 24 ? 0 : 1)" && set NODE_OK=1
)
if "%NODE_OK%"=="0" (
  echo Installing Node.js 24 or newer...
  winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
  set NEED_RESTART=1
)

if "%NEED_RESTART%"=="1" (
  echo.
  echo Tools were installed. Close this window, then run setup.bat again to finish.
  pause
  exit /b 0
)

for /f "delims=" %%m in ('node -p "require('./config.json').model"') do set MODEL=%%m
echo Downloading model %MODEL% (about 6 GB, one time)...
ollama pull %MODEL% || goto :fail

echo Installing n8n (this takes a few minutes)...
call npm install || goto :fail
call npm run setup || goto :fail

echo.
echo Setup finished. Run start.bat to launch the chat.
pause
exit /b 0

:fail
echo.
echo Setup failed. See the messages above.
pause
exit /b 1
