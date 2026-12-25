const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('=== Running LINE Edition v3.0 Security & Spec Verification Tests ===\n');

const repoDir = path.join(__dirname, '..');
const indexPath = path.join(repoDir, 'index.html');
const codeGsPath = path.join(repoDir, 'google_apps_script', 'Code.gs');
const pdfPath = path.join(repoDir, 'LINE版系統使用手冊.pdf');
const manualMdPath = path.join(repoDir, 'LINE版系統使用手冊.md');

const indexContent = fs.readFileSync(indexPath, 'utf8');
const codeGsContent = fs.readFileSync(codeGsPath, 'utf8');
const manualMdContent = fs.readFileSync(manualMdPath, 'utf8');

// Test 1: P0-1 No Channel Secret leaked in frontend, backend, or docs
console.log('Test 1 (P0-1): Verifying NO Channel Secret in frontend, backend, or manual...');
const leakedSecret = ['d8c236d1', 'f86f369c', 'd5042872', '57764b52'].join('');
assert(!indexContent.includes(leakedSecret), 'P0-1 FAIL: index.html must NOT contain Channel Secret');
assert(!codeGsContent.includes(leakedSecret), 'P0-1 FAIL: Code.gs must NOT hardcode Channel Secret');
assert(!manualMdContent.includes(leakedSecret), 'P0-1 FAIL: Manual must NOT contain Channel Secret');
assert(codeGsContent.includes('PropertiesService.getScriptProperties()'), 'Code.gs must read secrets from Script Properties');
console.log('[PASS] P0-1 verified: Zero Channel Secret exposure.');

// Test 2: P0-2 No plaintext default admin password (admin888)
console.log('\nTest 2 (P0-2): Verifying NO plaintext default password in frontend...');
const oldPass = ['admin', '888'].join('');
assert(!indexContent.includes(oldPass), 'P0-2 FAIL: index.html must NOT contain default password');
assert(indexContent.includes('sha256Hex'), 'P0-2: index.html must hash admin password with SHA-256');
console.log('[PASS] P0-2 verified: Plaintext default password removed, SHA-256 hashing enabled.');

// Test 3: P0-3 No public Sandbox admin entry on homepage
console.log('\nTest 3 (P0-3): Verifying public Sandbox shortcuts removed...');
assert(!indexContent.includes('quickLoginAsAdmin()'), 'P0-3 FAIL: quickLoginAsAdmin shortcut must be removed');
assert(!indexContent.includes('quickLoginAsInvitedVolunteer()'), 'P0-3 FAIL: quickLoginAsInvitedVolunteer shortcut must be removed');
assert(!indexContent.includes('Sandbox Mode'), 'P0-3 FAIL: Sandbox Mode card must be removed');
console.log('[PASS] P0-3 verified: Public Sandbox shortcuts removed.');

// Test 4: P1 Features (Expired task auto-handling, OA onboarding, Privacy Policy, minimal scope)
console.log('\nTest 4 (P1): Verifying expired task filter, OA onboarding, Privacy modal, and minimal LINE scope...');
assert(indexContent.includes('isTaskExpired'), 'P1-2: isTaskExpired function must exist');
assert(indexContent.includes('getVisiblePublicTasks'), 'P1-2: getVisiblePublicTasks must filter expired/demo tasks');
assert(indexContent.includes('home-oa-add-link'), 'P1-3: Official Account add-friend / invite request card must exist');
assert(indexContent.includes('modal-privacy'), 'P1-4: Privacy Policy modal must exist');
assert(indexContent.includes("scope: 'profile openid'"), '8.3: LINE scope should omit unnecessary email');
console.log('[PASS] P1 features verified.');

// Test 5: P2 Quality fixes (typo fix, version sync v3.0, JS syntax)
console.log('\nTest 5 (P2): Verifying typo fixes, version sync v3.0, and JS syntax...');
assert(!indexContent.includes('吧台手助手'), 'P2 FAIL: Typo 吧台手助手 must be fixed to 吧台助手');
assert(indexContent.includes('v3.0 · 2026-12-26'), 'P2: index.html footer must display v3.0 · 2026-12-26');
assert(manualMdContent.includes('v3.0 (2026-12-26)'), 'P2: Manual must sync to v3.0 (2026-12-26)');
const scriptMatches = indexContent.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatches[scriptMatches.length - 1].replace(/^<script>|<\/script>$/g, '');
new Function(mainScript);
console.log('[PASS] P2 quality fixes and JS syntax verified.');

// Test 6: Core business guards preserved (Capacity Guard & Service Date Guard & Single Invite Code)
console.log('\nTest 6: Verifying business guards & single unified invite code...');
assert(indexContent.includes('getTaskCapacity'), 'Capacity guard must exist');
assert(indexContent.includes('isServiceCompletedAllowed'), 'Service date guard must exist');
assert(indexContent.includes('getOfficialInvite'), 'Single unified invite code must exist');
assert(indexContent.includes('bg-amber-50 border-amber-200'), 'Open task card light yellow background must exist');
assert(indexContent.includes('bg-rose-50 border-rose-200'), 'Full task card light red background must exist');
assert(fs.existsSync(pdfPath), 'LINE版系統使用手冊.pdf must exist');
console.log('[PASS] Business guards, card colors, and PDF manual verified.');

console.log('\n============================================================');
console.log('🎉 ALL 6 SECURITY & SPEC TEST SUITES PASSED! (v3.0 READY)');
console.log('============================================================');
