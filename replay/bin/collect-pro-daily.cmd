@echo off
rem Daily pro replay collection (Windows Task Scheduler "Dotacampus pro collector"): 3 downloads side by side.
cd /d "%~dp0.."
set OUT=D:\ai projects\dota-ai\pro-dossiers
start "pro0" /b cmd /c node bin\collect-pro.mjs "%OUT%" 150 0/3 ^>^> "%OUT%-0.log" 2^>^&1
start "pro1" /b cmd /c node bin\collect-pro.mjs "%OUT%" 150 1/3 ^>^> "%OUT%-1.log" 2^>^&1
node bin\collect-pro.mjs "%OUT%" 150 2/3 >> "%OUT%-2.log" 2>&1
