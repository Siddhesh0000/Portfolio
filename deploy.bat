@echo off
echo Building your portfolio...
npm run build

echo.
echo Deploying to Vercel...
vercel --prod

echo.
echo Deployment complete! Your portfolio is now live.
echo Check the URL provided above.
pause