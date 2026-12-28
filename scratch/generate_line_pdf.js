const fs = require('fs');
const path = require('path');
const os = require('os');
const { execSync } = require('child_process');

console.log('=== Generating High-Quality PDF Manual for LINE Edition (v3.2) ===');

const htmlContent = `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <title>LINE版 志工喘息咖啡 - 長照時數認領與媒合管理系統 系統使用手冊 (v3.2)</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 15mm 14mm 15mm 14mm;
    }

    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Microsoft JhengHei", "PingFang TC", "Noto Sans TC", "Segoe UI", Roboto, sans-serif;
      font-size: 10pt;
      line-height: 1.58;
      color: #1f2937;
      background: #ffffff;
      margin: 0;
      padding: 0;
    }

    .cover-page {
      height: 98vh;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
      padding: 32px 22px 24px 22px;
      text-align: center;
      border: 3px double #06C755;
      background: linear-gradient(180deg, #f0fdf4 0%, #ffffff 58%, #fdfbf7 100%);
    }

    .cover-badge-row {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin-bottom: 18px;
      flex-wrap: wrap;
    }

    .cover-tag-line {
      display: inline-block;
      padding: 5px 15px;
      background: #00B900;
      color: #ffffff;
      border-radius: 9999px;
      font-size: 10.5pt;
      font-weight: 700;
      letter-spacing: 1px;
    }

    .cover-tag-coffee {
      display: inline-block;
      padding: 5px 15px;
      background: #78350f;
      color: #ffffff;
      border-radius: 9999px;
      font-size: 10.5pt;
      font-weight: 700;
      letter-spacing: 1px;
    }

    .cover-title {
      font-size: 24pt;
      font-weight: 900;
      color: #065e00;
      margin: 12px 0 8px 0;
      line-height: 1.35;
    }

    .cover-subtitle {
      font-size: 14pt;
      font-weight: 700;
      color: #8b5338;
      margin: 6px 0 16px 0;
      border-bottom: 2px solid #bbf7d0;
      padding-bottom: 10px;
      display: inline-block;
    }

    .cover-desc {
      font-size: 10pt;
      color: #374151;
      max-width: 600px;
      margin: 0 auto;
      line-height: 1.7;
    }

    .scam-banner {
      background: #facc15;
      color: #1c1917;
      border: 2px solid #eab308;
      border-radius: 10px;
      padding: 10px 14px;
      margin: 16px auto;
      font-weight: 900;
      font-size: 9.8pt;
      max-width: 620px;
      text-align: center;
    }

    .cover-features {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin: 18px 0;
      flex-wrap: wrap;
    }

    .feature-card {
      flex: 1;
      min-width: 125px;
      max-width: 160px;
      background: #ffffff;
      border: 1px solid #dcfce7;
      border-radius: 12px;
      padding: 12px 10px;
      box-shadow: 0 2px 4px rgba(6, 199, 85, 0.08);
    }

    .feature-card .icon { font-size: 20pt; margin-bottom: 4px; }
    .feature-card .title { font-size: 10.5pt; font-weight: 800; color: #166534; margin-bottom: 3px; }
    .feature-card .text { font-size: 8.6pt; color: #4b5563; line-height: 1.4; }

    .cover-meta {
      border-top: 1px solid #e5e7eb;
      padding: 12px 10px;
      display: flex;
      justify-content: space-around;
      font-size: 9pt;
      color: #4b5563;
      background: #f9fafb;
      border-radius: 8px;
      margin: 0 8px;
    }

    .cover-meta div strong { color: #111827; display: block; margin-bottom: 2px; }

    h1 {
      font-size: 16pt;
      color: #065e00;
      border-bottom: 2.5px solid #00B900;
      padding-bottom: 5px;
      margin-top: 22px;
      margin-bottom: 12px;
      page-break-after: avoid;
    }

    h2 {
      font-size: 12.5pt;
      color: #78350f;
      border-left: 4px solid #00B900;
      padding-left: 9px;
      margin-top: 16px;
      margin-bottom: 8px;
      page-break-after: avoid;
    }

    h3 {
      font-size: 10.5pt;
      color: #166534;
      margin-top: 12px;
      margin-bottom: 6px;
      page-break-after: avoid;
    }

    p { margin: 0 0 8px 0; text-align: justify; }
    ul, ol { margin: 0 0 10px 0; padding-left: 20px; }
    li { margin-bottom: 4px; }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 10px 0 14px 0;
      font-size: 9.2pt;
      page-break-inside: avoid;
    }

    th, td {
      border: 1px solid #d1d5db;
      padding: 6px 9px;
      text-align: left;
    }

    th { background-color: #065e00; color: #ffffff; font-weight: 700; }
    tr:nth-child(even) { background-color: #f0fdf4; }

    .alert-box {
      border-radius: 8px;
      padding: 9px 12px;
      margin: 10px 0;
      font-size: 9.2pt;
      page-break-inside: avoid;
    }

    .alert-box.important { background-color: #eff6ff; border-left: 4px solid #2563eb; color: #1e3a8a; }
    .alert-box.tip { background-color: #f0fdf4; border-left: 4px solid #16a34a; color: #14532d; }
    .alert-box.caution { background-color: #fffbeb; border-left: 4px solid #d97706; color: #78350f; }
    .alert-box.pink { background-color: #fdf2f8; border-left: 4px solid #db2777; color: #831843; }
    .alert-title { font-weight: 800; margin-bottom: 3px; }

    code {
      font-family: Consolas, Monaco, monospace;
      background: #f3f4f6;
      padding: 1px 4px;
      border-radius: 4px;
      font-size: 8.8pt;
      color: #065e00;
    }

    .page-break-before { page-break-before: always; }
    .keep-together { page-break-inside: avoid; }

    .doc-footer {
      margin-top: 20px;
      padding-top: 8px;
      border-top: 1px solid #e5e7eb;
      text-align: center;
      font-size: 8.5pt;
      color: #6b7280;
    }
  </style>
</head>
<body>

  <!-- 封面 -->
  <section class="cover-page">
    <div>
      <div class="cover-badge-row">
        <span class="cover-tag-line">LINE 官方帳號整合</span>
        <span class="cover-tag-coffee">嘉義大林・志工喘息咖啡</span>
      </div>
      <div class="cover-title">LINE 版 志工喘息咖啡<br>長照時數認領與媒合管理系統</div>
      <div class="cover-subtitle">系統完整使用手冊（使用者篇 &amp; 系統管理者篇）</div>
      <p class="cover-desc">
        整合 LINE Login 一鍵登入、單一官方專屬邀請碼、Google 試算表跨裝置即時雲端同步、雙欄志工工作與好物分享公佈欄、LINE 官方帳號推播與全方位防詐騙保護機制，並支援 iPhone / iPad 原生風格 PWA 加入主畫面體驗。
      </p>

      <div class="scam-banner">
        ⚠️ 本群組僅提供好物資訊分享，不提供線上商品及任何交易，請勿被線上交易詐騙
      </div>

      <div class="cover-features">
        <div class="feature-card">
          <div class="icon">🔑</div>
          <div class="title">單一專屬邀請制</div>
          <div class="text">官方邀請碼統一控管，管理員可隨時變更並同步全裝置</div>
        </div>
        <div class="feature-card">
          <div class="icon">☁️</div>
          <div class="title">試算表雲端同步</div>
          <div class="text">GAS 後端雙向同步，手機、平板、電腦名單即時一致</div>
        </div>
        <div class="feature-card">
          <div class="icon">🛍️</div>
          <div class="title">雙欄工作與好物</div>
          <div class="text">左欄工作認領、右欄好物分享（支援圖片與文檔附件）</div>
        </div>
        <div class="feature-card">
          <div class="icon">🛡️</div>
          <div class="title">防呆與防詐騙</div>
          <div class="text">名額與時段雙防呆，所有推播自動附加不可刪改警語</div>
        </div>
      </div>
    </div>

    <div class="cover-meta">
      <div><strong>正式網址</strong>https://tsai-py.github.io/respite-coffee-line/</div>
      <div><strong>LINE 官方帳號</strong>https://lin.ee/NdMnFXB</div>
      <div><strong>系統版本</strong>v3.2 (2026-12-28)</div>
    </div>
  </section>

  <!-- 第一章：系統特色 -->
  <section>
    <h1>一、 系統特色與雙版本架構說明</h1>
    <p>本系統為嘉義大林「志工喘息咖啡」專屬之 <strong>LINE 版</strong>系統，與原有「電話版喘息咖啡」完全獨立運作、資料互不干擾：</p>
    <table>
      <thead>
        <tr>
          <th>系統版本</th>
          <th>登入驗證方式</th>
          <th>會員加入機制</th>
          <th>核心特色</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>電話版喘息咖啡</strong></td>
          <td>10 碼手機號碼 + 生日 8 碼</td>
          <td>線上填表註冊，管理員審核</td>
          <td>適合無 LINE 帳號之長輩志工</td>
        </tr>
        <tr>
          <td><strong>LINE 版喘息咖啡</strong></td>
          <td>LINE 帳號一鍵登入 (OAuth 2.1)</td>
          <td>單一官方專屬邀請碼制</td>
          <td>Google 試算表雲端雙向同步 + LINE 官方帳號推播 + PWA</td>
        </tr>
      </tbody>
    </table>

    <div class="alert-box tip">
      <div class="alert-title">🔒 資安與隱私保護設計</div>
      LINE Login Channel ID 為 <code>2011859834</code>；所有 Channel Secret、Access Token 均僅存放於 Google Apps Script 後端環境變數（Script Properties），管理員密碼採固定 SHA-256 雜湊驗證並具備 5 次錯誤鎖定 60 秒防護，絕不外洩至前端或公開文件。
    </div>
  </section>

  <!-- 第二章：使用者（志工）篇 -->
  <section>
    <h1>二、 第一部分：使用者（志工）篇</h1>

    <h2>2.1 加入官方帳號與 LINE 登入綁定</h2>
    <ol>
      <li><strong>加入官方帳號申請邀請碼：</strong>掃描首頁 QR Code 或點選 <code>https://lin.ee/NdMnFXB</code> 加入「志工喘息咖啡」LINE 官方帳號，於一對一聊天室留言（真實姓名、聯絡方式、想加入原因），管理員審核後將回覆官方專屬邀請碼。</li>
      <li><strong>LINE 一鍵登入與自動引導加好友：</strong>開啟 <code>https://tsai-py.github.io/respite-coffee-line/</code>，點擊「LINE 帳號登入」並授權讀取顯示名稱、大頭貼與 User ID（不蒐集 Email）；若尚未加入「志工喘息咖啡」官方帳號好友，系統已啟用 <code>bot_prompt=aggressive</code> 自動跳出加好友提示頁，點選「加入好友」即可同步接收後續群發與私訊通知。</li>
      <li><strong>輸入邀請碼開通：</strong>若點擊管理員分享的專屬連結（含 <code>?invite=...</code>）將自動開通；直接登入者請於彈窗輸入邀請碼並點選「驗證邀請碼並正式加入」，加入後資料立即自動同步至雲端。</li>
    </ol>

    <h2>2.2 志工個人工作台與時數證明</h2>
    <ul>
      <li><strong>個人名片與通訊資料：</strong>顯示 LINE 大頭貼、志工編號、所屬邀請碼與「已核准」狀態；可隨時修改聯絡手機與地址（自動同步雲端）。</li>
      <li><strong>三大時數統計：</strong>即時檢視「累計已兌換長照時數」、「進行中／待審時數」與「總服務場次」。</li>
      <li><strong>長照時數證明書：</strong>點擊「檢視我的長照時數證明」即可開啟正式格式證書並列印或存為 PDF。</li>
    </ul>

    <h2>2.3 首頁雙欄公佈欄（工作認領 &amp; 好物分享）</h2>
    <ul>
      <li><strong>左欄「志工工作發布」（淡黃紅底）：</strong>淡黃色卡片代表「開放認領」，淡紅色卡片代表「已額滿」並自動鎖定；過期工作自動隱藏歸檔。同一志工不可重複認領同一場次。</li>
      <li><strong>右欄「好物分享發布」（淡粉紅底）：</strong>瀏覽有機營養商品、長照優選物件、咖啡豆／咖啡包新品消息，支援檢視商品照片及下載／開啟說明文檔（PDF / Word / TXT）。</li>
    </ul>

    <div class="alert-box pink">
      <div class="alert-title">⚠️ 好物分享防詐騙提醒</div>
      ⚠️ 本群組僅提供好物資訊分享，不提供線上商品及任何交易，請勿被線上交易詐騙。每張好物卡片下方皆固定標示「僅提供資訊分享，不提供線上交易，請勿被詐騙」，如需選購請親洽喘息咖啡實體服務據點。
    </div>

    <h2>2.4 取消請假規則與 iPhone / iPad 加入主畫面</h2>
    <ul>
      <li><strong>一般取消：</strong>請至少於服務前 <strong>24 小時</strong>於 LINE 官方帳號一對一聊天通知管理員釋出名額。</li>
      <li><strong>當日臨時請假：</strong>請立即留言「緊急請假＋姓名＋時段」，由管理員協助調度。</li>
      <li><strong>加入主畫面（PWA）：</strong>iPhone / iPad 用 Safari 開啟網站 → 點選底部「分享」→「加入主畫面」，即可全螢幕如原生 App 般快速開啟。</li>
    </ul>
  </section>

  <!-- 第三章：系統管理者篇 -->
  <section class="page-break-before">
    <h1>三、 第二部分：系統管理者篇</h1>

    <h2>3.1 管理者登入與 7 大功能分頁</h2>
    <p>點擊頁尾「管理員登入」輸入管理員密碼（連續錯誤 5 次自動鎖定 60 秒）或透過已綁定之管理員 LINE 帳號登入。頂部導覽列可隨時切換「管理後台」與「前台預覽」，下方 7 大分頁（志工邀請碼管理、志工名冊管理、工作公告發布、好物分享發布、認領派工與審核、統計報表、系統設定）於電腦版一列均分呈現，未選中呈白底淡棕框線。</p>

    <h2>3.2 志工邀請碼管理與跨裝置雲端同步</h2>
    <ul>
      <li><strong>全系統單一官方邀請碼：</strong>支援一鍵「複製邀請碼」、「複製專屬邀請連結」、「轉發 LINE 好友／群組」與「變更此邀請碼」（預設 <code>DALINCOFFEE2027</code>，變更後自動同步雲端供全體新志工驗證）。</li>
      <li><strong>精簡雙行統計卡：</strong>一目了然掌握現行邀請碼、已加入志工人數與系統狀態。</li>
      <li><strong>LINE 綠色「🔄 立即同步雲端」按鈕：</strong>位於「透過此邀請碼加入之志工名冊」標題右側，管理員登入時會自動同步雲端，亦可隨時點擊此按鈕即時拉取最新加入的志工名單並顯示同步時間（如 <code>☁️ 已同步 17:45</code>）。</li>
    </ul>

    <h2>3.3 志工名冊管理與私訊推播</h2>
    <p>可依「全部／待審核／已核准」篩選志工名單，執行「同意加入」、「刪除」或「私訊推播」。私訊推播送出前會於預覽區自動附加不可刪改之完整防詐騙警語，GAS 後端送出前亦會再次強制檢查補齊。</p>

    <h2>3.4 工作公告發布與認領時數雙防呆審核</h2>
    <ul>
      <li><strong>工作公告發布：</strong>新增工作時內建日期防呆（不可選過去日期），可隨時編輯、調整狀態或刪除並自動同步雲端。</li>
      <li><strong>核心防呆 1（名額不可超領）：</strong>已核准人數達需求上限時，其餘申請自動鎖定為「🚫 名額已滿」，杜絕超額派工。</li>
      <li><strong>核心防呆 2（未到服務時段禁止提早核發）：</strong>必須於預訂服務日期與服務結束時間之後，「確認完成（時數入帳）」按鈕才會解鎖，確保時數核發精準無誤。</li>
    </ul>

    <h2>3.5 好物分享發布與全體公告推播</h2>
    <ul>
      <li><strong>粉紅色「＋ 發布新好物消息」：</strong>可上傳商品照片（自動壓縮）與說明文檔（PDF / Word / TXT 最大 1.5MB 或雲端連結），上架後即時顯示於首頁右欄。</li>
      <li><strong>LINE 綠色放大版「發送全體公告推播（含預估則數確認）」：</strong>
        <ul>
          <li>支援<strong>「官方帳號全體好友廣播（預設）」</strong>（Broadcast API）與<strong>「僅限已綁定真實 LINE 志工」</strong>（自動排除測試帳號）兩種模式。</li>
          <li>支援附加圖片（網址或本機上傳透過 GAS 產生公開圖檔），並強制自動附加防詐騙警語。</li>
          <li>送出前顯示預估消耗則數與本月剩餘額度（免費輕用量 200 則／月）。</li>
        </ul>
      </li>
    </ul>

    <h2>3.6 統計報表與系統設定</h2>
    <ul>
      <li><strong>統計報表：</strong>自動彙整總核發時數、出勤人次與待結算時數，支援 <strong>UTF-8 BOM Excel (CSV) 匯出</strong>（繁體中文不亂碼）與 A4 橫向列印。</li>
      <li><strong>系統設定：</strong>管理官方帳號連結與 QR Code、GAS 雲端後端網址、每月推播額度、管理員 LINE 帳號綁定與 JSON 資料庫備份還原；另請於 LINE Developers Console 的 LINE Login 頻道（<code>2011859834</code>）→「Basic settings」→「Linked LINE Official Account」連結「志工喘息咖啡」，以啟用登入時自動引導加好友。</li>
    </ul>
  </section>

  <!-- 第四章：常見問題 FAQ -->
  <section class="keep-together">
    <h1>四、 常見問題與疑難排解 (FAQ)</h1>

    <div class="alert-box tip">
      <div class="alert-title">Q1：志工已經在手機用 LINE 加入，為什麼管理員電腦還沒看到？</div>
      請於管理後台「志工邀請碼管理」點擊 LINE 綠色「🔄 立即同步雲端」按鈕；若志工是在啟用雲端同步前就已加入，請志工重新點開網頁一次即可自動補上傳至 Google 試算表。
    </div>

    <div class="alert-box caution">
      <div class="alert-title">Q2：為什麼服務當天管理員按「確認完成」仍無法核發時數？</div>
      系統設有精確到分鐘之服務時段防呆。例如工作時段為 <code>09:00 - 12:00</code>，系統必須在當天 12:00 服務時段正式結束之後，才會解鎖核發時數按鈕。
    </div>

    <div class="alert-box important">
      <div class="alert-title">Q3：網站更新後，電腦或手機畫面沒有出現新按鈕怎麼辦？</div>
      因系統支援 PWA 離線快取，電腦版請按 <code>Ctrl + F5</code> 強制重新整理，手機版請完全關閉網頁分頁後重新開啟即可載入最新版本。
    </div>

    <div class="alert-box tip">
      <div class="alert-title">Q4：為什麼志工已經登入網站，卻沒有收到 LINE 官方帳號群發推播？</div>
      依 LINE 規定，必須先將「志工喘息咖啡」官方帳號（<code>https://lin.ee/NdMnFXB</code>）加為好友才收得到推播。請對方點擊加好友連結，或重新按一次「LINE 帳號登入」依自動跳出的引導加入好友即可。
    </div>

    <div class="alert-box pink">
      <div class="alert-title">Q5：好物分享區可以在網路上直接付款購買嗎？</div>
      絕對不行！⚠️ 本群組僅提供好物資訊分享，不提供線上商品及任何交易，請勿被線上交易詐騙。如需了解或選購，請親洽喘息咖啡實體服務據點。
    </div>

    <div class="doc-footer">
      嘉義大林・志工喘息咖啡 ｜ LINE版 系統使用手冊 (v3.2 · 2026-12-28) ｜ https://tsai-py.github.io/respite-coffee-line/
    </div>
  </section>

</body>
</html>`;

