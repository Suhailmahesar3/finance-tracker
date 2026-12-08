@echo off
setlocal
cd /d "%~dp0"
if exist ".venv\Scripts\python.exe" goto install
for %%P in ("py -3.12" "py -3.13" "py -3.11" "py -3" "python") do (
  %%~P -c "import sys; sys.exit(0 if sys.version_info >= (3,11) else 1)" >nul 2>&1
  if not errorlevel 1 (
    %%~P -m venv .venv
    if errorlevel 1 goto failed
    goto install
  )
)
echo Install Python 3.12 from python.org with the Python launcher enabled, then try again.
pause
exit /b 1
:install
".venv\Scripts\python.exe" -m pip install -r requirements.txt
if errorlevel 1 goto failed
echo Setup complete. Open Start.cmd or Demo.cmd.
pause
exit /b 0
:failed
echo Setup failed. Check Python and your internet connection.
pause
exit /b 1
