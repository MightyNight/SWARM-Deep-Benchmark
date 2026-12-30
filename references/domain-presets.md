# 动态侦察赛道预设 (`domain-presets.md`)

Phase 0 预检完成后，主管根据目标项目画像匹配最贴近的原型，挑选 **3~5 个侦察赛道**（可按用户额外要求微调或替换）。

## 统一入选门槛与预算
- **第一层（直接竞品）**：`stars >= 20`，或官方仓库，或平台市场收录。
- **第二层（单项标杆）**：`stars >= 500` 且近 12 个月有提交或发版；不满足但高相关性的项目单列「值得关注」并注明原因（如已归档/冻结）。
- **每路预算**：初筛 8~12 个候选、深挖 Top 3；控制 ≤ 25 次检索/API 调用，遇限流立即降速。

---

## 原型 1：AI Agent Skill / Plugin / MCP
1. `10-agent-ecosystem.md` — 同生态/跨 Harness 官方与社区直接竞品（Skills/Plugins/MCP 市场与合集）
2. `11-workflow-automation.md` — 核心自动化领域标杆工具（按 Skill 解决的具体任务选取）
3. `12-security-quality.md` — 安全、权限、隐私、沙箱与静态检查标杆
4. `13-distribution-update.md` — 安装脚本、自更新、签名/溯源、多端 Manifest 分发标杆
5. `14-docs-seo-community.md` — 文档规范、社区健康文件、GitHub SEO 与 CI/Evals 标杆

## 原型 2：CLI / Developer Tool
1. `10-direct-clis.md` — 同定位开源 CLI 工具对比（UX、子命令、性能、配置文件）
2. `11-core-engine.md` — 核心算法/协议/性能标杆实现
3. `12-packaging-install.md` — 跨平台分发（Homebrew / Winget / Scoop / npm / pip / 二进制校验与签名）
4. `13-testing-ci.md` — 集成测试、Benchmark、Release 自动化与安全审计标杆

## 原型 3：Web App / Frontend / Full-Stack
1. `10-direct-products.md` — 同类开源 Web 产品对比（功能矩阵、交互流程、部署体验）
2. `11-architecture-perf.md` — 架构模式、状态管理、Core Web Vitals 与可扩展性标杆
3. `12-security-auth.md` — 鉴权、输入校验、依赖安全与合规实践标杆
4. `13-dx-deployment.md` — Docker / Serverless / 自托管一键部署与 CI/CD 标杆

## 原型 4：Library / SDK / Framework
1. `10-direct-libs.md` — 同语言/跨语言同类库对比（API  Ergonomics、体积、零依赖度、生态）
2. `11-perf-correctness.md` — 基准测试、边界覆盖、类型安全与规范符合度标杆
3. `12-docs-examples.md` — API 文档、迁移指南、交互式示例与入门体验标杆
4. `13-release-supplychain.md` — 包发布流程、SemVer 治理、SBOM/Provenance 与兼容性策略标杆

## 原型 5：Automation / Ops / Script Collection
1. `10-direct-tools.md` — 同类自动化脚本与运维工具对比
2. `11-reliability-safety.md` — 幂等性、回滚机制、Dry-Run 与密钥管理标杆
3. `12-cross-platform.md` — 跨 OS 兼容、依赖引导与容器化标杆
4. `13-observability-alerts.md` — 日志脱敏、结构化输出、通知与更新检测标杆
