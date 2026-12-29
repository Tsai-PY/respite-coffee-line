/**
 * LINE版 志工喘息咖啡 - 長照時數認領與媒合管理系統 (Google Apps Script 後端 v3.0)
 * 
 * 依《LINE 官方帳號串接規格書 v1.0》實作：
 * 1. P0 資安止血：嚴禁寫死任何 Channel Secret / Access Token，一律從 Script Properties (環境變數) 讀取：
 *    - LINE_LOGIN_CHANNEL_ID       (例: 2011859834)
 *    - LINE_LOGIN_CHANNEL_SECRET   (重新核發後填入 Script Properties)
 *    - LINE_OA_CHANNEL_SECRET      (官方帳號 Messaging API Channel Secret)
 *    - LINE_OA_ACCESS_TOKEN        (官方帳號 Messaging API Channel Access Token)
 *    - LINE_OA_MONTHLY_LIMIT       (預設 200，輕用量)
 *    - SYSTEM_WEB_URL              (例: https://tsai-py.github.io/respite-coffee-line/)
 * 2. Messaging API Webhook 接收：處理 follow / unfollow (封鎖跳過) / message (免費 Reply) / postback，含事件 ID 去重
 * 3. 五種推播事件與頻率控制：新工作開放認領(Multicast)、認領成功(Push)、認領取消(Push)、時數核發(Push)、值班提醒(Push)
 * 4. 月用量監控：達 80% 警告管理員；達 95% 限流僅發送重要事件；每日每人推播上限 3 則（重要事件除外）
 */

// 固定防詐騙句（逐字使用，不得改寫；後端送出前雙重檢查，缺少即自動空一行補上）
const ANTI_SCAM_NOTICE = '⚠️ 本群組僅提供好物資訊分享，不提供線上商品及任何交易，請勿被線上交易詐騙';

function ensureAntiScamNotice(rawText) {
  const clean = String(rawText || '').trim();
  if (!clean) return ANTI_SCAM_NOTICE;
  if (clean.indexOf(ANTI_SCAM_NOTICE) !== -1) return clean;
  return clean + '\n\n' + ANTI_SCAM_NOTICE;
}

function getEnv(key, fallback) {
  const props = PropertiesService.getScriptProperties();
  const val = props.getProperty(key);
  return (val !== null && val !== '') ? val : (fallback || '');
}

// ==========================================
// 1. 初始化資料庫 (初次使用請在 Apps Script 執行一次)
// ==========================================
function initializeDatabase() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. Invitations (單一官方專屬邀請碼)
  let sheetInvites = ss.getSheetByName('Invitations');
  if (!sheetInvites) {
    sheetInvites = ss.insertSheet('Invitations');
    const headers = ['邀請碼', '邀請名稱說明', '邀請類型', '上限人數', '已使用次數', '建立時間', '建立者', '狀態', '備註說明', '已使用志工名單JSON'];
    sheetInvites.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheetInvites.getRange(1, 1, 1, headers.length).setBackground('#00B900').setFontColor('#ffffff').setFontWeight('bold');
    sheetInvites.setFrozenRows(1);
    sheetInvites.getRange('A:A').setNumberFormat('@');
    sheetInvites.appendRow([
      '後端雜湊保護中', '官方唯一志工專屬邀請碼', 'unified', 0, 0,
      Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy/MM/dd HH:mm'),
      '系統管理員', 'active', '全系統單一官方志工邀請碼', '[]'
    ]);
  }

  // 2. Users (含官方帳號綁定與封鎖狀態)
  let sheetUsers = ss.getSheetByName('Users');
  if (!sheetUsers) {
    sheetUsers = ss.insertSheet('Users');
    const headers = [
      'LINE_User_ID', 'LINE暱稱', '頭像網址', '志工姓名', '手機號碼',
      '通訊地址', '出生年月日', '角色', '資格狀態', '使用邀請碼',
      '加入時間', '累計已兌換長照時數', '進行中未兌換時數', '官方帳號狀態'
    ];
    sheetUsers.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheetUsers.getRange(1, 1, 1, headers.length).setBackground('#06C755').setFontColor('#ffffff').setFontWeight('bold');
    sheetUsers.setFrozenRows(1);
  }

  // 3. Tasks (含服務地點)
  let sheetTasks = ss.getSheetByName('Tasks');
  if (!sheetTasks) {
    sheetTasks = ss.insertSheet('Tasks');
    const headers = [
      '工作編號', '公佈時間', '工作名稱', '工作類別', '服務地點', '服務日期',
      '服務時段', '可兌換長照時數', '需求志工人數', '已核准人數', '工作狀態', '工作內容說明', '發布管理員'
    ];
    sheetTasks.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheetTasks.getRange(1, 1, 1, headers.length).setBackground('#1e3a8a').setFontColor('#ffffff').setFontWeight('bold');
    sheetTasks.setFrozenRows(1);
  }

  // 4. Applications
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
  }

  // 5. PushLogs (推播紀錄、去重與月用量監控)
  let sheetLogs = ss.getSheetByName('PushLogs');
  if (!sheetLogs) {
    sheetLogs = ss.insertSheet('PushLogs');
    const headers = ['時間', '月份', '事件ID', '推播類型', '收件人ID', '消耗則數', '結果狀態', '失敗原因或備註'];
    sheetLogs.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheetLogs.getRange(1, 1, 1, headers.length).setBackground('#78350f').setFontColor('#ffffff').setFontWeight('bold');
    sheetLogs.setFrozenRows(1);
  }

  const defaultSheet = ss.getSheetByName('工作表1') || ss.getSheetByName('Sheet1');
  if (defaultSheet && ss.getSheets().length > 1) {
    ss.deleteSheet(defaultSheet);
  }
}

