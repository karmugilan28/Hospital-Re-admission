@echo off
echo Starting Hospital Readmission Prediction System...

:: Start Backend (Port 5001)
echo Starting Flask Backend...
start "Flask Backend" cmd /k "call karproject\Scripts\activate && cd backend && python app.py"

:: Start Frontend (Port 5173)
echo Starting React Frontend...
cd frontend
:: Ensure dependencies are present
if not exist node_modules call npm install
start "React Frontend" cmd /k "npm run dev"

echo System started! 
echo Backend running at http://localhost:5001
echo Frontend running at http://localhost:5173
pause
