@echo off
title CapCut Pro Launcher
echo Demarrage de l'application CapCut Pro...
echo Veuillez patienter pendant que le navigateur s'ouvre.
cd /d "%~dp0"

:: Vérifie si les modules sont installés, sinon lance l'installation
if not exist "node_modules" (
    echo Premiere utilisation detectee. Installation en cours...
    node install.js
)

:: Lance le serveur de développement et ouvre le navigateur
start "" "http://localhost:3000"
npm run dev
pause