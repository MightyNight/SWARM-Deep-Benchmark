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
  console.log('Usage: node scripts/verify-repos.mjs --dir <outDir> [--limit 25] [--out <file>]');
  process.exit(0);
}

const dir = path.resolve(getArg('--dir', '.'));
const limit = Math.max(1, Number(getArg('--limit', '25')) || 25);
const outFile = getArg('--out', '');

if (!fs.existsSync(dir)) {
  console.error(`Directory not found: ${dir}`);
  process.exit(1);
}

function resolveGh() {
  const candidates = process.platform === 'win32'
    ? ['gh', 'C:\\Program Files\\GitHub CLI\\gh.exe', 'C:\\ProgramData\\chocolatey\\bin\\gh.exe']
    : ['gh', '/usr/local/bin/gh', '/opt/homebrew/bin/gh'];
  for (const bin of candidates) {
    try {
      execFileSync(bin, ['--version'], { stdio: 'ignore' });
      return bin;
    } catch {
      // continue
    }
  }
  return '';
}

const ghExe = resolveGh();
const reservedOwners = new Set(['orgs', 'topics', 'features', 'pricing', 'about', 'sponsors', 'marketplace', 'explore', 'settings', 'search', 'collections', 'events']);

const scoutFiles = fs.readdirSync(dir)
  .filter((f) => /^1\d-.*\.md$/i.test(f))
  .sort();

const repoSources = new Map();
const urlRe = /https?:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)(?:[/?#)\s]|$)/gi;

for (const file of scoutFiles) {
  const text = fs.readFileSync(path.join(dir, file), 'utf8');
  urlRe.lastIndex = 0;
  let m;
  while ((m = urlRe.exec(text)) !== null) {
    const owner = m[1];
    const repo = m[2].replace(/\.git$/i, '').replace(/[.,;:]+$/, '');
    if (reservedOwners.has(owner.toLowerCase())) continue;
    if (!repo || repo.includes('<') || repo.includes('>')) continue;
    const key = `${owner}/${repo}`.toLowerCase();
    if (!repoSources.has(key)) {
      repoSources.set(key, { slug: `${owner}/${repo}`, files: new Set([file]) });
    } else {
      repoSources.get(key).files.add(file);
    }
  }
}

async function queryRepo(slug) {
  if (ghExe) {
    try {
      const raw = execFileSync(ghExe, ['api', `repos/${slug}`, '--jq', '{full_name,stargazers_count,pushed_at,archived,license:.license.spdx_id}'], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
        env: { ...process.env, GH_PROMPT_DISABLED: '1', GIT_TERMINAL_PROMPT: '0' },
      });
      return { ok: true, data: JSON.parse(raw) };
    } catch (err) {
      const msg = String(err?.stderr || err?.message || '');
      if (msg.includes('404')) return { ok: false, error: '404 Not Found' };
    }
  }
  try {
    const res = await fetch(`https://api.github.com/repos/${slug}`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'swarm-deep-benchmark-verify' },
      signal: AbortSignal.timeout(6000),
    });
    if (res.status === 404) return { ok: false, error: '404 Not Found' };
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
    const data = await res.json();
    return {
      ok: true,
      data: {
        full_name: data.full_name,
        stargazers_count: data.stargazers_count,
        pushed_at: data.pushed_at,
        archived: data.archived,
        license: data.license?.spdx_id || null,
      },
    };
  } catch (err) {
    return { ok: false, error: err?.message || 'network error' };
  }
}

async function main() {
  const entries = [...repoSources.values()].slice(0, limit);
  const rows = [];
  let okCount = 0;
  let failCount = 0;

  for (const item of entries) {
    const res = await queryRepo(item.slug);
    const src = [...item.files].join(', ');
    if (res.ok) {
      okCount++;
      const d = res.data;
      rows.push(`| ${d.full_name || item.slug} | ${src} | ${d.stargazers_count ?? '?'} | ${(d.pushed_at || '').slice(0, 10) || '?'} | ${d.archived ? '⚠️ 已归档' : '活跃'} | ${d.license || '-'} | OK |`);
    } else {
      failCount++;
      rows.push(`| ${item.slug} | ${src} | - | - | - | - | ❌ ${res.error} |`);
    }
  }

  const lines = [
    '# GitHub 仓库 API 批量核验表 (`verify-repos.mjs`)',
    '',
    `> 扫描文件：${scoutFiles.length} 个 ｜ 发现唯一仓库：${repoSources.size} 个 ｜ 本次核验：${entries.length} 个（成功 ${okCount} / 失败 ${failCount}）`,
    '',
    '| 仓库 | 来源文件 | Stars | 最近推送 | 状态 | License | 核验 |',
    '| :--- | :--- | ---: | :---: | :---: | :---: | :---: |',
    ...rows,
    '',
  ];

  const output = lines.join('\n');
  if (outFile) {
    fs.writeFileSync(path.resolve(outFile), output, 'utf8');
    console.log(`✅ Verified ${entries.length} repos (${okCount} OK, ${failCount} failed) -> ${outFile}`);
  } else {
    console.log(output);
  }
}

main().catch((err) => {
  console.error(err?.message || String(err));
  process.exit(1);
});
