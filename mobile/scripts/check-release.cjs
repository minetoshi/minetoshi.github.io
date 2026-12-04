const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const bank = JSON.parse(fs.readFileSync(path.join(root, 'ios/App/App/Resources/questions.json'), 'utf8'));
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'audit/release-approval.json'), 'utf8'));
if (manifest.schemaVersion !== 1 || !Array.isArray(manifest.approvedQuestions)) {
  throw new Error('Invalid release approval manifest');
}
if (!Array.isArray(bank.questions) || bank.questions.length === 0) {
  throw new Error('Release bank has no questions');
}

const approved = new Map();
for (const row of manifest.approvedQuestions) {
  if (approved.has(row.id)) throw new Error(`Duplicate release approval: ${row.id}`);
  approved.set(row.id, row);
}
const failures = [];
for (const question of bank.questions) {
  const approval = approved.get(question.id);
  const sha256 = crypto.createHash('sha256').update(JSON.stringify(question)).digest('hex');
  if (!approval || approval.sha256 !== sha256 ||
      approval.rightsBasis !== 'original-written-for-this-app' ||
      approval.answerReview !== 'verified-against-microsoft-learn' ||
      !approval.reviewedAt || !approval.reviewer || approval.evidenceUrl !== question.source) {
    failures.push(question.id);
  }
}
for (const id of approved.keys()) {
  if (!bank.questions.some(question => question.id === id)) failures.push(id);
}
if (failures.length) {
  console.error(`Release blocked: ${failures.length} question approvals are missing, stale or invalid.`);
  console.error(failures.join(', '));
  process.exit(1);
}
console.log(`Release content approved: ${bank.questions.length} questions`);
