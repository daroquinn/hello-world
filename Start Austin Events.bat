@echo off
rem Double-click this file to start Austin Events.
rem First run: sets things up (takes a minute). After that it starts in seconds.
title Austin Events
cd /d "%~dp0"

set "PY="
where py >nul 2>nul && set "PY=py -3"
if not defined PY where python >nul 2>nul && set "PY=python"
if not defined PY (
  echo Python is not installed.
  echo Install it from https://www.python.org/downloads/ and tick
  echo "Add python.exe to PATH" on the first installer screen, then try again.
  start "" https://www.python.org/downloads/
  pause
  exit /b 1
)

if not exist ".venv\Scripts\python.exe" (
  echo Setting up for the first time, please wait...
  %PY% -m venv .venv || goto :failed
)

echo Checking requirements...
".venv\Scripts\python.exe" -m pip install --quiet --disable-pip-version-check -r requirements.txt || goto :failed

echo.
echo Austin Events is starting. Your browser will open in a moment.
echo Keep this window open while you use it. Close it to quit.
echo.
".venv\Scripts\python.exe" -m event_aggregator || goto :failed
exit /b 0

:failed
echo.
echo Something went wrong. Copy the messages above and send them for help.
pause
exit /b 1