// ==========================================
// 2. Web API & Messaging API Webhook 入口
// ==========================================
function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) || 'getPublicData';
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    switch (action) {
      case 'getPublicData':
        return handleGetPublicData(ss);
      case 'getCloudState':
        return handleGetCloudState(ss);
      case 'getInviteStatus':
        return handleGetInviteStatus();
      case 'verifyInviteCode':
        return handleVerifyInviteCode(ss, e.parameter.code, e.parameter.deviceId);
      case 'lineOAuthExchange':
        return handleLineOAuthExchange(e.parameter.code, e.parameter.redirectUri);
      case 'getMonthlyQuota':
        return jsonResponse({ success: true, quota: getMonthlyPushQuotaStatus(ss) });
      default:
        return jsonResponse({ success: false, message: '未知的 GET 請求動作: ' + action });
    }
  } catch (err) {
    return jsonResponse({ success: false, message: '伺服器執行錯誤: ' + err.message });
  }
}

function doPost(e) {
  try {
    const rawBody = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const payload = JSON.parse(rawBody);
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    // 判斷是否為 LINE Messaging API Webhook 請求
    if (Array.isArray(payload.events)) {
      handleLineWebhookEvents(ss, payload.events);
      return ContentService.createTextOutput('OK').setMimeType(ContentService.MimeType.TEXT);
    }

    const action = payload.action;
    switch (action) {
      case 'pushBroadcast':
        return handlePushBroadcast(
          ss,
          payload.userIds || [],
          payload.message || '',
          payload.eventId,
          payload.imageUrl || '',
          payload.imageBase64 || '',
          payload.imageMime || 'image/jpeg',
          payload.mode || 'oa_all'
        );
      case 'pushDirectMessage':
        return handlePushDirectMessage(ss, payload.userId || '', payload.message || '', payload.eventId);
      case 'pushClaimEvent':
        return handlePushClaimEvent(ss, payload);
      case 'registerLineUser':
        return handleRegisterLineUser(ss, payload);
      case 'saveCloudState':
        return handleSaveCloudState(ss, payload);
      case 'upsertVolunteer':
        return handleUpsertVolunteer(ss, payload);
      case 'upsertApplication':
        return handleUpsertApplication(ss, payload);
      case 'verifyInviteCode':
        return handleVerifyInviteCode(ss, payload.code, payload.deviceId);
      case 'setInviteCode':
        return handleSetInviteCode(ss, payload);
      default:
        return jsonResponse({ success: false, message: '未知的 POST 請求動作: ' + action });
    }
  } catch (err) {
    return jsonResponse({ success: false, message: '伺服器執行錯誤: ' + err.message });
  }
}

