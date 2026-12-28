# LINE版 志工喘息咖啡 - 長照時數認領與媒合管理系統 (v3.2 · 2026-12-28)

> 嘉義大林・守護家庭照顧者 · 咖啡陪伴志願服務 · LINE 官方帳號邀請制媒合平台（支援 iPhone / iPad 原生風格 PWA）

🌐 **GitHub Pages 正式公開網址**：https://tsai-py.github.io/respite-coffee-line/  
💬 **LINE 官方帳號加好友**：https://lin.ee/NdMnFXB  
📄 **志工公開使用懶人包**：`LINE版志工使用懶人包.pdf`

---

## ☕ 系統定位與雙系統劃分

本專案為獨立全新系統「**LINE版 志工喘息咖啡**」，與原先之「**電話版 志工喘息咖啡**」採完全獨立分開維護：

| 系統版本 | 本地目錄 | 登入認證 | 會員加入規範 | 說明手冊 |
| :--- | :--- | :--- | :--- | :--- |
| **電話版喘息咖啡** | `c:\download\respite-coffee-volunteer` | 10碼手機號碼 + 出生年月日8碼 | 開放註冊，管理員後台審核 | `系統使用手冊.pdf` |
| **LINE版喘息咖啡** | `c:\download\respite-coffee-line` | **LINE OAuth 2.1 一鍵登入** | **嚴格單一邀請制**（統一使用官方專屬邀請碼，預設 `COFFEE2026`） | `LINE版系統使用手冊.pdf` |

---

## 🔑 LINE 官方憑證與管理員權限設定

- **Channel ID**: `2011859834`
- **最高管理者**: 先由您擔任初始系統管理員（擁有一鍵綁定個人 LINE 帳號至最高管理者之功能）。
- **單一官方志工邀請碼**: 全系統統一使用一組官方志工邀請碼（預設 `COFFEE2026`），管理員可隨時於後台變更代號、複製專屬邀請連結或一鍵轉發至 LINE 好友與群組。

---

## 🚀 GitHub Pages 與 LINE Login 啟用步驟

1. **公開網址**：`https://tsai-py.github.io/respite-coffee-line/`
2. **設定 LINE Callback URL**：
   - 登入 [LINE Developers Console](https://developers.line.biz/console/)
   - 進入 Channel `2011859834` → **LINE Login** 分頁
   - 在 **Callback URL** 貼上：`https://tsai-py.github.io/respite-coffee-line/`
3. **iPhone / iPad 加入主畫面 (PWA)**：
   - 使用 Safari 開啟公開網址 → 點選「分享」→「加入主畫面」，即可獲得近似原生 iOS App 的全螢幕操作體驗。

---

## 🛡️ 核心業務防呆規則

1. **認領名額不可超過需求名額**：
   - 任何工作項目的認領申請（已核准 + 待審核）達到需求人數時，前台自動關閉認領，後台亦嚴格禁止超額派工。
2. **服務時間未到嚴禁提早核發時數**：
   - 必須在該項工作之「預訂服務日期」與「結束時段」之後，後台「確認完成 (核發時數)」按鈕才會解鎖，杜絕未出勤提早領取時數之違規。
