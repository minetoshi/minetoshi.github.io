const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'ios/App/App/Resources/questions.json');
const privateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dp700-release-gate-'));
const source = path.join(privateDir, 'bank.json');
const approvals = path.join(privateDir, 'approvals.json');
const before = crypto.createHash('sha256').update(fs.readFileSync(output)).digest('hex');

function attempt(env) {
  const result = spawnSync(process.execPath, [path.join(root, 'scripts/prepare-release.cjs')], {
    env: { ...process.env, DP700_PRIVATE_BANK_PATH: '', DP700_RELEASE_APPROVAL_PATH: '', ...env },
    encoding: 'utf8'
  });
  assert.equal(result.status, 1, result.stdout);
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(output)).digest('hex'), before);
  return result.stderr;
}

try {
  assert.match(attempt({}), /outside the public repository/);
  assert.match(attempt({ DP700_PRIVATE_BANK_PATH: output, DP700_RELEASE_APPROVAL_PATH: path.join(root, 'audit/release-approval.json') }),
    /outside the public repository/);
  fs.copyFileSync(output, source);
  fs.writeFileSync(approvals, JSON.stringify({ schemaVersion: 1, approvedQuestions: [] }));
  assert.match(attempt({ DP700_PRIVATE_BANK_PATH: source, DP700_RELEASE_APPROVAL_PATH: approvals }), /Release blocked/);
  const linkedSource = path.join(privateDir, 'public-bank.json');
  fs.symlinkSync(output, linkedSource);
  assert.match(attempt({ DP700_PRIVATE_BANK_PATH: linkedSource, DP700_RELEASE_APPROVAL_PATH: approvals }),
    /outside the public repository/);
  console.log('Release gate rejected missing/private-path violations and published questions; QA resource restored');
} finally {
  fs.rmSync(privateDir, { recursive: true, force: true });
}
