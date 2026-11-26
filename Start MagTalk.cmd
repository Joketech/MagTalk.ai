@echo off
setlocal
cd /d "%~dp0"
set "MAGTALK_NODE=node"
if exist "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" set "MAGTALK_NODE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
"%MAGTALK_NODE%" "%~dp0start.mjs"
if errorlevel 1 (
  echo MagTalk.ai could not be opened. Please check the message above.
  pause
  exit /b 1
)
echo Your saved covers are available at the address above.
pause
