@echo off
chcp 65001 >nul
title Udefined Tech Academy - localhost:8080
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1" -Port 8080
pause
