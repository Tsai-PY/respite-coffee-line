@echo off
chcp 65001 >nul
echo ========================================================
echo   LINE版 志工喘息咖啡 - Netlify Drop 秒級免指令發布引導
echo ========================================================
echo.
echo 步驟 1：系統即將自動開啟 Netlify Drop 發布網頁 (https://app.netlify.com/drop)
echo 步驟 2：系統同時為您開啟本系統所在資料夾
echo 步驟 3：請將「respite-coffee-line」資料夾直接拖曳進 Netlify 瀏覽器視窗中
echo 步驟 4：發布完成後，取得 HTTPS 網址，並至 LINE Developers 後台填入 Callback URL
echo.
pause
start https://app.netlify.com/drop
explorer "%~dp0."
exit
