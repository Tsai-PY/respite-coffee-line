@echo off
chcp 65001 >nul
title 發布 LINE版 志工喘息咖啡至 GitHub Pages
echo ========================================================
echo   ☕ LINE版 志工喘息咖啡 · 一鍵同步發布至 GitHub Pages
echo ========================================================
echo.
echo 正在提交並推送最新變更至 GitHub (main 分支)...
git add .
git commit -m "Update LINE Edition Respite Coffee system" 2>nul
git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================================
    echo 🎉 程式碼已成功推送至 GitHub！
    echo 公開網址：https://tsai-py.github.io/respite-coffee-line/
    echo ========================================================
) else (
    echo.
    echo 推送過程發生錯誤，請確認網路連線或 GitHub 登入權限。
)
echo.
pause
