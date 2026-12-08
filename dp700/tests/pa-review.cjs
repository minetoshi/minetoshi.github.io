const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load, keys, root } = require('./banks.cjs');

const before = {};
const context = vm.createContext({ window: before, document: { readyState: 'loading', addEventListener() {} } });
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const match of html.matchAll(/src="\.\/(.*?\.js)/g)) {
  const script = match[1];
  if (['app.js', 'pa-20261114-distractors.js'].includes(script)) continue;
  vm.runInContext(fs.readFileSync(path.join(root, script), 'utf8'), context, { filename: script });
}
const after = load();
assert.equal(after.DP700_PA_20261114.length, 50);
assert.equal(new Set(after.DP700_PA_20261114.map(q => q.id)).size, 50);
for (const key of keys.filter(key => key !== 'DP700_PA_20261114'))
  assert.equal(JSON.stringify(after[key]), JSON.stringify(before[key]), `Other bank changed: ${key}`);

let revisedChoices = 0;
for (let i = 0; i < 50; i++) {
  const original = before.DP700_PA_20261114[i];
  const revised = after.DP700_PA_20261114[i];
  assert.equal(revised.id, original.id);
  assert.notEqual(revised.question, original.question, `Question not reviewed: ${revised.id}`);
  assert.deepEqual(Array.from(revised.answers), Array.from(original.answers));
  assert.equal(revised.type, original.type);
  assert.equal(revised.selectCount, original.selectCount);
  assert.equal(revised.reviewStatus, original.reviewStatus);
  assert.equal(revised.scorable, original.scorable);
  assert.equal(revised.holdReason, original.holdReason);
  assert.equal(revised.choices.length, original.choices.length);
  assert(revised.answers.every(index => revised.choices[index]));
  if (JSON.stringify(revised.choices) !== JSON.stringify(original.choices)) revisedChoices++;
  assert(revised.choices.every(choice => !/だけ|のみ|必ず|無条件|すべて|常に/.test(choice)), `Obvious wording: ${revised.id}`);
  assert.equal(revised.qualityRevision, '2026-12-09');
}
assert(revisedChoices >= 45);
console.log(`PA review: 50 questions revised, ${revisedChoices} choice sets revised, answers and grading unchanged`);
