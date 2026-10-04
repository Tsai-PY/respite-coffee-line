/**
 * LINE版 志工喘息咖啡 - 長照時數認領與媒合管理系統 (Google Apps Script 後端)
 * 
 * 核心規範與設計：
 * 1. LINE Login OAuth 2.1 整合 (Channel ID: 2011859834, Channel Secret: d8c236d1f86f369cd504287257764b52)
 * 2. 邀請制會員：會員必須由系統管理員邀請（透過專屬邀請碼或邀請連結）才能加入
 * 3. 系統管理者可於後台產生單次或多次邀請碼、設定名額上限、查看使用紀錄
 * 4. 嚴格商業邏輯：
 *    - 認領名額不可超過需求名額 (Capacity Guard)
 *    - 管理者核發長照時數必須在預訂服務日期當日或之後才能按時數已入帳 (Date Guard)
 * 5. 每週定時發送時數統計報表 (Trigger)
 */

// ==========================================
// 系統全域設定常數
// ==========================================
const LINE_CHANNEL_ID = '2011859834';
const LINE_CHANNEL_SECRET = 'd8c236d1f86f369cd504287257764b52';

// ==========================================
// 1. 初始化資料庫 (初次使用請在 Apps Script 執行一次此函式)
// ==========================================
function initializeDatabase() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // 1. 建立 Invitations (邀請碼管理庫)
  let sheetInvites = ss.getSheetByName('Invitations');
  if (!sheetInvites) {
    sheetInvites = ss.insertSheet('Invitations');
    const headers = [
      '邀請碼', '邀請名稱說明', '邀請類型', '上限人數', '已使用次數',
      '建立時間', '建立者', '狀態', '備註說明', '已使用志工名單JSON'
    ];
    sheetInvites.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheetInvites.getRange(1, 1, 1, headers.length).setBackground('#00B900').setFontColor('#ffffff').setFontWeight('bold');
    sheetInvites.setFrozenRows(1);
    sheetInvites.getRange('A:A').setNumberFormat('@');

    const sampleInvites = [
      [
        'INV-202610-001', '第一期喘息咖啡示範志工邀請', 'multiple', 10, 1,
        '2026/10/01 10:00', '系統管理員', 'active', '手沖咖啡組與長者陪伴小組核心成員專屬邀請',
        JSON.stringify([{ lineUserId: 'U_VOL_LIN_001', displayName: '林小芳', usedAt: '2026/10/02 14:20' }])
      ],
      [
        'INV-202610-VIP', '資深家庭照顧者關懷志工直通碼', 'multiple', 50, 0,
        '2026/10/05 08:00', '系統管理員', 'active', '供家庭照顧者支持協會夥伴加入', '[]'
      ]
    ];
    sheetInvites.getRange(2, 1, sampleInvites.length, headers.length).setValues(sampleInvites);
  }

  // 2. 建立 Users (LINE志工與管理者資料庫)
  let sheetUsers = ss.getSheetByName('Users');
  if (!sheetUsers) {
    sheetUsers = ss.insertSheet('Users');
    const headers = [
      'LINE_User_ID', 'LINE暱稱', '頭像網址', '志工姓名', '手機號碼', 
      '通訊地址', '出生年月日', '角色', '資格狀態', '使用邀請碼', 
      '加入時間', '累計已兌換長照時數', '進行中未兌換時數', '狀態簽名或備註'
    ];
    sheetUsers.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheetUsers.getRange(1, 1, 1, headers.length).setBackground('#06C755').setFontColor('#ffffff').setFontWeight('bold');
    sheetUsers.setFrozenRows(1);
    sheetUsers.getRange('A:A').setNumberFormat('@');
    sheetUsers.getRange('E:E').setNumberFormat('@');
    sheetUsers.getRange('G:G').setNumberFormat('@');

    const sampleUsers = [
      [
        'U_ADMIN_COFFEE_MASTER', '系統管理員', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160',
        '系統管理員', '0900000000', '台北市大安區信義路三段150號', '1980/01/01', 'admin', '已核准',
        'SYSTEM-ROOT', '2026/10/01 08:00', 0.0, 0.0, '系統管理員 (守護照顧者 · 咖啡陪伴)'
      ],
      [
        'U_VOL_LIN_001', '林小芳', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160',
        '林小芳', '0912345678', '台北市文山區木柵路三段120號', '1992/05/18', 'volunteer', '已核准',
        'INV-202610-001', '2026/10/02 14:20', 6.0, 3.0, '具備丙級咖啡師執照、長照基本急救訓練'
      ],
      [
        'U_VOL_CHANG_002', '張美玲', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=160',
        '張美玲', '0933111222', '台北市大安區信義路三段150號', '1985/08/25', 'volunteer', '待審核',
        'INV-202610-001', '2026/10/03 09:15', 0.0, 0.0, '退休社工，擅長長者音樂律動與茶點烘焙'
      ]
    ];
    sheetUsers.getRange(2, 1, sampleUsers.length, headers.length).setValues(sampleUsers);
  }

  // 3. 建立 Tasks (長照時數工作公佈欄)
  let sheetTasks = ss.getSheetByName('Tasks');
  if (!sheetTasks) {
    sheetTasks = ss.insertSheet('Tasks');
    const headers = [
      '工作編號', '公佈時間', '工作名稱', '工作類別', '服務日期', 
      '服務時段', '可兌換長照時數', '需求志工人數', '已核准人數', '工作狀態', '工作內容說明', '發布管理員'
    ];
    sheetTasks.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheetTasks.getRange(1, 1, 1, headers.length).setBackground('#1e3a8a').setFontColor('#ffffff').setFontWeight('bold');
    sheetTasks.setFrozenRows(1);
    
    const sampleTasks = [
      [
        'TASK-20261005-01', '2026/10/01 09:00', '喘息咖啡吧台手助手與手沖服務', '吧台助手', '2026/10/10', 
        '09:00 - 12:00', 3.0, 2, 1, '開放認領', 
        '協助調製喘息手沖咖啡、招待前來喘息之家庭照顧者、咖啡器材清潔消毒與備料。', 'admin@respite-coffee.org'
      ],
      [
        'TASK-20261005-02', '2026/10/01 09:30', '長者樂齡陪伴與心靈傾聽志工', '陪伴關懷', '2026/10/12', 
        '14:00 - 17:00', 3.0, 2, 2, '已額滿', 
        '陪伴失智長輩進行溫馨對話、下棋、閱報，讓主要家庭照顧者獲得 3 小時完全放鬆的咖啡喘息時光。', 'admin@respite-coffee.org'
      ],
      [
        'TASK-20261006-01', '2026/10/02 11:00', '下午茶點心備料與長照衛教單張發放', '點心備料', '2026/10/15', 
        '13:30 - 16:00', 2.5, 2, 0, '開放認領', 
        '協助低糖養生點心分裝、場地桌椅消毒擺設、提供社區照顧者長照 1966 資源宣導單張。', 'admin@respite-coffee.org'
      ],
      [
        'TASK-20261008-01', '2026/10/03 14:00', '喘息咖啡音樂吉他演奏與懷舊歡唱', '活動協同', '2026/10/20', 
        '10:00 - 12:00', 2.0, 1, 0, '開放認領', 
        '帶領長輩及照顧者彈唱 60-80 年代懷舊金曲，活化身心，營造溫馨愉悅的喘息氛圍。', 'admin@respite-coffee.org'
      ]
    ];
    sheetTasks.getRange(2, 1, sampleTasks.length, headers.length).setValues(sampleTasks);
  }

  // 4. 建立 Applications (認領審核表)
  let sheetApps = ss.getSheetByName('Applications');
  if (!sheetApps) {
    sheetApps = ss.insertSheet('Applications');
    const headers = [
      '申請編號', '工作編號', '工作名稱', 'LINE_User_ID', '志工姓名', 
      '手機號碼', '可兌換長照時數', '服務日期', '認領狀態', '申請時間', '審核時間', '完成時間', '審核備註'
    ];
    sheetApps.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheetApps.getRange(1, 1, 1, headers.length).setBackground('#065f46').setFontColor('#ffffff').setFontWeight('bold');
    sheetApps.setFrozenRows(1);
    sheetApps.getRange('D:D').setNumberFormat('@');
    sheetApps.getRange('F:F').setNumberFormat('@');

    const sampleApps = [
      [
        'APP-20260920-001', 'TASK-20260920-01', '週末晨間手沖咖啡吧台服務', 'U_VOL_LIN_001', '林小芳',
        '0912345678', 3.0, '2026/09/20', '已完成(已兌換)', '2026/09/18 10:12', '2026/09/18 14:00', '2026/09/20 12:30', '服務表現優良，準時且深受照顧者讚許'
      ],
      [
        'APP-20260921-002', 'TASK-20260921-01', '長照繪畫舒壓工作坊陪伴', 'U_VOL_LIN_001', '林小芳',
        '0912345678', 3.0, '2026/09/21', '已完成(已兌換)', '2026/09/19 09:20', '2026/09/19 11:00', '2026/09/21 17:00', '圓滿完成，長照時數3小時已核發入帳'
      ],
      [
        'APP-20261005-003', 'TASK-20261005-01', '喘息咖啡吧台手助手與手沖服務', 'U_VOL_LIN_001', '林小芳',
        '0912345678', 3.0, '2026/10/10', '已核准(進行中)', '2026/10/02 10:00', '2026/10/02 11:00', '', '管理員審核同意派工，待出勤'
      ],
      [
        'APP-20261005-004', 'TASK-20261005-02', '長者樂齡陪伴與心靈傾聽志工', 'U_VOL_CHANG_002', '張美玲',
        '0933111222', 3.0, '2026/10/12', '待審核', '2026/10/03 15:30', '', '', '志工線上提出認領申請'
      ]
    ];
    sheetApps.getRange(2, 1, sampleApps.length, headers.length).setValues(sampleApps);
  }

  // 5. 建立 WeeklyReports (每週統計報表)
  let sheetReports = ss.getSheetByName('WeeklyReports');
  if (!sheetReports) {
    sheetReports = ss.insertSheet('WeeklyReports');
    const headers = [
      '報表編號', '年份與週次', '統計區間', '產生時間', '已完成志工總人數', 
      '本週已兌換總時數', '未完成/待兌換人數', '未兌換總時數', '詳細報表明細JSON'
    ];
    sheetReports.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheetReports.getRange(1, 1, 1, headers.length).setBackground('#4c1d95').setFontColor('#ffffff').setFontWeight('bold');
    sheetReports.setFrozenRows(1);
  }

  // 移除預設的 Sheet1
  const defaultSheet = ss.getSheetByName('工作表1') || ss.getSheetByName('Sheet1');
  if (defaultSheet && ss.getSheets().length > 1) {
    ss.deleteSheet(defaultSheet);
  }

  Logger.log('LINE版 志工喘息咖啡資料庫初始化完成！');
}

