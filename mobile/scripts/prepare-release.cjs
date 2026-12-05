const fs = require('node:fs');
const path = require('node:path');
const { externalFile, validateRelease } = require('./check-release.cjs');

const output = path.resolve(__dirname, '../ios/App/App/Resources/questions.json');
let previous;
let copied = false;
try {
  const source = externalFile(process.env.DP700_PRIVATE_BANK_PATH, 'DP700_PRIVATE_BANK_PATH');
  externalFile(process.env.DP700_RELEASE_APPROVAL_PATH, 'DP700_RELEASE_APPROVAL_PATH');
  previous = fs.existsSync(output) ? fs.readFileSync(output) : undefined;
  fs.mkdirSync(path.dirname(output), { recursive: true });
  copied = true;
  fs.copyFileSync(source, output);
  const count = validateRelease(source, process.env.DP700_RELEASE_APPROVAL_PATH, output);
  console.log(`Prepared ${count} approved questions for the App Store archive`);
} catch (error) {
  if (copied && previous) fs.writeFileSync(output, previous);
  else if (copied && fs.existsSync(output)) fs.rmSync(output);
  console.error(error.message);
  process.exitCode = 1;
}