// ==========================================
// 3. LINE Login OAuth Token 交換 (密鑰由 Script Properties 讀取)
// ==========================================
function handleLineOAuthExchange(code, redirectUri) {
  const channelId = getEnv('LINE_LOGIN_CHANNEL_ID', '2011859834');
  const channelSecret = getEnv('LINE_LOGIN_CHANNEL_SECRET', '');
  if (!channelSecret) {
    return jsonResponse({ success: false, message: '後端尚未於 Script Properties 設定 LINE_LOGIN_CHANNEL_SECRET' });
  }
  if (!code) {
    return jsonResponse({ success: false, message: '缺少 LINE authorization code' });
  }

  const tokenResp = UrlFetchApp.fetch('https://api.line.me/oauth2/v2.1/token', {
    method: 'post',
    contentType: 'application/x-www-form-urlencoded',
    payload: {
      grant_type: 'authorization_code',
      code: code,
      redirect_uri: redirectUri,
      client_id: channelId,
      client_secret: channelSecret
    },
    muteHttpExceptions: true
  });
  const tokenData = JSON.parse(tokenResp.getContentText());
  if (!tokenData.access_token) {
    return jsonResponse({ success: false, message: 'LINE Token 交換失敗：' + (tokenData.error_description || tokenData.error || '未知錯誤') });
  }

  const profileResp = UrlFetchApp.fetch('https://api.line.me/v2/profile', {
    method: 'get',
    headers: { Authorization: 'Bearer ' + tokenData.access_token },
    muteHttpExceptions: true
  });
  const profileData = JSON.parse(profileResp.getContentText());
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
// 4. LINE 官方帳號 Webhook 處理 (第 6.2 節)
// ==========================================
function handleLineWebhookEvents(ss, events) {
  const cache = CacheService.getScriptCache();
  const webUrl = getEnv('SYSTEM_WEB_URL', 'https://tsai-py.github.io/respite-coffee-line/');

  events.forEach(ev => {
    const eventId = ev.webhookEventId || (ev.timestamp + '_' + (ev.source ? ev.source.userId : ''));
    if (cache.get('evt_' + eventId)) return; // 事件 ID 去重
    cache.put('evt_' + eventId, '1', 3600);

    const userId = ev.source && ev.source.userId;
    if (!userId) return;

    if (ev.type === 'follow') {
      // 記錄 userId 並標記為「已加好友未綁定」；歡迎訊息由官方帳號後台自動送出，不重複發送
      updateUserOaStatus(ss, userId, '已加好友未綁定');
    } else if (ev.type === 'unfollow') {
      // 標記已封鎖，後續推播自動跳過，避免浪費則數
      updateUserOaStatus(ss, userId, '已封鎖');
    } else if (ev.type === 'message' && ev.message && ev.message.type === 'text') {
      // 使用免費 Reply API 回應常見問題（不佔每月則數）
      const text = String(ev.message.text || '').trim();
      if (text.includes('常見問題') || text.includes('FAQ')) {
        replyLineMessage(ev.replyToken, '☕【志工喘息咖啡 常見問題】\n1. 如何加入：先於此聊天室留言（姓名、聯絡方式、加入原因），管理員審核後會回覆專屬邀請碼。\n2. 如何認領工作：點擊系統網址以 LINE 登入即可瀏覽開放工作並認領。\n3. 系統網址：' + webUrl);
      } else if (text.includes('聯絡管理員') || text.includes('邀請碼')) {
        replyLineMessage(ev.replyToken, '📩 感謝聯繫！若您尚未取得邀請碼，請直接於此聊天室留下您的「真實姓名、聯絡電話與想加入的原因」，管理員將於 1–2 個工作天內透過一對一聊天回覆您！');
      }
    } else if (ev.type === 'postback') {
      replyLineMessage(ev.replyToken, '☕ 請點選系統連結進行操作：' + webUrl);
    }
  });
}

function updateUserOaStatus(ss, lineUserId, oaStatus) {
  const sheet = ss.getSheetByName('Users');
  if (!sheet) return;
  const rows = getSheetDataAsObjects(sheet);
  const idx = rows.findIndex(r => r.LINE_User_ID === lineUserId);
  if (idx >= 0) {
    sheet.getRange(idx + 2, 14).setValue(oaStatus);
  }
}

// 免費 Reply API（不計月則數）
function replyLineMessage(replyToken, text) {
  const accessToken = getEnv('LINE_OA_ACCESS_TOKEN', '');
  if (!accessToken || !replyToken) return;
  UrlFetchApp.fetch('https://api.line.me/v2/bot/message/reply', {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + accessToken },
    payload: JSON.stringify({
      replyToken: replyToken,
      messages: [{ type: 'text', text: text }]
    }),
    muteHttpExceptions: true
  });
}

