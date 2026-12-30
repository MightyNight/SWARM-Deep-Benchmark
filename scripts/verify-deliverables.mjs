import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
const hasFlag = (f) => args.includes(f);
function getArg(flag, fallback = '') {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
}

if (hasFlag('--help') || hasFlag('-h')) {
  console.log('Usage: node scripts/verify-deliverables.mjs --dir <outDir> [--local-repo <path>] [--expected-head <sha>]');
  process.exit(0);
}

const dir = path.resolve(getArg('--dir', '.'));
const localRepo = getArg('--local-repo', '');
const expectedHead = getArg('--expected-head', '');

const required = [
  '00-brief.md',
  '01-baseline-audit.md',
  '20-comparison-matrix.md',
  '30-recommendations.md',
  '40-verification-log.md',
  'REPORT.md',
];

let failed = false;
if (!fs.existsSync(dir)) {
  console.error(`❌ Output directory does not exist: ${dir}`);
  process.exit(1);
}

for (const name of required) {
  const full = path.join(dir, name);
  if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
    console.error(`❌ Missing or empty deliverable: ${name}`);
    failed = true;
  } else {
    console.log(`✅ ${name} (${fs.statSync(full).size} bytes)`);
  }
}

const scouts = fs.readdirSync(dir).filter((f) => /^1\d-.*\.md$/i.test(f) && fs.statSync(path.join(dir, f)).size > 0);
if (scouts.length < 2) {
  console.error(`❌ Expected at least 2 non-empty scout reports (1x-*.md), found ${scouts.length}`);
  failed = true;
} else {
  console.log(`✅ Scout reports (${scouts.length}): ${scouts.join(', ')}`);
}

if (localRepo) {
  try {
    const head = execFileSync('git', ['-C', localRepo, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    const status = execFileSync('git', ['-C', localRepo, 'status', '--porcelain'], { encoding: 'utf8' }).trim();
    if (expectedHead && head !== expectedHead) {
      console.error(`❌ Local repo HEAD changed! Expected ${expectedHead}, got ${head}`);
      failed = true;
    } else {
      console.log(`✅ Local repo HEAD unchanged: ${head}`);
    }
    if (status) {
      console.error(`❌ Local repo working tree is dirty:\n${status}`);
      failed = true;
    } else {
      console.log('✅ Local repo working tree is clean (read-only verified).');
    }
  } catch (err) {
    console.error(`❌ Failed to verify local repo state: ${err?.message || err}`);
    failed = true;
  }
}

if (failed) {
  process.exit(1);
}
console.log('✅ All SWARM deliverables and read-only checks PASSED.');
