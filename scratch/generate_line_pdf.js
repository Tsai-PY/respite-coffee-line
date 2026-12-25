const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('=== Generating High-Quality PDF Manual for LINE Edition ===');

// HTML Template with professional A4 print styling (LINE Theme: LINE Green + Warm Coffee)
const htmlContent = `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <title>LINE版 志工喘息咖啡 - 長照時數認領與媒合管理系統 系統使用手冊</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 16mm 14mm 16mm 14mm;
    }

    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Microsoft JhengHei", "PingFang TC", "Noto Sans TC", "Segoe UI", Roboto, sans-serif;
      font-size: 10.5pt;
      line-height: 1.6;
      color: #1f2937;
      background: #ffffff;
      margin: 0;
      padding: 0;
    }

    /* 封面樣式 */
    .cover-page {
      height: 98vh;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
      padding: 35px 20px 25px 20px;
      text-align: center;
      border: 3px double #06C755;
      background: linear-gradient(180deg, #f0fdf4 0%, #ffffff 60%, #fdfbf7 100%);
    }

    .cover-header {
      margin-top: 20px;
    }

    .cover-badge-row {
      display: flex;
      justify-content: center;
      gap: 12px;
      margin-bottom: 20px;
    }

    .cover-tag-line {
      display: inline-block;
      padding: 6px 16px;
      background: #00B900;
      color: #ffffff;
      border-radius: 9999px;
      font-size: 11pt;
      font-weight: 700;
      letter-spacing: 1.5px;
    }

    .cover-tag-coffee {
      display: inline-block;
      padding: 6px 16px;
      background: #78350f;
      color: #ffffff;
      border-radius: 9999px;
      font-size: 11pt;
      font-weight: 700;
      letter-spacing: 1.5px;
    }

    .cover-title {
      font-size: 25pt;
      font-weight: 900;
      color: #065e00;
      margin: 15px 0 10px 0;
      line-height: 1.35;
      letter-spacing: 1px;
    }

    .cover-subtitle {
      font-size: 15pt;
      font-weight: 600;
      color: #8b5338;
      margin: 10px 0 20px 0;
      border-bottom: 2px solid #bbf7d0;
      padding-bottom: 12px;
      display: inline-block;
    }

    .cover-desc {
      font-size: 10.5pt;
      color: #374151;
      max-width: 620px;
      margin: 0 auto;
      line-height: 1.75;
    }

    .cover-features {
      display: flex;
      justify-content: center;
      gap: 12px;
      margin: 30px 0;
      flex-wrap: wrap;
    }

    .feature-card {
      flex: 1;
      min-width: 130px;
      max-width: 170px;
      background: #ffffff;
      border: 1px solid #dcfce7;
      border-radius: 12px;
      padding: 15px 10px;
      box-shadow: 0 2px 4px rgba(6, 199, 85, 0.08);
    }

    .feature-card .icon {
      font-size: 22pt;
      margin-bottom: 6px;
    }

    .feature-card .title {
      font-size: 11pt;
      font-weight: 800;
      color: #166534;
      margin-bottom: 4px;
    }

    .feature-card .text {
      font-size: 9pt;
      color: #4b5563;
      line-height: 1.4;
    }

    .cover-meta {
      border-top: 1px solid #e5e7eb;
      padding-top: 16px;
      display: flex;
      justify-content: space-around;
      font-size: 9.5pt;
      color: #4b5563;
      background: #f9fafb;
      border-radius: 8px;
      margin: 0 10px;
    }

    .cover-meta div strong {
      color: #111827;
      display: block;
      margin-bottom: 2px;
    }

    /* 內頁標題與階層 */
    h1 {
      font-size: 17pt;
      color: #065e00;
      border-bottom: 2.5px solid #00B900;
      padding-bottom: 6px;
      margin-top: 26px;
      margin-bottom: 14px;
      page-break-after: avoid;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    h2 {
      font-size: 13.5pt;
      color: #78350f;
      border-left: 4px solid #00B900;
      padding-left: 10px;
      margin-top: 20px;
      margin-bottom: 10px;
      page-break-after: avoid;
    }

    h3 {
      font-size: 11pt;
      color: #166534;
      margin-top: 14px;
      margin-bottom: 8px;
      page-break-after: avoid;
    }

    p {
      margin: 0 0 10px 0;
      text-align: justify;
    }

    ul, ol {
      margin: 0 0 12px 0;
      padding-left: 22px;
    }

    li {
      margin-bottom: 5px;
    }

    /* 表格樣式 */
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0 18px 0;
      font-size: 9.5pt;
      page-break-inside: avoid;
    }

    th, td {
      border: 1px solid #d1d5db;
      padding: 7px 10px;
      text-align: left;
    }

    th {
      background-color: #065e00;
      color: #ffffff;
      font-weight: 700;
    }

    tr:nth-child(even) {
      background-color: #f0fdf4;
    }

    /* 提示方塊 */
    .alert-box {
      border-radius: 8px;
      padding: 10px 14px;
      margin: 12px 0;
      font-size: 9.5pt;
      page-break-inside: avoid;
    }

    .alert-box.important {
      background-color: #eff6ff;
      border-left: 4px solid #2563eb;
      color: #1e3a8a;
    }

    .alert-box.tip {
      background-color: #f0fdf4;
      border-left: 4px solid #00B900;
      color: #14532d;
    }

    .alert-box.caution {
      background-color: #fffbeb;
      border-left: 4px solid #d97706;
      color: #92400e;
    }

    .alert-title {
      font-weight: 800;
      margin-bottom: 4px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .code-tag {
      background: #f3f4f6;
      border: 1px solid #e5e7eb;
      border-radius: 4px;
      padding: 1px 6px;
      font-family: Consolas, monospace;
      font-size: 9pt;
      color: #c2410c;
    }

    /* 分頁控制 */
    .page-break-before {
      page-break-before: always;
    }

    .keep-together {
      page-break-inside: avoid;
    }

    .doc-footer {
      margin-top: 30px;
      border-top: 1px solid #e5e7eb;
      padding-top: 10px;
      font-size: 8.5pt;
      color: #6b7280;
      text-align: center;
    }
  </style>
</head>
<body>

  <!-- 封面頁面 -->
  <div class="cover-page">
    <div class="cover-header">
      <div class="cover-badge-row">
        <span class="cover-tag-line">💬 LINE 官方授權版</span>
        <span class="cover-tag-coffee">☕ 喘息咖啡長照志工</span>
      </div>
      <div class="cover-title">LINE版 志工喘息咖啡</div>
      <div class="cover-subtitle">長照時數認領與媒合管理系統 · 系統使用手冊</div>
      <div class="cover-desc">
        守護家庭照顧者 · 咖啡溫馨陪伴 · LINE 一鍵登入與專屬邀請制長照時數媒合平台<br>
        提供即時工作看板、容量防呆控管、出勤日期核實、長照時數認證與雙重視角管理。
      </div>
    </div>

    <!-- 核心亮點卡片 -->
    <div class="cover-features">
      <div class="feature-card">
        <div class="icon">💬</div>
        <div class="title">LINE 官方登入</div>
        <div class="text">LINE Login 2.1 授權<br>免繁瑣密碼記憶</div>
      </div>
      <div class="feature-card">
        <div class="icon">🎫</div>
        <div class="title">專屬邀請制</div>
        <div class="text">管理員簽發邀請碼<br>一鍵轉發 LINE 好友</div>
      </div>
      <div class="feature-card">
        <div class="icon">🛡️</div>
        <div class="title">嚴格名額防呆</div>
        <div class="text">滿額自動閉門鎖定<br>不可超額登記派工</div>
      </div>
      <div class="feature-card">
        <div class="icon">🔒</div>
        <div class="title">時數日期守門</div>
        <div class="text">結束服務日前鎖定<br>杜絕提前誤發時數</div>
      </div>
    </div>

    <!-- 底部中繼資訊 -->
    <div class="cover-meta">
      <div>
        <strong>系統版本</strong>
        v3.0 (2026-12-26)
      </div>
      <div>
        <strong>LINE Channel ID</strong>
        2011859834
      </div>
      <div>
        <strong>初始管理者</strong>
        由提案管理者擔任最高管理者
      </div>
      <div>
        <strong>編撰日期</strong>
        2026 年 12 月 26 日
      </div>
    </div>
  </div>

  <!-- 第一章：系統架構與特色 -->
  <section>
    <h1>一、 雙系統獨立運作與 LINE 版特色說明</h1>
    <p>
      為兼顧不同年齡層與習慣之志工夥伴，本系統正式拆分為「<strong>電話版喘息咖啡</strong>」與「<strong>LINE 版喘息咖啡</strong>」兩套獨立系統並行運作。兩套系統資料庫完全隔離，本地資料儲存鍵值互不衝突：
    </p>

    <table>
      <thead>
        <tr>
          <th style="width: 18%;">系統版本</th>
          <th style="width: 25%;">實體檔案目錄</th>
          <th style="width: 22%;">會員登入機制</th>
          <th style="width: 35%;">會員加入限制與特色</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>電話版喘息咖啡</strong></td>
          <td><span class="code-tag">c:\\download\\respite-coffee-volunteer</span></td>
          <td>10 碼手機號碼 + 生日 8 碼</td>
          <td>開放式線上自主填表申請，由管理員於後台審核。適合習慣純手機號碼長輩。</td>
        </tr>
        <tr>
          <td><strong>LINE 版喘息咖啡</strong></td>
          <td><span class="code-tag">c:\\download\\respite-coffee-line</span></td>
          <td><strong>LINE 官方 OAuth 2.1</strong></td>
          <td><strong>嚴格邀請審核制</strong>：會員必須由管理員邀請才能加入（憑邀請碼或專屬邀請網址）。</td>
        </tr>
      </tbody>
    </table>

    <div class="alert-box tip">
      <div class="alert-title">🌟 LINE 版三大核心設計原則：</div>
      <ol>
        <li><strong>最高管理者初始保障</strong>：預設由您擔任第一位最高系統管理員，擁有專屬金鑰與「一鍵將當前登入之 LINE 帳號綁定為最高管理員」之特權。</li>
        <li><strong>會員必須由我邀請才能加入</strong>：未獲邀請之 LINE 用戶嘗試登入將被引導至「專屬邀請審核門檻 (Invite Gate)」，必須輸入有效邀請碼方可開通。</li>
        <li><strong>兩大鐵律防呆守護</strong>：
          <ul>
            <li><strong>名額防呆</strong>：認領名額絕對不可超過工作之需求名額，額滿即關閉認領，管理者後台審核亦禁止超額派工。</li>
            <li><strong>時數核發防呆</strong>：在預訂服務日期時段結束前，後台強制鎖定「確認完成 · 核發時數」按鈕，防止提前入帳。</li>
          </ul>
        </li>
      </ol>
    </div>
  </section>

  <!-- 第二章：使用者（志工）篇 -->
  <section class="page-break-before">
    <h1>二、 第一部分：使用者（志工）篇</h1>

    <h2>2.1 LINE 官方授權登入流程</h2>
    <p>
      志工夥伴開啟「LINE 版喘息咖啡」網站首頁，可透過頂部導覽列或頁面中央的綠色「<strong>LINE 帳號登入</strong>」按鈕開始服務：
    </p>
    <ol>
      <li>點擊「<strong>LINE 帳號登入</strong>」。</li>
      <li>系統自動跳轉至 LINE 官方登入頁面（使用 Channel ID: <code>2011859834</code>）。</li>
      <li>點擊「同意」授權系統讀取 LINE 暱稱、大頭貼與個人專屬用戶識別碼（User ID）。</li>
      <li>授權成功後，網頁將自動安全返回喘息咖啡系統。</li>
    </ol>

    <h2>2.2 專屬邀請審核門檻（邀請碼加入）</h2>
    <p>
      依據機構安全與人員素質管理規範，LINE 版全面實施「<strong>專屬邀請審核制</strong>」：
    </p>
    <ul>
      <li><strong>方式 A：透過管理員發送的邀請連結加入</strong><br>
        志工在 LINE 聊天室直接點擊帶有專屬參數的邀請連結（例如：<code>https://.../?invite=INV-202610-001</code>）。系統首頁會自動偵測並顯示迎賓橫幅，點擊 LINE 登入後即自動認證並開通志工身分！
      </li>
      <li><strong>方式 B：直接開啟首頁並手動輸入邀請碼</strong><br>
        若志工直接進入首頁登入，系統會彈出「<strong>專屬邀請審核門檻 (Invite Gate)</strong>」對話框。志工輸入管理員提供之專屬邀請碼後，點擊「驗證邀請碼並開通帳號」，即可順利完成審核進入個人工作台。
      </li>
    </ul>

    <h2>2.3 志工個人專屬工作台與資料維護</h2>
    <p>
      登入成功後，首頁即刻轉為「<strong>志工個人專屬工作台</strong>」：
    </p>
    <ul>
      <li><strong>志工名片卡</strong>：展示 LINE 頭像、LINE 暱稱與配發之識別代碼。志工可點擊「修改通訊資料」填寫聯絡手機與地址，方便活動即時聯絡。</li>
      <li><strong>三大時數儀表板</strong>：
        <ul>
          <li>🏆 <strong>累計已兌換長照時數</strong>：服務完畢且經確認入帳之總有效時數。</li>
          <li>⏳ <strong>進行中（待出勤）時數</strong>：已通過派工審核、等待出勤服務之時數。</li>
          <li>📋 <strong>服務歷程總場次</strong>：出勤累計總服務次數。</li>
        </ul>
      </li>
      <li><strong>時數證明榮譽卡</strong>：點擊「檢視時數證明 / 榮譽卡」可展開具備防偽浮水印的長照時數正式數位證書，支援一鍵列印存查。</li>
    </ul>

    <h2>2.4 工作公佈欄瀏覽與線上認領</h2>
    <p>
      志工可在公佈欄瀏覽最新發布之喘息咖啡服務項目。每張工作卡片載明：
    </p>
    <ul>
      <li><strong>服務項目與類別</strong>：吧台助手、陪伴關懷、點心備料、活動協同等。</li>
      <li><strong>服務日期與時段</strong>：例如 <code>2026/10/10 09:00 - 12:00</code>。</li>
      <li><strong>可兌換長照時數</strong>：例如 <code>+3.0 h</code>。</li>
      <li><strong>招募進度</strong>：即時顯示「需求人數 / 已核准人數」。</li>
    </ul>
    <p>
      點選「<strong>認領此工作</strong>」，在確認視窗中檢視時段並補充備註，即可一鍵送出申請！
    </p>

    <div class="alert-box important">
      <div class="alert-title">📌 志工認領名額防呆規則：</div>
      當工作之認領人數已達需求名額上限時，卡片將即時切換為「<strong>🚫 名額已滿</strong>」並鎖定按鈕，無法超額申請；且每位志工對同一場次工作不可重複登記。
    </div>
  </section>

  <!-- 第三章：系統管理者篇 -->
  <section class="page-break-before">
    <h1>三、 第二部分：系統管理者篇</h1>

    <h2>3.1 管理者登入與雙重視角切換</h2>
    <p>
      本系統預設由您擔任第一位最高系統管理員。管理者登入後，頂部導覽列提供雙重視角切換功能：
    </p>
    <ul>
      <li><strong>「🛡️ 管理後台」</strong>：進入後台進行全站業務管理（邀請碼、志工名單、工作公告、認領審核、統計報表、系統設定）。</li>
      <li><strong>「👁️ 前台預覽」</strong>：以志工第一人稱視角預覽公佈欄工作卡片排版與認領狀態，確保前台體驗流暢無誤。</li>
    </ul>

    <h2>3.2 專屬邀請碼發行與管理 (邀請碼管理)</h2>
    <p>
      這是 LINE 版核心管制作業。管理者可簽發專屬邀請碼以授權志工加入：
    </p>
    <ol>
      <li>點擊「<strong>＋ 建立新邀請碼</strong>」。</li>
      <li>輸入邀請名稱（如：「第一期手沖咖啡種子志工」）。</li>
      <li>設定類型：
        <ul>
          <li><strong>單次使用 (Single Use)</strong>：限 1 位志工使用，使用後自動失效，適合個別精準指派。</li>
          <li><strong>多次使用 (Multiple Use)</strong>：設定上限人數（如 10 人、50 人），額滿自動停止。</li>
        </ul>
      </li>
      <li>點擊發行後，系統提供兩種快捷分享工具：
        <ul>
          <li><strong>📋 複製邀請連結</strong>：一鍵複製帶有 <code>?invite=...</code> 之網址。</li>
          <li><strong>💬 一鍵轉發 LINE</strong>：自動啟動 LINE 應用程式，挑選好友或照顧者群組一鍵發送！</li>
        </ul>
      </li>
      <li>管理者可隨時查看每組邀請碼的「<strong>已使用名單</strong>」（包含哪位志工在何時加入），亦可手動撤銷停用。</li>
    </ol>

    <h2>3.3 志工名冊與資格審核 (志工名單審核)</h2>
    <p>
      檢視全體已透過邀請加入之志工名單，包含 LINE 頭像、LINE 暱稱、聯絡電話、加入使用的邀請碼與累計長照時數。管理者可執行核准、停權或刪除操作。
    </p>

    <h2>3.4 工作公告管理 (工作公告發布)</h2>
    <p>
      發布各場次喘息咖啡服務需求：
    </p>
    <ul>
      <li><strong>日期防呆</strong>：系統強制限制僅能選擇「今日或未來」的日期，防範誤填過期日期。</li>
      <li><strong>需求人數設定</strong>：精準設定每場次招募名額（如 1 人、2 人）。</li>
    </ul>

    <h2>3.5 認領派工與時數審核 (雙防呆核心)</h2>
    <p>
      當志工提出認領後，管理者於「認領派工審核」模組進行檢視，本模組嚴格遵循兩大鐵律：
    </p>

    <div class="alert-box caution">
      <div class="alert-title">核心規範 1：認領工作名額不可超過需求名額</div>
      當某項工作之已核准人數達到需求人數時，後台其餘申請之「同意派工」按鈕將自動轉為「<strong>🚫 名額已滿</strong>」並鎖定。若管理者點擊將跳出警告阻擋。若確需增派，請先至工作公告將名額上限調增。
    </div>

    <div class="alert-box caution">
      <div class="alert-title">核心規範 2：未到預訂服務日期時段前嚴格禁止提早核發時數</div>
      在預訂服務日期與結束時段到達之前，後台按鈕強制顯示為灰色「<strong>🔒 未到服務日 (待出勤)</strong>」。點擊會提示尚餘多少時間結束服務，嚴格禁止提前核發時數。待服務時段結束後，按鈕方解鎖為綠色「<strong>✔ 確認完成 (時數入帳)</strong>」。
    </div>

    <h2>3.6 統計報表、Excel 匯出與友善列印</h2>
    <p>
      系統即時彙整每週與全期長照時數統計：
    </p>
    <ul>
      <li><strong>📥 匯出 Excel (CSV) 報表</strong>：檔案內建 <strong>UTF-8 BOM 編碼</strong>，Microsoft Excel 雙擊直接開啟，繁體中文絕不亂碼！</li>
      <li><strong>🖨️ 友善列印報表</strong>：套用 A4 橫向無頁首頁尾專用報表樣式，方便主管機關備查。</li>
    </ul>

    <h2>3.7 系統設定、資料庫備份與 Netlify 發布</h2>
    <ul>
      <li><strong>👑 綁定您的 LINE 為最高管理員</strong>：登入真實 LINE 後，點擊「將目前登入的 LINE 帳號綁定為系統最高管理員」，日後登入直接解鎖最高權限。</li>
      <li><strong>LINE Developers 設定</strong>：將發布後的網址（如 <code>https://your-site.netlify.app/</code>）填入 Channel <code>2011859834</code> 的 Callback URL。</li>
      <li><strong>全站 JSON 備份與還原</strong>：支援一鍵下載完整資料庫存檔與匯入復原。</li>
      <li><strong>Netlify Drop 發布</strong>：將 <code>c:\\download\\respite-coffee-line</code> 資料夾直接拖入 <a href="https://app.netlify.com/drop">Netlify Drop</a> 即可秒級免費全球上線！</li>
    </ul>
  </section>

  <!-- 第四章：常見問題 FAQ -->
  <section class="page-break-before keep-together">
    <h1>四、 常見問題與疑難排解 (FAQ)</h1>

    <div class="alert-box tip">
      <div class="alert-title">Q1：志工點選「LINE 登入」為什麼跳出環境提示？</div>
      本機直接以 <code>file:///</code> 方式開啟時，瀏覽器安全性限制不允許跳轉至 LINE 官方驗證網址。此時可使用系統內建之 Sandbox 快速測試按鈕；若要體驗真實 LINE 授權，請拖曳發布至 Netlify 即可！
    </div>

    <div class="alert-box important">
      <div class="alert-title">Q2：志工反應輸入邀請碼提示「該邀請碼名額已滿」？</div>
      代表該組邀請碼為多次型且已達到管理員設定的使用人數上限（如上限 10 人已滿）。管理者可於後台「邀請碼管理」另外簽發一組新邀請碼。
    </div>

    <div class="alert-box caution">
      <div class="alert-title">Q3：為什麼服務當天管理員按「確認完成」仍無法核發時數？</div>
      系統設有精確到分鐘之服務時段防呆。例如工作時段為 <code>09:00 - 12:00</code>，系統必須在當天 12:00 服務時段正式結束之後，才會解鎖核發時數按鈕。
    </div>

    <div class="alert-box tip">
      <div class="alert-title">Q4：LINE 版與電話版喘息咖啡的資料會互相覆蓋嗎？</div>
      絕對不會！兩者目錄不同、儲存鍵值完全獨立隔離，管理員與志工可放心分開使用。
    </div>

    <div class="doc-footer">
      LINE版 志工喘息咖啡 - 長照時數認領與媒合管理系統 · 系統使用手冊 (v3.0 · 2026-12-26) · 守護照顧者與熱心志工
    </div>
  </section>

</body>
</html>`;