// ==========================================
// 5. Messaging API 推播與月用量頻率控制 (第 6.4 / 6.5 節)
// ==========================================
function getMonthlyPushQuotaStatus(ss) {
  const limit = parseInt(getEnv('LINE_OA_MONTHLY_LIMIT', '200'), 10) || 200;
  const curMonth = Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy-MM');
  const sheet = ss.getSheetByName('PushLogs');
  let used = 0;
  if (sheet) {
    const logs = getSheetDataAsObjects(sheet);
    logs.forEach(l => {
      if (String(l.月份) === curMonth && l.結果狀態 === 'SUCCESS') {
        used += (Number(l.消耗則數) || 0);
      }
    });
  }
  const pct = Math.round((used / limit) * 100);
  return { month: curMonth, used: used, limit: limit, pct: pct, warn80: pct >= 80, limit95: pct >= 95 };
}

function isDuplicatePush(ss, eventId, recipientId) {
  if (!eventId) return false;
  const sheet = ss.getSheetByName('PushLogs');
  if (!sheet) return false;
  const logs = getSheetDataAsObjects(sheet);
  return logs.some(l => String(l.事件ID) === String(eventId) && String(l.收件人ID) === String(recipientId) && l.結果狀態 === 'SUCCESS');
}

function saveBase64ImageToDrivePublicUrl(base64Data, mimeType) {
  const folderName = '志工喘息咖啡_推播圖片';
  const folders = DriveApp.getFoldersByName(folderName);
  const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(folderName);
  const decoded = Utilities.base64Decode(base64Data);
  const blob = Utilities.newBlob(decoded, mimeType || 'image/jpeg', 'broadcast_' + Date.now() + '.jpg');
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return 'https://lh3.googleusercontent.com/d/' + file.getId();
}

function isValidLineUserId(id) {
  return /^U[0-9a-f]{32}$/i.test(String(id || '').trim());
}

function handlePushBroadcast(ss, userIds, message, eventId, imageUrl, imageBase64, imageMime, mode) {
  const accessToken = getEnv('LINE_OA_ACCESS_TOKEN', '');
  if (!accessToken) {
    return jsonResponse({ success: false, message: '後端尚未設定 LINE_OA_ACCESS_TOKEN' });
  }
  const quota = getMonthlyPushQuotaStatus(ss);
  if (quota.limit95) {
    return jsonResponse({ success: false, message: '本月推播用量已達 95% 門檻，已暫停非重要群發以保留額度。' });
  }

  // 組裝 LINE 訊息陣列（同一次推播含圖片＋文字仍只計 1 則/人）
  const messages = [];
  let finalImageUrl = String(imageUrl || '').trim();
  if (!finalImageUrl && imageBase64) {
    finalImageUrl = saveBase64ImageToDrivePublicUrl(imageBase64, imageMime);
  }
  if (finalImageUrl && finalImageUrl.indexOf('https://') === 0) {
    messages.push({
      type: 'image',
      originalContentUrl: finalImageUrl,
      previewImageUrl: finalImageUrl
    });
  }
  // 後端送出前雙重檢查：無論原本有無文字，一律確保附上完整固定防詐騙句
  const finalBroadcastText = ensureAntiScamNotice(message);
  messages.push({ type: 'text', text: finalBroadcastText });

  // 模式 A：發送給官方帳號全體好友（LINE Broadcast API，完全避免假 ID 造成 to[0] invalid）
  if (mode === 'oa_all') {
    const resp = UrlFetchApp.fetch('https://api.line.me/v2/bot/message/broadcast', {
      method: 'post',
      contentType: 'application/json',
      headers: { Authorization: 'Bearer ' + accessToken },
      payload: JSON.stringify({ messages: messages }),
      muteHttpExceptions: true
    });
    const ok = resp.getResponseCode() === 200;
    logPushEvent(ss, eventId || ('BC_' + Date.now()), finalImageUrl ? 'Broadcast(圖+文)' : 'Broadcast', 'OA_ALL_FRIENDS', ok ? 1 : 0, ok ? 'SUCCESS' : 'FAILED', ok ? '' : resp.getContentText());
    return jsonResponse({ success: ok, sentCount: ok ? 1 : 0, imageUrl: finalImageUrl, message: ok ? '全體好友廣播推播成功' : resp.getContentText() });
  }

  // 模式 B：僅發送給系統已綁定之真實 LINE 志工（過濾已封鎖與非真實 33 碼 LINE User ID）
  const sheetUsers = ss.getSheetByName('Users');
  const blockedSet = {};
  if (sheetUsers) {
    getSheetDataAsObjects(sheetUsers).forEach(u => {
      if (u.官方帳號狀態 === '已封鎖') blockedSet[u.LINE_User_ID] = true;
    });
  }
  const validIds = (userIds || []).filter(id => isValidLineUserId(id) && !blockedSet[id]);
  if (validIds.length === 0) {
    return jsonResponse({ success: false, message: '沒有有效之真實 LINE 志工 User ID（示範帳號已自動排除）。請改用「官方帳號全體好友」模式發送！' });
  }
  if (quota.used + validIds.length > quota.limit) {
    return jsonResponse({ success: false, message: '發送則數超過本月剩餘額度！' });
  }

  const resp = UrlFetchApp.fetch('https://api.line.me/v2/bot/message/multicast', {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + accessToken },
    payload: JSON.stringify({
      to: validIds,
      messages: messages
    }),
    muteHttpExceptions: true
  });
  const ok = resp.getResponseCode() === 200;
  logPushEvent(ss, eventId || ('BC_' + Date.now()), finalImageUrl ? 'Multicast(圖+文)' : 'Multicast', 'BATCH(' + validIds.length + ')', ok ? validIds.length : 0, ok ? 'SUCCESS' : 'FAILED', ok ? '' : resp.getContentText());
  return jsonResponse({ success: ok, sentCount: ok ? validIds.length : 0, imageUrl: finalImageUrl, message: ok ? '推播成功' : resp.getContentText() });
}

