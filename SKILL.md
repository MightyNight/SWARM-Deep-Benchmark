---
name: swarm-deep-benchmark
description: >-
  Cross-harness AI Agent Skill (Antigravity native SWARM, Claude Code, Codex,
  Cursor, WorkBuddy, DSH, and any Agent Skills compatible tool) that performs
  read-only, evidence-backed competitive benchmarking and optimization planning
  for any GitHub repository or local codebase. Trigger on: "深度分析", "深度分析 + <link>",
  "竞品分析", "对标分析", "对标优化报告", "deep benchmark", "competitive analysis".
  Do NOT trigger for quick code questions, single-file reviews, or direct bug fixes.
---

# SWARM 竞品深度分析与优化规划规范（跨 Harness 通用版）

当用户输入 **`深度分析 + <GitHub 链接 / owner/repo / 本地项目路径>`**（或附加具体关注方向）时，按本规范启动 **5 阶段严格只读、双层检索、独立事实核验** 的竞品深度分析流程，并产出中文分级优化报告 `REPORT.md`。

> **跨 Harness 执行与路径约定（必读）**：
> 1. **`<SKILL_DIR>` 解析规则**：`<SKILL_DIR>` 指**当前被读取的 `SKILL.md` 所在的真实绝对目录**；调用脚本或读取 `references/` 前必须先替换为真实路径，**严禁将 `<SKILL_DIR>` 字面量传入 Shell**。
> 2. **Antigravity 原生 SWARM 优先**：若当前宿主提供 `swarm` 工具，收到触发词后**直接按本规范编排 SWARM**（无需等待用户再手输 `/swarm` 或计划文件路径）：先 `swarm(action="models", all=true)` 核对可用模型，默认主管用当前高档模型、Worker 用 `gemini-4-neon-medium`（若不可用则默认继承主管模型，仅当用户显式指定了不存在的模型时暂停询问）；同时可按需加载 `swarm_pane` 技能维护 Overview `plan.json`。
> 3. **其他 Harness 优雅降级**：若当前环境无 `swarm` 工具（如 Claude Code / Codex / Cursor / WorkBuddy），自动降级为原生并行子代理或分阶段串行执行，**保持相同的 5 阶段产出物与只读红线**。
> 4. **严格只读红线**：全程严禁修改目标项目仓库、严禁 `git commit/push/tag`、严禁对第三方仓库执行任何写操作（star/fork/issue/PR/comment）、严禁运行第三方安装脚本或 `git clone` 大型仓库。所有报告只写到本次创建的输出目录中。

---

## 5 阶段标准化 SWARM 编排

### Phase 0：0 Token 预检与动态赛道拆解（主管）
1. 运行内置预检脚本采集目标项目画像并锁定本地基线（若为本地 Git 仓）：
   ```bash
   node "<SKILL_DIR>/scripts/preflight.mjs" --target "<GitHub链接或本地路径>"
   ```
   脚本会创建独立输出目录（默认 `deep-benchmark-<slug>-<YYYYMMDD>`），写出 `00-preflight.json`，并在 stdout 输出项目语言、Stars、目录树、最新 Release 及本地 `HEAD` 基线（如有）。
2. 阅读 `<SKILL_DIR>/references/domain-presets.md`，根据目标项目类型（AI Agent Skill/MCP、CLI/开发工具、Web/应用、Library/SDK、自动化/脚本）**动态挑选 3~5 个侦察赛道**，并融入用户指定的额外重点。
3. 阅读 `<SKILL_DIR>/references/report-schema.md`，在输出目录写入 **`00-brief.md`**（固化只读红线、目标画像、基线 SHA、统一记录格式、五维评分标准与 API 预算）。
4. 调用 `swarm(action="title", ...)` 命名本轮分析，进入 Phase 1。