// ==========================================
// 2. Web API 服務 (GET / POST)
// ==========================================
function doGet(e) {
  try {
    const action = e.parameter.action || 'getPublicData';
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    switch (action) {
      case 'getPublicData':
        return handleGetPublicData(ss);

      case 'getAdminData':
        return handleGetAdminData(ss, e.parameter.adminLineId);

      case 'verifyInviteCode':
        return handleVerifyInviteCode(ss, e.parameter.code);

      case 'getVolunteerHistory':
        return handleGetVolunteerHistory(ss, e.parameter.lineUserId);

      case 'lineOAuthExchange':
        return handleLineOAuthExchange(e.parameter.code, e.parameter.redirectUri);

      default:
        return jsonResponse({ success: false, message: '未知的 GET 請求動作: ' + action });
    }
  } catch (err) {
    Logger.log('doGet 錯誤: ' + err.toString());
    return jsonResponse({ success: false, message: '伺服器執行錯誤: ' + err.message });
  }
}

function doPost(e) {
  try {
    let payload = {};
    if (e.postData && e.postData.contents) {
      payload = JSON.parse(e.postData.contents);
    } else {
      payload = e.parameter;
    }

    const action = payload.action;
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    switch (action) {
      case 'registerLineUser':
        return handleRegisterLineUser(ss, payload);

      case 'applyTask':
        return handleApplyTask(ss, payload);

      case 'reviewApplication':
        return handleReviewApplication(ss, payload);

      case 'createTask':
        return handleCreateTask(ss, payload);

      case 'updateTaskStatus':
        return handleUpdateTaskStatus(ss, payload);

      case 'deleteTask':
        return handleDeleteTask(ss, payload);

      case 'createInviteCode':
        return handleCreateInviteCode(ss, payload);

      case 'revokeInviteCode':
        return handleRevokeInviteCode(ss, payload);

      case 'updateVolunteerStatus':
        return handleUpdateVolunteerStatus(ss, payload);

      case 'deleteVolunteer':
        return handleDeleteVolunteer(ss, payload);

      case 'generateWeeklyReport':
        return handleGenerateWeeklyReport(ss, payload.adminEmail);

      default:
        return jsonResponse({ success: false, message: '未知的 POST 請求動作: ' + action });
    }
  } catch (err) {
    Logger.log('doPost 錯誤: ' + err.toString());
    return jsonResponse({ success: false, message: '伺服器執行錯誤: ' + err.message });
  }
}