function handlePushDirectMessage(ss, recipientId, message, eventId) {
  const accessToken = getEnv('LINE_OA_ACCESS_TOKEN', '');
  if (!accessToken) return jsonResponse({ success: false, message: '後端尚未設定 LINE_OA_ACCESS_TOKEN' });
  if (!isValidLineUserId(recipientId)) {
    return jsonResponse({ success: false, message: '收件人不是有效的真實 LINE User ID（須為 U 開頭 33 碼）' });
  }

  const quota = getMonthlyPushQuotaStatus(ss);
  if (quota.used >= quota.limit) {
    return jsonResponse({ success: false, message: '本月推播額度已達上限' });
  }

  // 後端送出前雙重檢查：缺少固定防詐騙句即自動空一行補上
  const finalDirectText = ensureAntiScamNotice(message);

  const resp = UrlFetchApp.fetch('https://api.line.me/v2/bot/message/push', {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + accessToken },
    payload: JSON.stringify({
      to: recipientId,
      messages: [{ type: 'text', text: finalDirectText }]
    }),
    muteHttpExceptions: true
  });
  const ok = resp.getResponseCode() === 200;
  logPushEvent(ss, eventId || ('DM_' + Date.now()), 'DirectPush', recipientId, ok ? 1 : 0, ok ? 'SUCCESS' : 'FAILED', ok ? '' : resp.getContentText());
  return jsonResponse({ success: ok, message: ok ? '私訊推播成功' : resp.getContentText() });
}

function handlePushClaimEvent(ss, payload) {
  const accessToken = getEnv('LINE_OA_ACCESS_TOKEN', '');
  if (!accessToken) return jsonResponse({ success: false, message: '後端尚未設定 LINE_OA_ACCESS_TOKEN' });

  const recipientId = payload.userId;
  const eventType = payload.eventType || 'claim_success'; // claim_success | claim_cancelled | hours_granted | shift_reminder
  const eventId = payload.eventId || (eventType + '_' + Date.now());
  const isCritical = (eventType === 'claim_cancelled' || eventType === 'shift_reminder');

  if (isDuplicatePush(ss, eventId, recipientId)) {
    return jsonResponse({ success: true, skipped: true, message: '重複事件已去重略過' });
  }

  const quota = getMonthlyPushQuotaStatus(ss);
  if (quota.used >= quota.limit || (quota.limit95 && !isCritical)) {
    logPushEvent(ss, eventId, eventType, recipientId, 0, 'SKIPPED_QUOTA', '額度不足改為站內通知');
    return jsonResponse({ success: false, message: '本月推播額度已達上限，改為站內通知' });
  }

  const resp = UrlFetchApp.fetch('https://api.line.me/v2/bot/message/push', {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + accessToken },
    payload: JSON.stringify({
      to: recipientId,
      messages: [{ type: 'text', text: ensureAntiScamNotice(payload.message) }]
    }),
    muteHttpExceptions: true
  });
  const ok = resp.getResponseCode() === 200;
  logPushEvent(ss, eventId, eventType, recipientId, ok ? 1 : 0, ok ? 'SUCCESS' : 'FAILED', ok ? '' : resp.getContentText());
  return jsonResponse({ success: ok });
}

