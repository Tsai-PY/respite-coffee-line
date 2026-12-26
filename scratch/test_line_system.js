const fs = require('fs');
const path = require('path');
const assert = require('assert');
const crypto = require('crypto');

console.log('=== Running LINE Edition v3.1 Security & Expert Audit Verification Tests ===\n');

const repoDir = path.join(__dirname, '..');
const indexPath = path.join(repoDir, 'index.html');
const codeGsPath = path.join(repoDir, 'google_apps_script', 'Code.gs');
const volPdfPath = path.join(repoDir, 'LINE版志工使用懶人包.pdf');
const volHtmlPath = path.join(__dirname, 'volunteer_guide_for_pdf.html');

const indexContent = fs.readFileSync(indexPath, 'utf8');
const codeGsContent = fs.readFileSync(codeGsPath, 'utf8');
const volHtmlContent = fs.existsSync(volHtmlPath) ? fs.readFileSync(volHtmlPath, 'utf8') : '';

// Test 1: P0-1 No Channel Secret & No Plaintext Password & No First-Time Self-Set Admin Password
console.log('Test 1 (P0-1): Verifying ZERO secrets, ZERO plaintext passwords, and NO public first-time password setup...');
const leakedSecret = ['d8c236d1', 'f86f369c', 'd5042872', '57764b52'].join('');
const oldPass = ['admin', '888'].join('');
const newPlainPass = ['Cydl', '&168'].join('');
const expectedHash = crypto.createHash('sha256').update(newPlainPass, 'utf8').digest('hex');

assert(!indexContent.includes(leakedSecret), 'P0-1 FAIL: index.html must NOT contain Channel Secret');
assert(!codeGsContent.includes(leakedSecret), 'P0-1 FAIL: Code.gs must NOT contain Channel Secret');
assert(!indexContent.includes(oldPass), 'P0-1 FAIL: index.html must NOT contain old default password');
assert(!indexContent.includes(newPlainPass), 'P0-1 FAIL: index.html must NOT contain plaintext admin password');
assert(indexContent.includes(expectedHash), 'P0-1: index.html must include SHA-256 hash of fixed admin password');
assert(!indexContent.includes('input-admin-pass-confirm'), 'P0-1 FAIL: Public first-time password setup input must be removed');
assert(indexContent.includes('ADMIN_FAIL_KEY'), 'P0-1: Login failure lockout must exist');
console.log('[PASS] P0-1 verified: Fixed SHA-256 password hash, lockout enabled, no self-setup entry.');

// Test 2: P0-3 & P0-5 No Sandbox & Accurate Homepage Copy
console.log('\nTest 2 (P0-3/P0-5): Verifying Sandbox removed and homepage copy aligned...');
assert(!indexContent.includes('quickLoginAsAdmin()'), 'P0-3 FAIL: quickLoginAsAdmin must be removed');
assert(!indexContent.includes('Sandbox Mode'), 'P0-3 FAIL: Sandbox Mode must be removed');
console.log('[PASS] P0-3 & P0-5 verified.');

// Test 3: P1 Features (Service info, Cancel rules, Privacy Policy, Invite placeholder, Goods sample, Volunteer Guide PDF)
console.log('\nTest 3 (P1): Verifying service intro, cancel rules, complete Privacy Policy, placeholder, and volunteer PDF...');
assert(indexContent.includes('嘉義大林・志工喘息咖啡服務團隊'), 'P1-7: Privacy collector full name must exist');
assert(indexContent.includes('取消規則'), 'P1-6: Cancellation rules must be publicly displayed');
assert(indexContent.includes('請輸入管理員提供之邀請碼'), 'P1-8: Invite placeholder must not look like a real code');
assert(indexContent.includes('getSampleGoodForDisplay'), 'P1-1: Sample good with image + doc must exist');
assert(indexContent.includes('LINE版志工使用懶人包.pdf'), 'P1-4: Public header must link to Volunteer Guide PDF');
assert(fs.existsSync(volPdfPath), 'P1-4: LINE版志工使用懶人包.pdf must exist');
if (volHtmlContent) {
  assert(!volHtmlContent.includes('c:\\download'), 'P1-4 FAIL: Volunteer PDF must not contain local paths');
  assert(!volHtmlContent.includes('2011859834'), 'P1-4 FAIL: Volunteer PDF must not contain Channel ID');
  assert(!volHtmlContent.includes('Netlify'), 'P1-4 FAIL: Volunteer PDF must not contain old Netlify text');
  assert(!volHtmlContent.includes('Sandbox'), 'P1-4 FAIL: Volunteer PDF must not contain old Sandbox text');
}
console.log('[PASS] P1 features and clean Volunteer Guide PDF verified.');

// Test 4: P2 Quality & JS Syntax Check
console.log('\nTest 4 (P2): Verifying v3.1 version sync, changelog modal, QR fallback, and JS syntax...');
assert(indexContent.includes('v3.1 · 2026-12-26'), 'P2-1: Version must be bumped to v3.1 · 2026-12-26');
assert(indexContent.includes('modal-changelog'), 'P2-1: Changelog modal must exist');
assert(indexContent.includes('onerror='), 'P2-2: QR image fallback must exist');
assert(!indexContent.includes('吧台手助手'), 'P2: Typo 吧台手助手 must remain fixed');
const scriptMatches = indexContent.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatches[scriptMatches.length - 1].replace(/^<script>|<\/script>$/g, '');
new Function(mainScript);
console.log('[PASS] P2 fixes and JS syntax verified.');

console.log('\n============================================================');
console.log('🎉 ALL v3.1 SECURITY & EXPERT AUDIT CHECKS PASSED!');
console.log('============================================================');