// ==========================================
// 3. LINE OAuth Token 交換 (後端代取 Token 與 Profile)
// ==========================================
function handleLineOAuthExchange(code, redirectUri) {
  if (!code) {
    return jsonResponse({ success: false, message: '缺少 LINE authorization code' });
  }

  const tokenUrl = 'https://api.line.me/oauth2/v2.1/token';
  const payload = {
    grant_type: 'authorization_code',
    code: code,
    redirect_uri: redirectUri,
    client_id: LINE_CHANNEL_ID,
    client_secret: LINE_CHANNEL_SECRET
  };

  const options = {
    method: 'post',
    contentType: 'application/x-www-form-urlencoded',
    payload: payload,
    muteHttpExceptions: true
  };

  const tokenResponse = UrlFetchApp.fetch(tokenUrl, options);
  const tokenData = JSON.parse(tokenResponse.getContentText());

  if (!tokenData.access_token) {
    return jsonResponse({
      success: false,
      message: 'LINE 授權 Token 交換失敗：' + (tokenData.error_description || tokenData.error || '未知錯誤')
    });
  }

  // 取得 LINE Profile
  const profileUrl = 'https://api.line.me/v2/profile';
  const profileOptions = {
    method: 'get',
    headers: { Authorization: 'Bearer ' + tokenData.access_token },
    muteHttpExceptions: true
  };

  const profileResponse = UrlFetchApp.fetch(profileUrl, profileOptions);
  const profileData = JSON.parse(profileResponse.getContentText());

  if (!profileData.userId) {
    return jsonResponse({ success: false, message: '取得 LINE 個人資料失敗' });
  }

  return jsonResponse({
    success: true,
    profile: {
      lineUserId: profileData.userId,
      displayName: profileData.displayName,
      pictureUrl: profileData.pictureUrl || '',
      statusMessage: profileData.statusMessage || ''
    }
  });
}

