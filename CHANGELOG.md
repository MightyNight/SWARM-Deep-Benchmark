# Changelog

All notable changes to `SWARM-Deep-Benchmark` will be documented in this file.

## v1.0.0 (2026-12-30)

### 新增 (Added)
- **「深度分析 + 项目链接」标准化 SWARM 竞品分析 Skill**：输入 GitHub URL、`owner/repo` 或本地目录即可触发 5 阶段严格只读多智能体调研（`preflight` → `auditor + N×scout` → `synthesizer` → `critic` 核验 → `REPORT.md` 终稿）。
- **动态赛道预设与统一报告规范**：新增 `references/domain-presets.md`（覆盖 Skill/MCP、CLI、Web/App、Library/SDK、自动化脚本 5 大原型）与 `references/report-schema.md`（统一记录格式、五维评分标准与 9 节终稿骨架）。
- **0 Token 辅助脚本工具链**：
  - `scripts/preflight.mjs`：抓取目标仓库元数据、目录树、最新 Release 并锁定本地 Git 只读基线；
  - `scripts/verify-repos.mjs`：批量调用 `gh api` 自动化核验候选仓库真实性、Stars、最近推送时间与归档状态；
  - `scripts/verify-deliverables.mjs`：校验产出完整性并复核目标仓库未被修改；
  - `scripts/check-update.mjs` & `scripts/pack-release.mjs`：内置在线更新检测（私有缓存/ETag/锁/回滚）与离线 ZIP + `SHA256SUMS.txt` 打包。
- **跨 Harness 自动识别安装与加固发版**：提供 `install.ps1` / `install.sh` / `install.bat`（支持 SHA256 校验、TLS 1.2、备份回滚）、SHA 锁定 Node 24 Release + SLSA 构建溯源工作流、`ci.yml` 与 `dependabot.yml`。
