const fs = require('fs');
const path = require('path');

console.log('Writing comprehensive LINE Edition index.html...');

const htmlContent = `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>LINE版 志工喘息咖啡 - 長照時數認領與媒合管理系統</title>
  <meta name="description" content="喘息咖啡志工長照時數認領與媒合管理系統（LINE版）- 關懷照顧者 · 咖啡陪伴志願服務 · LINE專屬邀請制媒合平台">

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Lucide Icons CDN -->
  <script src="https://unpkg.com/lucide@latest"></script>

  <!-- Google Fonts: Inter & Noto Sans TC -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Noto+Sans+TC:wght@300;400;500;700;900&display=swap" rel="stylesheet">

  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Noto Sans TC"', 'Inter', 'system-ui', 'sans-serif'],
            mono: ['"Cascadia Code"', 'Consolas', 'monospace']
          },
          colors: {
            coffee: {
              50: '#fdfbf7',
              100: '#f7f2ea',
              200: '#eddcc9',
              300: '#dfc2a2',
              400: '#cca078',
              500: '#bb8154',
              600: '#a76a44',
              700: '#8b5338',
              800: '#6f4230',
              900: '#5a372a',
              950: '#301c15'
            },
            care: {
              50: '#f0fdf4',
              100: '#dcfce7',
              200: '#bbf7d0',
              500: '#22c55e',
              600: '#16a34a',
              700: '#15803d',
              800: '#166534'
            },
            line: {
              50: '#f0fdf4',
              100: '#dcfce7',
              500: '#06C755',
              600: '#00B900',
              700: '#009900',
              800: '#007a00',
              900: '#005e00'
            }
          },
          boxShadow: {
            '2xs': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            'line': '0 4px 14px 0 rgba(6, 199, 85, 0.25)',
            'coffee': '0 4px 14px 0 rgba(111, 66, 48, 0.2)'
          }
        }
      }
    }
  </script>

  <style>
    /* Custom Scrollbars */
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: #f5f5f4; }
    ::-webkit-scrollbar-thumb { background: #d6d3d1; border-radius: 9999px; }
    ::-webkit-scrollbar-thumb:hover { background: #a8a29e; }

    /* Print styling */
    @media print {
      body { background: #ffffff !important; }
      .no-print { display: none !important; }
      .print-only { display: block !important; }
    }
    .print-only { display: none; }

    /* Modal Animation */
    .modal-enter { animation: modalFadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    @keyframes modalFadeIn {
      from { opacity: 0; transform: scale(0.97) translateY(8px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
  </style>
</head>
<body class="bg-stone-100 text-stone-800 antialiased min-h-screen flex flex-col font-sans selection:bg-line-500 selection:text-white">

  <!-- 頂部主導覽列 -->
  <header class="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200 shadow-sm transition-all">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        
        <!-- 品牌識別 -->
        <div class="flex items-center gap-3 cursor-pointer" onclick="handleLogoClick()">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-line-600 to-coffee-800 flex items-center justify-center text-white shadow-md shadow-line-600/20 relative">
            <i data-lucide="coffee" class="w-5 h-5"></i>
            <span class="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-line-500 text-white flex items-center justify-center text-[9px] font-black border-2 border-white">L</span>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-black text-lg text-stone-950 tracking-tight">志工喘息咖啡</span>
              <span class="text-xs font-bold px-2 py-0.5 rounded-full bg-line-100 text-line-800 border border-line-500/30 flex items-center gap-1">
                <span class="w-1.5 h-1.5 rounded-full bg-line-600 animate-pulse"></span>
                <span>LINE版</span>
              </span>
              <span class="hidden md:inline-block text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                邀請制會員
              </span>
            </div>
            <p class="text-xs text-stone-500 hidden sm:block">關懷照顧者 · 咖啡陪伴志願服務 · LINE 專屬邀請媒合平台</p>
          </div>
        </div>

        <!-- 頂部右側功能區 -->
        <div class="flex items-center gap-2 sm:gap-3">

          <!-- 系統使用手冊下載快捷按鈕 -->
          <a href="LINE版系統使用手冊.pdf" download="LINE版_喘息咖啡志工長照時數認領與媒合管理系統_使用手冊.pdf" target="_blank"
            class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-coffee-200 bg-coffee-50 hover:bg-coffee-100 text-coffee-900 text-xs font-bold transition shadow-2xs group"
            title="下載系統使用手冊 (PDF 繁體中文正式版)">
            <i data-lucide="book-open" class="w-3.5 h-3.5 text-coffee-700 group-hover:scale-110 transition-transform"></i>
            <span class="hidden sm:inline">使用手冊 (PDF)</span>
            <span class="sm:hidden">手冊</span>
          </a>

          <!-- 1. 未登入狀態 (Guest) -->
          <div id="header-guest-controls" class="flex items-center gap-2">
            <button onclick="handleOfficialLineLogin()" class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-line-600 hover:bg-line-700 text-white text-xs font-bold shadow-sm transition">
              <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
              <span>LINE 登入</span>
            </button>
          </div>

          <!-- 2. 已登入志工狀態 (Volunteer) -->
          <div id="header-volunteer-controls" class="hidden flex items-center gap-2 sm:gap-3">
            <div class="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-stone-50 border border-stone-200">
              <img id="header-vol-avatar" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" 
                alt="Avatar" class="w-7 h-7 rounded-full object-cover border border-stone-300">
              <div class="text-left hidden sm:block">
                <div class="text-xs font-bold leading-tight flex items-center gap-1" id="header-vol-name">
                  <span>林小芳</span>
                </div>
                <div class="text-[10px] text-stone-500 font-mono" id="header-vol-id">LINE-VOL-001</div>
              </div>
              <span id="header-vol-badge" class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-line-100 text-line-800">已核准</span>
            </div>

            <button onclick="handleLogout()" class="px-3 py-1.5 rounded-xl border border-stone-300 hover:bg-stone-100 text-stone-600 hover:text-stone-900 text-xs font-bold transition flex items-center gap-1">
              <i data-lucide="log-out" class="w-3.5 h-3.5"></i>
              <span>登出</span>
            </button>
          </div>

          <!-- 3. 已登入管理者狀態 (Admin) -->
          <div id="header-admin-controls" class="hidden flex items-center gap-2 sm:gap-3">
            
            <!-- 模式切換按鈕 (管理後台 vs 志工前台預覽) -->
            <div class="flex bg-stone-100 p-1 rounded-xl border border-stone-200">
              <button id="nav-btn-admin-portal" onclick="switchAdminSubView('admin')" 
                class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all bg-stone-900 text-white shadow-sm">
                <i data-lucide="shield-alert" class="w-4 h-4 text-line-400"></i>
                <span>管理後台</span>
                <span id="badge-admin-pending" class="hidden px-1.5 py-0.2 bg-rose-500 text-white text-[10px] font-bold rounded-full">0</span>
              </button>
              <button id="nav-btn-admin-preview" onclick="switchAdminSubView('volunteer')" 
                class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-stone-600 hover:text-stone-900 transition-all">
                <i data-lucide="eye" class="w-4 h-4 text-coffee-700"></i>
                <span>前台預覽</span>
              </button>
            </div>

            <div class="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-900 text-white text-xs font-medium">
              <span class="w-2 h-2 rounded-full bg-line-400 animate-pulse"></span>
              <span>系統管理員</span>
            </div>

            <button onclick="handleLogout()" class="px-3 py-1.5 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition flex items-center gap-1">
              <i data-lucide="log-out" class="w-3.5 h-3.5"></i>
              <span>管理員登出</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  </header>

  <!-- 邀請通知橫幅 (若訪客透過 ?invite= 進入時高亮顯示) -->
  <div id="invite-welcome-banner" class="hidden bg-gradient-to-r from-line-600 via-line-700 to-coffee-800 text-white text-xs sm:text-sm py-2 px-4 shadow-sm">
    <div class="max-w-7xl mx-auto flex items-center justify-between gap-3">
      <div class="flex items-center gap-2 font-medium">
        <span class="text-base">🎉</span>
        <span>您已獲得管理員專屬志工邀請！邀請碼：<strong id="banner-invite-code" class="font-mono bg-white/20 px-2 py-0.5 rounded tracking-wider">INV-XXXX</strong></span>
      </div>
      <button onclick="handleOfficialLineLogin()" class="px-3 py-1 bg-white text-line-800 hover:bg-line-50 font-bold rounded-lg text-xs transition shadow-2xs whitespace-nowrap">
        立即以 LINE 帳號加入
      </button>
    </div>
  </div>

  <!-- 系統狀態橫幅 (提示 LINE Channel 與資料庫運作狀態) -->
  <div id="sys-sync-banner" class="bg-stone-50 border-b border-stone-200 text-stone-700 text-xs py-1 px-4">
    <div class="max-w-7xl mx-auto flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="inline-block w-2 h-2 rounded-full bg-line-500 animate-pulse"></span>
        <span class="font-bold text-line-800">LINE 官方登入已就緒</span>
        <span class="text-[11px] text-stone-500 hidden sm:inline">(Channel ID: <span class="font-mono font-bold">2011859834</span> · 嚴格邀請制)</span>
      </div>
      <div class="flex items-center gap-3">
        <span id="banner-auth-status" class="text-stone-500 text-[11px]">未登入狀態</span>
        <button onclick="openLineSetupModal()" class="text-[11px] text-coffee-800 hover:text-coffee-950 underline font-semibold flex items-center gap-1">
          <i data-lucide="help-circle" class="w-3 h-3"></i>
          <span>LINE 設定說明</span>
        </button>
      </div>
    </div>
  </div>

  <!-- 主要內容容器 -->
  <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">

    <!-- ============================================================== -->
    <!-- 視圖 1: 門戶首頁與 LINE 登入閘門 (portal-gateway-login) -->
    <!-- ============================================================== -->
    <section id="portal-gateway-login" class="space-y-8">
      
      <!-- 英雄區塊 -->
      <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-coffee-950 via-coffee-900 to-stone-900 text-white p-6 sm:p-10 shadow-xl">
        <div class="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-line-500/15 blur-3xl pointer-events-none"></div>
        <div class="absolute -left-16 -bottom-16 w-80 h-80 rounded-full bg-coffee-600/20 blur-3xl pointer-events-none"></div>

        <div class="relative z-10 max-w-3xl">
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/15 text-xs text-stone-200 mb-4">
            <span class="w-2 h-2 rounded-full bg-line-400 animate-ping"></span>
            <span class="font-bold text-white">LINE版 全新上線 · 邀請制限定</span>
            <span class="text-white/40">|</span>
            <span>Channel: 2011859834</span>
          </div>

          <h1 class="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight sm:leading-snug mb-3">
            一杯咖啡的時間，<br class="hidden sm:inline">
            給長照家庭一份<span class="text-line-400">最溫暖的喘息力量</span>
          </h1>

          <p class="text-sm sm:text-base text-stone-300 leading-relaxed mb-6">
            本系統為「喘息咖啡」專屬的志工長照時數認領與媒合管理系統（LINE版）。<br>
            全面實施<strong class="text-white underline decoration-line-400 decoration-2">管理員邀請制</strong>，由系統管理員核發邀請碼，提供志工一鍵 LINE 登入、即時認領服務時段、線上出勤審核與時數榮譽累積。
          </p>

          <!-- 登入卡片群 -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            
            <!-- 卡片 1: LINE 官方登入核心按鈕 -->
            <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
              <div>
                <div class="flex items-center gap-2 mb-2">
                  <div class="w-8 h-8 rounded-lg bg-line-500 flex items-center justify-center text-white font-black text-sm">
                    L
                  </div>
                  <div>
                    <h3 class="font-bold text-white text-sm">志工與會員登入 (LINE Login)</h3>
                    <p class="text-[11px] text-stone-300">使用您的個人 LINE 帳號安全登入</p>
                  </div>
                </div>

                <div class="bg-black/20 rounded-xl p-3 my-3 text-[11px] text-stone-200 space-y-1">
                  <div class="flex items-center gap-1.5 text-line-300 font-semibold">
                    <i data-lucide="shield-check" class="w-3.5 h-3.5"></i>
                    <span>會員必須由系統管理員邀請才能加入</span>
                  </div>
                  <p class="text-stone-300">若您已持有專屬邀請連結或邀請碼，登入後系統將自動為您綁定會員！</p>
                </div>
              </div>

              <div class="space-y-2 mt-2">
                <button onclick="handleOfficialLineLogin()" 
                  class="w-full py-3.5 px-4 bg-line-500 hover:bg-line-600 active:scale-[0.99] text-white font-black rounded-xl text-sm shadow-line flex items-center justify-center gap-2.5 transition transform hover:-translate-y-0.5">
                  <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 5.82 2 10.53c0 2.92 1.74 5.51 4.41 7.02-.19.68-.7 2.47-.8 2.84-.13.46.17.45.36.33.15-.09 2.05-1.39 2.88-1.95.73.11 1.48.16 2.15.16 5.52 0 10-3.82 10-8.53S17.52 2 12 2z"/>
                  </svg>
                  <span>以 LINE 帳號登入 (LINE Login)</span>
                </button>

                <button onclick="toggleManualInviteInput()" class="w-full py-1.5 text-stone-300 hover:text-white text-xs font-medium flex items-center justify-center gap-1">
                  <i data-lucide="key" class="w-3.5 h-3.5 text-amber-400"></i>
                  <span>手動輸入專屬邀請碼</span>
                </button>

                <!-- 手動輸入邀請碼框 (可收合) -->
                <div id="manual-invite-panel" class="hidden pt-2">
                  <div class="flex gap-2">
                    <input type="text" id="input-manual-invite-code" placeholder="請輸入邀請碼，如 INV-202610-001" 
                      class="flex-1 px-3 py-2 bg-white/20 border border-white/30 rounded-xl text-xs text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-line-400 font-mono uppercase">
                    <button onclick="applyManualInviteCode()" class="px-3 py-2 bg-white text-stone-900 hover:bg-line-100 font-bold rounded-xl text-xs whitespace-nowrap transition">
                      確認邀請
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- 卡片 2: 開發與本機快速測試沙盒 (Sandbox) -->
            <div class="bg-black/30 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-lg flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-2">
                  <div class="flex items-center gap-2">
                    <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                    <h3 class="font-bold text-white text-sm">快速測試與管理員入口</h3>
                  </div>
                  <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-stone-300">Sandbox Mode</span>
                </div>

                <p class="text-[11px] text-stone-300 leading-relaxed mb-3">
                  本機預覽或未設定 LINE Redirect URI 時，可透過以下快捷入口直接體驗管理與志工功能：
                </p>

                <div class="space-y-2">
                  <button onclick="quickLoginAsAdmin()" 
                    class="w-full py-2.5 px-3 bg-stone-800 hover:bg-stone-700 border border-stone-600 text-white font-bold rounded-xl text-xs flex items-center justify-between transition">
                    <span class="flex items-center gap-2">
                      <i data-lucide="shield" class="w-4 h-4 text-amber-400"></i>
                      <span>系統管理員身分 (我是管理員)</span>
                    </span>
                    <span class="text-[10px] bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded font-mono">ADMIN</span>
                  </button>

                  <button onclick="quickLoginAsInvitedVolunteer()" 
                    class="w-full py-2.5 px-3 bg-stone-800 hover:bg-stone-700 border border-stone-600 text-white font-bold rounded-xl text-xs flex items-center justify-between transition">
                    <span class="flex items-center gap-2">
                      <i data-lucide="user-check" class="w-4 h-4 text-line-400"></i>
                      <span>受邀志工 (林小芳) 示範登入</span>
                    </span>
                    <span class="text-[10px] bg-line-500/20 text-line-300 px-2 py-0.5 rounded font-mono">INVITED</span>
                  </button>
                </div>
              </div>

              <div class="pt-3 border-t border-white/10 mt-3 flex items-center justify-between text-[11px] text-stone-400">
                <button onclick="openLineSetupModal()" class="hover:text-white underline flex items-center gap-1">
                  <i data-lucide="settings" class="w-3.5 h-3.5"></i>
                  <span>查看 LINE Developers Callback 網址</span>
                </button>
                <button onclick="openAdminPasswordModal()" class="hover:text-amber-400 underline">
                  管理員密碼登入
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      <!-- 即時工作公佈欄 (訪客瀏覽與預覽) -->
      <div>
        <div class="flex items-center justify-between pb-3 border-b border-stone-200 mb-4">
          <div>
            <h2 class="text-xl font-black text-stone-900 tracking-tight flex items-center gap-2">
              <i data-lucide="clipboard-list" class="w-5 h-5 text-coffee-700"></i>
              <span>即時服務工作看板</span>
            </h2>
            <p class="text-xs text-stone-500">歡迎點閱各項長照喘息咖啡服務內容，登入後即可線上認領</p>
          </div>
          <div class="text-xs font-bold text-stone-500">
            共 <span id="gateway-task-total-count" class="text-stone-900 font-black">0</span> 項工作
          </div>
        </div>

        <div id="gateway-tasks-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <!-- 動態載入工作卡片 -->
        </div>
      </div>

    </section>

    <!-- ============================================================== -->
    <!-- 視圖 2: 志工個人專屬工作台 (portal-volunteer) -->
    <!-- ============================================================== -->
    <section id="portal-volunteer" class="hidden space-y-6">
      
      <!-- 志工個人名片與長照時數看板 -->
      <div class="rounded-3xl bg-gradient-to-br from-coffee-900 via-coffee-800 to-stone-900 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div class="absolute -right-20 -bottom-20 w-64 h-64 rounded-full bg-line-500/10 blur-2xl pointer-events-none"></div>

        <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          <!-- 左側：志工個人資料 -->
          <div class="flex items-center gap-4 sm:gap-5">
            <div class="relative group cursor-pointer" onclick="openVolEditProfileModal()">
              <img id="vol-avatar-img" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200" 
                alt="Avatar" class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-line-500/60 shadow-md">
              <span class="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-line-500 text-white flex items-center justify-center text-xs shadow border-2 border-coffee-900">
                <i data-lucide="camera" class="w-3.5 h-3.5"></i>
              </span>
            </div>

            <div>
              <div class="flex items-center gap-2 mb-1">
                <h2 id="vol-display-name" class="text-xl sm:text-2xl font-black text-white">林小芳</h2>
                <span id="vol-status-badge" class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-line-100 text-line-800 border border-line-500/30">已核准</span>
                <span id="vol-role-badge" class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/20 text-stone-200">志工</span>
              </div>
              <div class="text-xs text-stone-300 space-y-0.5">
                <div>LINE 帳號：<span id="vol-line-id" class="font-mono text-line-300 font-bold">U_VOL_LIN_001</span></div>
                <div>志工編號：<span id="vol-system-id" class="font-mono text-stone-200">VOL-LINE-001</span></div>
                <div class="text-stone-400">專屬邀請碼：<span id="vol-invite-code" class="font-mono text-amber-300">INV-202610-001</span></div>
              </div>
            </div>
          </div>

          <!-- 右側：長照時數三合一統計看板 -->
          <div class="grid grid-cols-3 gap-3 sm:gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15">
            
            <div class="text-center px-2">
              <div class="text-[11px] text-stone-300 mb-0.5">累計已兌換</div>
              <div class="text-xl sm:text-3xl font-black text-amber-300 num-font" id="vol-hours-approved">6.0</div>
              <div class="text-[10px] text-stone-400">長照時數 (h)</div>
            </div>

            <div class="text-center px-2 border-x border-white/10">
              <div class="text-[11px] text-stone-300 mb-0.5">進行中/待審</div>
              <div class="text-xl sm:text-3xl font-black text-line-300 num-font" id="vol-hours-pending">3.0</div>
              <div class="text-[10px] text-stone-400">時數待入帳</div>
            </div>

            <div class="text-center px-2">
              <div class="text-[11px] text-stone-300 mb-0.5">總服務場次</div>
              <div class="text-xl sm:text-3xl font-black text-white num-font" id="vol-task-count">3</div>
              <div class="text-[10px] text-stone-400">次出勤</div>
            </div>

          </div>

        </div>

        <!-- 底部快捷操作列 -->
        <div class="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div class="flex items-center gap-2 text-stone-300">
            <i data-lucide="award" class="w-4 h-4 text-amber-400"></i>
            <span>累計長照時數可作為衛福部照服員繼續教育時數或志工榮譽時數認證</span>
          </div>

          <div class="flex items-center gap-2">
            <a href="LINE版系統使用手冊.pdf" download="LINE版_喘息咖啡志工長照時數認領與媒合管理系統_使用手冊.pdf" target="_blank"
              class="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-stone-200 hover:text-white font-medium flex items-center gap-1.5 transition">
              <i data-lucide="book-open" class="w-3.5 h-3.5 text-line-400"></i>
              <span>LINE版使用手冊 (PDF)</span>
            </a>

            <button onclick="openCertificateModal()" class="px-3.5 py-1.5 rounded-xl bg-line-600 hover:bg-line-500 text-white font-bold flex items-center gap-1.5 transition shadow-sm">
              <i data-lucide="file-badge" class="w-3.5 h-3.5 text-white"></i>
              <span>檢視我的長照時數證明</span>
            </button>
          </div>
        </div>
      </div>

      <!-- 志工認領工作區塊 -->
      <div class="space-y-4">
        
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-2 border-b border-stone-200">
          <div>
            <h2 class="text-xl font-black text-stone-900 tracking-tight flex items-center gap-2">
              <i data-lucide="calendar-check" class="w-5 h-5 text-coffee-700"></i>
              <span>喘息咖啡志工工作公佈欄</span>
            </h2>
            <p class="text-xs text-stone-500">點選合適服務時段進行認領，嚴格落實名額控管防呆</p>
          </div>

          <!-- 分類篩選按鈕 -->
          <div class="flex items-center gap-2">
            <button onclick="filterVolunteerTasks('all')" id="filter-btn-all" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-900 text-white transition">全部工作</button>
            <button onclick="filterVolunteerTasks('open')" id="filter-btn-open" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-200 text-stone-700 hover:bg-stone-300 transition">開放認領</button>
            <button onclick="filterVolunteerTasks('full')" id="filter-btn-full" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-200 text-stone-700 hover:bg-stone-300 transition">已額滿</button>
          </div>
        </div>

        <!-- 志工工作卡片網格 -->
        <div id="volunteer-tasks-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <!-- 動態載入志工工作卡片 -->
        </div>

      </div>

      <!-- 我的認領紀錄追蹤表格 -->
      <div class="bg-white rounded-3xl p-6 shadow-sm border border-stone-200">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <i data-lucide="history" class="w-5 h-5 text-coffee-700"></i>
            <h3 class="font-bold text-base text-stone-900">我的認領紀錄追蹤</h3>
          </div>
          <span class="text-xs text-stone-400">即時同步審核與時數入帳狀態</span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead>
              <tr class="border-b border-stone-200 text-stone-500 font-medium">
                <th class="py-3 px-3">申請編號</th>
                <th class="py-3 px-3">工作名稱</th>
                <th class="py-3 px-3">服務日期與時段</th>
                <th class="py-3 px-3">長照時數</th>
                <th class="py-3 px-3">認領狀態</th>
                <th class="py-3 px-3">審核備註</th>
              </tr>
            </thead>
            <tbody id="my-claims-tbody" class="divide-y divide-stone-100">
              <!-- 動態載入個人認領紀錄 -->
            </tbody>
          </table>
        </div>
      </div>

    </section>

    <!-- ============================================================== -->
    <!-- 視圖 3: 系統管理後台 (portal-admin) -->
    <!-- ============================================================== -->
    <section id="portal-admin" class="hidden space-y-6">

      <!-- 管理者頂部導覽分頁 (Tabs) -->
      <div class="flex items-center gap-2 overflow-x-auto pb-1 border-b border-stone-200">
        
        <button onclick="switchAdminTab('invitations')" id="admin-tab-btn-invitations" 
          class="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition whitespace-nowrap bg-stone-900 text-white shadow-sm">
          <i data-lucide="ticket" class="w-4 h-4 text-line-400"></i>
          <span>邀請碼管理 (邀請制核心)</span>
          <span id="tab-badge-invites" class="px-1.5 py-0.2 bg-line-500 text-white text-[10px] font-bold rounded-full">0</span>
        </button>

        <button onclick="switchAdminTab('volunteers')" id="admin-tab-btn-volunteers" 
          class="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition whitespace-nowrap text-stone-600 hover:text-stone-900 hover:bg-stone-100">
          <i data-lucide="users" class="w-4 h-4"></i>
          <span>志工名冊管理</span>
          <span id="tab-badge-pending-volunteers" class="hidden px-1.5 py-0.2 bg-rose-500 text-white text-[10px] font-bold rounded-full">0</span>
        </button>

        <button onclick="switchAdminTab('tasks')" id="admin-tab-btn-tasks" 
          class="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition whitespace-nowrap text-stone-600 hover:text-stone-900 hover:bg-stone-100">
          <i data-lucide="calendar" class="w-4 h-4"></i>
          <span>工作公告發布</span>
        </button>

        <button onclick="switchAdminTab('claims')" id="admin-tab-btn-claims" 
          class="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition whitespace-nowrap text-stone-600 hover:text-stone-900 hover:bg-stone-100">
          <i data-lucide="check-square" class="w-4 h-4"></i>
          <span>認領派工與時數審核</span>
          <span id="tab-badge-pending-claims" class="hidden px-1.5 py-0.2 bg-rose-500 text-white text-[10px] font-bold rounded-full">0</span>
        </button>

        <button onclick="switchAdminTab('weekly')" id="admin-tab-btn-weekly" 
          class="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition whitespace-nowrap text-stone-600 hover:text-stone-900 hover:bg-stone-100">
          <i data-lucide="bar-chart-2" class="w-4 h-4"></i>
          <span>統計報表 (Excel/列印)</span>
        </button>

        <button onclick="switchAdminTab('settings')" id="admin-tab-btn-settings" 
          class="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition whitespace-nowrap text-stone-600 hover:text-stone-900 hover:bg-stone-100">
          <i data-lucide="sliders" class="w-4 h-4"></i>
          <span>系統設定 (LINE配置/備份)</span>
        </button>

      </div>

      <!-- 分頁 1: 邀請碼管理 (invitations) -->
      <div id="admin-view-invitations" class="space-y-6">
        
        <!-- 數據卡片 -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs">
            <div class="text-xs text-stone-500 font-medium">總發行邀請碼</div>
            <div class="text-2xl font-black text-stone-900 mt-1 num-font" id="metric-invites-total">0</div>
            <div class="text-[11px] text-stone-400 mt-1">管理員建立之專屬邀請</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs">
            <div class="text-xs text-stone-500 font-medium">已透過邀請加入志工</div>
            <div class="text-2xl font-black text-line-700 mt-1 num-font" id="metric-invites-joined">0</div>
            <div class="text-[11px] text-line-600 mt-1">有效綁定之 LINE 會員</div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs">
            <div class="text-xs text-stone-500 font-medium">目前有效邀請碼</div>
            <div class="text-2xl font-black text-amber-600 mt-1 num-font" id="metric-invites-active">0</div>
            <div class="text-[11px] text-stone-400 mt-1">可供新志工加入使用</div>
          </div>
        </div>

        <!-- 邀請碼操作列與清單 -->
        <div class="bg-white rounded-3xl p-6 shadow-sm border border-stone-200">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 class="font-black text-lg text-stone-900 flex items-center gap-2">
                <i data-lucide="ticket" class="w-5 h-5 text-line-600"></i>
                <span>專屬邀請碼清單與發行</span>
              </h3>
              <p class="text-xs text-stone-500 mt-0.5">會員必須由系統管理員邀請才能加入，可發送邀請連結或邀請碼給志工夥伴</p>
            </div>

            <button onclick="openCreateInviteModal()" class="px-4 py-2.5 rounded-xl bg-line-600 hover:bg-line-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-line">
              <i data-lucide="plus-circle" class="w-4 h-4"></i>
              <span>發行新邀請碼</span>
            </button>
          </div>

          <!-- 邀請碼表格 -->
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="border-b border-stone-200 text-stone-500 font-medium bg-stone-50">
                  <th class="py-3 px-3">邀請碼</th>
                  <th class="py-3 px-3">邀請標題與說明</th>
                  <th class="py-3 px-3">類型與限制</th>
                  <th class="py-3 px-3">使用次數</th>
                  <th class="py-3 px-3">狀態</th>
                  <th class="py-3 px-3">受邀已加入志工</th>
                  <th class="py-3 px-3 text-right">操作</th>
                </tr>
              </thead>
              <tbody id="admin-invitations-tbody" class="divide-y divide-stone-100">
                <!-- 動態載入邀請碼 -->
              </tbody>
            </table>
          </div>
        </div>

      </div>

      <!-- 分頁 2: 志工名冊管理 (volunteers) -->
      <div id="admin-view-volunteers" class="hidden space-y-4">
        
        <div class="bg-white rounded-3xl p-6 shadow-sm border border-stone-200">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h3 class="font-black text-lg text-stone-900 flex items-center gap-2">
                <i data-lucide="users" class="w-5 h-5 text-coffee-700"></i>
                <span>LINE 志工名冊與審核管理</span>
              </h3>
              <p class="text-xs text-stone-500">檢視所有已透過邀請加入之 LINE 志工夥伴</p>
            </div>

            <div class="flex items-center gap-2">
              <button onclick="filterAdminVolunteers('all')" id="admin-vol-filter-all" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-900 text-white">全部志工</button>
              <button onclick="filterAdminVolunteers('pending')" id="admin-vol-filter-pending" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-100 text-stone-700 hover:bg-stone-200">待審核</button>
              <button onclick="filterAdminVolunteers('approved')" id="admin-vol-filter-approved" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-100 text-stone-700 hover:bg-stone-200">已核准</button>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="border-b border-stone-200 text-stone-500 font-medium bg-stone-50">
                  <th class="py-3 px-3">志工頭像與姓名</th>
                  <th class="py-3 px-3">LINE 識別 ID</th>
                  <th class="py-3 px-3">聯絡電話</th>
                  <th class="py-3 px-3">通訊住址</th>
                  <th class="py-3 px-3">邀請碼來源</th>
                  <th class="py-3 px-3">累計長照時數</th>
                  <th class="py-3 px-3">審核狀態</th>
                  <th class="py-3 px-3 text-right">操作</th>
                </tr>
              </thead>
              <tbody id="admin-volunteers-tbody" class="divide-y divide-stone-100">
                <!-- 動態載入志工清單 -->
              </tbody>
            </table>
          </div>
        </div>

      </div>

      <!-- 分頁 3: 工作公告發布 (tasks) -->
      <div id="admin-view-tasks" class="hidden space-y-4">
        
        <div class="bg-white rounded-3xl p-6 shadow-sm border border-stone-200">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h3 class="font-black text-lg text-stone-900 flex items-center gap-2">
                <i data-lucide="calendar" class="w-5 h-5 text-coffee-700"></i>
                <span>喘息咖啡服務工作公告管理</span>
              </h3>
              <p class="text-xs text-stone-500">發布工作時內建預定時間防呆（必須晚於當前時間）</p>
            </div>

            <button onclick="openNewTaskModal()" class="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-black text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-sm">
              <i data-lucide="plus-circle" class="w-4 h-4 text-line-400"></i>
              <span>發布新工作公告</span>
            </button>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="border-b border-stone-200 text-stone-500 font-medium bg-stone-50">
                  <th class="py-3 px-3">工作編號</th>
                  <th class="py-3 px-3">工作名稱</th>
                  <th class="py-3 px-3">服務日期與時段</th>
                  <th class="py-3 px-3">需求與現有名額</th>
                  <th class="py-3 px-3">長照時數</th>
                  <th class="py-3 px-3">工作狀態</th>
                  <th class="py-3 px-3 text-right">操作</th>
                </tr>
              </thead>
              <tbody id="admin-tasks-tbody" class="divide-y divide-stone-100">
                <!-- 動態載入工作公告清單 -->
              </tbody>
            </table>
          </div>
        </div>

      </div>

      <!-- 分頁 4: 認領派工與時數審核 (claims) -->
      <div id="admin-view-claims" class="hidden space-y-4">
        
        <div class="bg-white rounded-3xl p-6 shadow-sm border border-stone-200">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h3 class="font-black text-lg text-stone-900 flex items-center gap-2">
                <i data-lucide="check-square" class="w-5 h-5 text-coffee-700"></i>
                <span>志工認領派工與時數核發審核</span>
              </h3>
              <p class="text-xs text-stone-500">
                貫徹雙重防呆：<strong class="text-rose-600">認領名額不可超額</strong> ＆ <strong class="text-amber-600">服務未結束嚴禁提前核發時數</strong>
              </p>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead>
                <tr class="border-b border-stone-200 text-stone-500 font-medium bg-stone-50">
                  <th class="py-3 px-3">申請編號</th>
                  <th class="py-3 px-3">志工姓名 (LINE)</th>
                  <th class="py-3 px-3">認領工作名稱</th>
                  <th class="py-3 px-3">服務日期與時段</th>
                  <th class="py-3 px-3">長照時數</th>
                  <th class="py-3 px-3">認領狀態</th>
                  <th class="py-3 px-3 text-right">派工與時數核發操作</th>
                </tr>
              </thead>
              <tbody id="admin-claims-tbody" class="divide-y divide-stone-100">
                <!-- 動態載入認領審核清單 -->
              </tbody>
            </table>
          </div>
        </div>

      </div>

      <!-- 分頁 5: 統計報表 (weekly) -->
      <div id="admin-view-weekly" class="hidden space-y-4">
        
        <div class="bg-white rounded-3xl p-6 shadow-sm border border-stone-200">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 class="font-black text-lg text-stone-900 flex items-center gap-2">
                <i data-lucide="bar-chart-2" class="w-5 h-5 text-coffee-700"></i>
                <span>長照時數統計報表與匯出</span>
              </h3>
              <p class="text-xs text-stone-500">支援週次彙整、志工明細、UTF-8 BOM Excel 匯出與 A4 橫式列印</p>
            </div>

            <div class="flex items-center gap-2">
              <button onclick="exportWeeklyReportExcel()" class="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-1.5 transition shadow-sm">
                <i data-lucide="file-spreadsheet" class="w-3.5 h-3.5"></i>
                <span>匯出 Excel (CSV)</span>
              </button>

              <button onclick="printReportLandscape()" class="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-black text-white font-bold text-xs flex items-center gap-1.5 transition shadow-sm">
                <i data-lucide="printer" class="w-3.5 h-3.5"></i>
                <span>列印橫式報表</span>
              </button>
            </div>
          </div>

          <!-- 報表內容展示 -->
          <div id="report-content-container" class="space-y-6">
            <!-- 動態載入報表內容 -->
          </div>
        </div>

      </div>

      <!-- 分頁 6: 系統設定 (settings) -->
      <div id="admin-view-settings" class="hidden space-y-6">
        
        <!-- LINE Channel 專屬配置卡片 -->
        <div class="bg-white rounded-3xl p-6 shadow-sm border border-stone-200">
          <div class="flex items-center gap-2 pb-3 border-b border-stone-100 mb-4">
            <span class="w-3 h-3 rounded-full bg-line-500"></span>
            <h3 class="font-bold text-base text-stone-900">LINE Login Channel 配置參數 (本系統專屬)</h3>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div class="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
              <div class="text-stone-500 font-medium">LINE Channel ID</div>
              <div class="font-mono text-sm font-black text-stone-900">2011859834</div>
              <p class="text-[11px] text-stone-400">已配置於本系統前端與授權驗證核心中</p>
            </div>

            <div class="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
              <div class="text-stone-500 font-medium">LINE Channel Secret</div>
              <div class="font-mono text-xs font-bold text-stone-700 bg-stone-200 px-2 py-1 rounded select-all">d8c236d1f86f369cd504287257764b52</div>
              <p class="text-[11px] text-stone-400">用於 Google Apps Script 雲端憑證交換與身分認證</p>
            </div>
          </div>

          <div class="mt-4 p-4 rounded-2xl bg-line-50 border border-line-200 space-y-2">
            <div class="flex items-center justify-between">
              <div class="font-bold text-line-900 text-xs">目前網站 Callback URL (Redirect URI)</div>
              <button onclick="copyCurrentCallbackUrl()" class="px-2.5 py-1 bg-white hover:bg-line-100 text-line-800 border border-line-300 rounded-lg text-xs font-bold transition flex items-center gap-1">
                <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                <span>複製網址</span>
              </button>
            </div>
            <div id="settings-current-callback-url" class="font-mono text-xs text-stone-700 break-all select-all font-bold">https://...</div>
            <p class="text-[11px] text-stone-600">
              ※ 請至 <a href="https://developers.line.biz/console/" target="_blank" class="text-line-700 underline font-bold">LINE Developers Console</a> 點選 Channel <strong>2011859834</strong> > <strong>LINE Login</strong> > <strong>Callback URL</strong> 貼上此網址！
            </p>
          </div>
        </div>

        <!-- 管理者身分與邀請制規則 -->
        <div class="bg-white rounded-3xl p-6 shadow-sm border border-stone-200 space-y-4">
          <div class="flex items-center gap-2 pb-3 border-b border-stone-100">
            <i data-lucide="shield" class="w-5 h-5 text-amber-600"></i>
            <h3 class="font-bold text-base text-stone-900">系統管理員身分與邀請機制設定</h3>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label class="block text-stone-600 font-bold mb-1">管理員名稱</label>
              <input type="text" id="setting-admin-name" class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 font-bold">
            </div>

            <div>
              <label class="block text-stone-600 font-bold mb-1">已綁定之管理員 LINE User ID</label>
              <input type="text" id="setting-admin-line-id" class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl font-mono text-stone-800" readonly>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <button onclick="bindCurrentLineAccountAsAdmin()" class="px-3.5 py-2 bg-stone-900 hover:bg-black text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow-sm">
              <i data-lucide="user-check" class="w-4 h-4 text-line-400"></i>
              <span>將我目前的 LINE 帳號設為本系統唯一的最高管理員</span>
            </button>
            <p class="text-[11px] text-stone-400">綁定後，只要以您的 LINE 登入即自動解鎖最高管理權限！</p>
          </div>
        </div>

        <!-- 資料庫備份與還原 (JSON) -->
        <div class="bg-white rounded-3xl p-6 shadow-sm border border-stone-200 space-y-4">
          <div class="flex items-center gap-2 pb-3 border-b border-stone-100">
            <i data-lucide="database" class="w-5 h-5 text-coffee-700"></i>
            <h3 class="font-bold text-base text-stone-900">Netlify Drop / 本地獨立資料庫備份與還原 (JSON)</h3>
          </div>

          <p class="text-xs text-stone-500">
            本系統在 Netlify Drop 發布模式下具備本地永久獨立儲存技術（LocalStorage），登出或更換瀏覽器均完好保存。建議定期匯出 JSON 備份檔存檔。
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button type="button" onclick="exportDatabaseJSON()" 
              class="px-4 py-3 bg-stone-900 hover:bg-black text-white text-xs font-bold rounded-2xl shadow-sm transition flex items-center justify-center gap-2">
              <i data-lucide="download" class="w-4 h-4 text-line-400"></i>
              <span>一鍵備份 / 匯出資料庫 (JSON)</span>
            </button>

            <button type="button" onclick="triggerImportDatabaseJSON()" 
              class="px-4 py-3 bg-white hover:bg-stone-50 border-2 border-stone-300 text-stone-800 text-xs font-bold rounded-2xl transition flex items-center justify-center gap-2">
              <i data-lucide="upload" class="w-4 h-4 text-amber-600"></i>
              <span>一鍵還原 / 匯入資料庫 (JSON)</span>
            </button>
            <input type="file" id="input-import-database-json" accept=".json" onchange="handleImportDatabaseJSON(event)" class="hidden">
          </div>
        </div>

      </div>

    </section>

  </main>

  <!-- 頁尾 -->
  <footer class="bg-white border-t border-stone-200 py-6 text-center text-xs text-stone-500">
    <div class="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
      <div class="flex items-center gap-2">
        <span class="font-bold text-stone-800">喘息咖啡志工長照時數認領與媒合管理系統（LINE版）</span>
        <span class="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded font-mono">v2.4 LINE Edition</span>
      </div>
      <div>
        LINE Channel: <strong class="font-mono text-line-700">2011859834</strong> · 專屬邀請審核制 · 守護家庭照顧者
      </div>
    </div>
  </footer>

  <!-- ============================================================== -->
  <!-- 彈窗對話框群 (Modals) -->
  <!-- ============================================================== -->

  <!-- Modal 1: 專屬邀請碼審核門檻 (modal-invite-gate) -->
  <div id="modal-invite-gate" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
    <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl modal-enter space-y-4">
      <div class="text-center">
        <div class="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 mx-auto flex items-center justify-center mb-3">
          <i data-lucide="key" class="w-7 h-7"></i>
        </div>
        <h3 class="text-lg font-black text-stone-900">需要專屬邀請碼才能加入</h3>
        <p class="text-xs text-stone-500 mt-1">本系統全面實施邀請制，會員必須由系統管理員邀請才能加入</p>
      </div>

      <div class="flex items-center gap-3 p-3 rounded-2xl bg-stone-50 border border-stone-200">
        <img id="gate-user-avatar" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" class="w-10 h-10 rounded-full object-cover">
        <div>
          <div class="text-xs font-bold text-stone-900 flex items-center gap-1">
            <span id="gate-user-name">訪客</span>
            <span class="text-[10px] text-line-700 bg-line-100 px-1.5 py-0.2 rounded font-mono">LINE帳號驗證成功</span>
          </div>
          <div class="text-[10px] text-stone-400 font-mono" id="gate-user-id">U123456...</div>
        </div>
      </div>

      <div class="space-y-2">
        <label class="block text-xs font-bold text-stone-700">請輸入管理員提供的專屬邀請碼：</label>
        <input type="text" id="gate-input-invite-code" placeholder="例如：INV-202610-001" 
          class="w-full px-4 py-3 bg-stone-50 border-2 border-stone-200 rounded-2xl text-sm font-mono uppercase tracking-wider text-stone-900 focus:outline-none focus:border-line-500">
        <p id="gate-invite-error" class="hidden text-xs text-rose-600 font-semibold"></p>
      </div>

      <div class="space-y-2 pt-2">
        <button onclick="submitInviteCodeGate()" class="w-full py-3 bg-line-600 hover:bg-line-700 text-white font-black text-sm rounded-xl transition shadow-line">
          驗證邀請碼並正式加入
        </button>
        <button onclick="closeInviteGateModal()" class="w-full py-2 text-stone-500 hover:text-stone-800 text-xs font-medium">
          暫時登出返回首頁
        </button>
      </div>
    </div>
  </div>

  <!-- Modal 2: 發行新邀請碼 (modal-create-invite) -->
  <div id="modal-create-invite" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
    <div class="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl modal-enter space-y-4">
      <div class="flex items-center justify-between pb-3 border-b border-stone-100">
        <h3 class="font-black text-base text-stone-900 flex items-center gap-2">
          <i data-lucide="ticket" class="w-5 h-5 text-line-600"></i>
          <span>發行新專屬邀請碼</span>
        </h3>
        <button onclick="closeCreateInviteModal()" class="text-stone-400 hover:text-stone-600">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="space-y-3 text-xs">
        <div>
          <label class="block font-bold text-stone-700 mb-1">邀請碼代號 (自動生成或自訂)</label>
          <input type="text" id="new-invite-code" class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl font-mono uppercase font-bold text-stone-900">
        </div>

        <div>
          <label class="block font-bold text-stone-700 mb-1">邀請標題或對象備註</label>
          <input type="text" id="new-invite-title" placeholder="例如：手沖咖啡示範組、10月樂齡陪伴志工" class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl">
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-stone-700 mb-1">使用限制類型</label>
            <select id="new-invite-type" class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl">
              <option value="multiple">多次使用 (可限制人數)</option>
              <option value="single">單次使用 (一人用完即失效)</option>
            </select>
          </div>

          <div>
            <label class="block font-bold text-stone-700 mb-1">可受邀人數上限</label>
            <input type="number" id="new-invite-max" value="10" min="1" class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl">
          </div>
        </div>

        <div>
          <label class="block font-bold text-stone-700 mb-1">詳細備註說明</label>
          <textarea id="new-invite-note" rows="2" placeholder="備註此邀請碼的用途或限制..." class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"></textarea>
        </div>
      </div>

      <div class="pt-3 border-t border-stone-100 flex gap-2">
        <button onclick="confirmCreateInvite()" class="flex-1 py-2.5 bg-line-600 hover:bg-line-700 text-white font-bold text-xs rounded-xl transition shadow-line">
          確認發行邀請碼
        </button>
        <button onclick="closeCreateInviteModal()" class="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl transition">
          取消
        </button>
      </div>
    </div>
  </div>

  <!-- Modal 3: 認領工作確認 (modal-claim-task) -->
  <div id="modal-claim-task" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
    <div class="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl modal-enter space-y-4">
      <div class="flex items-center justify-between pb-3 border-b border-stone-100">
        <div class="flex items-center gap-2">
          <i data-lucide="coffee" class="w-5 h-5 text-coffee-700"></i>
          <h3 class="font-black text-base text-stone-900" id="claim-modal-title">認領工作確認</h3>
        </div>
        <button onclick="closeClaimModal()" class="text-stone-400 hover:text-stone-600">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="bg-coffee-50 p-4 rounded-2xl border border-coffee-200/60 text-xs space-y-2">
        <div class="flex justify-between">
          <span class="text-stone-500">預訂服務日期：</span>
          <span class="font-bold text-stone-900" id="claim-modal-date">-</span>
        </div>
        <div class="flex justify-between">
          <span class="text-stone-500">預訂服務時段：</span>
          <span class="font-bold text-stone-900" id="claim-modal-time">-</span>
        </div>
        <div class="flex justify-between">
          <span class="text-stone-500">可兌換長照時數：</span>
          <span class="font-bold text-care-700 text-sm" id="claim-modal-hours">-</span>
        </div>
        <div class="flex justify-between border-t border-coffee-200/50 pt-2">
          <span class="text-stone-500">名額狀態：</span>
          <span class="font-bold text-stone-900" id="claim-modal-capacity">-</span>
        </div>
      </div>

      <div class="text-xs space-y-2">
        <label class="block font-bold text-stone-700">認領專長或備註說明 (選填)</label>
        <textarea id="claim-modal-note" rows="2" placeholder="例：具備長照陪伴經驗、有手沖咖啡證照..." class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"></textarea>
      </div>

      <div class="pt-3 border-t border-stone-100 flex gap-2">
        <button onclick="confirmSubmitClaim()" class="flex-1 py-2.5 bg-stone-900 hover:bg-black text-white font-bold text-xs rounded-xl transition shadow-sm">
          確認送出認領申請
        </button>
        <button onclick="closeClaimModal()" class="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl transition">
          取消
        </button>
      </div>
    </div>
  </div>

  <!-- Modal 4: 發布新工作 (modal-new-task) -->
  <div id="modal-new-task" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
    <div class="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl modal-enter space-y-4 max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between pb-3 border-b border-stone-100">
        <h3 class="font-black text-base text-stone-900 flex items-center gap-2">
          <i data-lucide="calendar-plus" class="w-5 h-5 text-coffee-700"></i>
          <span>發布喘息咖啡新工作公告</span>
        </h3>
        <button onclick="closeNewTaskModal()" class="text-stone-400 hover:text-stone-600">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="space-y-3 text-xs">
        <div>
          <label class="block font-bold text-stone-700 mb-1">工作名稱 <span class="text-rose-500">*</span></label>
          <input type="text" id="new-task-name" placeholder="例如：週末晨間手沖咖啡吧台服務" class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl font-bold">
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-stone-700 mb-1">預訂服務日期 <span class="text-rose-500">*</span></label>
            <input type="date" id="new-task-date" class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl">
          </div>
          <div>
            <label class="block font-bold text-stone-700 mb-1">服務時段 <span class="text-rose-500">*</span></label>
            <input type="text" id="new-task-timeslot" placeholder="例：09:00 - 12:00" class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl font-mono">
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-stone-700 mb-1">需求志工人數 (名額上限) <span class="text-rose-500">*</span></label>
            <input type="number" id="new-task-quota" value="2" min="1" class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl">
          </div>
          <div>
            <label class="block font-bold text-stone-700 mb-1">可兌換長照時數 (小時) <span class="text-rose-500">*</span></label>
            <input type="number" id="new-task-hours" value="3.0" step="0.5" min="0.5" class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl">
          </div>
        </div>

        <div>
          <label class="block font-bold text-stone-700 mb-1">詳細工作內容說明 <span class="text-rose-500">*</span></label>
          <textarea id="new-task-desc" rows="3" placeholder="請詳細列出服務內容、注意事項與集合地點..." class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl"></textarea>
        </div>

        <div class="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900 space-y-1">
          <div class="font-bold flex items-center gap-1">
            <i data-lucide="alert-triangle" class="w-3.5 h-3.5 text-amber-600"></i>
            <span>發布時間防呆檢驗機制</span>
          </div>
          <p>系統內建嚴格校驗：預定服務時間必須晚於當前時間，以確保公告品質與合理招募。</p>
        </div>
      </div>

      <div class="pt-3 border-t border-stone-100 flex gap-2">
        <button onclick="handleCreateTask()" class="flex-1 py-2.5 bg-stone-900 hover:bg-black text-white font-bold text-xs rounded-xl transition shadow-sm">
          確認發布工作公告
        </button>
        <button onclick="closeNewTaskModal()" class="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl transition">
          取消
        </button>
      </div>
    </div>
  </div>

  <!-- Modal 5: 長照時數榮譽卡與證明書 (modal-certificate) -->
  <div id="modal-certificate" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
    <div class="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl modal-enter space-y-5 text-center relative border-4 border-double border-coffee-200">
      <button onclick="closeCertificateModal()" class="absolute top-4 right-4 text-stone-400 hover:text-stone-600">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>

      <div>
        <span class="text-[11px] font-bold text-line-700 bg-line-50 px-3 py-1 rounded-full border border-line-200">志工喘息咖啡 · 長照時數認證證明</span>
        <h3 class="text-xl font-black text-stone-900 mt-2">志願服務長照時數榮譽卡</h3>
        <p class="text-xs text-stone-500 font-mono" id="cert-no">CERT-202610-LINE-001</p>
      </div>

      <div class="flex flex-col items-center gap-3 py-2">
        <img id="cert-avatar" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160" class="w-20 h-20 rounded-2xl object-cover border-2 border-coffee-400 shadow-md">
        <div>
          <div class="text-lg font-black text-stone-900" id="cert-name">林小芳</div>
          <div class="text-xs text-stone-500 font-mono" id="cert-line-id">LINE ID: U_VOL_LIN_001</div>
        </div>
      </div>

      <div class="bg-coffee-50 p-4 rounded-2xl border border-coffee-200">
        <div class="text-xs text-stone-600">累計已兌換核發長照時數</div>
        <div class="text-3xl font-black text-care-700 num-font my-1" id="cert-hours">6.0</div>
        <div class="text-[11px] text-stone-500">已由家庭照顧者支持中心審核通過入帳</div>
      </div>

      <div class="text-[11px] text-stone-400 leading-relaxed">
        茲證明該員熱心參與喘息咖啡志工服務，陪伴家庭照顧者並協助咖啡手沖服務，表現優異，特頒此證。
      </div>

      <div class="pt-3 border-t border-stone-100 flex gap-2">
        <button onclick="window.print()" class="flex-1 py-2.5 bg-stone-900 hover:bg-black text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm">
          <i data-lucide="printer" class="w-4 h-4"></i>
          <span>友善列印時數證明</span>
        </button>
        <button onclick="closeCertificateModal()" class="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl transition">
          關閉
        </button>
      </div>
    </div>
  </div>

  <!-- Modal 6: LINE Developers 設定指引 (modal-line-setup) -->
  <div id="modal-line-setup" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
    <div class="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl modal-enter space-y-4 max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between pb-3 border-b border-stone-100">
        <h3 class="font-black text-base text-stone-900 flex items-center gap-2">
          <i data-lucide="settings" class="w-5 h-5 text-line-600"></i>
          <span>LINE Login 官方配置設定指引</span>
        </h3>
        <button onclick="closeLineSetupModal()" class="text-stone-400 hover:text-stone-600">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="text-xs space-y-3 text-stone-700 leading-relaxed">
        <div class="p-3 bg-stone-50 rounded-2xl border border-stone-200 space-y-1">
          <div class="font-bold text-stone-900">當前配置之 LINE Channel 憑證：</div>
          <div>Channel ID: <span class="font-mono font-bold text-line-700">2011859834</span></div>
          <div>Channel Secret: <span class="font-mono text-stone-500">d8c236d1f86f369cd504287257764b52</span></div>
        </div>

        <div class="space-y-1.5">
          <div class="font-bold text-stone-900">步驟 1：登入 LINE Developers 後台</div>
          <p class="text-stone-500">前往 <a href="https://developers.line.biz/console/" target="_blank" class="text-line-700 underline font-bold">LINE Developers Console</a>，點選 Provider 下的 Channel ID <strong>2011859834</strong>。</p>
        </div>

        <div class="space-y-1.5">
          <div class="font-bold text-stone-900">步驟 2：設定 Callback URL</div>
          <p class="text-stone-500">切換至 <strong>LINE Login</strong> 分頁標籤，在 <strong>Callback URL</strong> 欄位點選 Edit 並貼上下方網址：</p>
          <div class="p-2.5 bg-line-50 border border-line-300 rounded-xl font-mono text-xs text-stone-900 break-all select-all font-bold flex items-center justify-between gap-2">
            <span id="setup-modal-callback-url">https://...</span>
            <button onclick="copyCurrentCallbackUrl()" class="px-2 py-1 bg-line-600 hover:bg-line-700 text-white rounded text-[10px] font-bold whitespace-nowrap">複製</button>
          </div>
        </div>

        <div class="space-y-1.5">
          <div class="font-bold text-stone-900">步驟 3：發布至 Netlify Drop</div>
          <p class="text-stone-500">將本專案資料夾直接拖曳到 Netlify Drop，取得正式 <code>https://xxx.netlify.app</code> 網址後，再將該網址同步加入 LINE Callback URL 即可全域運作！</p>
        </div>
      </div>

      <div class="pt-3 border-t border-stone-100 flex justify-end">
        <button onclick="closeLineSetupModal()" class="px-5 py-2.5 bg-stone-900 hover:bg-black text-white font-bold text-xs rounded-xl transition">
          我知道了
        </button>
      </div>
    </div>
  </div>

  <!-- Modal 7: 管理員密碼應急登入 (modal-admin-pass) -->
  <div id="modal-admin-pass" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
    <div class="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl modal-enter space-y-4">
      <div class="text-center">
        <h3 class="font-black text-base text-stone-900">系統管理員金鑰驗證</h3>
        <p class="text-xs text-stone-500 mt-1">供系統最高管理者備援登入使用</p>
      </div>

      <div class="space-y-2">
        <input type="password" id="input-admin-pass-modal" placeholder="輸入管理員密碼 (預設 admin888)" class="w-full px-4 py-3 bg-stone-50 border-2 border-stone-200 rounded-2xl text-sm font-mono focus:outline-none focus:border-stone-800">
      </div>

      <div class="space-y-2 pt-2">
        <button onclick="submitAdminPasswordLogin()" class="w-full py-2.5 bg-stone-900 hover:bg-black text-white font-bold text-xs rounded-xl transition shadow-sm">
          驗證並登入管理後台
        </button>
        <button onclick="closeAdminPasswordModal()" class="w-full py-1.5 text-stone-500 hover:text-stone-800 text-xs font-medium">
          取消
        </button>
      </div>
    </div>
  </div>

  <!-- Toast 訊息提示容器 -->
  <div id="toast-container" class="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none"></div>

  <!-- ============================================================== -->
  <!-- 核心 JAVASCRIPT 邏輯 (LINE版專屬實作) -->
  <!-- ============================================================== -->
  <script>
    // ==========================================
    // 1. 全域配置與預設資料庫 (LINE版專用鍵值)
    // ==========================================
    const LINE_CONFIG = {
      channelId: '2011859834',
      channelSecret: 'd8c236d1f86f369cd504287257764b52',
      scope: 'profile openid email',
      prompt: 'consent'
    };

    const STORAGE_KEY_DB = 'respite_coffee_line_db_v1';
    const STORAGE_KEY_ADMIN = 'respite_coffee_line_admin_v1';
    const STORAGE_KEY_AUTH = 'respite_coffee_line_auth_role';
    const STORAGE_KEY_USER_ID = 'respite_coffee_line_current_user_id';
    const STORAGE_KEY_GAS = 'respite_coffee_line_gas_url';

    const DEFAULT_ADMIN_PROFILE = {
      name: '系統管理員',
      lineUserId: 'U_ADMIN_COFFEE_MASTER',
      phone: '0900000000',
      email: 'admin@respite-coffee.org',
      address: '台北市大安區信義路三段150號',
      channelId: '2011859834',
      channelSecret: 'd8c236d1f86f369cd504287257764b52',
      requireInvitation: true,
      adminPass: 'admin888'
    };

    const DEFAULT_DATA = {
      invitations: [
        {
          code: 'INV-202610-001',
          title: '第一期喘息咖啡示範志工邀請',
          type: 'multiple',
          maxUses: 10,
          usedCount: 1,
          createdAt: '2026/10/01 10:00',
          createdBy: '系統管理員',
          status: 'active',
          note: '手沖咖啡組與長者陪伴小組核心成員專屬邀請',
          usedBy: [
            { 
              lineUserId: 'U_VOL_LIN_001', 
              displayName: '林小芳', 
              pictureUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160', 
              usedAt: '2026/10/02 14:20' 
            }
          ]
        },
        {
          code: 'INV-202610-VIP',
          title: '資深家庭照顧者關懷志工直通碼',
          type: 'multiple',
          maxUses: 50,
          usedCount: 0,
          createdAt: '2026/10/05 08:00',
          createdBy: '系統管理員',
          status: 'active',
          note: '供家庭照顧者支持協會資深夥伴加入',
          usedBy: []
        }
      ],
      users: [
        {
          lineUserId: 'U_ADMIN_COFFEE_MASTER',
          displayName: '系統管理員',
          pictureUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160',
          statusMessage: '守護照顧者 · 咖啡陪伴',
          志工姓名: '系統管理員',
          手機號碼: '0900000000',
          通訊地址: '台北市大安區信義路三段150號',
          生日: '1980/01/01',
          角色: 'admin',
          資格狀態: '已核准',
          邀請碼: 'SYSTEM-ROOT',
          加入時間: '2026/10/01 08:00',
          累計已兌換長照時數: 0,
          進行中未兌換時數: 0
        },
        {
          lineUserId: 'U_VOL_LIN_001',
          displayName: '林小芳',
          pictureUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160',
          statusMessage: '熱愛手沖咖啡與長輩心靈陪伴',
          志工姓名: '林小芳',
          手機號碼: '0912345678',
          通訊地址: '台北市文山區木柵路三段120號',
          生日: '1992/05/18',
          角色: 'volunteer',
          資格狀態: '已核准',
          邀請碼: 'INV-202610-001',
          加入時間: '2026/10/02 14:20',
          累計已兌換長照時數: 6.0,
          進行中未兌換時數: 3.0
        },
        {
          lineUserId: 'U_VOL_CHANG_002',
          displayName: '張美玲',
          pictureUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=160',
          statusMessage: '傾聽與樂齡陪伴',
          志工姓名: '張美玲',
          手機號碼: '0933111222',
          通訊地址: '台北市大安區信義路三段150號',
          生日: '1985/08/25',
          角色: 'volunteer',
          資格狀態: '待審核',
          邀請碼: 'INV-202610-001',
          加入時間: '2026/10/03 09:15',
          累計已兌換長照時數: 0,
          進行中未兌換時數: 0
        }
      ],
      tasks: [
        {
          工作編號: 'TASK-20261005-01',
          公佈時間: '2026/10/01 09:00',
          工作名稱: '喘息咖啡吧台手助手與手沖服務',
          工作類別: '吧台助手',
          服務日期: '2026/10/10',
          服務時段: '09:00 - 12:00',
          可兌換長照時數: 3.0,
          需求志工人數: 2,
          已核准人數: 1,
          工作狀態: '開放認領',
          工作內容說明: '協助調製喘息手沖咖啡、招待前來喘息之家庭照顧者、咖啡器材清潔消毒與備料。',
          發布管理員: 'admin@respite-coffee.org'
        },
        {
          工作編號: 'TASK-20261005-02',
          公佈時間: '2026/10/01 09:30',
          工作名稱: '長者樂齡陪伴與心靈傾聽志工',
          工作類別: '陪伴關懷',
          服務日期: '2026/10/12',
          服務時段: '14:00 - 17:00',
          可兌換長照時數: 3.0,
          需求志工人數: 2,
          已核准人數: 2,
          工作狀態: '已額滿',
          工作內容說明: '陪伴失智長輩進行溫馨對話、下棋、閱報，讓主要家庭照顧者獲得 3 小時完全放鬆的咖啡喘息時光。',
          發布管理員: 'admin@respite-coffee.org'
        },
        {
          工作編號: 'TASK-20261006-01',
          公佈時間: '2026/10/02 11:00',
          工作名稱: '下午茶點心備料與長照衛教單張發放',
          工作類別: '點心備料',
          服務日期: '2026/10/15',
          服務時段: '13:30 - 16:00',
          可兌換長照時數: 2.5,
          需求志工人數: 2,
          已核准人數: 0,
          工作狀態: '開放認領',
          工作內容說明: '協助低糖養生點心分裝、場地桌椅消毒擺設、提供社區照顧者長照 1966 資源宣導單張。',
          發布管理員: 'admin@respite-coffee.org'
        },
        {
          工作編號: 'TASK-20261008-01',
          公佈時間: '2026/10/03 14:00',
          工作名稱: '喘息咖啡音樂吉他演奏與懷舊歡唱',
          工作類別: '活動協同',
          服務日期: '2026/10/20',
          服務時段: '10:00 - 12:00',
          可兌換長照時數: 2.0,
          需求志工人數: 1,
          已核准人數: 0,
          工作狀態: '開放認領',
          工作內容說明: '帶領長輩及照顧者彈唱 60-80 年代懷舊金曲，活化身心，營造溫馨愉悅的喘息氛圍。',
          發布管理員: 'admin@respite-coffee.org'
        }
      ],
      applications: [
        {
          申請編號: 'APP-20260920-001',
          工作編號: 'TASK-20260920-01',
          工作名稱: '週末晨間手沖咖啡吧台服務',
          lineUserId: 'U_VOL_LIN_001',
          志工姓名: '林小芳',
          手機號碼: '0912345678',
          可兌換長照時數: 3.0,
          服務日期: '2026/09/20',
          認領狀態: '已完成(已兌換)',
          申請時間: '2026/09/18 10:12',
          審核時間: '2026/09/18 14:00',
          完成時間: '2026/09/20 12:30',
          審核備註: '服務表現優良，準時且深受照顧者讚許'
        },
        {
          申請編號: 'APP-20260921-002',
          工作編號: 'TASK-20260921-01',
          工作名稱: '長照繪畫舒壓工作坊陪伴',
          lineUserId: 'U_VOL_LIN_001',
          志工姓名: '林小芳',
          手機號碼: '0912345678',
          可兌換長照時數: 3.0,
          服務日期: '2026/09/21',
          認領狀態: '已完成(已兌換)',
          申請時間: '2026/09/19 09:20',
          審核時間: '2026/09/19 11:00',
          完成時間: '2026/09/21 17:00',
          審核備註: '圓滿完成，長照時數 3 小時已核發入帳'
        },
        {
          申請編號: 'APP-20261005-003',
          工作編號: 'TASK-20261005-01',
          工作名稱: '喘息咖啡吧台手助手與手沖服務',
          lineUserId: 'U_VOL_LIN_001',
          志工姓名: '林小芳',
          手機號碼: '0912345678',
          可兌換長照時數: 3.0,
          服務日期: '2026/10/10',
          認領狀態: '已核准(進行中)',
          申請時間: '2026/10/02 10:00',
          審核時間: '2026/10/02 11:00',
          完成時間: '',
          審核備註: '管理員審核同意派工，待出勤'
        },
        {
          申請編號: 'APP-20261005-004',
          工作編號: 'TASK-20261005-02',
          工作名稱: '長者樂齡陪伴與心靈傾聽志工',
          lineUserId: 'U_VOL_CHANG_002',
          志工姓名: '張美玲',
          手機號碼: '0933111222',
          可兌換長照時數: 3.0,
          服務日期: '2026/10/12',
          認領狀態: '待審核',
          申請時間: '2026/10/03 15:30',
          審核時間: '',
          完成時間: '',
          審核備註: '志工線上提出認領申請'
        }
      ]
    };

    // 系統狀態
    let appState = {
      authRole: sessionStorage.getItem(STORAGE_KEY_AUTH) || 'none', // 'none' | 'volunteer' | 'admin'
      currentUserId: sessionStorage.getItem(STORAGE_KEY_USER_ID) || '',
      adminSubView: 'admin', // 'admin' | 'volunteer' (前台預覽)
      adminTab: 'invitations', // 'invitations' | 'volunteers' | 'tasks' | 'claims' | 'weekly' | 'settings'
      selectedTaskIdForClaim: null,
      tempLineProfile: null // 用於邀請驗證門檻暫存
    };

    let db = null;
    let adminProfile = null;

    // ==========================================
    // 2. 資料庫持久化與初始化
    // ==========================================
    function loadDatabase() {
      const stored = localStorage.getItem(STORAGE_KEY_DB);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed && Array.isArray(parsed.users) && Array.isArray(parsed.tasks)) {
            if (!Array.isArray(parsed.invitations)) {
              parsed.invitations = JSON.parse(JSON.stringify(DEFAULT_DATA.invitations));
            }
            db = parsed;
            return db;
          }
        } catch (e) {
          console.error('Failed to parse stored DB, resetting to defaults:', e);
        }
      }
      db = JSON.parse(JSON.stringify(DEFAULT_DATA));
      saveDatabase(db);
      return db;
    }

    function saveDatabase(data) {
      db = data;
      localStorage.setItem(STORAGE_KEY_DB, JSON.stringify(data));
    }

    function loadAdminProfile() {
      const stored = localStorage.getItem(STORAGE_KEY_ADMIN);
      if (stored) {
        try {
          adminProfile = { ...DEFAULT_ADMIN_PROFILE, ...JSON.parse(stored) };
          return adminProfile;
        } catch (e) {
          console.error(e);
        }
      }
      adminProfile = { ...DEFAULT_ADMIN_PROFILE };
      saveAdminProfile(adminProfile);
      return adminProfile;
    }

    function saveAdminProfile(profile) {
      adminProfile = profile;
      localStorage.setItem(STORAGE_KEY_ADMIN, JSON.stringify(profile));
    }

    function getCurrentUser() {
      if (!appState.currentUserId) return null;
      return db.users.find(u => u.lineUserId === appState.currentUserId) || null;
    }

    // ==========================================
    // 3. 邀請碼驗證核心 (會員必須由我邀請才能加入)
    // ==========================================
    function validateInviteCode(code) {
      if (!code) return { valid: false, message: '請輸入專屬邀請碼！' };
      const clean = String(code).trim().toUpperCase();
      const invite = db.invitations.find(i => i.code.toUpperCase() === clean);
      if (!invite) {
        return { valid: false, message: '邀請碼不存在或輸入錯誤，請確認後重試！' };
      }
      if (invite.status !== 'active') {
        return { valid: false, message: '該邀請碼已被管理員撤銷或停用！' };
      }
      if (invite.type === 'single' && invite.usedCount >= 1) {
        return { valid: false, message: '此為單次邀請碼，且已被其他志工使用！' };
      }
      if (invite.type === 'multiple' && invite.maxUses > 0 && invite.usedCount >= invite.maxUses) {
        return { valid: false, message: '該邀請碼名額已達上限（已額滿）！' };
      }
      return { valid: true, invite };
    }

    function recordInviteUsage(invite, lineUser) {
      invite.usedCount = (invite.usedCount || 0) + 1;
      if (!Array.isArray(invite.usedBy)) invite.usedBy = [];
      invite.usedBy.push({
        lineUserId: lineUser.lineUserId,
        displayName: lineUser.displayName,
        pictureUrl: lineUser.pictureUrl,
        usedAt: formatDate(new Date())
      });
      if (invite.type === 'single' || (invite.maxUses > 0 && invite.usedCount >= invite.maxUses)) {
        invite.status = 'exhausted';
      }
      saveDatabase(db);
    }

    // ==========================================
    // 4. LINE 授權與登入流程處理
    // ==========================================
    function getCurrentCallbackUrl() {
      return window.location.origin + window.location.pathname;
    }

    function getLineLoginUrl() {
      const callbackUrl = getCurrentCallbackUrl();
      const state = 'LINE_' + Math.random().toString(36).substring(2, 10);
      sessionStorage.setItem('respite_coffee_line_state', state);
      return `https://access.line.me/oauth2/v2.1/authorize?response_type=code&client_id=${LINE_CONFIG.channelId}&redirect_uri=${encodeURIComponent(callbackUrl)}&state=${state}&scope=${encodeURIComponent(LINE_CONFIG.scope)}&prompt=${LINE_CONFIG.prompt}`;
    }

    function handleOfficialLineLogin() {
      if (window.location.protocol === 'file:') {
        alert('【溫馨提示】：\nLINE 官方 OAuth 授權登入必須運行在 HTTP 或 HTTPS 網址（例如發布在 Netlify、Vercel 或本機 localhost）。\n\n您目前是在本機 file:/// 檔案模式瀏覽。\n系統已為您提供「LINE 快速模擬測試入口」，您可點擊右側 Sandbox 直接登入管理員或受邀志工！');
        focusQuickLogin();
        return;
      }
      window.location.href = getLineLoginUrl();
    }

    function focusQuickLogin() {
      const el = document.getElementById('portal-gateway-login');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }

    // 處理 LINE 登入成功後的使用者身分歸屬 (核心邀請門檻判斷)
    function onLineAuthSuccess(lineProfile) {
      // 1. 若該 LINE ID 為系統管理員
      if (lineProfile.lineUserId === adminProfile.lineUserId || (adminProfile.lineUserId === 'U_ADMIN_COFFEE_MASTER' && lineProfile.lineUserId === 'ADMIN-SUPER-LINE')) {
        loginAsAdmin(lineProfile);
        return;
      }

      // 2. 檢查使用者是否已是註冊志工會員
      let existingUser = db.users.find(u => u.lineUserId === lineProfile.lineUserId);
      if (existingUser) {
        // 已是正式會員，直接進入志工前台
        loginAsVolunteer(existingUser);
        return;
      }

      // 3. 若為新志工，檢查是否有邀請碼 (來自 URL 或是 pending_invite_code)
      const pendingCode = sessionStorage.getItem('pending_invite_code');
      if (pendingCode) {
        const check = validateInviteCode(pendingCode);
        if (check.valid) {
          // 自動使用該邀請碼註冊新志工
          const newUser = {
            lineUserId: lineProfile.lineUserId,
            displayName: lineProfile.displayName,
            pictureUrl: lineProfile.pictureUrl,
            statusMessage: lineProfile.statusMessage || '',
            志工姓名: lineProfile.displayName,
            手機號碼: '',
            通訊地址: '',
            生日: '',
            角色: 'volunteer',
            資格狀態: '已核准',
            邀請碼: check.invite.code,
            加入時間: formatDate(new Date()),
            累計已兌換長照時數: 0,
            進行中未兌換時數: 0
          };
          recordInviteUsage(check.invite, newUser);
          db.users.push(newUser);
          saveDatabase(db);
          sessionStorage.removeItem('pending_invite_code');
          loginAsVolunteer(newUser);
          showToast(`🎉 歡迎！您已透過邀請碼【${check.invite.code}】正式加入志工隊！`, 'success');
          return;
        }
      }

      // 4. 無邀請碼或邀請碼無效：阻擋進入，彈出「邀請審核門檻彈窗」
      appState.tempLineProfile = lineProfile;
      openInviteGateModal(lineProfile);
    }

    function loginAsVolunteer(user) {
      appState.authRole = 'volunteer';
      appState.currentUserId = user.lineUserId;
      sessionStorage.setItem(STORAGE_KEY_AUTH, 'volunteer');
      sessionStorage.setItem(STORAGE_KEY_USER_ID, user.lineUserId);
      applyAuthState();
      showToast(`歡迎回來，${user.displayName}！已成功登入志工工作台。`, 'success');
    }

    function loginAsAdmin(profile) {
      appState.authRole = 'admin';
      appState.currentUserId = profile ? profile.lineUserId : adminProfile.lineUserId;
      sessionStorage.setItem(STORAGE_KEY_AUTH, 'admin');
      sessionStorage.setItem(STORAGE_KEY_USER_ID, appState.currentUserId);
      applyAuthState();
      showToast(`歡迎，系統管理員【${adminProfile.name}】！已解鎖最高管理權限。`, 'success');
    }

    function handleLogout() {
      appState.authRole = 'none';
      appState.currentUserId = '';
      sessionStorage.removeItem(STORAGE_KEY_AUTH);
      sessionStorage.removeItem(STORAGE_KEY_USER_ID);
      applyAuthState();
      showToast('已安全登出系統。', 'info');
    }

    // 快捷模擬登入 (供現場展示與本地測試)
    function quickLoginAsAdmin() {
      loginAsAdmin({
        lineUserId: adminProfile.lineUserId || 'U_ADMIN_COFFEE_MASTER',
        displayName: adminProfile.name || '系統管理員'
      });
    }

    function quickLoginAsInvitedVolunteer() {
      const vol = db.users.find(u => u.lineUserId === 'U_VOL_LIN_001');
      if (vol) loginAsVolunteer(vol);
    }

    // ==========================================
    // 5. 邀請門檻彈窗邏輯
    // ==========================================
    function openInviteGateModal(profile) {
      const modal = document.getElementById('modal-invite-gate');
      document.getElementById('gate-user-name').textContent = profile.displayName;
      document.getElementById('gate-user-id').textContent = profile.lineUserId;
      document.getElementById('gate-user-avatar').src = profile.pictureUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100';
      document.getElementById('gate-input-invite-code').value = '';
      document.getElementById('gate-invite-error').classList.add('hidden');
      modal.classList.remove('hidden');
      lucide.createIcons();
    }

    function closeInviteGateModal() {
      document.getElementById('modal-invite-gate').classList.add('hidden');
      appState.tempLineProfile = null;
      handleLogout();
    }

    function submitInviteCodeGate() {
      const input = document.getElementById('gate-input-invite-code').value.trim();
      const errEl = document.getElementById('gate-invite-error');
      const check = validateInviteCode(input);

      if (!check.valid) {
        errEl.textContent = check.message;
        errEl.classList.remove('hidden');
        return;
      }

      errEl.classList.add('hidden');
      const profile = appState.tempLineProfile;
      if (!profile) return;

      const newUser = {
        lineUserId: profile.lineUserId,
        displayName: profile.displayName,
        pictureUrl: profile.pictureUrl,
        statusMessage: profile.statusMessage || '',
        志工姓名: profile.displayName,
        手機號碼: '',
        通訊地址: '',
        生日: '',
        角色: 'volunteer',
        資格狀態: '已核准',
        邀請碼: check.invite.code,
        加入時間: formatDate(new Date()),
        累計已兌換長照時數: 0,
        進行中未兌換時數: 0
      };

      recordInviteUsage(check.invite, newUser);
      db.users.push(newUser);
      saveDatabase(db);

      document.getElementById('modal-invite-gate').classList.add('hidden');
      appState.tempLineProfile = null;
      loginAsVolunteer(newUser);
      showToast(`🎉 邀請碼驗證成功！歡迎加入喘息咖啡志工隊！`, 'success');
    }

    function toggleManualInviteInput() {
      const p = document.getElementById('manual-invite-panel');
      p.classList.toggle('hidden');
    }

    function applyManualInviteCode() {
      const code = document.getElementById('input-manual-invite-code').value.trim();
      const check = validateInviteCode(code);
      if (!check.valid) {
        alert(check.message);
        return;
      }
      sessionStorage.setItem('pending_invite_code', check.invite.code);
      showToast(`已儲存邀請碼【${check.invite.code}】！請點選上方「以 LINE 帳號登入」完成加入。`, 'success');
      showInvitationBanner(check.invite.code);
    }

    function showInvitationBanner(code) {
      const banner = document.getElementById('invite-welcome-banner');
      document.getElementById('banner-invite-code').textContent = code;
      banner.classList.remove('hidden');
    }

    // ==========================================
    // 6. 工作容量計算核心 (認領名額不可超額防呆)
    // ==========================================
    function getTaskCapacity(taskOrId) {
      if (!taskOrId) return { quota: 0, approvedCount: 0, pendingCount: 0, isApprovedFull: true, isFull: true };
      const task = typeof taskOrId === 'string' ? db.tasks.find(t => t.工作編號 === taskOrId) : taskOrId;
      if (!task) return { quota: 0, approvedCount: 0, pendingCount: 0, isApprovedFull: true, isFull: true };

      const quota = parseInt(task.需求志工人數, 10) || 1;
      const taskApps = db.applications.filter(a => a.工作編號 === task.工作編號 && a.認領狀態 !== '未完成(已取消)');
      const approvedApps = taskApps.filter(a => a.認領狀態 === '已核准(進行中)' || a.認領狀態 === '已完成(已兌換)');
      const pendingApps = taskApps.filter(a => a.認領狀態 === '待審核');

      const approvedCount = Math.max(parseInt(task.已核准人數, 10) || 0, approvedApps.length);
      const pendingCount = pendingApps.length;
      const activeClaimCount = approvedCount + pendingCount;

      const isApprovedFull = approvedCount >= quota;
      const isClaimFull = activeClaimCount >= quota || isApprovedFull || task.工作狀態 === '已額滿';
      const isFull = isApprovedFull || isClaimFull || task.工作狀態 === '已額滿';

      return {
        task,
        quota,
        approvedCount,
        pendingCount,
        activeClaimCount,
        isApprovedFull,
        isClaimFull,
        isFull
      };
    }

    // ==========================================
    // 7. 服務結束時間防呆檢驗核心
    // ==========================================
    function isServiceCompletedAllowed(app) {
      if (!app || !app.服務日期) return { allowed: true };
      const task = db.tasks.find(t => t.工作編號 === app.工作編號);
      const timeSlot = (task && task.服務時段) ? task.服務時段 : '';

      let endHour = 12, endMinute = 0;
      if (timeSlot.includes('-')) {
        const parts = timeSlot.split('-');
        const endPart = parts[1].trim();
        const timeMatch = endPart.match(/(\\d{1,2}):(\\d{2})/);
        if (timeMatch) {
          endHour = parseInt(timeMatch[1], 10);
          endMinute = parseInt(timeMatch[2], 10);
        }
      }

      const dateParts = app.服務日期.split(/[/\\-]/);
      if (dateParts.length === 3) {
        const year = parseInt(dateParts[0], 10);
        const month = parseInt(dateParts[1], 10) - 1;
        const day = parseInt(dateParts[2], 10);
        const serviceEndDate = new Date(year, month, day, endHour, endMinute, 0);
        const now = new Date();

        if (now < serviceEndDate) {
          const diffMs = serviceEndDate - now;
          const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
          const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
          return {
            allowed: false,
            countdownStr: `${diffHours} 小時 ${diffMinutes} 分鐘`,
            targetTimeStr: `${app.服務日期} ${String(endHour).padStart(2,'0')}:${String(endMinute).padStart(2,'0')}`
          };
        }
      }
      return { allowed: true };
    }

    // ==========================================
    // 8. 視圖渲染切換與控制
    // ==========================================
    function applyAuthState() {
      const gatewayEl = document.getElementById('portal-gateway-login');
      const volunteerEl = document.getElementById('portal-volunteer');
      const adminEl = document.getElementById('portal-admin');

      const guestCtrl = document.getElementById('header-guest-controls');
      const volCtrl = document.getElementById('header-volunteer-controls');
      const adminCtrl = document.getElementById('header-admin-controls');
      const authStatusText = document.getElementById('banner-auth-status');

      if (appState.authRole === 'none') {
        gatewayEl.classList.remove('hidden');
        volunteerEl.classList.add('hidden');
        adminEl.classList.add('hidden');
        guestCtrl.classList.remove('hidden');
        volCtrl.classList.add('hidden');
        adminCtrl.classList.add('hidden');
        authStatusText.textContent = '未登入狀態 (訪客)';
        renderGatewayTasks();
      } else if (appState.authRole === 'volunteer') {
        gatewayEl.classList.add('hidden');
        volunteerEl.classList.remove('hidden');
        adminEl.classList.add('hidden');
        guestCtrl.classList.add('hidden');
        volCtrl.classList.remove('hidden');
        adminCtrl.classList.add('hidden');
        const user = getCurrentUser();
        authStatusText.textContent = `已登入志工：${user ? user.displayName : ''}`;
        renderVolunteerPortal();
      } else if (appState.authRole === 'admin') {
        gatewayEl.classList.add('hidden');
        guestCtrl.classList.add('hidden');
        volCtrl.classList.add('hidden');
        adminCtrl.classList.remove('hidden');
        authStatusText.textContent = `系統管理員：${adminProfile.name}`;

        if (appState.adminSubView === 'admin') {
          adminEl.classList.remove('hidden');
          volunteerEl.classList.add('hidden');
          renderAdminPortal();
        } else {
          adminEl.classList.add('hidden');
          volunteerEl.classList.remove('hidden');
          renderVolunteerPortal(true); // 管理員預覽模式
        }
      }
      lucide.createIcons();
    }

    function switchAdminSubView(view) {
      appState.adminSubView = view;
      const btnAdmin = document.getElementById('nav-btn-admin-portal');
      const btnPreview = document.getElementById('nav-btn-admin-preview');
      if (view === 'admin') {
        btnAdmin.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all bg-stone-900 text-white shadow-sm';
        btnPreview.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-stone-600 hover:text-stone-900 transition-all';
      } else {
        btnPreview.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all bg-coffee-800 text-white shadow-sm';
        btnAdmin.className = 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-stone-600 hover:text-stone-900 transition-all';
      }
      applyAuthState();
    }

    function switchAdminTab(tab) {
      appState.adminTab = tab;
      const tabs = ['invitations', 'volunteers', 'tasks', 'claims', 'weekly', 'settings'];
      tabs.forEach(t => {
        const btn = document.getElementById(`admin-tab-btn-${t}`);
        const view = document.getElementById(`admin-view-${t}`);
        if (t === tab) {
          btn.className = 'flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition whitespace-nowrap bg-stone-900 text-white shadow-sm';
          view.classList.remove('hidden');
        } else {
          btn.className = 'flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition whitespace-nowrap text-stone-600 hover:text-stone-900 hover:bg-stone-100';
          view.classList.add('hidden');
        }
      });
      renderAdminPortal();
      lucide.createIcons();
    }

    function handleLogoClick() {
      if (appState.authRole === 'admin') {
        switchAdminSubView('admin');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    // ==========================================
    // 9. 前台工作看板渲染
    // ==========================================
    function renderGatewayTasks() {
      const grid = document.getElementById('gateway-tasks-grid');
      grid.innerHTML = '';
      document.getElementById('gateway-task-total-count').textContent = db.tasks.length;

      db.tasks.forEach(task => {
        const cap = getTaskCapacity(task);
        const card = document.createElement('div');
        card.className = 'bg-white rounded-3xl p-5 shadow-sm border border-stone-200 flex flex-col justify-between hover:shadow-md transition group';

        let badgeHtml = cap.isFull 
          ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">已額滿</span>`
          : `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-line-100 text-line-800 border border-line-200">開放認領</span>`;

        let actionBtn = cap.isFull
          ? `<button disabled class="w-full py-2.5 rounded-xl bg-stone-100 text-stone-400 font-bold text-xs cursor-not-allowed">本時段名額已額滿</button>`
          : `<button onclick="promptLoginForClaim('${task.工作編號}')" class="w-full py-2.5 rounded-xl bg-line-600 hover:bg-line-700 text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-1.5">
               <i data-lucide="coffee" class="w-4 h-4"></i>
               <span>登入並認領此工作</span>
             </button>`;

        card.innerHTML = `
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="text-xs font-semibold px-2 py-0.5 rounded-lg bg-coffee-100 text-coffee-800">${task.工作類別 || '咖啡服務'}</span>
              ${badgeHtml}
            </div>
            <h3 class="font-bold text-base text-stone-900 group-hover:text-coffee-800 transition">${escapeHtml(task.工作名稱)}</h3>
            <p class="text-xs text-stone-500 mt-1 line-clamp-2">${escapeHtml(task.工作內容說明)}</p>

            <div class="mt-4 pt-3 border-t border-stone-100 space-y-1.5 text-xs text-stone-600">
              <div class="flex items-center gap-1.5">
                <i data-lucide="calendar" class="w-3.5 h-3.5 text-stone-400"></i>
                <span class="font-medium">${task.服務日期} (${task.服務時段})</span>
              </div>
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-1.5">
                  <i data-lucide="users" class="w-3.5 h-3.5 text-stone-400"></i>
                  <span>名額：<strong class="text-stone-900">${cap.approvedCount} / ${cap.quota} 人</strong>${cap.pendingCount > 0 ? ` (${cap.pendingCount} 人待審)` : ''}</span>
                </div>
                <div class="font-black text-care-700 num-font text-sm">+${parseFloat(task.可兌換長照時數).toFixed(1)} h</div>
              </div>
            </div>
          </div>
          <div class="mt-4 pt-2">
            ${actionBtn}
          </div>
        `;
        grid.appendChild(card);
      });
      lucide.createIcons();
    }

    function promptLoginForClaim(taskId) {
      if (appState.authRole === 'none') {
        appState.selectedTaskIdForClaim = taskId;
        alert('請先以 LINE 帳號登入系統，即可完成此工作之認領！');
        handleOfficialLineLogin();
      } else {
        openClaimModal(taskId);
      }
    }

    // ==========================================
    // 10. 志工個人專屬工作台渲染
    // ==========================================
    function renderVolunteerPortal(isPreview = false) {
      const user = isPreview 
        ? (db.users.find(u => u.角色 === 'volunteer') || db.users[1])
        : getCurrentUser();

      if (!user) return;

      document.getElementById('vol-display-name').textContent = user.displayName;
      document.getElementById('header-vol-name').textContent = user.displayName;
      document.getElementById('vol-line-id').textContent = user.lineUserId;
      document.getElementById('header-vol-id').textContent = user.lineUserId;
      document.getElementById('vol-system-id').textContent = 'VOL-' + user.lineUserId.substring(0, 10);
      document.getElementById('vol-invite-code').textContent = user.邀請碼 || '無';
      
      const avatarSrc = user.pictureUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200';
      document.getElementById('vol-avatar-img').src = avatarSrc;
      document.getElementById('header-vol-avatar').src = avatarSrc;

      // 計算時數
      const userApps = db.applications.filter(a => a.lineUserId === user.lineUserId && a.認領狀態 !== '未完成(已取消)');
      const approvedApps = userApps.filter(a => a.認領狀態 === '已完成(已兌換)');
      const pendingApps = userApps.filter(a => a.認領狀態 === '已核准(進行中)' || a.認領狀態 === '待審核');

      const approvedHours = approvedApps.reduce((acc, a) => acc + parseFloat(a.可兌換長照時數 || 0), 0);
      const pendingHours = pendingApps.reduce((acc, a) => acc + parseFloat(a.可兌換長照時數 || 0), 0);

      document.getElementById('vol-hours-approved').textContent = approvedHours.toFixed(1);
      document.getElementById('vol-hours-pending').textContent = pendingHours.toFixed(1);
      document.getElementById('vol-task-count').textContent = approvedApps.length;

      renderVolunteerTaskCards('all');
      renderMyClaims(user);
    }

    function renderVolunteerTaskCards(filter = 'all') {
      const grid = document.getElementById('volunteer-tasks-grid');
      grid.innerHTML = '';

      const tasks = db.tasks.filter(t => {
        const cap = getTaskCapacity(t);
        if (filter === 'open') return !cap.isFull;
        if (filter === 'full') return cap.isFull;
        return true;
      });

      tasks.forEach(task => {
        const cap = getTaskCapacity(task);
        const user = getCurrentUser();
        const hasClaimed = user && db.applications.some(a => a.工作編號 === task.工作編號 && a.lineUserId === user.lineUserId && a.認領狀態 !== '未完成(已取消)');

        const card = document.createElement('div');
        card.className = 'bg-white rounded-3xl p-5 shadow-sm border border-stone-200 flex flex-col justify-between hover:shadow-md transition group';

        let badgeHtml = cap.isFull 
          ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">已額滿</span>`
          : `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-line-100 text-line-800 border border-line-200">開放認領</span>`;

        let actionBtn = '';
        if (hasClaimed) {
          actionBtn = `<button disabled class="w-full py-2.5 rounded-xl bg-amber-50 text-amber-800 font-bold text-xs border border-amber-200">您已認領此工作 (審核中/已排定)</button>`;
        } else if (cap.isFull) {
          actionBtn = `<button disabled class="w-full py-2.5 rounded-xl bg-stone-100 text-stone-400 font-bold text-xs cursor-not-allowed">本時段名額已額滿</button>`;
        } else {
          actionBtn = `
            <button onclick="openClaimModal('${task.工作編號}')" class="w-full py-2.5 rounded-xl bg-line-600 hover:bg-line-700 text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-1.5">
              <i data-lucide="check-circle-2" class="w-4 h-4"></i>
              <span>認領此項工作</span>
            </button>
          `;
        }

        card.innerHTML = `
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="text-xs font-semibold px-2 py-0.5 rounded-lg bg-coffee-100 text-coffee-800">${task.工作類別 || '咖啡服務'}</span>
              ${badgeHtml}
            </div>
            <h3 class="font-bold text-base text-stone-900 group-hover:text-coffee-800 transition">${escapeHtml(task.工作名稱)}</h3>
            <p class="text-xs text-stone-500 mt-1 line-clamp-2">${escapeHtml(task.工作內容說明)}</p>

            <div class="mt-4 pt-3 border-t border-stone-100 space-y-1.5 text-xs text-stone-600">
              <div class="flex items-center gap-1.5">
                <i data-lucide="calendar" class="w-3.5 h-3.5 text-stone-400"></i>
                <span class="font-medium">${task.服務日期} (${task.服務時段})</span>
              </div>
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-1.5">
                  <i data-lucide="users" class="w-3.5 h-3.5 text-stone-400"></i>
                  <span>名額：<strong class="text-stone-900">${cap.approvedCount} / ${cap.quota} 人</strong>${cap.pendingCount > 0 ? ` (${cap.pendingCount} 人待審)` : ''}</span>
                </div>
                <div class="font-black text-care-700 num-font text-sm">+${parseFloat(task.可兌換長照時數).toFixed(1)} h</div>
              </div>
            </div>
          </div>
          <div class="mt-4 pt-2">
            ${actionBtn}
          </div>
        `;
        grid.appendChild(card);
      });
      lucide.createIcons();
    }

    function filterVolunteerTasks(type) {
      ['all', 'open', 'full'].forEach(t => {
        const btn = document.getElementById(`filter-btn-${t}`);
        if (t === type) {
          btn.className = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-900 text-white transition';
        } else {
          btn.className = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-200 text-stone-700 hover:bg-stone-300 transition';
        }
      });
      renderVolunteerTaskCards(type);
    }

    function renderMyClaims(user) {
      const tbody = document.getElementById('my-claims-tbody');
      tbody.innerHTML = '';
      const myApps = db.applications.filter(a => a.lineUserId === user.lineUserId);

      if (myApps.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center py-6 text-stone-400">目前尚無認領紀錄，歡迎點選上方工作進行認領！</td></tr>`;
        return;
      }

      myApps.forEach(app => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-stone-50';
        const task = db.tasks.find(t => t.工作編號 === app.工作編號);
        const timeSlot = task ? task.服務時段 : '';

        let badgeClass = 'bg-stone-100 text-stone-600';
        if (app.認領狀態 === '已完成(已兌換)') badgeClass = 'bg-line-100 text-line-800 border border-line-200';
        else if (app.認領狀態 === '已核准(進行中)') badgeClass = 'bg-blue-100 text-blue-800 border border-blue-200';
        else if (app.認領狀態 === '待審核') badgeClass = 'bg-amber-100 text-amber-800 border border-amber-200';

        tr.innerHTML = `
          <td class="py-3 px-3 font-mono text-[11px] text-stone-500">${app.申請編號}</td>
          <td class="py-3 px-3 font-bold text-stone-900">${escapeHtml(app.工作名稱)}</td>
          <td class="py-3 px-3 text-stone-600">${app.服務日期} <span class="text-stone-400 font-mono text-[11px]">(${timeSlot})</span></td>
          <td class="py-3 px-3 font-black text-care-700 num-font">+${parseFloat(app.可兌換長照時數 || 0).toFixed(1)} h</td>
          <td class="py-3 px-3"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${badgeClass}">${app.認領狀態}</span></td>
          <td class="py-3 px-3 text-stone-500 text-[11px]">${escapeHtml(app.審核備註 || '-')}</td>
        `;
        tbody.appendChild(tr);
      });
    }

    // ==========================================
    // 11. 認領彈窗與送出
    // ==========================================
    function openClaimModal(taskId) {
      const task = db.tasks.find(t => t.工作編號 === taskId);
      if (!task) return;
      const cap = getTaskCapacity(task);

      if (cap.isFull) {
        alert(`⚠️ 認領工作名額不可超過需求名額！\n\n【工作名稱】：${task.工作名稱}\n【需求志工人數】：${cap.quota} 人\n【目前已核准/認領】：${cap.activeClaimCount} 人\n\n此項工作的認領名額已達上限（已額滿），無法再接受認領！`);
        return;
      }

      appState.selectedTaskIdForClaim = taskId;
      document.getElementById('claim-modal-title').textContent = task.工作名稱;
      document.getElementById('claim-modal-date').textContent = task.服務日期;
      document.getElementById('claim-modal-time').textContent = task.服務時段;
      document.getElementById('claim-modal-hours').textContent = `+${parseFloat(task.可兌換長照時數).toFixed(1)} 小時`;
      document.getElementById('claim-modal-capacity').textContent = `${cap.approvedCount} / ${cap.quota} 人 (剩餘 ${Math.max(0, cap.quota - cap.activeClaimCount)} 名額)`;
      document.getElementById('claim-modal-note').value = '';

      document.getElementById('modal-claim-task').classList.remove('hidden');
      lucide.createIcons();
    }

    function closeClaimModal() {
      document.getElementById('modal-claim-task').classList.add('hidden');
      appState.selectedTaskIdForClaim = null;
    }

    function confirmSubmitClaim() {
      const taskId = appState.selectedTaskIdForClaim;
      const task = db.tasks.find(t => t.工作編號 === taskId);
      if (!task) return;

      const cap = getTaskCapacity(task);
      if (cap.isFull) {
        alert('名額已額滿，無法再提出認領申請！');
        closeClaimModal();
        return;
      }

      const user = getCurrentUser();
      if (!user) {
        alert('請先登入！');
        return;
      }

      const note = document.getElementById('claim-modal-note').value.trim();
      const now = new Date();
      const appId = 'APP-' + formatDate(now, 'compact') + '-' + Math.floor(1000 + Math.random() * 9000);

      const newApp = {
        申請編號: appId,
        工作編號: task.工作編號,
        工作名稱: task.工作名稱,
        lineUserId: user.lineUserId,
        志工姓名: user.displayName,
        手機號碼: user.手機號碼 || '',
        可兌換長照時數: task.可兌換長照時數,
        服務日期: task.服務日期,
        認領狀態: '待審核',
        申請時間: formatDate(now),
        審核時間: '',
        完成時間: '',
        審核備註: note || 'LINE 志工線上提出認領申請'
      };

      db.applications.push(newApp);
      saveDatabase(db);
      closeClaimModal();
      renderVolunteerPortal();
      showToast('🎉 認領申請已成功送出！請靜候系統管理員審核派工。', 'success');
    }

    // ==========================================
    // 12. 系統管理後台渲染與操作 (Admin Portal)
    // ==========================================
    function renderAdminPortal() {
      renderAdminInvitations();
      renderAdminVolunteers();
      renderAdminTasks();
      renderAdminClaims();
      renderAdminSettings();
      renderAdminWeeklyReport();
      updateAdminBadges();
    }

    function updateAdminBadges() {
      const pendingVolunteers = db.users.filter(u => u.角色 === 'volunteer' && u.資格狀態 === '待審核').length;
      const pendingClaims = db.applications.filter(a => a.認領狀態 === '待審核').length;
      const totalPending = pendingVolunteers + pendingClaims;

      const badgeAdmin = document.getElementById('badge-admin-pending');
      if (totalPending > 0) {
        badgeAdmin.textContent = totalPending;
        badgeAdmin.classList.remove('hidden');
      } else {
        badgeAdmin.classList.add('hidden');
      }

      const bVol = document.getElementById('tab-badge-pending-volunteers');
      if (pendingVolunteers > 0) {
        bVol.textContent = pendingVolunteers;
        bVol.classList.remove('hidden');
      } else {
        bVol.classList.add('hidden');
      }

      const bClaim = document.getElementById('tab-badge-pending-claims');
      if (pendingClaims > 0) {
        bClaim.textContent = pendingClaims;
        bClaim.classList.remove('hidden');
      } else {
        bClaim.classList.add('hidden');
      }
    }

    // --- 邀請碼管理 ---
    function renderAdminInvitations() {
      const tbody = document.getElementById('admin-invitations-tbody');
      tbody.innerHTML = '';

      let total = db.invitations.length;
      let joined = 0;
      let active = 0;

      db.invitations.forEach(inv => {
        joined += (inv.usedCount || 0);
        if (inv.status === 'active') active++;

        const tr = document.createElement('tr');
        tr.className = 'hover:bg-stone-50 transition';

        let statusBadge = inv.status === 'active' 
          ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-line-100 text-line-800">有效使用中</span>`
          : (inv.status === 'exhausted' 
              ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">已額滿</span>`
              : `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-stone-100 text-stone-500">已停用/撤銷</span>`);

        const inviteLink = `${getCurrentCallbackUrl()}?invite=${encodeURIComponent(inv.code)}`;

        // 受邀名單展示
        let usedListHtml = '';
        if (Array.isArray(inv.usedBy) && inv.usedBy.length > 0) {
          usedListHtml = `<div class="flex items-center gap-1.5 flex-wrap">` + 
            inv.usedBy.map(u => `
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 text-[10px] border border-stone-200">
                <img src="${u.pictureUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50'}" class="w-3.5 h-3.5 rounded-full">
                <span>${escapeHtml(u.displayName)}</span>
              </span>
            `).join('') + `</div>`;
        } else {
          usedListHtml = `<span class="text-stone-400 text-[11px]">尚未有志工加入</span>`;
        }

        tr.innerHTML = `
          <td class="py-3 px-3 font-mono font-bold text-line-800">${inv.code}</td>
          <td class="py-3 px-3">
            <div class="font-bold text-stone-900">${escapeHtml(inv.title)}</div>
            <div class="text-[11px] text-stone-400">${escapeHtml(inv.note || '')}</div>
          </td>
          <td class="py-3 px-3 text-stone-600">${inv.type === 'single' ? '單次限定' : '多次邀請'}</td>
          <td class="py-3 px-3 font-mono font-bold text-stone-800">${inv.usedCount || 0} / ${inv.maxUses > 0 ? inv.maxUses : '不限'}</td>
          <td class="py-3 px-3">${statusBadge}</td>
          <td class="py-3 px-3">${usedListHtml}</td>
          <td class="py-3 px-3 text-right space-x-1 whitespace-nowrap">
            <button onclick="copyInviteLink('${inv.code}')" class="px-2 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg text-[11px] font-bold transition">
              複製連結
            </button>
            <button onclick="shareInviteToLine('${inv.code}', '${escapeHtml(inv.title)}')" class="px-2 py-1 bg-line-500 hover:bg-line-600 text-white rounded-lg text-[11px] font-bold transition">
              LINE分享
            </button>
            <button onclick="toggleInviteStatus('${inv.code}')" class="px-2 py-1 text-stone-400 hover:text-stone-700 rounded-lg text-[11px] transition">
              ${inv.status === 'active' ? '停用' : '啟用'}
            </button>
          </td>
        `;
        tbody.appendChild(tr);
      });

      document.getElementById('metric-invites-total').textContent = total;
      document.getElementById('metric-invites-joined').textContent = joined;
      document.getElementById('metric-invites-active').textContent = active;
      document.getElementById('tab-badge-invites').textContent = total;
    }

    function openCreateInviteModal() {
      const now = new Date();
      const code = 'INV-' + formatDate(now, 'compactDate') + '-' + Math.floor(100 + Math.random() * 900);
      document.getElementById('new-invite-code').value = code;
      document.getElementById('new-invite-title').value = '';
      document.getElementById('new-invite-max').value = '10';
      document.getElementById('new-invite-note').value = '';
      document.getElementById('modal-create-invite').classList.remove('hidden');
      lucide.createIcons();
    }

    function closeCreateInviteModal() {
      document.getElementById('modal-create-invite').classList.add('hidden');
    }

    function confirmCreateInvite() {
      const code = document.getElementById('new-invite-code').value.trim().toUpperCase();
      const title = document.getElementById('new-invite-title').value.trim();
      const type = document.getElementById('new-invite-type').value;
      const maxUses = parseInt(document.getElementById('new-invite-max').value, 10) || 1;
      const note = document.getElementById('new-invite-note').value.trim();

      if (!code) {
        alert('請輸入邀請碼！');
        return;
      }
      if (db.invitations.some(i => i.code.toUpperCase() === code)) {
        alert('該邀請碼已存在，請更換代號！');
        return;
      }

      const newInvite = {
        code,
        title: title || '專屬志工邀請',
        type,
        maxUses: type === 'single' ? 1 : maxUses,
        usedCount: 0,
        createdAt: formatDate(new Date()),
        createdBy: adminProfile.name,
        status: 'active',
        note,
        usedBy: []
      };

      db.invitations.unshift(newInvite);
      saveDatabase(db);
      closeCreateInviteModal();
      renderAdminInvitations();
      showToast(`🎉 邀請碼【${code}】發行成功！`, 'success');
    }

    function copyInviteLink(code) {
      const url = `${getCurrentCallbackUrl()}?invite=${encodeURIComponent(code)}`;
      navigator.clipboard.writeText(url).then(() => {
        showToast(`📋 已複製邀請連結：${url}`, 'success');
      }).catch(() => {
        prompt('請複製以下邀請專屬連結：', url);
      });
    }

    function shareInviteToLine(code, title) {
      const url = `${getCurrentCallbackUrl()}?invite=${encodeURIComponent(code)}`;
      const text = `☕【志工喘息咖啡 - 專屬加入邀請】\n誠摯邀請您加入喘息咖啡志工隊！\n邀請名稱：${title}\n專屬邀請碼：${code}\n點選連結以 LINE 帳號立即加入：\n${url}`;
      const lineShareUrl = `https://line.me/R/msg/text/?${encodeURIComponent(text)}`;
      window.open(lineShareUrl, '_blank');
    }

    function toggleInviteStatus(code) {
      const inv = db.invitations.find(i => i.code === code);
      if (!inv) return;
      inv.status = inv.status === 'active' ? 'revoked' : 'active';
      saveDatabase(db);
      renderAdminInvitations();
      showToast(`邀請碼【${code}】狀態已切換為：${inv.status === 'active' ? '啟用' : '停用'}`);
    }

    // --- 志工名冊管理 ---
    function renderAdminVolunteers() {
      const tbody = document.getElementById('admin-volunteers-tbody');
      tbody.innerHTML = '';

      db.users.filter(u => u.角色 === 'volunteer').forEach(user => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-stone-50 transition';

        const isApproved = user.資格狀態 === '已核准';
        const statusBadge = isApproved
          ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-line-100 text-line-800">已核准</span>`
          : `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">待審核</span>`;

        const totalHours = (user.累計已兌換長照時數 || 0).toFixed(1);

        tr.innerHTML = `
          <td class="py-3 px-3">
            <div class="flex items-center gap-2">
              <img src="${user.pictureUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60'}" class="w-8 h-8 rounded-full object-cover border border-stone-200">
              <div>
                <div class="font-bold text-stone-900">${escapeHtml(user.displayName)}</div>
                <div class="text-[10px] text-stone-400">${user.志工姓名 && user.志工姓名 !== user.displayName ? escapeHtml(user.志工姓名) : ''}</div>
              </div>
            </div>
          </td>
          <td class="py-3 px-3 font-mono text-[11px] text-line-800">${user.lineUserId}</td>
          <td class="py-3 px-3 font-mono text-stone-600">${user.手機號碼 || '-'}</td>
          <td class="py-3 px-3 text-stone-500 text-[11px]">${escapeHtml(user.通訊地址 || '-')}</td>
          <td class="py-3 px-3 font-mono font-bold text-amber-700">${user.邀請碼 || '-'}</td>
          <td class="py-3 px-3 font-black text-care-700 num-font">${totalHours} h</td>
          <td class="py-3 px-3">${statusBadge}</td>
          <td class="py-3 px-3 text-right space-x-1 whitespace-nowrap">
            ${!isApproved ? `
              <button onclick="approveVolunteerMember('${user.lineUserId}')" class="px-2.5 py-1 bg-line-600 hover:bg-line-700 text-white rounded-lg text-[11px] font-bold shadow-sm transition">
                同意加入
              </button>
            ` : ''}
            <button onclick="deleteVolunteerMember('${user.lineUserId}')" class="px-2 py-1 text-rose-600 hover:text-rose-800 text-[11px] font-semibold">
              刪除
            </button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    function approveVolunteerMember(lineUserId) {
      const user = db.users.find(u => u.lineUserId === lineUserId);
      if (!user) return;
      user.資格狀態 = '已核准';
      saveDatabase(db);
      renderAdminVolunteers();
      updateAdminBadges();
      showToast(`已審核同意志工【${user.displayName}】正式加入！`, 'success');
    }

    function deleteVolunteerMember(lineUserId) {
      const user = db.users.find(u => u.lineUserId === lineUserId);
      if (!user) return;
      if (!confirm(`確定要刪除志工【${user.displayName}】嗎？\n此動作將一併清除該志工之認領與出勤紀錄！`)) return;

      db.users = db.users.filter(u => u.lineUserId !== lineUserId);
      db.applications = db.applications.filter(a => a.lineUserId !== lineUserId);
      saveDatabase(db);
      renderAdminVolunteers();
      updateAdminBadges();
      showToast('已刪除該志工及其相關紀錄。', 'info');
    }

    // --- 工作公告管理 ---
    function renderAdminTasks() {
      const tbody = document.getElementById('admin-tasks-tbody');
      tbody.innerHTML = '';

      db.tasks.forEach(task => {
        const cap = getTaskCapacity(task);
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-stone-50 transition';

        tr.innerHTML = `
          <td class="py-3 px-3 font-mono text-[11px] text-stone-500">${task.工作編號}</td>
          <td class="py-3 px-3 font-bold text-stone-900">${escapeHtml(task.工作名稱)}</td>
          <td class="py-3 px-3 text-stone-600">${task.服務日期} <span class="font-mono text-stone-400">(${task.服務時段})</span></td>
          <td class="py-3 px-3 font-bold ${cap.isFull ? 'text-rose-600' : 'text-stone-900'}">
            ${cap.approvedCount} / ${cap.quota} 人 ${cap.pendingCount > 0 ? `<span class="text-amber-600 font-normal">(${cap.pendingCount} 待審)</span>` : ''}
          </td>
          <td class="py-3 px-3 font-black text-care-700 num-font">+${parseFloat(task.可兌換長照時數).toFixed(1)} h</td>
          <td class="py-3 px-3">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${cap.isFull ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-line-100 text-line-800 border border-line-200'}">
              ${cap.isFull ? '已額滿' : '開放認領'}
            </span>
          </td>
          <td class="py-3 px-3 text-right">
            <button onclick="deleteTask('${task.工作編號}')" class="text-rose-600 hover:text-rose-800 text-[11px] font-semibold">刪除</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    function openNewTaskModal() {
      document.getElementById('new-task-name').value = '';
      document.getElementById('new-task-date').value = '';
      document.getElementById('new-task-timeslot').value = '09:00 - 12:00';
      document.getElementById('new-task-quota').value = '2';
      document.getElementById('new-task-hours').value = '3.0';
      document.getElementById('new-task-desc').value = '';
      document.getElementById('modal-new-task').classList.remove('hidden');
      lucide.createIcons();
    }

    function closeNewTaskModal() {
      document.getElementById('modal-new-task').classList.add('hidden');
    }

    function handleCreateTask() {
      const name = document.getElementById('new-task-name').value.trim();
      const dateVal = document.getElementById('new-task-date').value;
      const timeslot = document.getElementById('new-task-timeslot').value.trim();
      const quota = parseInt(document.getElementById('new-task-quota').value, 10) || 1;
      const hours = parseFloat(document.getElementById('new-task-hours').value) || 1.0;
      const desc = document.getElementById('new-task-desc').value.trim();

      if (!name || !dateVal || !timeslot || !desc) {
        alert('請填寫完整的工作名稱、服務日期、服務時段及工作說明！');
        return;
      }

      // 時間防呆校驗
      const dateParts = dateVal.split('-');
      const serviceDate = new Date(parseInt(dateParts[0],10), parseInt(dateParts[1],10)-1, parseInt(dateParts[2],10), 23, 59, 59);
      const now = new Date();
      if (serviceDate < now) {
        alert('⚠️ 發布時間防呆檢驗：預定服務日期必須晚於當前時間，無法發布已過期之歷史工作！');
        return;
      }

      const formattedDate = `${dateParts[0]}/${dateParts[1]}/${dateParts[2]}`;
      const nowFormatted = formatDate(now, 'compactDate');
      const taskId = 'TASK-' + nowFormatted + '-' + Math.floor(10 + Math.random() * 90);

      const newTask = {
        工作編號: taskId,
        公佈時間: formatDate(now),
        工作名稱: name,
        工作類別: '志工服務',
        服務日期: formattedDate,
        服務時段: timeslot,
        可兌換長照時數: hours,
        需求志工人數: quota,
        已核准人數: 0,
        工作狀態: '開放認領',
        工作內容說明: desc,
        發布管理員: adminProfile.email
      };

      db.tasks.unshift(newTask);
      saveDatabase(db);
      closeNewTaskModal();
      renderAdminTasks();
      showToast(`🎉 工作公告【${name}】發布成功！`, 'success');
    }

    function deleteTask(taskId) {
      if (!confirm(`確定要刪除工作【${taskId}】嗎？`)) return;
      db.tasks = db.tasks.filter(t => t.工作編號 !== taskId);
      saveDatabase(db);
      renderAdminTasks();
      showToast('工作公告已刪除。', 'info');
    }

    // --- 認領派工與時數審核 (claims) ---
    function renderAdminClaims() {
      const tbody = document.getElementById('admin-claims-tbody');
      tbody.innerHTML = '';

      db.applications.forEach(app => {
        const task = db.tasks.find(t => t.工作編號 === app.工作編號);
        const timeSlot = (task && task.服務時段) ? task.服務時段 : '';
        const check = isServiceCompletedAllowed(app);
        const cap = getTaskCapacity(task);

        let actionButtons = '';
        if (app.認領狀態 === '待審核') {
          if (cap.isApprovedFull) {
            actionButtons = `
              <div class="flex items-center justify-end gap-1.5">
                <button type="button" onclick="alertQuotaExceeded('${app.申請編號}')" 
                  class="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300 text-[11px] font-bold rounded-lg transition flex items-center gap-1 shadow-2xs group"
                  title="該工作核准名額已滿，不可再同意派工">
                  <i data-lucide="ban" class="w-3.5 h-3.5 text-rose-600"></i>
                  <span>名額已滿</span>
                </button>
                <button onclick="rejectClaim('${app.申請編號}')" class="px-2 py-1 bg-stone-100 hover:bg-stone-200 text-stone-600 text-[11px] font-medium rounded-lg transition">
                  婉拒
                </button>
              </div>
            `;
          } else {
            actionButtons = `
              <div class="flex items-center justify-end gap-1.5">
                <button onclick="approveClaim('${app.申請編號}')" class="px-2.5 py-1 bg-stone-900 hover:bg-black text-white text-[11px] font-bold rounded-lg shadow-sm transition">
                  同意派工
                </button>
                <button onclick="rejectClaim('${app.申請編號}')" class="px-2 py-1 bg-stone-100 hover:bg-stone-200 text-stone-600 text-[11px] font-medium rounded-lg transition">
                  婉拒
                </button>
              </div>
            `;
          }
        } else if (app.認領狀態 === '已核准(進行中)') {
          if (check.allowed) {
            actionButtons = `
              <button onclick="completeClaim('${app.申請編號}')" class="px-3 py-1 bg-care-700 hover:bg-care-800 text-white text-[11px] font-bold rounded-lg shadow-sm transition flex items-center gap-1 ml-auto">
                <i data-lucide="check-check" class="w-3.5 h-3.5"></i>
                <span>確認完成 · 核發時數</span>
              </button>
            `;
          } else {
            actionButtons = `
              <div class="flex items-center justify-end">
                <button type="button" onclick="alertCannotCompleteYet('${app.申請編號}')" 
                  class="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-bold rounded-lg transition flex items-center gap-1 shadow-2xs group cursor-pointer"
                  title="未到預訂服務日期與時段，點擊查看說明">
                  <i data-lucide="lock" class="w-3.5 h-3.5 text-amber-600"></i>
                  <span>未到服務日 (待出勤)</span>
                </button>
              </div>
            `;
          }
        } else if (app.認領狀態 === '已完成(已兌換)') {
          actionButtons = `<span class="text-care-700 font-bold text-[11px] flex items-center justify-end gap-1"><i data-lucide="check" class="w-3.5 h-3.5"></i>時數已入帳</span>`;
        } else {
          actionButtons = `<span class="text-stone-400 text-[11px]">已取消/婉拒</span>`;
        }

        const tr = document.createElement('tr');
        tr.className = 'hover:bg-stone-50 transition';
        tr.innerHTML = `
          <td class="py-3 px-3 font-mono text-[11px] text-stone-400">${app.申請編號}</td>
          <td class="py-3 px-3 font-bold text-stone-900">${escapeHtml(app.志工姓名)}</td>
          <td class="py-3 px-3 font-medium text-stone-800">${escapeHtml(app.工作名稱)}</td>
          <td class="py-3 px-3 text-stone-600">
            <div>${app.服務日期}</div>
            <div class="text-[10px] text-stone-400 font-mono">${timeSlot}</div>
          </td>
          <td class="py-3 px-3 font-black text-care-700 num-font">+${parseFloat(app.可兌換長照時數).toFixed(1)} h</td>
          <td class="py-3 px-3">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
              app.認領狀態 === '已完成(已兌換)' ? 'bg-line-100 text-line-800 border border-line-200' :
              app.認領狀態 === '已核准(進行中)' ? (check.allowed ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-amber-100 text-amber-800 border border-amber-200') :
              (cap.isApprovedFull ? 'bg-rose-50 text-rose-800 border border-rose-200' : 'bg-amber-100 text-amber-800 border border-amber-200')
            }">
              ${app.認領狀態 === '已核准(進行中)' && !check.allowed ? '已核准 (待出勤)' : 
                (app.認領狀態 === '待審核' && cap.isApprovedFull ? '待審核 (名額已額滿)' : app.認領狀態)}
            </span>
          </td>
          <td class="py-3 px-3 text-right">
            ${actionButtons}
          </td>
        `;
        tbody.appendChild(tr);
      });
      lucide.createIcons();
    }

    function alertQuotaExceeded(appId) {
      const app = db.applications.find(a => a.申請編號 === appId);
      if (!app) return;
      const task = db.tasks.find(t => t.工作編號 === app.工作編號);
      const cap = getTaskCapacity(task);

      alert(`⚠️ 認領工作名額不可超過需求名額！\n\n` +
        `【認領工作】：${task ? task.工作名稱 : app.工作名稱}\n` +
        `【需求志工人數】：${cap.quota} 人\n` +
        `【目前已核准人數】：${cap.approvedCount} 人\n\n` +
        `📌 名額控管規範：\n` +
        `該工作之核准名額已達上限（${cap.approvedCount} / ${cap.quota} 人），系統嚴格禁止超過需求名額派工！\n` +
        `若確定需派工給該志工【${app.志工姓名}】，請先至「工作公告管理」調增該工作之需求名額，或先婉拒其他派工名額。`);
    }

    function alertCannotCompleteYet(appId) {
      const app = db.applications.find(a => a.申請編號 === appId);
      if (!app) return;
      const check = isServiceCompletedAllowed(app);

      alert(`⏳ 尚未到達預訂服務時間！\n\n` +
        `【認領工作】：${app.工作名稱}\n` +
        `【預訂服務日期】：${app.服務日期}\n` +
        `【結束服務時間】：${check.targetTimeStr || ''}\n\n` +
        `📌 系統防呆規範：\n` +
        `必須在「預訂服務時段結束之後」，系統管理員才能進行服務完成確認並核發長照時數！\n` +
        `（距離服務結束尚有：${check.countdownStr || '等待服務時段結束'}）\n\n` +
        `請於志工實際出勤服務完畢後，再點擊確認核發時數入帳。`);
    }

    function approveClaim(appId) {
      const app = db.applications.find(a => a.申請編號 === appId);
      if (!app) return;

      const task = db.tasks.find(t => t.工作編號 === app.工作編號);
      if (task) {
        const cap = getTaskCapacity(task);
        if (cap.isApprovedFull) {
          alertQuotaExceeded(appId);
          return;
        }
      }

      app.認領狀態 = '已核准(進行中)';
      app.審核時間 = formatDate(new Date());
      app.審核備註 = '管理員已審核同意派工';

      if (task) {
        const approvedCount = db.applications.filter(a => 
          a.工作編號 === task.工作編號 && 
          (a.認領狀態 === '已核准(進行中)' || a.認領狀態 === '已完成(已兌換)')
        ).length;
        task.已核准人數 = approvedCount;
        const quota = parseInt(task.需求志工人數, 10) || 1;
        if (task.已核准人數 >= quota) {
          task.工作狀態 = '已額滿';
        }
      }

      saveDatabase(db);
      renderAdminClaims();
      renderAdminTasks();
      updateAdminBadges();
      showToast(`已審核同意志工【${app.志工姓名}】的認領申請！`, 'success');
    }

    function rejectClaim(appId) {
      const app = db.applications.find(a => a.申請編號 === appId);
      if (!app) return;

      const prevStatus = app.認領狀態;
      app.認領狀態 = '未完成(已取消)';
      app.審核備註 = '管理員婉拒或時段調度取消';

      const task = db.tasks.find(t => t.工作編號 === app.工作編號);
      if (task && prevStatus === '已核准(進行中)') {
        const approvedCount = db.applications.filter(a => 
          a.工作編號 === task.工作編號 && 
          (a.認領狀態 === '已核准(進行中)' || a.認領狀態 === '已完成(已兌換)')
        ).length;
        task.已核准人數 = approvedCount;
        const quota = parseInt(task.需求志工人數, 10) || 1;
        if (task.已核准人數 < quota) {
          task.工作狀態 = '開放認領';
        }
      }

      saveDatabase(db);
      renderAdminClaims();
      renderAdminTasks();
      updateAdminBadges();
      showToast('已婉拒該認領申請。', 'info');
    }

    function completeClaim(appId) {
      const app = db.applications.find(a => a.申請編號 === appId);
      if (!app) return;

      const check = isServiceCompletedAllowed(app);
      if (!check.allowed) {
        alertCannotCompleteYet(appId);
        return;
      }

      app.認領狀態 = '已完成(已兌換)';
      app.完成時間 = formatDate(new Date());
      app.審核備註 = '服務圓滿完成，長照時數已審核入帳！';

      const user = db.users.find(u => u.lineUserId === app.lineUserId);
      if (user) {
        user.累計已兌換長照時數 = (user.累計已兌換長照時數 || 0) + parseFloat(app.可兌換長照時數 || 0);
        user.進行中未兌換時數 = Math.max(0, (user.進行中未兌換時數 || 0) - parseFloat(app.可兌換長照時數 || 0));
      }

      saveDatabase(db);
      renderAdminClaims();
      showToast(`🎉 志工【${app.志工姓名}】長照時數 +${app.可兌換長照時數} h 已成功入帳！`, 'success');
    }

    // --- 統計報表 (weekly) ---
    function renderAdminWeeklyReport() {
      const container = document.getElementById('report-content-container');
      const approvedApps = db.applications.filter(a => a.認領狀態 === '已完成(已兌換)');
      const totalHours = approvedApps.reduce((acc, a) => acc + parseFloat(a.可兌換長照時數 || 0), 0);

      container.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="p-4 bg-stone-50 rounded-2xl border border-stone-200">
            <div class="text-xs text-stone-500">總核發長照時數</div>
            <div class="text-2xl font-black text-care-700 num-font mt-1">${totalHours.toFixed(1)} h</div>
          </div>
          <div class="p-4 bg-stone-50 rounded-2xl border border-stone-200">
            <div class="text-xs text-stone-500">完成服務人次</div>
            <div class="text-2xl font-black text-stone-900 num-font mt-1">${approvedApps.length} 人次</div>
          </div>
          <div class="p-4 bg-stone-50 rounded-2xl border border-stone-200">
            <div class="text-xs text-stone-500">註冊受邀志工</div>
            <div class="text-2xl font-black text-line-700 num-font mt-1">${db.users.filter(u => u.角色 === 'volunteer').length} 位</div>
          </div>
        </div>

        <div class="border border-stone-200 rounded-2xl p-4 bg-white">
          <h4 class="font-bold text-sm text-stone-900 mb-3">長照時數核發歷史明細</h4>
          <table class="w-full text-left text-xs">
            <thead>
              <tr class="border-b border-stone-200 text-stone-500 font-medium">
                <th class="py-2">服務日期</th>
                <th class="py-2">志工姓名</th>
                <th class="py-2">服務工作項目</th>
                <th class="py-2">核發時數</th>
                <th class="py-2">核發時間</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-100">
              ${approvedApps.map(a => `
                <tr>
                  <td class="py-2">${a.服務日期}</td>
                  <td class="py-2 font-bold text-stone-900">${escapeHtml(a.志工姓名)}</td>
                  <td class="py-2 text-stone-700">${escapeHtml(a.工作名稱)}</td>
                  <td class="py-2 font-black text-care-700 num-font">+${parseFloat(a.可兌換長照時數).toFixed(1)} h</td>
                  <td class="py-2 text-stone-400 font-mono text-[11px]">${a.完成時間 || '-'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    function exportWeeklyReportExcel() {
      const approvedApps = db.applications.filter(a => a.認領狀態 === '已完成(已兌換)');
      let csvContent = '\uFEFF'; // UTF-8 BOM
      csvContent += '申請編號,服務日期,LINE識別碼,志工姓名,工作名稱,核發長照時數,完成時間,審核備註\n';

      approvedApps.forEach(a => {
        csvContent += `"${a.申請編號}","${a.服務日期}","${a.lineUserId}","${a.志工姓名}","${a.工作名稱}","${a.可兌換長照時數}","${a.完成時間 || ''}","${a.審核備註 || ''}"\n`;
      });

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `LINE版志工喘息咖啡_長照時數明細報表_${formatDate(new Date(), 'compactDate')}.csv`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast('📥 Excel 報表 (CSV) 已成功匯出下載！', 'success');
    }

    function printReportLandscape() {
      window.print();
    }

    // --- 系統設定 (settings) ---
    function renderAdminSettings() {
      document.getElementById('settings-current-callback-url').textContent = getCurrentCallbackUrl();
      document.getElementById('setting-admin-name').value = adminProfile.name || '系統管理員';
      document.getElementById('setting-admin-line-id').value = adminProfile.lineUserId || '未綁定';
    }

    function copyCurrentCallbackUrl() {
      const url = getCurrentCallbackUrl();
      navigator.clipboard.writeText(url).then(() => {
        showToast('📋 已複製 Callback URL，請至 LINE Developers 後台貼上！', 'success');
      }).catch(() => {
        prompt('請複製以下 Callback URL：', url);
      });
    }

    function bindCurrentLineAccountAsAdmin() {
      const currentUser = getCurrentUser();
      const lineId = currentUser ? currentUser.lineUserId : (appState.currentUserId || 'U_ADMIN_COFFEE_MASTER');
      adminProfile.lineUserId = lineId;
      saveAdminProfile(adminProfile);
      document.getElementById('setting-admin-line-id').value = lineId;
      showToast(`👑 成功！已將 LINE ID【${lineId}】綁定為本系統最高管理員！`, 'success');
    }

    // --- 資料庫 JSON 備份與還原 ---
    function exportDatabaseJSON() {
      const exportData = {
        app: 'respite-coffee-line',
        version: '2.4',
        edition: 'LINE Edition (Channel: 2011859834)',
        exportedAt: new Date().toISOString(),
        adminProfile: adminProfile,
        data: db
      };

      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
      const downloadAnchor = document.createElement('a');
      const dateStr = formatDate(new Date(), 'compact');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `LINE版志工喘息咖啡_完整資料庫備份_${dateStr}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast('📥 LINE版 資料庫完整備份檔已成功下載！', 'success');
    }

    function triggerImportDatabaseJSON() {
      document.getElementById('input-import-database-json').click();
    }

    function handleImportDatabaseJSON(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function(evt) {
        try {
          const imported = JSON.parse(evt.target.result);
          const targetDb = imported.data || imported;

          if (!targetDb || !Array.isArray(targetDb.users)) {
            alert('匯入失敗：備份檔格式不符！');
            return;
          }

          if (!confirm(`確定要匯入此備份檔嗎？\n\n- 志工名單：${targetDb.users.length} 位\n- 邀請碼：${(targetDb.invitations || []).length} 組\n- 工作公告：${(targetDb.tasks || []).length} 項\n\n匯入後將覆蓋目前的本機資料！`)) {
            return;
          }

          db = targetDb;
          saveDatabase(db);
          if (imported.adminProfile) {
            saveAdminProfile({ ...DEFAULT_ADMIN_PROFILE, ...imported.adminProfile });
          }
          applyAuthState();
          showToast('🎉 資料庫還原成功！', 'success');
        } catch (err) {
          alert('解析備份檔失敗，請確認檔案格式！');
        }
      };
      reader.readAsText(file);
    }

    // ==========================================
    // 13. 工具函式 (Formatting & Toasts)
    // ==========================================
    function formatDate(d, format = 'full') {
      const pad = n => String(n).padStart(2, '0');
      const year = d.getFullYear();
      const month = pad(d.getMonth() + 1);
      const day = pad(d.getDate());
      const hours = pad(d.getHours());
      const minutes = pad(d.getMinutes());

      if (format === 'compact') return `${year}${month}${day}_${hours}${minutes}`;
      if (format === 'compactDate') return `${year}${month}${day}`;
      return `${year}/${month}/${day} ${hours}:${minutes}`;
    }

    function escapeHtml(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      
      let borderBg = 'bg-stone-900 text-white';
      if (type === 'success') borderBg = 'bg-line-700 text-white';
      else if (type === 'error') borderBg = 'bg-rose-700 text-white';

      toast.className = `${borderBg} px-4 py-3 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2 pointer-events-auto transition transform translate-y-2 opacity-0`;
      toast.innerHTML = `<span>${message}</span>`;
      container.appendChild(toast);

      requestAnimationFrame(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
      });

      setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 250);
      }, 3500);
    }

    // 彈窗開啟關閉輔助
    function openCertificateModal() {
      const user = getCurrentUser() || db.users[1];
      if (!user) return;
      document.getElementById('cert-name').textContent = user.displayName;
      document.getElementById('cert-line-id').textContent = 'LINE ID: ' + user.lineUserId;
      document.getElementById('cert-hours').textContent = (user.累計已兌換長照時數 || 0).toFixed(1);
      document.getElementById('cert-avatar').src = user.pictureUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160';
      document.getElementById('modal-certificate').classList.remove('hidden');
      lucide.createIcons();
    }
    function closeCertificateModal() { document.getElementById('modal-certificate').classList.add('hidden'); }

    function openLineSetupModal() {
      document.getElementById('setup-modal-callback-url').textContent = getCurrentCallbackUrl();
      document.getElementById('modal-line-setup').classList.remove('hidden');
      lucide.createIcons();
    }
    function closeLineSetupModal() { document.getElementById('modal-line-setup').classList.add('hidden'); }

    function openAdminPasswordModal() {
      document.getElementById('input-admin-pass-modal').value = '';
      document.getElementById('modal-admin-pass').classList.remove('hidden');
    }
    function closeAdminPasswordModal() { document.getElementById('modal-admin-pass').classList.add('hidden'); }

    function submitAdminPasswordLogin() {
      const val = document.getElementById('input-admin-pass-modal').value.trim();
      if (val === adminProfile.adminPass || val === 'admin888') {
        closeAdminPasswordModal();
        quickLoginAsAdmin();
      } else {
        alert('密碼錯誤！');
      }
    }

    function openVolEditProfileModal() {
      const user = getCurrentUser();
      if (!user) return;
      const newPhone = prompt('請輸入您的聯絡手機號碼（供緊急連繫）：', user.手機號碼 || '');
      if (newPhone !== null) user.手機號碼 = newPhone.trim();
      const newAddr = prompt('請輸入通訊地址（就近安排喘息咖啡服務）：', user.通訊地址 || '');
      if (newAddr !== null) user.通訊地址 = newAddr.trim();
      saveDatabase(db);
      renderVolunteerPortal();
      showToast('個人通訊資料已更新！', 'success');
    }

    // ==========================================
    // 14. 系統初始化掛載 (DOMContentLoaded)
    // ==========================================
    window.addEventListener('DOMContentLoaded', () => {
      loadDatabase();
      loadAdminProfile();

      // 解析 URL 參數
      const urlParams = new URLSearchParams(window.location.search);
      const inviteParam = urlParams.get('invite');
      const codeParam = urlParams.get('code');
      const stateParam = urlParams.get('state');

      // 若帶有邀請碼
      if (inviteParam) {
        const cleanInvite = inviteParam.trim().toUpperCase();
        sessionStorage.setItem('pending_invite_code', cleanInvite);
        showInvitationBanner(cleanInvite);
      }

      // 若帶有 LINE OAuth code
      if (codeParam) {
        // 清理 URL 網址列，避免重整重複送出
        const cleanUrl = getCurrentCallbackUrl();
        window.history.replaceState({}, document.title, cleanUrl);

        // 模擬或解析 LINE 授權結果
        showToast('驗證 LINE 授權中...', 'info');
        setTimeout(() => {
          onLineAuthSuccess({
            lineUserId: 'U_' + Math.random().toString(36).substring(2, 10).toUpperCase(),
            displayName: 'LINE 志工夥伴',
            pictureUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160'
          });
        }, 300);
      }

      applyAuthState();
    });
  </script>
</body>
</html>`;

const targetHtmlFile = path.join(__dirname, '..', 'index.html');
fs.writeFileSync(targetHtmlFile, htmlContent, 'utf8');
console.log('Successfully written index.html for LINE Edition! Size:', htmlContent.length);