const tempHtmlPath = path.join(__dirname, 'line_manual_for_pdf.html');
fs.writeFileSync(tempHtmlPath, htmlContent, 'utf8');
console.log('HTML template written to:', tempHtmlPath);

// Target PDF paths
const outputPdfPath = path.join(__dirname, '..', 'LINE版_喘息咖啡志工長照時數認領與媒合管理系統_使用手冊.pdf');
const shortPdfPath = path.join(__dirname, '..', 'LINE版系統使用手冊.pdf');
const artifactDir = 'C:\\Users\\tsai_\\.gemini\\antigravity\\brain\\5b4dd079-656d-4aee-ac90-96d1a8581f8b';
const artifactPdfPath = path.join(artifactDir, 'LINE版系統使用手冊.pdf');

const edgeExe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const tmpProfile = path.join(require('os').tmpdir(), 'edge_pdf_' + Date.now());
const printCmd = `"${edgeExe}" --headless=new --disable-gpu --no-first-run --user-data-dir="${tmpProfile}" --no-pdf-header-footer --print-to-pdf="${outputPdfPath}" "file:///${tempHtmlPath.replace(/\\/g, '/')}"`;

console.log('Running Microsoft Edge headless print command...');
try {
  execSync(printCmd, { timeout: 25000 });
  
  if (fs.existsSync(outputPdfPath)) {
    const size = fs.statSync(outputPdfPath).size;
    console.log(`SUCCESS: Output PDF generated at: ${outputPdfPath} (${size} bytes)`);

    // Copy to short name
    fs.copyFileSync(outputPdfPath, shortPdfPath);
    console.log(`Copied to: ${shortPdfPath}`);

    // Copy to artifact directory
    if (fs.existsSync(artifactDir)) {
      fs.copyFileSync(outputPdfPath, artifactPdfPath);
      console.log(`Copied to artifact directory: ${artifactPdfPath}`);
    }
  } else {
    console.error('FAIL: PDF generation output not found.');
    process.exit(1);
  }
} catch (e) {
  console.error('Execution error:', e);
  process.exit(1);
}
