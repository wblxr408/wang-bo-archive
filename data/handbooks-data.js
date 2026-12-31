/**
 * ============================================================================
 * 1) SEVEN-SYSTEM AI-NATIVE STACK DEEP SHOWCASE DATA
 *    ADRS · AWR · ATR · ContextRail · Context Bridge · Skill-Lab V11 · AgentMonitor
 * 2) SIX ORIGINAL ENGINEERING HANDBOOKS — PUBLIC TOC & OVERVIEW SHOWCASE
 *    Agent · Java后端 · AI · 算子开发 · Hot100 · FDE
 *    (Editorial overview & structured chapter TOC preview.)
 * ============================================================================
 */

export const SEVEN_STACK_SPECS = [
  {
    id: 'agent-workspace-runtime',
    short: 'AWR',
    layer: '01 // PARALLEL WORKSPACE OS',
    deckTag: '01 // RUST+FSP',
    dashed: true,
    pillars: ['security', 'perf'],
    badges: { zh: ['◆ IFC+CoW', '⚡ 13宿主'], en: ['◆ IFC+CoW', '⚡ 13 Hosts'] },
    cindyBadge: { zh: '对标 Cindy · 更底层的系统级并行隔离', en: 'OS-Level Multi-Harness Runtime' },
    zh: {
      name: 'Agent Workspace Runtime (AWR)',
      punch: '多个 Coding Agent 并发改同一代码库？零拷贝写时复制 + IFC 污点隔离，互不踩踏、原子合入。',
      lead: '位于多智能体编排与操作系统之间的模型无关控制层：抛弃缓慢的全量 Git 克隆，在文件系统层用 Rust + WinFsp Copy-on-Write 为每个 Agent 秒级派生隔离写入视图，配合 ContextVault 信息流控制与原子变更束提审，把“并发盲改”升级为可验证的系统级协作。',
      pipeline: [
        { step: '01', name: '13-Host MCP 接管', detail: 'Codex / Claude / Agnes / Orca 统一安全合并写入' },
        { step: '02', name: '写租约与 IFC 污点', detail: 'ContextVault 跨边界自动隔离 + 受限域管道会话' },
        { step: '03', name: 'Rust 执行代理', detail: '非管理员受限令牌 + Windows Job Object 强约束' },
        { step: '04', name: 'WinFsp CoW 虚拟盘', detail: '只读共享底层基线 · 写入落独立增量覆盖层' },
        { step: '05', name: '原子 Bundle 合并', detail: '依赖校验 → 冲突拦截 → 可回滚安全提交' }
      ],
      stats: [
        ['13 类', '跨宿主 MCP 配置矩阵'],
        ['E1–E5', 'WinFsp 原生本机实验'],
        ['CoW', '零全量拷贝写隔离'],
        ['IFC', 'ContextVault 污点自动隔离']
      ],
      before: '多 Agent 直写同一目录互相踩爆编译产物与 Git 索引；为每个 Agent 克隆数 GB 仓库慢且吃爆磁盘，且跨工作区敏感上下文裸奔。',
      after: '共享代码、隔离写入、验证依赖、按需复制、安全合并——文件系统级增量隔离叠加受限域管道会话与 IFC 污点闸门。',
      capabilities: [
        '文件写入租约（Write Leases）与确定性冲突检测，防止并行覆盖',
        'ContextVault 信息流控制（IFC）：敏感上下文自动污点标记与隔离交接',
        'Rust 原生执行代理 + Windows 受限令牌 + Job Object 进程树回收',
        '13 类宿主 MCP 目录安全合并写入器与统一 aw mcp 控制入口'
      ]
    },
    en: {
      name: 'Agent Workspace Runtime (AWR)',
      punch: 'Concurrent coding agents on one repo without collisions: Rust + WinFsp CoW overlays & ContextVault IFC.',
      lead: 'An OS-adjacent coordination layer between multi-agent harnesses and the host filesystem: spawns copy-on-write virtual workspaces in milliseconds, enforces write leases and IFC taint boundaries, and merges verified atomic bundles.',
      pipeline: [
        { step: '01', name: '13-Host MCP', detail: 'Unified safe merge writer for Codex, Claude, Agnes & Orca' },
        { step: '02', name: 'Leases & IFC', detail: 'ContextVault taint quarantine & restricted pipe sessions' },
        { step: '03', name: 'Rust Exec Agent', detail: 'Restricted Windows token + Job Object containment' },
        { step: '04', name: 'WinFsp CoW FS', detail: 'Zero-clone shared reads + isolated write overlay' },
        { step: '05', name: 'Atomic Merge', detail: 'Dependency verification & rollback-safe bundle commit' }
      ],
      stats: [
        ['13 Hosts', 'MCP Catalog & Safe Writer'],
        ['E1–E5', 'Native WinFsp Validation'],
        ['CoW', 'Zero-Clone Write Isolation'],
        ['IFC', 'Auto Taint Quarantine']
      ],
      before: 'Parallel coding agents corrupt shared Git state and build caches, while full multi-GB clones burn disk and leak cross-workspace secrets.',
      after: 'Share reads, isolate writes, verify dependencies, copy-on-write, merge safely — enforced by Rust, WinFsp, and ContextVault IFC.',
      capabilities: [
        'Deterministic file write leases eliminating silent concurrent clobbers',
        'ContextVault IFC auto-quarantine and structured cross-boundary handoffs',
        'Native Windows restricted tokens, Job Objects, and WinFsp E1–E5 validation',
        'Unified 13-host MCP catalog & aw mcp control CLI'
      ]
    }
  },
  {
    id: 'adrs',
    short: 'ADRS',
    layer: '02 // AUTONOMOUS RESEARCH ENGINE',
    deckTag: '02 // 219C',
    dashed: false,
    pillars: ['cost', 'security', 'perf'],
    badges: { zh: ['¥ 三级预算', '◆ MCP代理'], en: ['¥ 3-Tier Cap', '◆ PolicyProxy'] },
    cindyBadge: { zh: '旗舰公开仓 · 上千候选网址 / 240+ 页深潜实测', en: 'Flagship · 1,000+ URL Discovery / 240p Deep Read' },
    zh: {
      name: 'Agentic Deep Research System (ADRS)',
      punch: '一次发现上千网址、分批精读 240+ 页原文——硬预算防跑飞，250/250 事实审计拒绝幻觉引用。',
      lead: '面向高校与科研实验室的自主深度研究平台（219+ commits）。用 Planner 动态生成可恢复 DAG 替代脆性 ReAct 循环，融合全网深潜、注册域多样性限流、McpPolicyProxy 纵深防线与三级硬预算监督器，交付带可核验来源与图表的长篇图文报告。',
      pipeline: [
        { step: '01', name: '动态 Planner DAG', detail: '拆解子议题 · 持久化 Checkpoint 支持断点续跑' },
        { step: '02', name: '全网深潜取证', detail: '千级候选 URL 发现 · 按注册域限页 · 分批精读数百页' },
        { step: '03', name: 'McpPolicyProxy', detail: '工具白名单 + 参数校验 + 敏感脱敏纵深网关' },
        { step: '04', name: '三级硬预算监督', detail: 'Token / USD / 步数触顶自动收敛，绝不死循环烧钱' },
        { step: '05', name: '250/250 事实终审', detail: '区分已读来源与实际引用分布 · 多格式导出' }
      ],
      stats: [
        ['219+', '持续演化核验提交'],
        ['240+ 页', '同题全网深潜实测规模'],
        ['250/250', '事实引用核验闭环'],
        ['3-Tier', 'Token / USD / 步数硬上限']
      ],
      before: '普通 Research Agent 走无边界 ReAct 死循环：网页卡死或噪声翻倍就烧空额度、进程崩溃进度全丢、引用链接张冠李戴。',
      after: 'Crash-Safe 状态机 + 全网域名多样性控制 + 职责/原文包去重装配 + 原生 usage 账本与终审引用核验。',
      capabilities: [
        '2026-12-28 升级「全网深潜」：支持单次检索上千候选 URL、按注册域限页、分批阅读数百页原文',
        '研究进度与交付稿显式分离「已读来源分布」与「实际引用分布」，防虚报来源',
        '新任务章节采用职责/原文包替代前章全文堆叠，同步接入原生 usage 与缓存报价账本',
        '自部署 Linux 单入口 + 可选 SearXNG + 自愿开启的报告格式偏好学习'
      ]
    },
    en: {
      name: 'Agentic Deep Research System (ADRS)',
      punch: 'Discover 1,000+ URLs & read 240+ pages in batches — crash-safe DAG, hard budgets & 250/250 citation audit.',
      lead: 'An autonomous deep-research platform (219+ commits) replacing fragile ReAct loops with checkpointed LangGraph DAGs, domain-diverse web deep-dives, McpPolicyProxy defense-in-depth, and supervisor-enforced cost ceilings.',
      pipeline: [
        { step: '01', name: 'Dynamic DAG', detail: 'Checkpointed task decomposition with crash recovery' },
        { step: '02', name: 'Wide Deep Read', detail: '1,000+ candidate URLs, domain-capped batch reading' },
        { step: '03', name: 'McpPolicyProxy', detail: 'Allowlist, argument validation & PII redaction gate' },
        { step: '04', name: '3-Tier Budget Cap', detail: 'Hard Token / USD / step supervisor forcing synthesis' },
        { step: '05', name: '250/250 Audit', detail: 'Separates read coverage from grounded citation proof' }
      ],
      stats: [
        ['219+', 'Verified Commits'],
        ['240+ pp', 'Measured Deep-Read Scale'],
        ['250/250', 'Citation Grounding Audit'],
        ['3-Tier', 'Hard Budget Supervisor']
      ],
      before: 'Unbounded ReAct scripts loop endlessly on noisy pages, lose state on crashes, and fabricate unvisited references.',
      after: 'Crash-safe LangGraph DAG + domain-diverse crawling + McpPolicyProxy + deterministic citation audit.',
      capabilities: [
        'Wide-web deep dives spanning 1,000+ candidate URLs and 240+ read pages with per-domain caps',
        'Explicit separation of read-source distribution vs actual cited-source distribution',
        'Responsibility/verbatim packets instead of unbounded full-chapter context accumulation',
        'Self-hosted Linux entry with optional SearXNG & native usage/cache cost receipts'
      ]
    }
  },
  {
    id: 'agent-monitor',
    short: 'MONITOR',
    layer: '03 // SYSTEM AGENT EDR',
    deckTag: '03 // 18 CTRL',
    dashed: true,
    pillars: ['security', 'evolution', 'perf'],
    badges: { zh: ['◆ 18项基线', '∞ 事故转金标'], en: ['◆ 18 Controls', '∞ Gold Eval'] },
    cindyBadge: { zh: '零外部依赖 Node 22 + SQLite WAL · 实时阻断大屏', en: 'Zero-Dep Agent EDR · A2ABreak v2.0 18 Controls' },
    zh: {
      name: 'AgentMonitor · 系统级 Agent EDR 指挥中心',
      punch: 'Agent 接入 Shell 后不能靠日志事后叹气——零依赖 EDR 实时阻断，事故一键冻结成回归金标。',
      lead: '把终端安全检测与响应（EDR）引入单机编码 Agent 与多 Agent A2A 集群：基于零第三方重依赖的 Node 22 + SQLite WAL，实现 A2ABreak v2.0 全量 18 项控制确定性阻断、WORM 防篡改哈希链、四级联合止损与 Incident-to-Eval 免疫闭环。',
      pipeline: [
        { step: '01', name: '透明代理截获', detail: 'OpenAI / Anthropic API + MCP + A2A 全阶段遥测' },
        { step: '02', name: '18 项基线阻断', detail: 'A2ABreak v2.0 --mode enforce 确定性拦截' },
        { step: '03', name: 'WORM 因果链', detail: 'SQLite WAL 哈希防篡改 + 跨层爆炸半径溯源' },
        { step: '04', name: '四级联合止损', detail: '断流撤权 → 剪边挂起 → 记忆隔离 → 副作用善后' },
        { step: '05', name: 'Incident→Eval', detail: '一键冻结事故为 Agent-Mini-Lake 题包跑 3 轮回归' }
      ],
      stats: [
        ['18 项', 'A2ABreak v2.0 全映射'],
        ['4 级', '联合止损剧本闭环'],
        ['0 依赖', 'Node 22 + SQLite WAL'],
        ['3-Trial', '事故冻结离线回归评测']
      ],
      before: '只靠 System Prompt 劝阻越权、出事后翻散乱终端日志根本无法定责，更无法防止模型升级后同一事故再次复发。',
      after: '运行期确定性在线阻断 + WORM 不可篡改因果图 + 把每一次线上惊险编译为永久回归测试用例。',
      capabilities: [
        'A2ABreak v2.0 全部 18 项控制映射，支持观察模式与 --mode enforce 强阻断模式',
        'WORM 哈希链 verify 防篡改校验与跨层因果时间线 / 爆炸半径归因 trace',
        '四级联防处置剧本 contain：断流撤权、剪边挂起、记忆污点隔离与副作用善后',
        '配套 6 类攻防演练实时 SSE 指挥大屏与 Agent-Mini-Lake 离线金标回归流水线'
      ]
    },
    en: {
      name: 'AgentMonitor · System-Level Agent EDR',
      punch: 'Post-hoc logs cannot stop runaway shell agents — deterministic online blocking & Incident-to-Eval immunity.',
      lead: 'Zero-dependency Node 22 + SQLite WAL behavioral EDR for MCP coding agents and A2A clusters: enforces all 18 A2ABreak v2.0 controls, records WORM hash-chained causal traces, runs 4-stage containment, and compiles incidents into permanent eval packs.',
      pipeline: [
        { step: '01', name: 'Transparent Tap', detail: 'Captures LLM API, MCP tool & A2A delegation traffic' },
        { step: '02', name: '18-Control Gate', detail: 'A2ABreak v2.0 deterministic --mode enforce blocking' },
        { step: '03', name: 'WORM Provenance', detail: 'Tamper-evident SQLite WAL hash chain & blast radius' },
        { step: '04', name: '4-Stage Contain', detail: 'Revoke → prune/pause → memory quarantine → cleanup' },
        { step: '05', name: 'Incident→Eval', detail: 'Freeze live incidents into 3-trial gold regression packs' }
      ],
      stats: [
        ['18', 'A2ABreak v2.0 Controls'],
        ['4-Stage', 'Joint Containment Playbook'],
        ['0 Deps', 'Node 22 + SQLite WAL'],
        ['3-Trial', 'Frozen Replay Regression']
      ],
      before: 'Prompt-only guardrails fail against indirect injection, scattered logs hide blast radius, and resolved bugs regress silently.',
      after: 'Deterministic runtime enforcement + WORM causal ledger + automatic incident-to-regression immunity.',
      capabilities: [
        'Full A2ABreak v2.0 18-control mapping with deterministic --mode enforce blocking',
        'WORM hash-chain integrity verification & cross-layer causal blast-radius attribution',
        '4-stage joint containment: revoke, prune/pause, memory quarantine, side-effect cleanup',
        'Real-time SSE command dashboard with 6 built-in attack/defense drill scenarios'
      ]
    }
  },
  {
    id: 'skill-lab',
    short: 'SKILL-LAB',
    layer: '04 // L0–L5 SKILL ADMISSION LAB',
    deckTag: '04 // V11 GATE',
    dashed: true,
    pillars: ['evolution', 'security', 'cost'],
    badges: { zh: ['∞ V11飞轮', '◆ L0-L5', '¥ 零额度'], en: ['∞ Flywheel', '◆ L0-L5', '¥ Rescore'] },
    cindyBadge: { zh: '非补偿五层准入门禁 · 零 Token 离线策略重评', en: 'Non-Compensatory L0–L5 Gate · Zero-Token Rescore' },
    zh: {
      name: 'Skill-Lab · SkillScope V11 技能准入与回归实验室',
      punch: '让 AI 技能像生产微服务一样过门禁——L0–L5 非补偿验收，调策略 --rescore 零额度秒级回归。',
      lead: '面向 AI Agent Skills 的本地化全链路准入与漂移监测平台（V9 → V11）：打通 L0 静态安全扫描、L1 路由碰撞、V9 BranchGuard 护栏留存审计、L3/L4 pass^k 统计功效与 V11 六模式实时多模型矩阵，杜绝脆弱 Skill 与隐蔽越权混入生产。',
      pipeline: [
        { step: '01', name: 'L0 静态安全', detail: 'SEC-01..10 越权检测 · 输出标准 SARIF 2.1.0' },
        { step: '02', name: 'L1 路由碰撞', detail: '多 Skill 触发冲突与意图遮蔽审计' },
        { step: '03', name: 'L2 BranchGuard', detail: '7 类低频安全/回退分支 + 三态参考文件留存核验' },
        { step: '04', name: 'L3/L4 pass^k', detail: '统计功效 q · 拒绝偶发蒙对的虚高 pass@k' },
        { step: '05', name: 'V11 实时飞轮', detail: '6 模式 SSE + Harbor 沙箱 + --rescore 零额度重评' }
      ],
      stats: [
        ['L0–L5', '非补偿五层准入门禁'],
        ['7 类', 'BranchGuard 护栏分支审计'],
        ['87 题', 'SkillsBench + Harbor 适配'],
        ['0 Token', '--rescore 离线策略重评']
      ],
      before: 'Skill 越积越多却无准入门禁：压缩提示词悄悄删掉安全回退分支，模型升级后触发率静默雪崩，每次调打分规则都要重烧昂贵 API 额度。',
      after: '非补偿门禁一票否决安全/护栏缺口 + pass^k 严控稳定性 + 轨迹落盘支持零额度离线策略回放与纵向漂移曲线。',
      capabilities: [
        'V10 非补偿五层门禁（L0–L5）：任一底线层失败直接 block/hold，不可靠高分项抵消',
        'V9 BranchGuard 独立审计 7 类低频安全与回退条件分支，防止提示词压缩丢失护栏',
        'V11 六模式 HTTP+SSE 实时飞轮：admission / benchmark / matrix / redteam / routing / telemetry',
        'Windows Job Object 盲测沙箱、HMAC 验收回执与 Run A vs Run B 逐题 Diff 对比'
      ]
    },
    en: {
      name: 'Skill-Lab · SkillScope V11 Admission & Drift Lab',
      punch: 'Gate AI skills like production microservices — non-compensatory L0–L5 checks & zero-token --rescore.',
      lead: 'Local-first admission and regression lab for Agent Skills (V9–V11): combines SARIF static security, routing collision audits, BranchGuard guard retention, pass^k reliability, SkillsBench 87 + Harbor sandboxes, and longitudinal drift curves.',
      pipeline: [
        { step: '01', name: 'L0 SARIF Scan', detail: 'SEC-01..10 static security checks outputting SARIF 2.1.0' },
        { step: '02', name: 'L1 Routing Audit', detail: 'Detects trigger collisions across skill bundles' },
        { step: '03', name: 'L2 BranchGuard', detail: 'Audits 7 critical low-frequency guard classes' },
        { step: '04', name: 'L3/L4 pass^k', detail: 'Consistent reliability & statistical power q' },
        { step: '05', name: 'V11 Live SSE', detail: '6 modes, Harbor sandbox & zero-cost --rescore' }
      ],
      stats: [
        ['L0–L5', 'Non-Compensatory Gate'],
        ['7 Classes', 'BranchGuard Protection'],
        ['87 Tasks', 'SkillsBench + Harbor'],
        ['0 Token', 'Offline --rescore Replay']
      ],
      before: 'Skill libraries rot across model upgrades, prompt compression drops safety fallbacks, and rubric tweaks burn fresh API quota.',
      after: 'Non-compensatory gating + BranchGuard + pass^k reliability + zero-quota offline policy replay.',
      capabilities: [
        'Non-compensatory L0–L5 gate where security or guard failures immediately block promotion',
        'V9 BranchGuard auditing 7 low-frequency guard classes and 3-state reference file evidence',
        'V11 6-mode live HTTP+SSE flywheel with multi-provider matrix & longitudinal drift tracking',
        'Local Windows Job Object blind sandbox, HMAC receipts & Run A vs Run B diff view'
      ]
    }
  },
  {
    id: 'context-rail',
    short: 'CTX RAIL',
    layer: '05 // MINIMAL CONTEXT ENGINE',
    deckTag: '05 // 21C',
    dashed: false,
    pillars: ['perf', 'cost'],
    badges: { zh: ['⚡ 最小重建', '¥ 遗漏透明'], en: ['⚡ Min Rebuild', '¥ Omission Log'] },
    cindyBadge: { zh: '分层简报 brief/explain · 工作现场无损恢复', en: 'Layered Briefs · Workscene Recovery' },
    zh: {
      name: 'ContextRail · 上下文最小重建与现场恢复台',
      punch: '告别 200K 上下文垃圾桶——按 Token 余量分层装配必选约束，每条遗漏都给可追溯解释。',
      lead: '面向长周期 AI 工程会话的上下文最小重建引擎（21 commits）：对原生工具事件去重脱敏，精确投影 Workscene 工作现场与在途动作，先保硬约束与字面出处、再按余量装配正文并显式记录遗漏，彻底遏制长会话漂移与 Token 浪费。',
      pipeline: [
        { step: '01', name: '事件去重脱敏', detail: '原生工具/会话事件身份归一化 + 敏感字段剥离' },
        { step: '02', name: 'Workscene 投影', detail: '持续追踪任务漂移、文件历史、交付物与在途动作' },
        { step: '03', name: '分层简报装配', detail: 'brief/explain 先覆必选约束，再按预算动态装正文' },
        { step: '04', name: '逐来源遗漏账本', detail: '显式说明省了什么、为什么省，拒绝静默截断' },
        { step: '05', name: '只读恢复与回执', detail: 'recover 只读勘察 · resume-accept 按版本回执续接' }
      ],
      stats: [
        ['21', '持续迭代核验提交'],
        ['brief', '分层预算装配 + 解释'],
        ['100%', '字面出处锚点可回读'],
        ['0 幻觉', '只读勘察 + 显式遗漏日志']
      ],
      before: '长会话靠粗糙摘要压缩：关键约束被一句话抹掉、静默丢文件从不提醒、跨会话接手后重复读代码浪费数万 Token。',
      after: '分层必选约束优先 + 字面证据摘要 + Workscene 在途现场恢复 + 无模型调用的显式成本计量。',
      capabilities: [
        '分层简报 brief/explain：优先锁定必选约束与原文锚点，余量动态装配并输出逐来源遗漏清单',
        'Workscene 工作现场恢复（E02/E03/B08）：精确追踪任务变化、文件历史与未完成动作',
        '只读 recover 勘察与基于精确 ID/版本回执的 resume-offer / resume-accept 交接推进',
        '共享本地 Maple Ridge 审阅面板与 Agnes Harness ContextRail MCP 插件双向联动'
      ]
    },
    en: {
      name: 'ContextRail · Minimal Context Reconstruction',
      punch: 'Stop stuffing 200K context dumps — assemble mandatory constraints first with explicit omission logs.',
      lead: 'Minimal context reconstruction runtime (21 commits): deduplicates and redacts native tool events, projects live workscenes, and builds budget-aware layered briefs grounded in verbatim provenance.',
      pipeline: [
        { step: '01', name: 'Redacted Ingest', detail: 'Event identity dedup & sensitive payload redaction' },
        { step: '02', name: 'Workscene State', detail: 'Tracks task drift, file history & in-flight actions' },
        { step: '03', name: 'Layered Brief', detail: 'brief/explain fills mandatory rules before body' },
        { step: '04', name: 'Omission Ledger', detail: 'Per-source omission logs instead of silent truncation' },
        { step: '05', name: 'Receipt Resume', detail: 'Read-only recover & versioned resume-accept' }
      ],
      stats: [
        ['21', 'Verified Commits'],
        ['brief', 'Layered Budget Assembly'],
        ['100%', 'Verbatim Citation Anchors'],
        ['0 Silent', 'Explicit Omission Logs']
      ],
      before: 'Lossy auto-summaries silently erase hard user constraints and waste tokens re-reading files every session.',
      after: 'Budget-aware layered briefs + verbatim grounding + explicit per-source omission logs + live workscene recovery.',
      capabilities: [
        'Layered brief/explain preserving mandatory constraints and verbatim citations',
        'Workscene recovery tracking live file history, deliverables & in-flight steps',
        'Read-only recover + receipt-verified resume-offer / resume-accept handoffs',
        'Integrated local review UI and Agnes Harness ContextRail MCP plugin'
      ]
    }
  },
  {
    id: 'context-bridge',
    short: 'BRIDGE',
    layer: '06 // CROSS-HOST MEMORY BUS',
    deckTag: '06 // 87 E2E',
    dashed: false,
    pillars: ['evolution', 'perf'],
    badges: { zh: ['∞ 87项E2E', '⚡ 混合召回'], en: ['∞ 87 E2E', '⚡ Hybrid Recall'] },
    cindyBadge: { zh: 'Markdown 单一真相源 · Codex & Claude 双端共享', en: 'Markdown Source of Truth · 87 E2E Verified' },
    zh: {
      name: 'Context Bridge · Otari 跨宿主记忆与检查点治理',
      punch: 'Codex 与 Claude Code 共用同一颗大脑——Markdown 为唯一真相，87 项 E2E 守住记忆生命周期。',
      lead: '架设在 Basic Memory 之上的跨宿主长期记忆与检查点治理底座：以可读 Markdown 笔记为权威真相源（SQLite/向量均可随时重建），融合字词 BM25 + 多语向量重排检索、知识准入闸门防投毒与 Checkpoint 摘要→隔离→恢复→到期删除全生命周期闭环。',
      pipeline: [
        { step: '01', name: '双端原生 Hook', detail: 'Codex / Claude Code 30 秒 Hook + 共享 MCP 桥' },
        { step: '02', name: '权威 Markdown 库', detail: '人类可直接审计编辑 · 派生索引随时无损重建' },
        { step: '03', name: '混合语义召回', detail: 'BM25 + 多语向量 + 重排 + 作用域强制隔离' },
        { step: '04', name: '知识准入治理', detail: '冲突进 disputed · 拒绝无证据推测污染当前视图' },
        { step: '05', name: 'Checkpoint 生命周期', detail: '历史摘要 → 退出当前上下文 → 隔离恢复 → TTL 清理' }
      ],
      stats: [
        ['87 项', '端到端功能回归通过'],
        ['双宿主', 'Codex + Claude 共享库'],
        ['100%', 'Markdown 权威可重建'],
        ['TTL', '检查点隔离/恢复/墓碑']
      ],
      before: '不同 AI 工具各自为政、记忆越攒越脏：过时快照与一次性指令污染当前结论，且黑盒向量库无法核验真伪与修改历史。',
      after: 'Markdown 权威真相源 + 生命周期准入闸门 + 精确 Checkpoint 恢复与墓碑追踪，跨宿主无缝交接不失忆。',
      capabilities: [
        '87 项端到端回归验收通过：覆盖双端 MCP、30 秒 Hook、Checkpoint 恢复与真实 TTL 清理',
        '字词 BM25 + 多语向量 + 重排 + 有限关系扩展，所有召回必带可回读原文出处与作用域标注',
        '知识准入与冲突隔离：相同事实键不同值先入 disputed，不按“最后写入”草率覆盖真相',
        'Otari 记忆研究台：支持有出处的 memory_reflect 反思回答、调用账本与中断恢复'
      ]
    },
    en: {
      name: 'Context Bridge · Otari Cross-Host Memory Bus',
      punch: 'One shared brain for Codex & Claude Code — Markdown source of truth, 87 E2E lifecycle tests.',
      lead: 'Cross-host memory and handoff infrastructure over Basic Memory: authoritative Markdown vault with rebuildable SQLite/vector caches, hybrid BM25 + multilingual recall, admission gating, and full checkpoint summarize/isolate/restore/TTL lifecycle.',
      pipeline: [
        { step: '01', name: 'Dual-Host Hooks', detail: 'Codex & Claude Code 30s hooks + shared MCP bridge' },
        { step: '02', name: 'Markdown Truth', detail: 'Human-auditable files · rebuildable derived indexes' },
        { step: '03', name: 'Hybrid Recall', detail: 'BM25 + multilingual embeddings + scope enforcement' },
        { step: '04', name: 'Admission Gate', detail: 'Conflicting facts routed to disputed, never overwritten' },
        { step: '05', name: 'Checkpoint TTL', detail: 'Summarize → isolate → restore → tombstone expiry' }
      ],
      stats: [
        ['87', 'Passing E2E Regressions'],
        ['2 Hosts', 'Codex + Claude Shared'],
        ['100%', 'Rebuildable From MD'],
        ['TTL', 'Isolate / Restore / Tombstone']
      ],
      before: 'Siloed AI tools forget decisions across sessions while opaque vector databases accumulate stale, conflicting instructions.',
      after: 'Human-auditable Markdown truth + admission governance + verified checkpoint lifecycle across Codex & Claude Code.',
      capabilities: [
        '87 E2E regressions verified across dual-host MCP, 30s hooks, restore & real TTL expiry',
        'Hybrid BM25 + multilingual semantic recall with verbatim citations & strict scope bounds',
        'Dispute-first fact history preventing unverified assumptions from overwriting durable decisions',
        'Otari research desk with grounded memory_reflect synthesis & call ledgers'
      ]
    }
  },
  {
    id: 'atr',
    short: 'ATR',
    layer: '07 // ADAPTIVE TOOL SANDBOX',
    deckTag: '07 // DOCKER',
    dashed: false,
    pillars: ['cost', 'security'],
    badges: { zh: ['¥ 零镜像复用', '◆ 非root沙箱'], en: ['¥ Zero-Mirror', '◆ No-Net Box'] },
    cindyBadge: { zh: '宿主独立验收门控 · 拒绝 Agent 自证准入', en: 'Host-Independent Acceptance · No-Net Docker' },
    zh: {
      name: 'ATR · Agent Adaptive Tool Runtime (v0.3.1)',
      punch: '沉淀过的好工具直接复用，高危脚本关进禁网非 root 沙箱——验收规则由宿主掌控，绝不许 Agent 自证清白。',
      lead: '单用户本地部署的 Agent 工具运行时：零镜像原生接入 Codex 与 Claude Code，通过 FTS5 不可变工具版本库按需复用受信工具，用非 root 无网络只读根 Docker 隔离执行，并坚持“宿主独立验收 + 7 日真实 Token 遥测”的诚实工程纪律。',
      pipeline: [
        { step: '01', name: '零镜像原生接入', detail: 'atr-native install-clients 备份配置直连双端' },
        { step: '02', name: 'FTS5 不可变库', detail: 'Candidate → Review → 固定依赖版本化注册表' },
        { step: '03', name: '细粒度任务凭证', detail: '路径/参数/读写分离授权 + 调用前全局预算预留' },
        { step: '04', name: '强隔离执行面', detail: '非 root Docker · 禁网 · 只读根 · CPU/RAM/PID 限额' },
        { step: '05', name: '宿主独立验收', detail: '宿主用例核验 · 输出强制标 untrusted + 7 日遥测' }
      ],
      stats: [
        ['v0.3.1', '零镜像原生客户端接入'],
        ['No-Net', '非 root 只读根 Docker'],
        ['FTS5', '不可变版本化工具库'],
        ['7-Day', '真实 Token & 命中率观测']
      ],
      before: '每次让 Agent 临时写一次性脚本直接跑在宿主机上：既重复消耗大量 Token，又裸露宿主网络与文件权限，还靠 Agent 自己说“测试通过”。',
      after: '受信工具版本化沉淀复用 + 不可信输出统一打标 + 宿主独立验收门控 + 调用前预留与真实账单去重结算。',
      capabilities: [
        '零镜像原生安装并自动备份 Codex / Claude Code 配置，Hook 仅在匹配受信工具时按需提示',
        '具体授权粒度：固定程序版本、输入参数与业务键，文件读取与创建/修改/删除分别授权',
        '宿主独立验收：仅宿主定义的程序案例与文件规则可授予准入，严禁 Agent 自拟 checks 放行',
        '7 日真实用量观测与调用前费用预留/真实账单结算，严谨区分可测数值与因果宣称'
      ]
    },
    en: {
      name: 'ATR · Agent Adaptive Tool Runtime (v0.3.1)',
      punch: 'Reuse proven tools natively, sandbox untrusted runs in no-net non-root Docker, and reject self-certified checks.',
      lead: 'Local-first tool runtime for Codex & Claude Code: zero-mirror native hooks, FTS5 immutable versioned tool registry, fine-grained path/budget vouchers, non-root networkless Docker isolation, and host-independent acceptance gates.',
      pipeline: [
        { step: '01', name: 'Zero-Mirror Hook', detail: 'Native install for Codex & Claude with config backup' },
        { step: '02', name: 'FTS5 Registry', detail: 'Candidate → Review → immutable pinned tool versions' },
        { step: '03', name: 'Scoped Vouchers', detail: 'Read/write-split path auth + pre-call budget reserve' },
        { step: '04', name: 'No-Net Docker', detail: 'Non-root, read-only rootfs, CPU/RAM/PID/timeout caps' },
        { step: '05', name: 'Host Acceptance', detail: 'Host-owned checks + untrusted output tagging + 7d logs' }
      ],
      stats: [
        ['v0.3.1', 'Zero-Mirror Native Clients'],
        ['No-Net', 'Non-Root Read-Only Docker'],
        ['FTS5', 'Immutable Tool Registry'],
        ['7-Day', 'Real Token Telemetry']
      ],
      before: 'Agents rewrite ad-hoc scripts directly on the host with full network/disk exposure and self-certify their own checks.',
      after: 'Immutable tool reuse + no-net non-root sandboxing + host-independent acceptance + pre-call budget settlement.',
      capabilities: [
        'Zero-mirror native integration into Codex & Claude Code with automatic config backups',
        'Fine-grained authorization splitting read vs create/modify/delete permissions per path',
        'Host-owned independent acceptance checks blocking agent self-certification',
        '7-day real token, hit-rate, failure & latency telemetry with disciplined causal boundaries'
      ]
    }
  }
];

