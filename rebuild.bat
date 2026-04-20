@echo off
echo Cleaning old dist folder...
rmdir /s /q dist 2>nul
echo.
echo Building fresh dist folder...
npm run build
echo.
if %errorlevel% equ 0 (
    echo ✅ Build successful!
    echo.
    echo Next steps:
    echo   git add -A
    echo   git commit -m "Fix: Rebuild dist for GitHub Pages - resolve JSX MIME error"
    echo   git push origin main
    echo.
    echo Then wait 1-2 minutes and refresh your GitHub Pages site.
) else (
    echo ❌ Build failed!
)
pause