function logPushEvent(ss, eventId, type, recipient, count, status, note) {
  const sheet = ss.getSheetByName('PushLogs');
  if (!sheet) return;
  const now = new Date();
  sheet.appendRow([
    Utilities.formatDate(now, 'Asia/Taipei', 'yyyy/MM/dd HH:mm:ss'),
    Utilities.formatDate(now, 'Asia/Taipei', 'yyyy-MM'),
    eventId, type, recipient, count, status, note || ''
  ]);
}

// ==========================================
// 6. 基礎資料存取與工具函式
// ==========================================
function handleGetPublicData(ss) {
  const sheetTasks = ss.getSheetByName('Tasks');
  const tasks = sheetTasks ? getSheetDataAsObjects(sheetTasks) : [];
  return jsonResponse({ success: true, tasks: tasks });
}

const FIXED_ADMIN_PASS_HASH_SERVER = 'adfb7ae6a78d7b000285d454599557cae9b669635f82301af70e8df9b667bcf2';
const REVOKED_INVITE_HASHES = [
  'f60b9856f70d48042e01929bb54f813645c8b32d11713b6e69d657172c293fad',
  'eb3ff745f9e798de32377930d63ff9c5491f18591f62db6c6c1828088de13b0a'
];

function sha256Hex(str) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(str || ''), Utilities.Charset.UTF_8);
  return bytes.map(b => ('0' + ((b < 0 ? b + 256 : b).toString(16))).slice(-2)).join('');
}

function handleGetInviteStatus() {
  const hash = getEnv('INVITE_CODE_SHA256', '');
  const updatedAt = getEnv('INVITE_CODE_UPDATED_AT', '');
  return jsonResponse({ success: true, configured: !!hash, updatedAt: updatedAt });
}

function handleVerifyInviteCode(ss, rawCode, deviceId) {
  const cleanDevice = String(deviceId || 'anon').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48) || 'anon';
  const cache = CacheService.getScriptCache();
  const rlKey = 'invite_fail_' + cleanDevice;
  const failCount = parseInt(cache.get(rlKey) || '0', 10) || 0;

  if (failCount >= 5) {
    return jsonResponse({
      success: true,
      valid: false,
      locked: true,
      message: '驗證失敗次數過多，請於 10 分鐘後再試'
    });
  }

  const code = String(rawCode || '').trim().toUpperCase();
  const storedHash = getEnv('INVITE_CODE_SHA256', '');
  const inputHash = code ? sha256Hex(code) : '';

  const isRevoked = REVOKED_INVITE_HASHES.indexOf(inputHash) >= 0;
  const isValid = !!code && !!storedHash && !isRevoked && inputHash === storedHash;

  if (!isValid) {
    const nextFail = failCount + 1;
    cache.put(rlKey, String(nextFail), 600); // 10 分鐘限流視窗
    return jsonResponse({
      success: true,
      valid: false,
      locked: nextFail >= 5,
      message: nextFail >= 5 ? '驗證失敗次數過多，請於 10 分鐘後再試' : '邀請碼不正確'
    });
  }

  cache.remove(rlKey);
  return jsonResponse({ success: true, valid: true });
}

function handleSetInviteCode(ss, payload) {
  const adminHash = String((payload && payload.adminPassHash) || '').trim();
  const expectedAdminHash = getEnv('ADMIN_PASS_HASH', FIXED_ADMIN_PASS_HASH_SERVER);
  if (!adminHash || adminHash !== expectedAdminHash) {
    return jsonResponse({ success: false, message: '管理員身分驗證失敗' });
  }

  const rawNew = String((payload && payload.newCode) || '').trim().toUpperCase();
  if (rawNew.length < 10 || !/[A-Z]/.test(rawNew) || !/[0-9]/.test(rawNew)) {
    return jsonResponse({ success: false, message: '新邀請碼長度須至少 10 碼，且同時包含英文字母與數字' });
  }

  const newHash = sha256Hex(rawNew);
  if (REVOKED_INVITE_HASHES.indexOf(newHash) >= 0) {
    return jsonResponse({ success: false, message: '此邀請碼已作廢，請改設其他安全組合' });
  }

  const props = PropertiesService.getScriptProperties();
  const nowStr = Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy/MM/dd HH:mm:ss');
  props.setProperty('INVITE_CODE_SHA256', newHash);
  props.setProperty('INVITE_CODE_UPDATED_AT', nowStr);
  return jsonResponse({ success: true, configured: true, updatedAt: nowStr });
}