// ==========================================
// 4. 邀請碼驗證與註冊
// ==========================================
function handleVerifyInviteCode(ss, rawCode) {
  if (!rawCode) return jsonResponse({ success: false, message: '請輸入專屬邀請碼' });
  const code = String(rawCode).trim().toUpperCase();

  const sheet = ss.getSheetByName('Invitations');
  if (!sheet) return jsonResponse({ success: false, message: '找不到邀請碼資料表' });

  const invites = getSheetDataAsObjects(sheet);
  const invite = invites.find(i => String(i.邀請碼 || '').toUpperCase() === code);

  if (!invite) {
    return jsonResponse({ success: false, message: '邀請碼不存在或輸入錯誤，請確認後重試！' });
  }

  if (invite.狀態 !== 'active') {
    return jsonResponse({ success: false, message: '該邀請碼已被管理員撤銷或停用！' });
  }

  const usedCount = Number(invite.已使用次數) || 0;
  const maxUses = Number(invite.上限人數) || 0;

  if (invite.邀請類型 === 'single' && usedCount >= 1) {
    return jsonResponse({ success: false, message: '此為單次邀請碼，且已被其他志工使用！' });
  }

  if (invite.邀請類型 === 'multiple' && maxUses > 0 && usedCount >= maxUses) {
    return jsonResponse({ success: false, message: '該邀請碼名額已達上限（已額滿）！' });
  }

  return jsonResponse({
    success: true,
    valid: true,
    invite: {
      code: invite.邀請碼,
      title: invite.邀請名稱說明,
      type: invite.邀請類型,
      maxUses: maxUses,
      usedCount: usedCount
    }
  });
}

