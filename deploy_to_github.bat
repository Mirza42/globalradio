@echo off
echo Initializing Git Repository...
git init
git add .
git commit -m "Global Radio V0.7.0 Release"
git branch -M main
git remote add origin https://github.com/Mirza42/globalradio.git
git remote set-url origin https://github.com/Mirza42/globalradio.git
echo Pushing to GitHub...
git push -u origin main
pause