/**
 * ============================================================================
 * SIX ORIGINAL FIELD HANDBOOKS — EDITORIAL OVERVIEW & CHAPTER TOC SHOWCASE
 * 呈现标题、核心主张、内容概要与精炼章节目录大纲；
 * 后续可直接在此文件内微调每本手册的精确书名与目录章节。
 * ============================================================================
 */
export const FIELD_HANDBOOKS = [
  {
    id: 'hb-agent',
    vol: 'VOL. 01',
    code: 'AGENT SYSTEMS',
    accent: 'AGENT',
    chaptersCount: 7,
    updated: '2026-12',
    relatedRepo: 'adrs',
    zh: {
      title: 'AI Agent 生产级架构与 Harness 工程手册',
      tagline: '告别玩具 Demo：从状态机、上下文工程到运行期安全止损的完整方法论。',
      overview: '提炼自 ADRS（219c）、AWR、ATR、ContextRail、Skill-Lab V11 与 AgentMonitor 七套自研系统的实战沉淀，把 Agent 从“会调用工具的对话机器人”拆解为可恢复、可隔离、可评测、可审计的确定性工程体系。',
      tags: ['LangGraph DAG', 'Context Engineering', 'MCP / A2A 安全', 'L0–L5 评测门禁'],
      toc: [
        ['CH.01', '范式定界：什么时候该用 Workflow，什么时候才真正需要自治 Agent？'],
        ['CH.02', '编排内核：从脆弱 ReAct 循环到 Crash-Safe DAG、租约与断点续跑'],
        ['CH.03', '上下文工程：分层简报、最小重建、遗漏透明与跨宿主记忆防投毒'],
        ['CH.04', '工具与工作区：MCP 策略代理、非 root 沙箱、CoW 并行写隔离与 IFC'],
        ['CH.05', '成本与延迟：三级硬预算监督器、前缀缓存账本与分级模型路由'],
        ['CH.06', '评估与准入：为什么用 pass^k 替代 pass@k、BranchGuard 与零额度重评'],
        ['CH.07', '运行期安全（EDR）：A2ABreak 18 项控制、WORM 溯源与事故转金标飞轮']
      ],
      takeaway: '全书围绕「性能 · 安全 · 成本 · 自进化」四维主轴展开，拒绝泛泛而谈框架 API，聚焦真实上线必踩的系统级边界与反例。'
    },
    en: {
      title: 'Production AI Agent & Harness Engineering Handbook',
      tagline: 'Beyond toy loops: deterministic state machines, context engineering, admission gates & runtime EDR.',
      overview: 'Distilled from seven original agent runtimes (ADRS, AWR, ATR, ContextRail, Context Bridge, Skill-Lab V11, AgentMonitor) — breaking down how to make autonomous agents resumable, isolated, measurable, and containable.',
      tags: ['LangGraph DAG', 'Context Engineering', 'MCP/A2A Security', 'L0–L5 Evals'],
      toc: [
        ['CH.01', 'Workflow vs Autonomous Agent: Drawing Deterministic Boundaries'],
        ['CH.02', 'Orchestration Core: From Fragile ReAct Loops to Crash-Safe DAGs'],
        ['CH.03', 'Context Engineering: Layered Briefs, Omission Logs & Poison-Proof Memory'],
        ['CH.04', 'Tools & Workspaces: MCP Policy Proxies, Sandboxes & CoW + IFC Isolation'],
        ['CH.05', 'Cost & Latency: 3-Tier Budget Caps, Prefix Cache Ledgers & Model Routing'],
        ['CH.06', 'Admission & Drift: pass^k Reliability, BranchGuard & Zero-Quota Rescoring'],
        ['CH.07', 'Runtime EDR: A2ABreak 18 Controls, WORM Traces & Incident-to-Eval Loops']
      ],
      takeaway: 'Structured around Performance, Security, Cost, and Self-Evolution — focusing on production failure modes rather than wrapper tutorials.'
    }
  },
  {
    id: 'hb-java',
    vol: 'VOL. 02',
    code: 'JAVA BACKEND',
    accent: 'JAVA',
    chaptersCount: 7,
    updated: '2026-12',
    relatedRepo: 'harmony-expense',
    zh: {
      title: 'Java 后端底层机制、高并发与微服务实战手册',
      tagline: '不只背结论：从字节码、锁升级、InnoDB 页分裂一路打通到分布式订单链路。',
      overview: '面向校招与工程落地深度整理的 Java 后端体系原典，将 JVM 内存/GC、JUC 并发源码、MySQL/Redis 内核与 Spring Boot/Cloud/Dubbo 微服务治理串联成“可推演、可排障、可答深挖”的完整知识骨架。',
      tags: ['JVM & JUC 源码', 'MySQL MVCC/锁', 'Redis 高并发', '微服务治理'],
      toc: [
        ['CH.01', 'JVM 内存布局、类加载双亲委派破坏场景与 G1/ZGC 调优实录'],
        ['CH.02', '并发编程底层：JMM、volatile 屏障、AQS 队列、锁升级与线程池防雪崩'],
        ['CH.03', 'MySQL InnoDB 深潜：B+ 树页结构、MVCC ReadView、Next-Key Lock 与死锁日志'],
        ['CH.04', 'Redis 架构与高并发：IO 多路复用、CoW 持久化抖动、大热 Key 与缓存一致性'],
        ['CH.05', 'Spring 与微服务实战：Bean 生命周期、事务失效陷阱、Spring Cloud / Dubbo 治理'],
        ['CH.06', '消息队列与分布式事务：防丢/防重/顺序消费、TCC / 本地消息表 / 最终一致性'],
        ['CH.07', '生产排障手册：CPU 飙高、OOM Dump、慢 SQL 索引失效与链路压测定位']
      ],
      takeaway: '每章坚持“先追底层机制 → 再看生产事故反例 → 最后给面试深挖追问链”，打通八股背诵与真实系统设计之间的断层。'
    },
    en: {
      title: 'Java Backend Internals, Concurrency & Microservices Handbook',
      tagline: 'From JVM memory & AQS internals to InnoDB locks, Redis clusters, and distributed order pipelines.',
      overview: 'A mechanism-first Java backend monograph connecting JVM/JUC internals, MySQL/Redis storage engines, Spring Cloud/Dubbo microservices, and production incident triage.',
      tags: ['JVM & JUC', 'InnoDB MVCC', 'Redis Scale', 'Microservices'],
      toc: [
        ['CH.01', 'JVM Memory Layout, Classloading & G1/ZGC Latency Tuning'],
        ['CH.02', 'Concurrency Internals: JMM, AQS, Lock Escalation & ThreadPool Guards'],
        ['CH.03', 'MySQL InnoDB: B+Tree Pages, MVCC ReadView, Next-Key Locks & Deadlocks'],
        ['CH.04', 'Redis at Scale: Event Loop, CoW Persistence, Hot Keys & Cache Consistency'],
        ['CH.05', 'Spring & Microservices: Lifecycle, Tx Pitfalls & Service Governance'],
        ['CH.06', 'Messaging & Distributed Consistency: Idempotency, Ordering & Outbox'],
        ['CH.07', 'Production Triage: CPU Spikes, OOM Heaps & Slow-Query Root Cause']
      ],
      takeaway: 'Bridges interview fundamentals and real distributed backend architecture through concrete failure case studies.'
    }
  },
  {
    id: 'hb-ai',
    vol: 'VOL. 03',
    code: 'AI & LLM CORE',
    accent: 'AI / LLM',
    chaptersCount: 6,
    updated: '2026-12',
    relatedRepo: 'llm-career-map',
    zh: {
      title: 'AI 与大模型原理、推理加速与系统落地手册',
      tagline: '打通公式推导、显存算术强度与端云部署，把黑盒模型算成透明账本。',
      overview: '脱胎于 LLM Career Map（1,987 份资料体系）与 optiz-qwen / HomeMind 实战，覆盖从 Transformer 核心结构、后训练对齐（SFT/DPO/RLHF）、推理引擎显存与带宽瓶颈到企业级 RAG 与端侧 VLM 部署的全链路脉络。',
      tags: ['Transformer 数学', 'KV Cache / FlashAttn', 'RAG 混合召回', '微调与端侧部署'],
      toc: [
        ['CH.01', 'Transformer 核心机制：Attention Q/K/V、RoPE 位置编码、Norm 演进与 MoE 路由'],
        ['CH.02', '推理性能与显存账本：Prefill vs Decode、KV Cache、FlashAttention 与 PagedAttention'],
        ['CH.03', '模型压缩与高效部署：GQA/MLA、AWQ/FP8 量化、投机解码与端侧 VLM 实测'],
        ['CH.04', '后训练与对齐：SFT 数据配比、LoRA 低秩直觉、DPO / GRPO / RLHF 取舍'],
        ['CH.05', '企业级 RAG 攻坚：切块失真、BM25+向量混合检索、Rerank 与幻觉引用归因'],
        ['CH.06', 'AI 系统选型与评估：基准失真陷阱、端云协同路由与推理成本核算']
      ],
      takeaway: '既能手推注意力与 KV 显存公式，又能讲透工程落地时的延迟、显存、精度与单位成本四维权衡。'
    },
    en: {
      title: 'AI & LLM Foundations, Inference Acceleration & Systems Handbook',
      tagline: 'Turning black-box models into transparent math, memory ledgers, and edge-to-cloud architectures.',
      overview: 'Distilled from LLM Career Map (1,987 docs) and edge VLM engineering: spans Transformer mechanics, KV Cache/FlashAttention arithmetic intensity, quantization, post-training alignment, and enterprise RAG.',
      tags: ['Transformer Math', 'KV / FlashAttention', 'Hybrid RAG', 'Quant & Edge VLM'],
      toc: [
        ['CH.01', 'Transformer Anatomy: Attention, RoPE, Pre-Norm & MoE Routing'],
        ['CH.02', 'Inference Math: Prefill vs Decode, KV Cache, FlashAttention & Paging'],
        ['CH.03', 'Compression & Edge Serving: GQA/MLA, FP8/AWQ, Speculative Decoding'],
        ['CH.04', 'Post-Training Alignment: SFT Data Mix, LoRA, DPO, GRPO & RLHF'],
        ['CH.05', 'Hard Parts of RAG: Chunking, Hybrid Recall, Rerank & Grounding'],
        ['CH.06', 'AI Systems Economics: Evaluation Pitfalls & Edge-Cloud Routing']
      ],
      takeaway: 'Connects mathematical intuition directly to GPU/NPU memory bandwidth, latency, and serving cost.'
    }
  },
  {
    id: 'hb-kernel',
    vol: 'VOL. 04',
    code: 'KERNEL & CANN',
    accent: 'KERNEL',
    chaptersCount: 6,
    updated: '2026-12',
    relatedRepo: 'hicann-ops-blas',
    zh: {
      title: '异构算子开发与高性能计算实战手册（Ascend C / HPC）',
      tagline: '贴近硬件屋顶线：从 UB 32B 对齐、双缓冲流水到合入官方 BLAS 算子库。',
      overview: '基于向华为昇腾官方仓 hicann/ops-blas（950PR Csyr2）、cann-ops-competitions（Chpr）、cann-outreach 与华为 ICT 挑战赛（鲲鹏 HPCG / CdistGrad）的真实硬核开发经验，系统拆解异构 NPU/CPU 算子从数学公式到满载流水的工程方法。',
      tags: ['Ascend C / 950PR', 'Tiling & 双缓冲', '32B 访存对齐', 'HPCG / 精度对拍'],
      toc: [
        ['CH.01', '异构硬件模型：AI Core 计算单元、GM/UB 存储层级与 Roofline 屋顶线定位'],
        ['CH.02', 'Host Tiling 设计哲学：多核负载均衡、三角/压缩矩阵切分与非对齐尾块处理'],
        ['CH.03', '三级流水与双缓冲：CopyIn / Compute / CopyOut 掩盖搬运延迟与 UB 容量博弈'],
        ['CH.04', '复数与 BLAS 算子精讲：Csyr2 / Chpr / CdistGrad 共享分块与消除冗余广播'],
        ['CH.05', 'CPU/HPC 协同优化：鲲鹏 HPCG 行依赖复用、访存局部性与通信索引压缩'],
        ['CH.06', '工业级精度与性能验收：素数/奇偶维度边界测试、CPU 标杆对拍与 Profiler 火焰定位']
      ],
      takeaway: '源自真实合入上游社区的算子提交与竞赛调优日志，讲清“为什么按行均分会拖垮多核”和“怎样消除 Bank Conflict”。'
    },
    en: {
      title: 'Heterogeneous Kernel & HPC Engineering Handbook (Ascend C)',
      tagline: 'Pushing the hardware roofline: UB 32B alignment, double buffering & upstream BLAS kernels.',
      overview: 'Rooted in upstream Huawei hicann/ops-blas (Ascend 950PR Csyr2), aclblasChpr, and Kunpeng HPCG / CdistGrad optimization — documenting real kernel design from tiling math to hardware profiling.',
      tags: ['Ascend C / 950PR', 'Tiling & DoubleBuf', '32B Alignment', 'HPCG / Profiling'],
      toc: [
        ['CH.01', 'Heterogeneous Hardware: AI Core, GM/UB Hierarchy & Roofline Analysis'],
        ['CH.02', 'Host Tiling: Multi-Core Balance, Triangular Blocks & Non-Aligned Tails'],
        ['CH.03', 'Double-Buffered Pipelines: Masking GM→UB Latency Under UB Caps'],
        ['CH.04', 'Complex BLAS Deep Dive: Csyr2, Chpr & CdistGrad Shared Tiling'],
        ['CH.05', 'CPU/HPC Optimization: Kunpeng HPCG Row-Dependency Reuse'],
        ['CH.06', 'Industrial Verification: Prime-Size Edge Cases & Golden Precision Audits']
      ],
      takeaway: 'Grounded in real merged Ascend C operators and profiling traces rather than textbook toy kernels.'
    }
  },
  {
    id: 'hb-hot100',
    vol: 'VOL. 05',
    code: 'ALGORITHMS',
    accent: 'HOT 100',
    chaptersCount: 6,
    updated: '2026-12',
    relatedRepo: 'notes-and-papers-seu',
    zh: {
      title: '算法 Hot 100 题型母版与高频变形拆解手册',
      tagline: '拒绝死记硬背 100 道孤立题：提炼 18 个核心解题母版，一眼识破面试变形。',
      overview: '按“数据结构不变量 + 状态转移本质”重构经典 Hot 100，将零散刷题压缩为可迁移的思维模板，重点剖析面试现场最常被追问的时间/空间下界、边界反例与从暴力解到最优解的推导路径。',
      tags: ['18 类母版归纳', '不变量证明', 'DP 状态压缩', '手撕变形追问'],
      toc: [
        ['CH.01', '数组与线性扫描母版：哈希映射、双指针收缩、滑动窗口与前缀和差分'],
        ['CH.02', '链表与指针不变量：快慢指针、原地反转、K 组翻转与 LRU/LFU O(1) 结构'],
        ['CH.03', '栈、堆与单调结构：单调栈边界判定、Top-K 堆维护与数据流中位数'],
        ['CH.04', '二叉树与图论套路：递归返回值设计、拓扑排序、多源 BFS 与最短路模板'],
        ['CH.05', '动态规划破局法：状态定义直觉、背包/区间/树形/状态机 DP 与空间压缩'],
        ['CH.06', '回溯剪枝、二分答案与面试现场：防死循环写法、极端用例自检与复杂度证明']
      ],
      takeaway: '每类题型配套「触发信号词 → 不变量模板 → 3 个高频变形追问」，让手撕环节从碰运气变成确定性输出。'
    },
    en: {
      title: 'Algorithms Hot 100 Pattern Playbook & Variant Deconstruction',
      tagline: 'Stop memorizing 100 isolated solutions — master 18 reusable invariants to crack live interview twists.',
      overview: 'Reorganizes classic Hot 100 problems by underlying invariants and state transitions, emphasizing derivation from brute-force to optimal bounds and common edge-case traps.',
      tags: ['18 Core Patterns', 'Invariants', 'DP Compression', 'Live Variants'],
      toc: [
        ['CH.01', 'Linear Scan Patterns: Hashing, Two Pointers, Sliding Window & Prefix Sums'],
        ['CH.02', 'Pointer Invariants: Fast/Slow, In-Place Reversal & O(1) LRU/LFU'],
        ['CH.03', 'Monotonic Stacks, Heaps & Streaming Order Statistics'],
        ['CH.04', 'Trees & Graphs: Recursion Contracts, Topo-Sort, Multi-Source BFS'],
        ['CH.05', 'Dynamic Programming: State Design, Knapsack/Interval/State-Machine DP'],
        ['CH.06', 'Backtracking Pruning, Binary Search on Answer & Live Coding Edge Cases']
      ],
      takeaway: 'Pairs every pattern with trigger cues, invariant templates, and follow-up complexity proofs.'
    }
  },
  {
    id: 'hb-fde',
    vol: 'VOL. 06',
    code: 'FORWARD DEPLOYED',
    accent: 'FDE',
    chaptersCount: 6,
    updated: '2026-12',
    relatedRepo: 'waterguard',
    zh: {
      title: 'FDE 前置部署工程师实战手册：从模糊现场到生产交付',
      tagline: '直面最混乱的真实业务现场：定义问题、穿透遗留系统、把 AI 真正交付到客户生产。',
      overview: '围绕 Forward Deployed Engineer（前置部署工程师）的核心竞争力撰写，结合 WaterGuard 应急调度、HomeMind 物理回执、ADRS 科研落地与非规范 ETL 对账等真实交付经验，拆解“高不确定现场下如何快速交付且不留技术债”的工程打法。',
      tags: ['现场需求界定', '遗留系统穿透', '验收契约', 'AI 生产护栏'],
      toc: [
        ['CH.01', 'FDE 角色本质：为什么最难的从来不是写模型，而是定义“可验收的真问题”'],
        ['CH.02', '现场诊断法：在脏数据、缺文档与多方利益博弈中快速画清系统边界'],
        ['CH.03', '72 小时垂直切片：先打通端到端真实数据流，拒绝脱离现场的 PPT 架构'],
        ['CH.04', 'AI 进生产的最后三公里：物理回执校验、人工复核闸门（HITL）与降级预案'],
        ['CH.05', '交付契约与证据留痕：如何写让客户与研发都签字认可的验收矩阵与 Runbook'],
        ['CH.06', '从定制现场反哺通用产品：如何把一次性踩坑蒸馏为可复用模块与 Skill 资产']
      ],
      takeaway: '专为技术力与业务穿透力兼备的复合型工程师打造，讲透“深入客户现场把系统真正跑起来”的实战方法论。'
    },
    en: {
      title: 'Forward Deployed Engineer (FDE) Field Playbook',
      tagline: 'Step into messy real-world operations, cut through ambiguity, and ship AI systems to production.',
      overview: 'Grounded in real domain deployments (WaterGuard, HomeMind, ADRS, Messy ETL) — codifying how FDEs scope ambiguous problems, integrate with legacy systems, enforce production guardrails, and distill field work back into reusable products.',
      tags: ['Field Scoping', 'Legacy Integration', 'Acceptance Contracts', 'AI Guardrails'],
      toc: [
        ['CH.01', 'The FDE Mindset: Scoping Verifiable Problems Over Building Pretty Demos'],
        ['CH.02', 'Field Triage: Mapping Boundaries Amid Dirty Data & Missing Docs'],
        ['CH.03', '72-Hour Vertical Slices: End-to-End Real Data Over Slideware'],
        ['CH.04', 'Last-Mile AI Safety: Physical Read-Back, HITL Gates & Graceful Fallbacks'],
        ['CH.05', 'Delivery Contracts: Acceptance Matrices, Evidence Bundles & Runbooks'],
        ['CH.06', 'Field-to-Product Distillation: Turning One-Off Wins Into Reusable Platforms']
      ],
      takeaway: 'Codifies the full loop from chaotic customer field discovery to hardened production sign-off.'
    }
  }
];
