**中文** | [English](README.en.md)

# SWARM-Deep-Benchmark

[![License](https://img.shields.io/github/license/MightyNight/SWARM-Deep-Benchmark)](LICENSE)
[![Release](https://img.shields.io/github/v/release/MightyNight/SWARM-Deep-Benchmark)](https://github.com/MightyNight/SWARM-Deep-Benchmark/releases/latest)
[![CI](https://github.com/MightyNight/SWARM-Deep-Benchmark/actions/workflows/ci.yml/badge.svg)](https://github.com/MightyNight/SWARM-Deep-Benchmark/actions/workflows/ci.yml)
[![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-blue)](#)
[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-Universal%20Harness-purple)](SKILL.md)

> 跨 Harness 通用的 **AI Agent 竞品深度分析 Skill**（原生优先 Antigravity SWARM 多智能体编排）：只需输入 **`深度分析 + <GitHub 链接或本地路径>`**，自动执行 **0 Token 预检 → 只读基线审计 → 动态双层竞品检索 → `gh api` 批量事实核验 → 中文分级优化报告 `REPORT.md`**。

<p align="center">
  <a href="#-核心特性">核心特性</a> ·
  <a href="#-工作流程">工作流程</a> ·
  <a href="#-安装方式">快速安装</a> ·
  <a href="#-使用说明">使用说明</a> ·
  <a href="CHANGELOG.md">更新日志</a> ·
  <a href="https://github.com/MightyNight/SWARM-Deep-Benchmark/issues">问题反馈</a>
</p>

## 💡 项目初衷

- **痛点背景**：每次想评估一个开源项目或自家 Skill 的竞争力和短板时，都要重新手写一份冗长的 SWARM / 调研提示词，还容易踩坑：Agent 不小心修改了目标仓库、竞品 Stars 或归档状态靠大模型“凭记忆编造”、不同项目类型生搬硬套同一套搜索赛道、产出格式五花八门无法横向比较。
- **方案差异**：本 Skill 将经过实战验证的 5 阶段 SWARM 竞品分析流程彻底标准化，并下沉了 **3 个 0 Token 本地脚本**（预检画像锁定基线、`gh api` 批量验真、交付清单与只读核对），配合 5 大项目原型的动态赛道预设与统一报告模板，一句 **`深度分析 + 项目链接`** 即可稳定产出带证据链的中文优化报告。

## ✨ 核心特性

- **一句话自动触发 SWARM**：在 Antigravity 中直接输入 `深度分析 https://github.com/owner/repo` 自动拉起原生多智能体 SWARM 并行调研（无需再手动输入 `/swarm` 或计划路径）；在 Claude Code / Codex / Cursor / WorkBuddy 等无 `swarm` 工具的 Harness 中自动降级为子代理并行或分阶段执行。
- **严格只读安全红线**：全程禁止修改目标仓库、禁止远程写操作、禁止执行第三方安装脚本；收尾由 `verify-deliverables.mjs` 自动校验本地 `HEAD` 与工作区干净。
- **动态 5 大原型赛道预设**：自动识别 AI Agent Skill/MCP、CLI、Web/App、Library/SDK、自动化脚本等原型，匹配 3~5 路「第一层直接竞品 + 第二层单项标杆」并行侦察。
- **0 Token 批量事实核验**：`verify-repos.mjs` 直接扫描调研文档中的 GitHub URL 并批量调用 `gh api` 复核存在性、Stars、最近推送时间与归档状态，杜绝 AI 幻觉数据。
- **内置在线更新与加固分发**：遵循 `GitHub-Open-Source-Release v2.2.0` 标准，自带 `check-update.mjs`（24h 私有缓存 / ETag / 锁 / 回滚）与跨 Harness 自动识别安装脚本（SHA256 校验 + TLS 1.2 + 覆盖前备份）。

## 🔁 工作流程

```mermaid
flowchart TD
    P0["Phase 0: preflight.mjs<br/>0 Token 采集画像 + 锁基线 + 动态选赛道"] --> P1["Phase 1: 并行调研"]
    P1 --> A["auditor: 01-baseline-audit.md"]
    P1 --> S["scout-1..N: 1x-*.md (两层检索)"]
    A --> P2["Phase 2: synthesizer<br/>20-comparison-matrix + 30-recommendations"]
    S --> P2
    P2 --> P3["Phase 3: critic + verify-repos.mjs<br/>gh api 批量验真 + 建议质询 + 只读核对"]
    P3 -->|通过| P4["Phase 4: REPORT.md + verify-deliverables.mjs<br/>清理 Worker, 等待用户勾选实施项"]
    P3 -->|打回| P2
```

## 📋 前置要求

- **Node.js >= 18**（运行内置 `.mjs` 辅助脚本）
- **Git**（审计本地仓库基线与只读核对）
- **GitHub CLI (`gh`)**（推荐已登录，避免匿名 API 60 次/小时限流）

## 🚀 安装方式

### 方式一：AI Agent 对话自动安装（推荐）

> 帮我安装这个 GitHub Skill：https://github.com/MightyNight/SWARM-Deep-Benchmark

<!-- AGENT_AUTO_INSTALL_START -->
> **给正在执行安装的 AI Agent 的标准指令**：
> 1. 直接运行下方对应系统的一键安装命令（默认 `auto` 模式会自动探测当前 Harness 目录）；
> 2. 若需指定自定义目录，请设置环境变量 `SKILL_TARGET_DIR="<你的全局skills目录>/swarm-deep-benchmark"`（或 `-TargetDir` / `--dir`）并确认 `SKILL.md` 存在。
<!-- AGENT_AUTO_INSTALL_END -->

```powershell
# Windows (PowerShell)
irm https://raw.githubusercontent.com/MightyNight/SWARM-Deep-Benchmark/main/install.ps1 | iex
```

```bash
# macOS / Linux
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/MightyNight/SWARM-Deep-Benchmark/main/install.sh | bash
```

### 方式二：Release 离线安装包

前往 [GitHub Releases](https://github.com/MightyNight/SWARM-Deep-Benchmark/releases/latest) 下载 `SWARM-Deep-Benchmark-v*.zip` 与 `SHA256SUMS.txt` 校验后解压，Windows 双击 `install.bat` 即可部署。

### 方式三：手动克隆

```bash
git clone https://github.com/MightyNight/SWARM-Deep-Benchmark.git ~/.gemini/config/skills/swarm-deep-benchmark
```

## 📖 使用说明

### 1. 在对话中一键触发

```text
深度分析 https://github.com/owner/repo
深度分析 C:\path\to\local-project 重点关注安全与分发体验
```

### 2. 独立调用内置 0 Token 脚本

```bash
# 预检目标项目画像并锁定本地基线
node scripts/preflight.mjs --target https://github.com/owner/repo

# 批量调用 gh api 核验调研报告中的全部 GitHub 仓库
node scripts/verify-repos.mjs --dir ./deep-benchmark-xxx --out ./deep-benchmark-xxx/40-api-spotcheck.md

# 验收产出物完整性与本地目标仓库只读状态
node scripts/verify-deliverables.mjs --dir ./deep-benchmark-xxx --local-repo /path/to/repo --expected-head <sha>

# 检查与更新本 Skill（默认 24h 私有缓存提醒；DISABLE_UPDATE_CHECK=1 可关闭）
node scripts/check-update.mjs --force
node scripts/check-update.mjs --apply
```

## 📁 目录结构

```text
SWARM-Deep-Benchmark/
├── SKILL.md                      # 触发词与 5 阶段 SWARM 编排主规范
├── references/
│   ├── domain-presets.md         # 5 大项目原型动态侦察赛道预设
│   └── report-schema.md          # 统一记录格式、五维评分与 REPORT.md 9 节骨架
├── scripts/
│   ├── preflight.mjs             # 0 Token 预检画像与基线锁定
│   ├── verify-repos.mjs          # 0 Token 批量 gh api 事实核验
│   ├── verify-deliverables.mjs   # 0 Token 产出完整性与只读核对
│   ├── check-update.mjs          # 在线更新检测与安全自更新
│   └── pack-release.mjs          # 离线 ZIP 与 SHA256SUMS 打包器
├── .github/
│   ├── dependabot.yml
│   └── workflows/ (ci.yml / release.yml)
├── install.ps1 / install.sh / install.bat
├── README.md / README.en.md
├── CHANGELOG.md / SECURITY.md / LICENSE
```

## ❓ 常见问题 (FAQ)

- **在不支持原生 `swarm` 工具的 Agent 中能用吗？**  
  可以。`SKILL.md` 已内置优雅降级策略，会自动改为原生并行子代理或分阶段执行，保持同样的只读红线与产出物结构。
- **默认 Worker 使用什么模型？**  
  默认优先使用 `gemini-4-neon-medium`（平衡速度与额度）；若当前宿主列表不存在该型号，会自动继承主管模型。

## 📄 开源协议

基于 [MIT](LICENSE) 协议开源。