const tempHtmlPath = path.join(__dirname, 'line_manual_for_pdf.html');
fs.writeFileSync(tempHtmlPath, htmlContent, 'utf8');
console.log('HTML template written to:', tempHtmlPath);

const outputPdfPath = path.join(__dirname, '..', 'LINE版_喘息咖啡志工長照時數認領與媒合管理系統_使用手冊.pdf');
const shortPdfPath = path.join(__dirname, '..', 'LINE版系統使用手冊.pdf');
const artifactDir = 'C:\\Users\\tsai_\\.gemini\\antigravity\\brain\\5b4dd079-656d-4aee-ac90-96d1a8581f8b';
const artifactPdfPath = path.join(artifactDir, 'LINE版系統使用手冊.pdf');

const edgeExe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const tmpProfile = path.join(os.tmpdir(), 'edge_pdf_' + Date.now());
const printCmd = `"${edgeExe}" --headless=new --disable-gpu --no-first-run --user-data-dir="${tmpProfile}" --no-pdf-header-footer --print-to-pdf="${outputPdfPath}" "file:///${tempHtmlPath.replace(/\\/g, '/')}"`;

console.log('Running Microsoft Edge headless print command...');
try {
  execSync(printCmd, { timeout: 20000 });
} catch (e) {
  // Edge headless sometimes lingers briefly after writing PDF on Windows
}

if (fs.existsSync(outputPdfPath) && fs.statSync(outputPdfPath).size > 50000) {
  const size = fs.statSync(outputPdfPath).size;
  console.log(`SUCCESS: Output PDF generated at: ${outputPdfPath} (${size} bytes)`);
  fs.copyFileSync(outputPdfPath, shortPdfPath);
  console.log(`Copied to: ${shortPdfPath}`);
  if (fs.existsSync(artifactDir)) {
    fs.copyFileSync(outputPdfPath, artifactPdfPath);
    console.log(`Copied to artifact directory: ${artifactPdfPath}`);
  }
} else {
  console.error('FAIL: PDF generation output not found.');
  process.exit(1);
}