function handleRegisterLineUser(ss, data) {
  const sheetUsers = ss.getSheetByName('Users');
  const sheetInvites = ss.getSheetByName('Invitations');

  const lineUserId = String(data.lineUserId || '').trim();
  const inviteCode = String(data.inviteCode || '').trim().toUpperCase();

  if (!lineUserId) return jsonResponse({ success: false, message: '缺少 LINE 使用者編號' });

  // 檢查是否已註冊
  const users = getSheetDataAsObjects(sheetUsers);
  const existing = users.find(u => u.LINE_User_ID === lineUserId);
  if (existing) {
    return jsonResponse({ success: true, message: '此帳號已註冊過', user: existing });
  }

  // 驗證邀請碼
  const invites = getSheetDataAsObjects(sheetInvites);
  const inviteRowIndex = invites.findIndex(i => String(i.邀請碼 || '').toUpperCase() === inviteCode);
  if (inviteRowIndex === -1) {
    return jsonResponse({ success: false, message: '無效之邀請碼，無法加入！' });
  }

  const targetInvite = invites[inviteRowIndex];
  if (targetInvite.狀態 !== 'active') {
    return jsonResponse({ success: false, message: '該邀請碼已被撤銷或已停用！' });
  }

  const usedCount = Number(targetInvite.已使用次數) || 0;
  const maxUses = Number(targetInvite.上限人數) || 0;
  if (targetInvite.邀請類型 === 'single' && usedCount >= 1) {
    return jsonResponse({ success: false, message: '此邀請碼已使用過！' });
  }
  if (targetInvite.邀請類型 === 'multiple' && maxUses > 0 && usedCount >= maxUses) {
    return jsonResponse({ success: false, message: '該邀請碼名額已滿！' });
  }

  // 建立新志工
  const nowStr = Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy/MM/dd HH:mm');
  const newUserRow = [
    lineUserId,
    data.displayName || '志工夥伴',
    data.pictureUrl || '',
    data.displayName || '志工夥伴',
    data.phone || '',
    data.address || '',
    data.birthday || '',
    'volunteer',
    '已核准',
    inviteCode,
    nowStr,
    0.0,
    0.0,
    data.statusMessage || ''
  ];
  sheetUsers.appendRow(newUserRow);

  // 更新邀請碼已使用次數
  const newUsedCount = usedCount + 1;
  const targetRow = inviteRowIndex + 2; // +1 for 0-index, +1 for header
  sheetInvites.getRange(targetRow, 5).setValue(newUsedCount);

  let usedByList = [];
  try {
    usedByList = JSON.parse(targetInvite.已使用志工名單JSON || '[]');
  } catch (e) {
    usedByList = [];
  }
  usedByList.push({
    lineUserId: lineUserId,
    displayName: data.displayName || '',
    usedAt: nowStr
  });
  sheetInvites.getRange(targetRow, 10).setValue(JSON.stringify(usedByList));

  if (targetInvite.邀請類型 === 'single' || (maxUses > 0 && newUsedCount >= maxUses)) {
    sheetInvites.getRange(targetRow, 8).setValue('exhausted');
  }

  return jsonResponse({
    success: true,
    message: '邀請碼驗證成功，歡迎加入志工喘息咖啡！',
    user: {
      lineUserId: lineUserId,
      displayName: data.displayName,
      資格狀態: '已核准',
      角色: 'volunteer'
    }
  });
}

