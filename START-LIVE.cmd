@echo off
cd /d "%~dp0"
echo Odyssey AI 2.1 - World Travel Studio
echo Open http://localhost:4173 after the server starts.
echo To stop the local server press Ctrl+C.
node --env-file-if-exists=.env.local server/local.mjs
pause