### Phase 1：并行基线审计 + 动态多路侦察
所有 Worker 使用 `workspace: "inherit"`，先读 `00-brief.md`，只写各自负责的文件：
1. **`auditor`（基线审计员）**：深度只读目标项目源码/文档（远程项目用 `gh api` 读取目录与核心文件），产出 **`01-baseline-audit.md`**：
   - 按能力域整理现有功能清单（引用精确文件名与行号）；
   - 列出 **≥ 8 条「疑似短板」假设表**，标注「待侦察核实」与证据来源。
2. **`scout-1` ~ `scout-N`（3~5 名赛道侦察员，并行）**：
   - **第一层（直接竞品）**：同生态/同定位同类项目（门槛：≥ 20 stars，或官方仓库，或市场收录）；
   - **第二层（单项标杆）**：各核心能力域成熟标杆工具（门槛：≥ 500 stars 且近 12 个月活跃；已归档/停更但高相关性项目单列「值得关注」）；
   - 每路初筛 8~12 个候选、深挖 Top 3（控量 ≤ 25 次检索/API 调用，遇限流降速），按统一格式写入 `10-<track>.md` ~ `1N-<track>.md`。

> 全部 Phase 1 Worker 完成后进入 Phase 2（等待时使用 `swarm_wait`，不要轮询）。

### Phase 2：综合对比矩阵与分级建议（`synthesizer`）
通读 `00-brief.md`、`01-baseline-audit.md` 及全部 `1*-*.md`，产出：
1. **`20-comparison-matrix.md`**：20~35 行细分能力 ×（目标项目 + 6~8 个最具代表性竞品）的 `✅` / `🟡` / `❌` 横向矩阵 + 目标项目独有优势 + 核心缺口清单；
2. **`30-recommendations.md`**：15~25 条按 `P0 → P1 → P2` 排序的可落地优化建议（**P0 ≤ 5 条**），每条必须含：证据引用、精确落盘文件与改法、收益（1~5）/ 工作量（S/M/L）/ 风险（低/中/高）/ 理念契合 / 优先级；涉及理念或兼容性权衡的高价值项单列「需用户决策的取舍」；末尾附「下一版本建议范围草案」。

### Phase 3：独立对抗核验（`critic`）
1. 先运行 0 Token 批量核验脚本，自动用 `gh api` 复核报告中提及的候选仓库真实性、Stars、最近推送时间与归档状态：
   ```bash
   node "<SKILL_DIR>/scripts/verify-repos.mjs" --dir "<outDir>" --out "<outDir>/40-api-spotcheck.md"
   ```
2. 通读 `01`~`30` 与 `40-api-spotcheck.md`，写入 **`40-verification-log.md`**：
   - 对比报告记载与 `gh api` 实测数据（标记「一致 / 偏差 / 错误」）；
   - 逐条质询 `30-recommendations.md`（证据支撑、优先级合理性、原则契合、真实落地坑点）；
   - 若目标为本地 Git 仓库，复核 `HEAD` 未变且 `git status --porcelain` 为空；
   - 给出明确结论：**`通过`** 或 **`打回`**（指明具体 Worker 与修改点，最多打回 2 轮）。

### Phase 4：终稿交付与自动验收（主管）
1. 按 `<SKILL_DIR>/references/report-schema.md` 的 9 节结构，合成中文终稿 **`<outDir>/REPORT.md`**（含一页结论、竞品全景、对比矩阵、优势缺口、P0/P1/P2 建议、下版草案、未决取舍与附录链接）。
2. 运行 0 Token 验收脚本：
   ```bash
   node "<SKILL_DIR>/scripts/verify-deliverables.mjs" --dir "<outDir>" [--local-repo "<path>" --expected-head "<sha>"]
   ```
3. 确认退出码 `0` 后，清理已完成的 SWARM Worker（`swarm kill`），向用户汇报 **`REPORT.md`** 可点击链接与 Top 5 核心建议，**立即停下等待用户勾选确认下一轮要实施的条目**。