// ==========================================
// 5. 工作認領 (嚴格名額限制檢查)
// ==========================================
function handleApplyTask(ss, data) {
  const taskId = data.taskId;
  const lineUserId = data.lineUserId;

  if (!taskId || !lineUserId) {
    return jsonResponse({ success: false, message: '缺少工作編號或使用者資訊！' });
  }

  const sheetTasks = ss.getSheetByName('Tasks');
  const sheetApps = ss.getSheetByName('Applications');
  const sheetUsers = ss.getSheetByName('Users');

  const tasks = getSheetDataAsObjects(sheetTasks);
  const task = tasks.find(t => t.工作編號 === taskId);
  if (!task) return jsonResponse({ success: false, message: '工作不存在或已下架！' });

  // 志工資料
  const users = getSheetDataAsObjects(sheetUsers);
  const user = users.find(u => u.LINE_User_ID === lineUserId);
  if (!user) return jsonResponse({ success: false, message: '查無志工資料！' });
  if (user.資格狀態 !== '已核准') {
    return jsonResponse({ success: false, message: '您的志工身分尚未開通或已被停用！' });
  }

  // 檢查是否已認領
  const apps = getSheetDataAsObjects(sheetApps);
  const alreadyApplied = apps.some(a => 
    a.工作編號 === taskId && 
    a.LINE_User_ID === lineUserId && 
    a.認領狀態 !== '已婉拒'
  );
  if (alreadyApplied) {
    return jsonResponse({ success: false, message: '您已認領過此項工作，不可重複認領！' });
  }

  // 【核心規則】：認領工作名額不可超過需求名額
  const approvedCount = apps.filter(a => a.工作編號 === taskId && (a.認領狀態 === '已核准(進行中)' || a.認領狀態 === '已完成(已兌換)')).length;
  const pendingCount = apps.filter(a => a.工作編號 === taskId && a.認領狀態 === '待審核').length;
  const totalOccupied = approvedCount + pendingCount;
  const capacity = Number(task.需求志工人數) || 1;

  if (totalOccupied >= capacity) {
    return jsonResponse({ 
      success: false, 
      message: '認領名額已滿！此工作需求名額為 ' + capacity + ' 人，目前認領申請人數已達上限。' 
    });
  }

  const appId = 'APP-' + Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyyMMdd-') + ('000' + (apps.length + 1)).slice(-3);
  const nowStr = Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy/MM/dd HH:mm');

  const newAppRow = [
    appId,
    taskId,
    task.工作名稱,
    lineUserId,
    user.志工姓名 || user.LINE暱稱,
    user.手機號碼 || '',
    Number(task.可兌換長照時數),
    task.服務日期,
    '待審核',
    nowStr,
    '',
    '',
    '志工透過 LINE 送出認領申請'
  ];

  sheetApps.appendRow(newAppRow);

  return jsonResponse({
    success: true,
    message: '工作認領申請已送出！待管理員審核同意後即可進行服務。',
    applicationId: appId
  });
}

