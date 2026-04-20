@echo off
cd /d "c:\Users\piyus\OneDrive\Documents\REACT PROJECT\Community Blood Donor Finder"
echo Building Blood Donor Finder...
npm run build
if %errorlevel% equ 0 (
    echo.
    echo ✅ Build completed successfully!
    echo.
    echo Next steps:
    echo 1. git add -A
    echo 2. git commit -m "Build: Rebuild dist folder for GitHub Pages deployment"
    echo 3. git push origin main
    echo.
    pause
) else (
    echo ❌ Build failed! Please check the errors above.
    pause
)