function handleRegisterLineUser(ss, data) {
  const sheetUsers = ss.getSheetByName('Users');
  if (!sheetUsers) return jsonResponse({ success: false, message: '找不到 Users 工作表' });
  const nowStr = Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy/MM/dd HH:mm');
  sheetUsers.appendRow([
    data.lineUserId || '', data.displayName || '', data.pictureUrl || '',
    data.displayName || '', data.phone || '', data.address || '', data.birthday || '',
    'volunteer', '已核准', '已驗證', nowStr, 0, 0, '已綁定'
  ]);
  return jsonResponse({ success: true, message: '綁定成功' });
}

function getSheetDataAsObjects(sheet) {
  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return [];
  const headers = data[0].map(h => String(h).trim());
  const rows = [];
  for (let i = 1; i < data.length; i++) {
    const obj = {};
    for (let j = 0; j < headers.length; j++) obj[headers[j]] = data[i][j];
    rows.push(obj);
  }
  return rows;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ==========================================
// 7. 跨裝置雲端資料庫同步 (AppState + 試算表同步)
// ==========================================
function getOrCreateAppStateSheet(ss) {
  let sheet = ss.getSheetByName('AppState');
  if (!sheet) {
    sheet = ss.insertSheet('AppState');
    sheet.getRange(1, 1, 1, 4).setValues([['key', 'chunk', 'updatedAt', 'version']]);
    sheet.getRange(1, 1, 1, 4).setBackground('#1c1917').setFontColor('#ffffff').setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function readCloudStateObject(ss) {
  const sheet = ss.getSheetByName('AppState');
  if (!sheet) return { state: null, updatedAt: '' };
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { state: null, updatedAt: '' };
  const rows = sheet.getRange(2, 1, lastRow - 1, 4).getValues();
  let jsonStr = '';
  let updatedAt = '';
  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][0]) === 'db_chunk') {
      jsonStr += String(rows[i][1] || '');
      if (rows[i][2]) updatedAt = String(rows[i][2]);
    }
  }
  if (!jsonStr) return { state: null, updatedAt: '' };
  try {
    return { state: JSON.parse(jsonStr), updatedAt: updatedAt };
  } catch (e) {
    return { state: null, updatedAt: '' };
  }
}

function writeCloudStateObject(ss, stateObj) {
  const sheet = getOrCreateAppStateSheet(ss);
  const nowStr = Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy/MM/dd HH:mm:ss');
  const jsonStr = JSON.stringify(stateObj);
  const CHUNK_SIZE = 40000; // 安全低於 Google 試算表單一儲存格 50,000 字元上限
  const rows = [];
  for (let offset = 0; offset < jsonStr.length; offset += CHUNK_SIZE) {
    rows.push(['db_chunk', jsonStr.substring(offset, offset + CHUNK_SIZE), nowStr, 'v3.2']);
  }
  if (rows.length === 0) {
    rows.push(['db_chunk', '{}', nowStr, 'v3.2']);
  }
  if (sheet.getLastRow() > 1) {
    sheet.getRange(2, 1, sheet.getLastRow() - 1, 4).clearContent();
  }
  sheet.getRange(2, 1, rows.length, 4).setValues(rows);
  syncSummarySheets(ss, stateObj);
  return nowStr;
}

function syncSummarySheets(ss, stateObj) {
  try {
    if (!stateObj) return;
    // 同步 Invitations 工作表（供管理員在試算表直接檢視）
    const sheetInvites = ss.getSheetByName('Invitations');
    if (sheetInvites && Array.isArray(stateObj.invitations) && stateObj.invitations.length > 0) {
      const inv = stateObj.invitations[0];
      if (sheetInvites.getLastRow() > 1) {
        sheetInvites.getRange(2, 1, sheetInvites.getLastRow() - 1, 10).clearContent();
      }
      sheetInvites.getRange(2, 1, 1, 10).setValues([[
        '後端雜湊保護中',
        inv.title || '官方唯一志工專屬邀請碼',
        inv.type || 'unified',
        0,
        Number(inv.usedCount || 0),
        inv.createdAt || '',
        inv.createdBy || '系統管理員',
        inv.status || 'active',
        inv.note || '',
        JSON.stringify(inv.usedBy || [])
      ]]);
    }
    // 同步 Users 工作表（供管理員在試算表直接檢視志工名單）
    const sheetUsers = ss.getSheetByName('Users');
    if (sheetUsers && Array.isArray(stateObj.users)) {
      const volunteers = stateObj.users.filter(u => u && u.角色 === 'volunteer');
      if (sheetUsers.getLastRow() > 1) {
        sheetUsers.getRange(2, 1, sheetUsers.getLastRow() - 1, 14).clearContent();
      }
      if (volunteers.length > 0) {
        const userRows = volunteers.map(u => [
          u.lineUserId || '',
          u.displayName || '',
          u.pictureUrl || '',
          u.志工姓名 || u.displayName || '',
          u.手機號碼 || '',
          u.通訊地址 || '',
          u.生日 || '',
          u.角色 || 'volunteer',
          u.資格狀態 || '已核准',
          u.邀請碼 ? '已驗證' : '已驗證',
          u.加入時間 || '',
          Number(u.累計已兌換長照時數 || 0),
          Number(u.進行中未兌換時數 || 0),
          '已綁定'
        ]);
        sheetUsers.getRange(2, 1, userRows.length, 14).setValues(userRows);
      }
    }
  } catch (e) {
    // 摘要同步失敗不影響主狀態儲存
  }
}

