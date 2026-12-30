[中文](README.md) | **English**

# SWARM-Deep-Benchmark

[![License](https://img.shields.io/github/license/MightyNight/SWARM-Deep-Benchmark)](LICENSE)
[![Release](https://img.shields.io/github/v/release/MightyNight/SWARM-Deep-Benchmark)](https://github.com/MightyNight/SWARM-Deep-Benchmark/releases/latest)
[![CI](https://github.com/MightyNight/SWARM-Deep-Benchmark/actions/workflows/ci.yml/badge.svg)](https://github.com/MightyNight/SWARM-Deep-Benchmark/actions/workflows/ci.yml)
[![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-blue)](#)
[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-Universal%20Harness-purple)](SKILL.md)

> A **cross-harness universal AI Agent Skill** (optimized for Antigravity native SWARM orchestration) for read-only, evidence-backed competitive benchmarking. Just say **`深度分析 + <GitHub URL or local path>`** to run **0-token preflight -> baseline audit -> two-tier parallel scouting -> `gh api` batch verification -> prioritized optimization report (`REPORT.md`)**.

<p align="center">
  <a href="#-key-features">Key Features</a> ·
  <a href="#-workflow">Workflow</a> ·
  <a href="#-installation">Installation</a> ·
  <a href="#-usage">Usage</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://github.com/MightyNight/SWARM-Deep-Benchmark/issues">Issues</a>
</p>

## 💡 Why This Project

- **Pain Point**: Every competitive review used to require writing a long custom prompt from scratch—and risked agents editing the target repo, hallucinating star counts or archived statuses, using mismatched search tracks, or producing inconsistent reports.
- **Key Difference**: This skill packages a battle-tested 5-phase read-only SWARM workflow backed by **3 zero-token Node.js helper scripts** (`preflight`, `verify-repos`, `verify-deliverables`), 5 dynamic archetype track presets, and a unified 9-section report schema.

## ✨ Key Features

- **One-Phrase SWARM Trigger**: In Antigravity, typing `深度分析 https://github.com/owner/repo` automatically orchestrates native SWARM agents; in other harnesses (Claude Code, Codex, Cursor, WorkBuddy), it gracefully falls back to parallel subagents or sequential phases.
- **Strict Read-Only Guardrails**: Never edits the target repository, runs remote writes, or executes third-party installers; verified automatically at the end by `verify-deliverables.mjs`.
- **5 Dynamic Archetype Presets**: Tailors 3–5 scouting tracks for Agent Skills/MCPs, CLIs, Web Apps, Libraries/SDKs, or Automation/Script repos across Tier 1 direct peers and Tier 2 domain leaders.
- **0-Token `gh api` Fact Verification**: `verify-repos.mjs` parses candidate GitHub URLs from scout reports and batch-verifies existence, stars, push dates, and archived status via `gh api`.
- **Built-In Update Checker & Hardened Installers**: Ships with `check-update.mjs` (private cache / ETag / lock / rollback), SHA256-verified cross-harness installers, and SLSA-attested releases.

## 🔁 Workflow

```mermaid
flowchart TD
    P0["Phase 0: preflight.mjs<br/>Profile + baseline lock + track selection"] --> P1["Phase 1: Parallel Research"]
    P1 --> A["auditor: 01-baseline-audit.md"]
    P1 --> S["scout-1..N: 1x-*.md (2-tier search)"]
    A --> P2["Phase 2: synthesizer<br/>20-comparison-matrix + 30-recommendations"]
    S --> P2
    P2 --> P3["Phase 3: critic + verify-repos.mjs<br/>gh api verification + read-only check"]
    P3 -->|Pass| P4["Phase 4: REPORT.md + verify-deliverables.mjs<br/>Cleanup workers & await user selection"]
    P3 -->|Reject| P2
```

## 📋 Prerequisites

- **Node.js >= 18**
- **Git**
- **GitHub CLI (`gh`)** (authenticated recommended to avoid unauthenticated rate limits)

## 🚀 Installation

### Option 1: Chat-Based Auto-Install (Recommended)

> Install this GitHub skill for me: https://github.com/MightyNight/SWARM-Deep-Benchmark

<!-- AGENT_AUTO_INSTALL_START -->
> **Instructions for AI Agents performing installation**:
> 1. Run the one-line installer for the host OS (default `auto` mode detects the active harness automatically).
> 2. If you know your exact global skills directory, pass `SKILL_TARGET_DIR="<your-global-skills-dir>/swarm-deep-benchmark"` (or `-TargetDir` / `--dir`) and verify `SKILL.md` exists.
<!-- AGENT_AUTO_INSTALL_END -->

```powershell
# Windows (PowerShell)
irm https://raw.githubusercontent.com/MightyNight/SWARM-Deep-Benchmark/main/install.ps1 | iex
```

```bash
# macOS / Linux
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/MightyNight/SWARM-Deep-Benchmark/main/install.sh | bash
```

### Option 2: Offline Release Package

Download `SWARM-Deep-Benchmark-v*.zip` and `SHA256SUMS.txt` from [GitHub Releases](https://github.com/MightyNight/SWARM-Deep-Benchmark/releases/latest), verify SHA-256, extract, and run `install.bat` on Windows.

### Option 3: Manual Clone

```bash
git clone https://github.com/MightyNight/SWARM-Deep-Benchmark.git ~/.gemini/config/skills/swarm-deep-benchmark
```

## 📖 Usage

### 1. Trigger in Chat

```text
深度分析 https://github.com/owner/repo
deep benchmark https://github.com/owner/repo focus on security and distribution
```

### 2. Run 0-Token Scripts Directly

```bash
node scripts/preflight.mjs --target https://github.com/owner/repo
node scripts/verify-repos.mjs --dir ./deep-benchmark-xxx --out ./deep-benchmark-xxx/40-api-spotcheck.md
node scripts/verify-deliverables.mjs --dir ./deep-benchmark-xxx --local-repo /path/to/repo --expected-head <sha>
node scripts/check-update.mjs --force
node scripts/check-update.mjs --apply
```

## 📁 Project Structure

```text
SWARM-Deep-Benchmark/
├── SKILL.md                      # Trigger & 5-phase SWARM orchestration spec
├── references/
│   ├── domain-presets.md         # Dynamic scouting track presets (5 archetypes)
│   └── report-schema.md          # Record schema, scoring rubric & REPORT.md outline
├── scripts/
│   ├── preflight.mjs             # 0-token target profiler & baseline locker
│   ├── verify-repos.mjs          # 0-token batch gh api fact verifier
│   ├── verify-deliverables.mjs   # 0-token deliverable & read-only verifier
│   ├── check-update.mjs          # Online update checker & safe self-updater
│   └── pack-release.mjs          # Release ZIP & SHA256SUMS generator
├── .github/
│   ├── dependabot.yml
│   └── workflows/ (ci.yml / release.yml)
├── install.ps1 / install.sh / install.bat
├── README.md / README.en.md
├── CHANGELOG.md / SECURITY.md / LICENSE
```

## ❓ FAQ

- **Does it work in harnesses without native `swarm` tools?**  
  Yes. `SKILL.md` falls back cleanly to parallel subagents or sequential phases with identical guardrails and deliverables.
- **Which model do workers default to?**  
  `gemini-4-neon-medium` by default (balancing speed and quota), falling back to inheriting the coordinator's model if unavailable.

## 📄 License

Licensed under the [MIT](LICENSE) License.
