import { execFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';

const args = process.argv.slice(2);
const hasFlag = (f) => args.includes(f);
function getArg(flag, fallback = '') {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
}

if (hasFlag('--help') || hasFlag('-h')) {
  console.log('Usage: node scripts/preflight.mjs --target <github-url|owner/repo|local-path> [--out <dir>] [--dry-run]');
  process.exit(0);
}

const target = getArg('--target', '').trim();
if (!target) {
  console.error('Missing required --target <github-url|owner/repo|local-path>');
  process.exit(1);
}
const dryRun = hasFlag('--dry-run');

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

function parseGitHubSlug(input) {
  const m = String(input || '').match(/github\.com[:/]([^/\s]+\/[^/\s#?]+?)(?:\.git)?(?:\/|$)/i);
  if (m) return m[1];
  if (/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(input) && !fs.existsSync(input)) return input;
  return '';
}

function ghJson(apiPath) {
  if (!ghExe) return null;
  try {
    const out = execFileSync(ghExe, ['api', apiPath], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env, GH_PROMPT_DISABLED: '1', GIT_TERMINAL_PROMPT: '0' },
    });
    return JSON.parse(out);
  } catch {
    return null;
  }
}

async function fetchPublicJson(apiPath) {
  try {
    const res = await fetch(`https://api.github.com/${apiPath}`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'swarm-deep-benchmark-preflight' },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function getApi(apiPath) {
  return ghJson(apiPath) || (await fetchPublicJson(apiPath));
}

async function main() {
  const isLocal = fs.existsSync(target);
  let localRepo = null;
  let slug = parseGitHubSlug(target);

  if (isLocal) {
    const absPath = path.resolve(target);
    let head = '';
    let status = '';
    let originUrl = '';
    try {
      head = execFileSync('git', ['-C', absPath, 'rev-parse', 'HEAD'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
      status = execFileSync('git', ['-C', absPath, 'status', '--porcelain'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
      originUrl = execFileSync('git', ['-C', absPath, 'config', '--get', 'remote.origin.url'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    } catch {
      // not a git repo
    }
    if (!slug && originUrl) slug = parseGitHubSlug(originUrl);
    const entries = fs.readdirSync(absPath).slice(0, 40);
    localRepo = {
      path: absPath,
      head: head || null,
      dirty: Boolean(status),
      originUrl: originUrl || null,
      topEntries: entries,
    };
  }

  let remoteRepo = null;
  let latestRelease = null;
  let rootTree = [];

  if (slug) {
    const meta = await getApi(`repos/${slug}`);
    if (meta && meta.full_name) {
      remoteRepo = {
        fullName: meta.full_name,
        url: meta.html_url,
        description: meta.description || '',
        language: meta.language || '',
        stars: meta.stargazers_count ?? 0,
        forks: meta.forks_count ?? 0,
        topics: meta.topics || [],
        license: meta.license?.spdx_id || null,
        archived: Boolean(meta.archived),
        pushedAt: meta.pushed_at || null,
        defaultBranch: meta.default_branch || 'main',
      };
      const rel = await getApi(`repos/${slug}/releases/latest`);
      if (rel && rel.tag_name) {
        latestRelease = { tag: rel.tag_name, publishedAt: rel.published_at || null, url: rel.html_url || '' };
      }
      const contents = await getApi(`repos/${slug}/contents`);
      if (Array.isArray(contents)) {
        rootTree = contents.map((c) => `${c.type === 'dir' ? 'dir' : 'file'}:${c.name}`).slice(0, 40);
      }
    }
  }

  const baseSlug = (slug ? slug.split('/')[1] : path.basename(path.resolve(target)))
    .replace(/[^A-Za-z0-9._-]+/g, '-')
    .toLowerCase();
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const defaultBase = fs.existsSync(path.join(os.homedir(), '.gemini', 'antigravity', 'scratch'))
    ? path.join(os.homedir(), '.gemini', 'antigravity', 'scratch')
    : process.cwd();
  const outDir = path.resolve(getArg('--out', path.join(defaultBase, `deep-benchmark-${baseSlug}-${dateStr}`)));

  const result = {
    generatedAt: new Date().toISOString(),
    target,
    ghAvailable: Boolean(ghExe),
    ghPath: ghExe || null,
    outDir,
    slug: slug || null,
    localRepo,
    remoteRepo,
    latestRelease,
    rootTree,
  };

  if (!dryRun) {
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, '00-preflight.json'), JSON.stringify(result, null, 2) + '\n', 'utf8');
  }

  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  console.error(err?.message || String(err));
  process.exit(1);
});
