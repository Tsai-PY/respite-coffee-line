@echo off
chcp 65001 >nul
echo ========================================================
echo   正在開啟 LINE版 志工喘息咖啡 - 系統使用手冊 (PDF)
echo ========================================================
echo.
if exist "%~dp0LINE版系統使用手冊.pdf" (
  start "" "%~dp0LINE版系統使用手冊.pdf"
) else if exist "%~dp0LINE版_喘息咖啡志工長照時數認領與媒合管理系統_使用手冊.pdf" (
  start "" "%~dp0LINE版_喘息咖啡志工長照時數認領與媒合管理系統_使用手冊.pdf"
) else (
  echo 找不到 PDF 手冊檔案！
  pause
)
exit
