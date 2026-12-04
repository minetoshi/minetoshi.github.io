const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('../../dp700/tests/banks.cjs');

const repo = path.resolve(__dirname, '../..');
const bundledPath = path.join(__dirname, '../ios/App/App/Resources/questions.json');

function externalFile(value, label) {
  if (!value || !path.isAbsolute(value)) throw new Error(`${label} must be an absolute path outside the public repository`);
  const real = fs.realpathSync(value);
  const relative = path.relative(repo, real);
  if (relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..')) {
    throw new Error(`${label} must be outside the public repository`);
  }
  return real;
}

function validateRelease(sourcePath, approvalPath, outputPath = bundledPath) {
  const source = externalFile(sourcePath, 'DP700_PRIVATE_BANK_PATH');
  const approval = externalFile(approvalPath, 'DP700_RELEASE_APPROVAL_PATH');
  const sourceBytes = fs.readFileSync(source);
  const bundleBytes = fs.readFileSync(outputPath);
  if (!sourceBytes.equals(bundleBytes)) throw new Error('Bundled questions do not match the private source');

  const bank = JSON.parse(sourceBytes);
  const manifest = JSON.parse(fs.readFileSync(approval, 'utf8'));
  if (bank.version !== 1 || !Array.isArray(bank.questions) || bank.questions.length !== 220 ||
      !bank.objectiveLabels || Object.keys(bank.objectiveLabels).length !== 49) {
    throw new Error('Release bank must contain 220 questions and 49 objective labels');
  }
  if (manifest.schemaVersion !== 1 || !Array.isArray(manifest.approvedQuestions)) {
    throw new Error('Invalid release approval manifest');
  }
  const core = bank.questions.filter(q => q.bank === 'core');
  const domains = new Set(['分析ソリューションの実装と管理', 'データの取り込みと変換', '分析ソリューションの監視と最適化']);
  const bankCounts = Object.fromEntries(['core', 'basic', 'intermediate', 'advanced', 'bridge']
    .map(name => [name, bank.questions.filter(q => q.bank === name).length]));
  const mockReady = [...domains].every(domain => core.filter(q => q.domain === domain).length >= 15);
  const hardestReady = core.filter(q => q.difficulty === 'Hard' ||
    ['case', 'multi', 'code', 'order'].includes(q.type)).length >= 25;
  if (JSON.stringify(bankCounts) !== JSON.stringify({ core: 142, basic: 15, intermediate: 15, advanced: 30, bridge: 18 }) ||
      core.filter(q => q.type === 'code').length < 20 ||
      !mockReady || !hardestReady ||
      !['multi', 'order'].every(type => bank.questions.some(q => q.type === type)) ||
      !Object.keys(bank.objectiveLabels).every(id => core.some(q => q.objectiveId === id))) {
    throw new Error('Release bank does not support the advertised stage modes, 45-question exam, code questions and 49 themes');
  }

  const published = Object.values(load()).filter(Array.isArray).flat();
  const publishedIDs = new Set(published.map(q => q.id));
  const publishedText = new Set(published.map(q => q.question?.trim()).filter(Boolean));
  const ids = new Set();
  const approved = new Map();
  for (const row of manifest.approvedQuestions) {
    if (approved.has(row.id)) throw new Error(`Duplicate release approval: ${row.id}`);
    approved.set(row.id, row);
  }
  const failures = [];
  for (const question of bank.questions) {
    if (!question.id || ids.has(question.id) || publishedIDs.has(question.id) || publishedText.has(question.question?.trim())) {
      failures.push(`${question.id || '(missing ID)'}: duplicate or published content`);
    }
    ids.add(question.id);
    if (!['core', 'basic', 'intermediate', 'advanced', 'bridge'].includes(question.bank) ||
        !['single', 'multi', 'case', 'code', 'order'].includes(question.type) ||
        !question.question?.trim() || !question.explanation?.trim() || !domains.has(question.domain) ||
        !/^https:\/\/learn\.microsoft\.com\//.test(question.source || '') ||
        question.origin || question.pdfPage ||
        (question.type === 'order'
          ? !Array.isArray(question.orderItems) || question.orderItems.length < 2 ||
            new Set(question.orderItems).size !== question.orderItems.length
          : !Array.isArray(question.choices) || question.choices.length < 2 ||
            !Array.isArray(question.answers) || question.answers.length < 1 ||
            question.answers.some(index => !Number.isInteger(index) || index < 0 || index >= question.choices.length) ||
            new Set(question.answers).size !== question.answers.length ||
            new Set(question.choices).size !== question.choices.length ||
            (question.type === 'multi'
              ? question.answers.length < 2 || question.selectCount !== question.answers.length
              : question.answers.length !== 1) ||
            (question.type === 'code' && !question.code?.trim()) ||
            (question.type === 'case' && !question.caseText?.trim()))) {
      failures.push(`${question.id}: invalid question`);
    }
    const row = approved.get(question.id);
    const sha256 = crypto.createHash('sha256').update(JSON.stringify(question)).digest('hex');
    if (!row || row.sha256 !== sha256 || row.rightsBasis !== 'original-written-for-this-app' ||
        row.answerReview !== 'verified-against-microsoft-learn' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(row.reviewedAt || '') || !row.reviewer?.trim() ||
        row.evidenceUrl !== question.source) {
      failures.push(`${question.id}: approval missing or stale`);
    }
  }
  for (const id of approved.keys()) if (!ids.has(id)) failures.push(`${id}: approval has no question`);
  if (failures.length) throw new Error(`Release blocked: ${failures.length} issue(s)\n${failures.join('\n')}`);
  return bank.questions.length;
}

if (require.main === module) {
  try {
    const count = validateRelease(process.env.DP700_PRIVATE_BANK_PATH, process.env.DP700_RELEASE_APPROVAL_PATH);
    console.log(`Release content approved: ${count} original questions from private source`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { validateRelease, externalFile };
