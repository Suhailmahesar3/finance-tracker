@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
  echo Run Setup.cmd once to prepare this folder, then reopen Start.cmd.
  pause
  exit /b 1
)
".venv\Scripts\python.exe" launch.py %*
if errorlevel 1 (
  echo Startup failed. See the error above.
  pause
  exit /b 1
)
exit /b 0
