const fs = require('fs');
const path = require('path');
const os = require('os');
const { execSync } = require('child_process');

console.log('=== Generating Clean Volunteer Public Guide PDF (v3.1) ===');

const htmlContent = `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <title>嘉義大林・志工喘息咖啡 志工使用懶人包 (v3.2)</title>
  <style>
    @page { size: A4 portrait; margin: 14mm 14mm 14mm 14mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body {
      font-family: "Microsoft JhengHei", "PingFang TC", "Noto Sans TC", sans-serif;
      font-size: 10pt;
      line-height: 1.55;
      color: #1f2937;
      margin: 0;
      padding: 0;
    }
    .header-banner {
      background: linear-gradient(135deg, #065e00 0%, #6f4230 100%);
      color: #ffffff;
      padding: 18px 22px;
      border-radius: 14px;
      margin-bottom: 14px;
    }
    .header-banner h1 { margin: 0 0 4px 0; font-size: 18pt; font-weight: 900; }
    .header-banner p { margin: 0; font-size: 9.5pt; opacity: 0.92; }
    .grid-2 { display: flex; gap: 12px; margin-bottom: 12px; }
    .card {
      flex: 1;
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      padding: 12px 14px;
      background: #ffffff;
      page-break-inside: avoid;
    }
    .card.amber { background: #fffbeb; border-color: #fde68a; }
    .card.pink { background: #fdf2f8; border-color: #fbcfe8; }
    .card.green { background: #f0fdf4; border-color: #bbf7d0; }
    h2 {
      font-size: 11.5pt;
      color: #065e00;
      margin: 0 0 8px 0;
      padding-bottom: 4px;
      border-bottom: 1.5px solid #dcfce7;
    }
    ol, ul { margin: 0; padding-left: 18px; }
    li { margin-bottom: 4px; }
    .faq-box {
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      padding: 12px 14px;
      background: #f9fafb;
      margin-bottom: 12px;
      page-break-inside: avoid;
    }
    .faq-q { font-weight: 800; color: #78350f; margin-top: 6px; }
    .faq-a { margin: 2px 0 6px 0; color: #374151; }
    .footer {
      text-align: center;
      font-size: 8.5pt;
      color: #6b7280;
      border-top: 1px solid #e5e7eb;
      padding-top: 8px;
      margin-top: 10px;
    }
  </style>
</head>
<body>
  <div class="header-banner">
    <h1>☕ 嘉義大林・志工喘息咖啡｜志工使用懶人包</h1>
    <p>公開網站：https://tsai-py.github.io/respite-coffee-line/ ｜ LINE 官方帳號：https://lin.ee/NdMnFXB ｜ 版本：v3.2 (2026-12-28)</p>
  </div>

  <div style="background:#facc15; color:#1c1917; border:2px solid #eab308; border-radius:10px; padding:8px 12px; margin-bottom:12px; text-align:center; font-weight:900; font-size:9.5pt;">
    ⚠️ 本群組僅提供好物資訊分享，不提供線上商品及任何交易，請勿被線上交易詐騙
  </div>

  <div class="grid-2">
    <div class="card green">
      <h2>一、三步驟加入成為志工</h2>
      <ol>
        <li><strong>加入官方帳號申請：</strong>掃描首頁 QR Code 或點選 <code>https://lin.ee/NdMnFXB</code> 加入「志工喘息咖啡」LINE 官方帳號，於一對一聊天留言（真實姓名、聯絡方式、想加入原因）。</li>
        <li><strong>取得專屬邀請碼：</strong>經管理員審核後，將於一對一聊天回覆您專屬邀請碼（回覆時限：週一至週五 09:00–18:00，1–2 個工作天內）。</li>
        <li><strong>回網站輸入邀請碼並以 LINE 登入綁定：</strong>開啟網站輸入邀請碼並點選「以 LINE 帳號登入」（若尚未加官方帳號好友，登入畫面會自動引導點選「加入好友」，以確保收得到所有公告推播），完成綁定即可認領服務工作。</li>
      </ol>
    </div>

    <div class="card amber">
      <h2>二、服務簡介、地點與取消規則</h2>
      <ul>
        <li><strong>招募資格：</strong>年滿 18 歲、具關懷照顧者熱忱（無需餐飲證照，行前提供引導；未滿 18 歲須經法定代理人同意）。</li>
        <li><strong>服務地點：</strong>嘉義縣大林鎮喘息咖啡實體服務據點。</li>
        <li><strong>常見時段：</strong>單次約 2–3 小時（例：09:00–12:00、14:00–17:00）。</li>
        <li><strong>一般取消：</strong>請至少於服務前 <strong>24 小時</strong>於官方帳號一對一聊天通知管理員釋出名額。</li>
        <li><strong>當日臨時請假：</strong>請立即於官方帳號留言「緊急請假＋姓名＋時段」，管理員將儘速協助調度。</li>
      </ul>
    </div>
  </div>

  <div class="grid-2">
    <div class="card">
      <h2>三、工作認領與長照時數規則</h2>
      <ul>
        <li><strong>看板配色：</strong>淡黃色為「開放認領」，淡紅色為「已額滿」；已過期工作會自動結束歸檔。</li>
        <li><strong>名額控管：</strong>每梯次名額額滿即自動鎖定，同一工作不可重複認領。</li>
        <li><strong>時數入帳：</strong>服務當天準時簽到出勤，於服務時段結束後由管理員確認完成並核發長照時數，志工可隨時於個人工作台檢視與列印時數證明。</li>
      </ul>
    </div>

    <div class="card pink">
      <h2>四、好物分享公佈欄（非線上交易聲明）</h2>
      <ul>
        <li><strong>分享分類：</strong>有機營養商品、長照優選物件、咖啡豆 / 咖啡包新品消息。</li>
        <li><strong>圖片與說明文檔：</strong>每則好物皆可檢視商品照片，並可下載或開啟附帶之說明文檔（PDF / Word / TXT 等）。</li>
        <li><strong>⚠️ 防詐騙提醒：</strong>⚠️ 本群組僅提供好物資訊分享，不提供線上商品及任何交易，請勿被線上交易詐騙（如需選購，請親洽「喘息咖啡」實體服務據點）。</li>
      </ul>
    </div>
  </div>

  <div class="faq-box">
    <h2>五、志工常見問題 (FAQ) 與個人資料保護</h2>
    <div class="faq-q">Q1：沒有邀請碼怎麼辦？</div>
    <div class="faq-a">請加入「志工喘息咖啡」LINE 官方帳號（https://lin.ee/NdMnFXB），直接於一對一聊天留言您的姓名、聯絡方式與想加入原因（一對一聊天免費），管理員審核後將回覆邀請碼。</div>

    <div class="faq-q">Q2：iPhone / iPad 可以加到主畫面像 App 一樣使用嗎？</div>
    <div class="faq-a">可以！用 Safari 開啟網站後點選底部「分享」→「加入主畫面」，即可全螢幕快速啟動。</div>

    <div class="faq-q">Q3：系統會蒐集哪些個人資料？如何申請刪除？</div>
    <div class="faq-a">本團隊（嘉義大林・志工喘息咖啡服務團隊）透過 LINE 登入僅蒐集顯示名稱、LINE 識別碼（userId）與大頭貼（不蒐集 email）；聯絡資料僅供服務聯繫與時數登錄。如需查詢、更正、解除綁定或刪除個人資料，請於 LINE 官方帳號一對一聊天留言申請，1–2 個工作天內完成處理。</div>
  </div>

  <div class="footer">
    嘉義大林・志工喘息咖啡服務團隊 ｜ 志工公開使用懶人包 v3.2 (2026-12-28) ｜ 聯絡方式：LINE 官方帳號一對一聊天
  </div>
</body>
</html>`;

const tempHtmlPath = path.join(__dirname, 'volunteer_guide_for_pdf.html');
fs.writeFileSync(tempHtmlPath, htmlContent, 'utf8');

const outputPdfPath = path.join(__dirname, '..', 'LINE版志工使用懶人包.pdf');
const edgeExe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const tmpProfile = path.join(os.tmpdir(), 'edge_vol_pdf_' + Date.now());
const printCmd = `"${edgeExe}" --headless=new --disable-gpu --no-first-run --user-data-dir="${tmpProfile}" --no-pdf-header-footer --print-to-pdf="${outputPdfPath}" "file:///${tempHtmlPath.replace(/\\/g, '/')}"`;

try {
  execSync(printCmd, { timeout: 12000 });
} catch (e) {
  // Edge headless sometimes lingers briefly after writing PDF on Windows
}
if (fs.existsSync(outputPdfPath) && fs.statSync(outputPdfPath).size > 50000) {
  console.log('SUCCESS: Volunteer Guide PDF generated:', outputPdfPath, fs.statSync(outputPdfPath).size, 'bytes');
} else {
  console.error('FAIL: Volunteer Guide PDF not generated');
  process.exit(1);
}
