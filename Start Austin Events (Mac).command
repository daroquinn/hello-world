#!/bin/bash
# Double-click this file to start Austin Events on a Mac.
cd "$(dirname "$0")" || exit 1
if ! command -v python3 >/dev/null 2>&1; then
  echo "Python is not installed. Get it from https://www.python.org/downloads/ and try again."
  open "https://www.python.org/downloads/"
  read -r -p "Press Return to close."
  exit 1
fi
if [ ! -x .venv/bin/python ]; then
  echo "Setting up for the first time, please wait..."
  python3 -m venv .venv || { read -r -p "Setup failed. Press Return to close."; exit 1; }
fi
echo "Checking requirements..."
.venv/bin/python -m pip install --quiet --disable-pip-version-check -r requirements.txt \
  || { read -r -p "Install failed. Press Return to close."; exit 1; }
echo
echo "Austin Events is starting. Your browser will open in a moment."
echo "Keep this window open while you use it. Close it to quit."
.venv/bin/python -m event_aggregator