// ==========================================
// 6. 審核認領與時數入帳 (嚴格預訂服務日期檢查)
// ==========================================
function handleReviewApplication(ss, data) {
  const appId = data.appId;
  const newStatus = data.status; // '已核准(進行中)' | '已完成(已兌換)' | '已婉拒'
  const note = data.note || '';

  const sheetApps = ss.getSheetByName('Applications');
  const sheetTasks = ss.getSheetByName('Tasks');
  const sheetUsers = ss.getSheetByName('Users');

  const apps = getSheetDataAsObjects(sheetApps);
  const appIndex = apps.findIndex(a => a.申請編號 === appId);
  if (appIndex === -1) return jsonResponse({ success: false, message: '找不到認領紀錄！' });

  const app = apps[appIndex];
  const targetRow = appIndex + 2;
  const nowStr = Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy/MM/dd HH:mm');

  // 【核心規則】：核發時數需在預訂服務日期當日或之後才能按時數已入帳
  if (newStatus === '已完成(已兌換)') {
    const todayStr = Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy-MM-dd');
    const serviceDate = String(app.服務日期 || '').replace(/\//g, '-');
    if (todayStr < serviceDate) {
      return jsonResponse({
        success: false,
        message: '【時數入帳限制】：尚未到達預訂服務日期（' + serviceDate + '），無法提早確認完成並核發長照時數！'
      });
    }
  }

  // 更新審核狀態
  sheetApps.getRange(targetRow, 9).setValue(newStatus);
  sheetApps.getRange(targetRow, 11).setValue(nowStr);
  if (newStatus === '已完成(已兌換)') {
    sheetApps.getRange(targetRow, 12).setValue(nowStr);
  }
  if (note) {
    sheetApps.getRange(targetRow, 13).setValue(note);
  }

  // 同步更新工作已核准人數
  recalculateTaskOccupancy(ss, app.工作編號);

  // 若為「已完成(已兌換)」，更新志工的累計已兌換時數
  if (newStatus === '已完成(已兌換)') {
    recalculateVolunteerHours(ss, app.LINE_User_ID);
  }

  return jsonResponse({
    success: true,
    message: '審核狀態已成功更新為【' + newStatus + '】！'
  });
}

// ==========================================
// 7. 報表、資料同步與輔助工具
// ==========================================
function recalculateTaskOccupancy(ss, taskId) {
  const sheetTasks = ss.getSheetByName('Tasks');
  const sheetApps = ss.getSheetByName('Applications');

  const tasks = getSheetDataAsObjects(sheetTasks);
  const taskIndex = tasks.findIndex(t => t.工作編號 === taskId);
  if (taskIndex === -1) return;

  const apps = getSheetDataAsObjects(sheetApps);
  const approvedCount = apps.filter(a => a.工作編號 === taskId && (a.認領狀態 === '已核准(進行中)' || a.認領狀態 === '已完成(已兌換)')).length;
  const capacity = Number(tasks[taskIndex].需求志工人數) || 1;

  const targetRow = taskIndex + 2;
  sheetTasks.getRange(targetRow, 9).setValue(approvedCount);

  if (approvedCount >= capacity) {
    sheetTasks.getRange(targetRow, 10).setValue('已額滿');
  } else {
    sheetTasks.getRange(targetRow, 10).setValue('開放認領');
  }
}

function recalculateVolunteerHours(ss, lineUserId) {
  const sheetUsers = ss.getSheetByName('Users');
  const sheetApps = ss.getSheetByName('Applications');

  const users = getSheetDataAsObjects(sheetUsers);
  const userIndex = users.findIndex(u => u.LINE_User_ID === lineUserId);
  if (userIndex === -1) return;

  const apps = getSheetDataAsObjects(sheetApps).filter(a => a.LINE_User_ID === lineUserId);
  let completedHours = 0;
  let inProgressHours = 0;

  apps.forEach(a => {
    const hours = Number(a.可兌換長照時數) || 0;
    if (a.認領狀態 === '已完成(已兌換)') {
      completedHours += hours;
    } else if (a.認領狀態 === '已核准(進行中)') {
      inProgressHours += hours;
    }
  });

  const targetRow = userIndex + 2;
  sheetUsers.getRange(targetRow, 12).setValue(completedHours);
  sheetUsers.getRange(targetRow, 13).setValue(inProgressHours);
}

function handleGetPublicData(ss) {
  const sheetTasks = ss.getSheetByName('Tasks');
  const tasks = sheetTasks ? getSheetDataAsObjects(sheetTasks) : [];
  return jsonResponse({
    success: true,
    tasks: tasks
  });
}

function handleGetAdminData(ss, adminLineId) {
  const sheetUsers = ss.getSheetByName('Users');
  const sheetTasks = ss.getSheetByName('Tasks');
  const sheetApps = ss.getSheetByName('Applications');
  const sheetInvites = ss.getSheetByName('Invitations');

  return jsonResponse({
    success: true,
    users: sheetUsers ? getSheetDataAsObjects(sheetUsers) : [],
    tasks: sheetTasks ? getSheetDataAsObjects(sheetTasks) : [],
    applications: sheetApps ? getSheetDataAsObjects(sheetApps) : [],
    invitations: sheetInvites ? getSheetDataAsObjects(sheetInvites) : []
  });
}

function handleCreateInviteCode(ss, data) {
  const sheet = ss.getSheetByName('Invitations');
  if (!sheet) return jsonResponse({ success: false, message: '找不到邀請表' });

  const code = (data.code || 'INV-' + Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyyMMdd-') + Math.floor(1000 + Math.random() * 9000)).toUpperCase();
  const nowStr = Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy/MM/dd HH:mm');

  const row = [
    code,
    data.title || '志工專屬邀請',
    data.type || 'multiple',
    Number(data.maxUses) || 1,
    0,
    nowStr,
    data.createdBy || '系統管理員',
    'active',
    data.note || '',
    '[]'
  ];

  sheet.appendRow(row);
  return jsonResponse({ success: true, message: '邀請碼已成功建立！', code: code });
}

function handleRevokeInviteCode(ss, data) {
  const code = String(data.code || '').trim().toUpperCase();
  const sheet = ss.getSheetByName('Invitations');
  const invites = getSheetDataAsObjects(sheet);
  const idx = invites.findIndex(i => String(i.邀請碼 || '').toUpperCase() === code);

  if (idx === -1) return jsonResponse({ success: false, message: '找不到指定邀請碼' });

  sheet.getRange(idx + 2, 8).setValue('revoked');
  return jsonResponse({ success: true, message: '邀請碼已被撤銷停用！' });
}

function handleCreateTask(ss, data) {
  const sheet = ss.getSheetByName('Tasks');
  const nowStr = Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy/MM/dd HH:mm');
  const taskId = 'TASK-' + Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyyMMdd-') + ('00' + Math.floor(Math.random() * 90 + 10)).slice(-2);

  const row = [
    taskId,
    nowStr,
    data.title,
    data.category,
    data.date,
    data.timeRange,
    Number(data.hours),
    Number(data.capacity),
    0,
    '開放認領',
    data.description || '',
    data.adminEmail || 'admin@respite-coffee.org'
  ];

  sheet.appendRow(row);
  return jsonResponse({ success: true, message: '工作公告發布成功！', taskId: taskId });
}

function handleUpdateTaskStatus(ss, data) {
  const sheet = ss.getSheetByName('Tasks');
  const tasks = getSheetDataAsObjects(sheet);
  const idx = tasks.findIndex(t => t.工作編號 === data.taskId);
  if (idx === -1) return jsonResponse({ success: false, message: '找不到指定工作' });

  sheet.getRange(idx + 2, 10).setValue(data.status);
  return jsonResponse({ success: true, message: '工作狀態已更新！' });
}

function handleDeleteTask(ss, data) {
  const sheet = ss.getSheetByName('Tasks');
  const tasks = getSheetDataAsObjects(sheet);
  const idx = tasks.findIndex(t => t.工作編號 === data.taskId);
  if (idx === -1) return jsonResponse({ success: false, message: '找不到指定工作' });

  sheet.deleteRow(idx + 2);
  return jsonResponse({ success: true, message: '工作公告已刪除！' });
}

function handleUpdateVolunteerStatus(ss, data) {
  const sheet = ss.getSheetByName('Users');
  const users = getSheetDataAsObjects(sheet);
  const idx = users.findIndex(u => u.LINE_User_ID === data.lineUserId);
  if (idx === -1) return jsonResponse({ success: false, message: '找不到指定志工' });

  sheet.getRange(idx + 2, 9).setValue(data.status);
  return jsonResponse({ success: true, message: '志工資格狀態已更新！' });
}

function handleDeleteVolunteer(ss, data) {
  const sheet = ss.getSheetByName('Users');
  const users = getSheetDataAsObjects(sheet);
  const idx = users.findIndex(u => u.LINE_User_ID === data.lineUserId);
  if (idx === -1) return jsonResponse({ success: false, message: '找不到指定志工' });

  sheet.deleteRow(idx + 2);
  return jsonResponse({ success: true, message: '志工資料已成功刪除！' });
}

// 輔助函式：將工作表資料轉為物件陣列
function getSheetDataAsObjects(sheet) {
  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return [];
  const headers = data[0].map(h => String(h).trim());
  const rows = [];
  for (let i = 1; i < data.length; i++) {
    const rowObj = {};
    for (let j = 0; j < headers.length; j++) {
      rowObj[headers[j]] = data[i][j];
    }
    rows.push(rowObj);
  }
  return rows;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