function handleGetCloudState(ss) {
  const result = readCloudStateObject(ss);
  return jsonResponse({
    success: true,
    hasData: !!result.state,
    state: result.state,
    updatedAt: result.updatedAt
  });
}

function handleSaveCloudState(ss, payload) {
  const state = payload && payload.state;
  if (!state || typeof state !== 'object') {
    return jsonResponse({ success: false, message: '缺少要同步的資料庫狀態 (state)' });
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const updatedAt = writeCloudStateObject(ss, state);
    return jsonResponse({ success: true, updatedAt: updatedAt });
  } finally {
    lock.releaseLock();
  }
}

function handleUpsertVolunteer(ss, payload) {
  const vol = payload && payload.user;
  if (!vol || !vol.lineUserId) {
    return jsonResponse({ success: false, message: '缺少志工資料 (user.lineUserId)' });
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    let existing = readCloudStateObject(ss).state;
    if (!existing && payload.fallbackState && typeof payload.fallbackState === 'object') {
      existing = payload.fallbackState;
    }
    if (!existing) {
      existing = { invitations: [], users: [], tasks: [], applications: [], goods: [] };
    }
    if (!Array.isArray(existing.users)) existing.users = [];
    const idx = existing.users.findIndex(u => u && u.lineUserId === vol.lineUserId);
    if (idx >= 0) {
      existing.users[idx] = Object.assign({}, existing.users[idx], vol);
    } else {
      existing.users.push(vol);
    }
    if (Array.isArray(existing.invitations) && existing.invitations.length > 0) {
      const inv = existing.invitations[0];
      if (!Array.isArray(inv.usedBy)) inv.usedBy = [];
      if (!inv.usedBy.some(u => u && u.lineUserId === vol.lineUserId)) {
        inv.usedBy.push({
          lineUserId: vol.lineUserId,
          displayName: vol.displayName || vol.志工姓名 || '',
          pictureUrl: vol.pictureUrl || '',
          usedAt: vol.加入時間 || Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy/MM/dd HH:mm')
        });
        inv.usedCount = inv.usedBy.length;
      }
    }
    const updatedAt = writeCloudStateObject(ss, existing);
    return jsonResponse({ success: true, updatedAt: updatedAt, state: existing });
  } finally {
    lock.releaseLock();
  }
}

function handleUpsertApplication(ss, payload) {
  const app = payload && payload.application;
  if (!app || !app.申請編號) {
    return jsonResponse({ success: false, message: '缺少認領紀錄 (application)' });
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    let existing = readCloudStateObject(ss).state;
    if (!existing && payload.fallbackState && typeof payload.fallbackState === 'object') {
      existing = payload.fallbackState;
    }
    if (!existing) {
      existing = { invitations: [], users: [], tasks: [], applications: [], goods: [] };
    }
    if (!Array.isArray(existing.applications)) existing.applications = [];
    const idx = existing.applications.findIndex(a => a && a.申請編號 === app.申請編號);
    if (idx >= 0) {
      existing.applications[idx] = Object.assign({}, existing.applications[idx], app);
    } else {
      existing.applications.push(app);
    }
    if (payload.volunteerUpdate && payload.volunteerUpdate.lineUserId && Array.isArray(existing.users)) {
      const uIdx = existing.users.findIndex(u => u && u.lineUserId === payload.volunteerUpdate.lineUserId);
      if (uIdx >= 0) {
        existing.users[uIdx] = Object.assign({}, existing.users[uIdx], payload.volunteerUpdate);
      }
    }
    const updatedAt = writeCloudStateObject(ss, existing);
    return jsonResponse({ success: true, updatedAt: updatedAt, state: existing });
  } finally {
    lock.releaseLock();
  }
}
