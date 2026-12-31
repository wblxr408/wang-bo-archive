/**
 * Wang Bo Archive — Complete Verified Engineering & Research Corpus (2025–2026)
 * Scope: 47 public contributed GitHub repositories (40 owned + 7 external),
 *        7 redacted private GitHub repositories, and 5 core research tracks (59 total).
 */

export const PROFILE = {
  name: { zh: '王博', en: 'Wang Bo' },
  handle: 'wblxr408',
  githubUrl: 'https://github.com/wblxr408',
  siteUrl: 'https://wblxr408.github.io/wang-bo-archive/',
  affiliation: { zh: '东南大学 · 软件工程', en: 'Southeast University · Software Engineering' },
  tagline: {
    zh: '构建知识系统、自治智能体运行时与高性能计算基础设施',
    en: 'Building Knowledge Systems, Autonomous Agent Runtimes & Systems Infrastructure'
  },
  thesis: {
    zh: '我关注知识如何被组织、发现与利用，以及智能体系统如何在复杂环境中持续协作与演化。',
    en: 'I focus on how knowledge is organized, discovered, and utilized — and how agent systems continuously collaborate and evolve within complex environments.'
  },
  philosophy: {
    zh: [
      { title: '第一性原理', desc: '追问系统为什么这样设计，而非只停留在调用 API 表面。' },
      { title: '系统级视角', desc: '从运行时边界、状态机、依赖一致性与可观测性审视完整架构。' },
      { title: '证据驱动交付', desc: '每个研究论断、记忆交接与工具准入都可追溯至原文与验收证据。' },
      { title: '持续演化机制', desc: '现象 → 机制 → 模型 → 可复现工程，构建跨会话复用的知识资产。' }
    ],
    en: [
      { title: 'First Principles', desc: 'Asking why systems are architected the way they are — never stopping at surface APIs.' },
      { title: 'System Perspective', desc: 'Reasoning across runtime boundaries, state machines, semantic consistency, and observability.' },
      { title: 'Evidence-Backed Delivery', desc: 'Every research claim, memory handoff, and tool approval traces back to verifiable source artifacts.' },
      { title: 'Continuous Evolution', desc: 'Phenomenon → Mechanism → Model → Reproducible Engineering across long-horizon workflows.' }
    ]
  },
  interests: {
    zh: [
      '自治智能体架构与可执行 DAG 工作流',
      '上下文最小重建与跨宿主长期记忆（MCP / Basic Memory）',
      '多智能体工作区虚拟化与写隔离运行时',
      '华为昇腾 CANN 算子开发、端侧 VLM 推理与 HPC 优化',
      '知识图谱、研究导航与交互式知识发现平台',
      'TAP 规则系统的动态语义依赖与一致性保持'
    ],
    en: [
      'Autonomous Agent Architectures & Executable DAG Workflows',
      'Minimal Context Reconstruction & Cross-Host Long-Term Memory (MCP)',
      'Multi-Agent Workspace Virtualization & Copy-on-Write Isolation',
      'Huawei Ascend CANN Operators, Edge VLM Inference & HPC Optimization',
      'Knowledge Graphs, Research Navigation & Discovery Platforms',
      'Dynamic Semantic Dependency & Consistency in TAP Rule Systems'
    ]
  }
};

export const DOMAINS = [
  {
    id: 'agents',
    color: '#4F8CFF',
    zh: { label: '智能体与上下文系统', short: 'Agent & 上下文', desc: '自主研究平台、上下文最小重建、工具运行时与多 Agent 决策引擎' },
    en: { label: 'Agent & Context Systems', short: 'Agents & Memory', desc: 'Autonomous research agents, minimal context reconstruction, adaptive tool runtimes & multi-agent engines' }
  },
  {
    id: 'agnes',
    color: '#A78BFA',
    zh: { label: 'Agnes Harness 插件生态', short: 'Agnes 生态', desc: '官方插件市场贡献与 18 个原创工作流、可视化、审计与记忆插件' },
    en: { label: 'Agnes Harness Ecosystem', short: 'Agnes Plugins', desc: 'Official plugin market contributor plus 18 original workflow, visual, audit & memory plugins' }
  },
  {
    id: 'systems',
    color: '#22D3EE',
    zh: { label: '昇腾算子、HPC 与端侧机器人', short: '昇腾 / 系统', desc: '华为昇腾 CANN / BLAS 算子、HPCG、端侧多模态推理与 ROS2 无人机定位' },
    en: { label: 'Ascend CANN, HPC & Robotics', short: 'CANN & Systems', desc: 'Huawei Ascend CANN/BLAS operators, HPCG, edge VLM inference & ROS2 UAV localization' }
  },
  {
    id: 'products',
    color: '#34D399',
    zh: { label: '全栈产品与交互作品', short: '全栈产品', desc: '知识地图、求职引擎、地图留声社区、鸿蒙应用、2.5D 游戏与视觉交互' },
    en: { label: 'Full-Stack & Interactive Apps', short: 'Products & Apps', desc: 'Knowledge maps, recruiting engines, spatial audio maps, HarmonyOS, 2.5D games & interactive media' }
  },
  {
    id: 'research',
    color: '#F472B6',
    zh: { label: '语义一致性与前沿科研', short: '科研主线', desc: 'COLT、SECON AirWeave、ICMR 向量湖、ICME 三篇、CSCWD 无人机主动巡检与语义一致、GraphSci' },
    en: { label: 'Research & Semantic Systems', short: 'Research', desc: 'COLT, SECON AirWeave, ICMR vector lakes, 3 ICME papers, CSCWD UAV inspection & TAP consistency, GraphSci' }
  },
  {
    id: 'foundations',
    color: '#F59E0B',
    zh: { label: '软件架构与 CS 知识库', short: '架构 / 基础', desc: '软件体系结构实验、Qt 工程、C++ 工作室与东南大学计算机学科笔记' },
    en: { label: 'Architecture & CS Foundations', short: 'CS & Arch', desc: 'Software architecture labs, Qt desktop engineering, C++ studio & SEU CS study archives' }
  }
];

export const LANG_COLORS = {
  Python: '#3572A5',
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  'C++': '#F34B7D',
  Rust: '#DEA584',
  Java: '#B07219',
  Vue: '#41B883',
  HTML: '#E34C26',
  GDScript: '#355570',
  Markdown: '#083FA1',
  Research: '#F472B6'
};

export const ENTRIES = [
  /* =========================================================================
     1. AI AGENT, MEMORY & CONTEXT INFRASTRUCTURE
     ========================================================================= */
  {
    id: 'adrs',
    name: 'Agentic-Deep-Research-System',
    fullName: 'wblxr408/Agentic-Deep-Research-System',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agents',
    featured: true,
    language: 'Python',
    stars: 5,
    commits: 219,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/Agentic-Deep-Research-System',
    demoUrl: null,
    tech: ['LangGraph', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'pgvector', 'BM25', 'Playwright', 'SSE', 'MCP'],
    related: ['context-rail', 'github-research-agent', 'agh-plugin-adrs', 'graphsci'],
    arch: `flowchart TD
    Q[Research Query] --> P[Planner Agent]
    P --> DAG[Executable Research DAG]
    DAG --> S[Parallel Web Search]
    DAG --> B[Playwright Browser]
    DAG --> R[Hybrid RAG + PDF Corpus]
    S --> A[Analyst Synthesis]
    B --> A
    R --> A
    A --> REF[Reflection & Fact Gate]
    REF -->|Low Confidence| P
    REF -->|Verified| OUT[Cited PDF / HTML / Evidence Pack]
    SUP[HarnessSupervisor + McpPolicyProxy] -.Budget & Audit.-> DAG`,
    zh: {
      title: 'Agentic Deep Research System (ADRS)',
      subtitle: 'LangGraph 自主深度研究 Agent 平台 · 219 次提交主力工程',
      summary: '面向高校与科研实验室的自主研究分析平台。通过 Planner 动态生成可执行 DAG，协调多 Agent 并行检索、浏览与 RAG 取证，内置崩溃安全状态机、MCP 纵深防御网关、三级成本预算与 250/250 必核图文事实审核。',
      highlights: [
        'HarnessSupervisor：原子写状态机、自动备份恢复、过期锁清理与 DFS 环检测防止级联故障',
        'McpPolicyProxy：服务白名单、Schema 校验、密钥脱敏、只读默认与高危写操作人工审批升级',
        'GuardrailDecision + Research Budgets：意图分类、风险评级、证据置信门槛与硬性 Token/费用/耗时上限',
        '完整取证交付：支持原始 PDF 保留、论文原图裁剪、多视角追问与可恢复长篇图文报告导出'
      ],
      contributionNote: '独立主导架构设计与全栈实现（219 commits）'
    },
    en: {
      title: 'Agentic Deep Research System (ADRS)',
      subtitle: 'LangGraph Autonomous Research Platform · Flagship 219-Commit System',
      summary: 'An autonomous research analysis platform for universities and labs. Dynamically plans executable DAGs across parallel Search, Browse, and RAG agents with crash-safe supervision, MCP defense-in-depth policy proxying, hard token budgets, and source-audited report delivery.',
      highlights: [
        'HarnessSupervisor: atomic state persistence, automatic backup recovery, stale-lock eviction & DFS cycle detection',
        'McpPolicyProxy: server allowlists, JSON Schema checks, secret redaction & human approval escalation for writes',
        'GuardrailDecision & Research Budgets: intent routing, confidence gating & hard supervisor-level caps on cost/tokens',
        'Evidence-Grade Output: retains original PDFs, cropped figures, citations & resumable multi-format reports'
      ],
      contributionNote: 'Creator & lead architect (219 verified commits)'
    }
  },
  {
    id: 'agent-workspace-runtime',
    name: 'Agent Workspace Runtime (AWR)',
    fullName: 'Private · Agent Workspace Runtime',
    owner: 'Private Archive',
    visibility: 'private',
    role: 'creator',
    domain: 'agents',
    featured: true,
    language: 'Rust',
    stars: 0,
    commits: 12,
    updated: '2026-12',
    githubUrl: null,
    demoUrl: null,
    tech: ['TypeScript', 'Rust', 'WinFsp', 'SQLite', 'MCP', 'ContextVault IFC', 'Windows Job Objects', 'Copy-on-Write'],
    related: ['agent-monitor', 'skill-lab', 'context-rail', 'atr'],
    arch: `flowchart LR
    H[Codex / Claude Code / Agnes / Orca] --> C[AWR TypeScript Coordinator]
    C --> IFC[ContextVault IFC + Write Leases]
    IFC --> R[Rust Execution Agent + Pipe Sessions]
    R --> V[WinFsp Virtual FS + CoW Overlay]
    V --> M[Verified Atomic Merge]`,
    zh: {
      title: 'Agent Workspace Runtime (AWR)',
      subtitle: '多智能体并行开发工作区虚拟化、IFC 隔离与协同控制引擎（私有仓 · 脱敏）',
      summary: '位于智能体编排平台与操作系统之间的模型无关控制层：通过文件写入租约、ContextVault 信息流控制（IFC）自动隔离、Rust 执行代理、受限域管道会话与 WinFsp 写时复制，解决多 AI 编程智能体并发改码的冲突与越界问题。',
      highlights: [
        '核心理念：共享代码、隔离写入、验证依赖、按需复制、安全合并（12 commits，持续更新至 2026-12-25）',
        'ContextVault IFC 安全隔离：自动污点隔离、结构化交接与受限域管道会话',
        '跨宿主接入：覆盖 13 类宿主 MCP 配置目录、安全合并写入器与 aw mcp CLI',
        '原生 Windows 验收：完成非管理员会话下的受限令牌、Job Object 与 WinFsp E1–E5 本机实验'
      ],
      contributionNote: '私有仓库核心作者（脱敏展示，12 commits，2026-12-25 活跃）'
    },
    en: {
      title: 'Agent Workspace Runtime (AWR)',
      subtitle: 'Multi-Agent Workspace Virtualization, IFC Quarantine & Isolation Engine (Private · Redacted)',
      summary: 'An OS-adjacent coordination layer enabling concurrent multi-agent coding via file write leases, ContextVault IFC auto-quarantine, restricted domain pipe sessions, Rust execution proxies, and WinFsp Copy-on-Write overlays.',
      highlights: [
        'Core Principle: share reads, isolate writes, verify dependencies, copy-on-write, merge safely (12 commits, active Dec 25)',
        'ContextVault IFC Security: automatic taint quarantine, structured handoffs & restricted pipe sessions',
        'Cross-Host MCP Control: 13-host MCP catalog, safe merge writer & aw mcp CLI',
        'Native Windows Isolation: restricted tokens, Job Objects & WinFsp E1–E5 local validation'
      ],
      contributionNote: 'Private repository creator (redacted showcase, 12 commits)'
    }
  },
  {
    id: 'agent-monitor',
    name: 'AgentMonitor',
    fullName: 'Private · AgentMonitor (System-Level Agent EDR & Eval Harness)',
    owner: 'Private Archive',
    visibility: 'private',
    role: 'creator',
    domain: 'agents',
    featured: true,
    language: 'TypeScript',
    stars: 0,
    commits: 8,
    updated: '2026-12',
    githubUrl: null,
    demoUrl: null,
    tech: ['TypeScript', 'Node 22', 'SQLite WAL', 'WORM Hash Chain', 'A2ABreak v2.0', 'MCP Proxy', 'SSE Dashboard'],
    related: ['agent-workspace-runtime', 'skill-lab', 'adrs', 'atr'],
    arch: `flowchart LR
    AG[Coding / MCP / A2A Agents] --> PX[Transparent Proxy + L0 Detector]
    PX --> DB[(SQLite WAL + WORM Hash Chain)]
    DB --> CT[4-Stage Joint Containment]
    DB --> FZ[Freeze to Agent-Mini-Lake Gold Pack]
    FZ --> EV[3-Trial Offline Replay Eval]
    DB --> UI[Sci-Fi Command Dashboard SSE]`,
    zh: {
      title: 'AgentMonitor · 系统级 Agent EDR 指挥中心',
      subtitle: '全阶段行为监控、A2ABreak 18 项控制、四级联合止损与离线冻结回放评测（私有仓 · 脱敏）',
      summary: '面向单机编码/工具 Agent（OpenAI/Anthropic API + MCP Server）与多 Agent A2A 集群的系统级行为监控平台（TypeScript / Node 22.17+ / SQLite WAL 零外部依赖）：内置 WORM 哈希链证据库、四级联合止损剧本、Incident-to-Eval 离线冻结回归与科技风实时监控大屏。',
      highlights: [
        'A2ABreak v2.0 全量 18 项安全基线映射与确定性在线阻断（--mode enforce）',
        'WORM 不可篡改证据链（verify）+ 跨层因果时间线、爆炸半径与模型/系统归因（trace）',
        '四级联合止损剧本（contain）：断流撤权 → 剪边挂起 → 记忆隔离 → 副作用善后',
        'Incident-to-Eval 闭环：一键冻结事故为 Agent-Mini-Lake 离线 Gold 题包并运行三轮回归评分，配套 6 类攻防演练大屏'
      ],
      contributionNote: '独立设计与实现（私有工程脱敏展示，零外部运行依赖）'
    },
    en: {
      title: 'AgentMonitor · System-Level Agent EDR',
      subtitle: 'Behavioral Monitor, A2ABreak 18 Controls, 4-Stage Containment & Replay Eval (Private · Redacted)',
      summary: 'Zero-dependency TypeScript / Node 22 / SQLite WAL behavioral EDR for single-host MCP coding agents and multi-agent A2A clusters: WORM hash-chained provenance, deterministic online blocking, 4-stage incident containment, Incident-to-Eval frozen replay, and a live SSE command dashboard.',
      highlights: [
        'Full A2ABreak v2.0 18-control security baseline mapping with deterministic `--mode enforce` blocking',
        'WORM hash-chained evidence verification & cross-layer causal blast-radius attribution',
        '4-Stage Joint Containment playbook: revoke → prune/pause → memory quarantine → side-effect cleanup',
        'Incident-to-Eval loop freezing live incidents into Agent-Mini-Lake gold test packs for 3-trial regression'
      ],
      contributionNote: 'Creator & systems security engineer (private codebase redacted)'
    }
  },
  {
    id: 'skill-lab',
    name: 'Skill-Lab · SkillScope',
    fullName: 'Private · Skill-Lab / SkillScope V11 (Skill Admission & Regression Lab)',
    owner: 'Private Archive',
    visibility: 'private',
    role: 'creator',
    domain: 'agents',
    featured: true,
    language: 'Python',
    stars: 0,
    commits: 15,
    updated: '2026-12',
    githubUrl: null,
    demoUrl: null,
    tech: ['Python', 'Node.js', 'L0–L5 Admission Gate', 'BranchGuard', 'SARIF 2.1.0', 'Windows Job Object', 'Docker Harbor', 'SSE'],
    related: ['skill-bookshelf', 'agent-monitor', 'agh-plugin-field-distiller', 'atr'],
    arch: `flowchart TD
    SK[Skill Folder / Bundle] --> L0[L0 Static Security SEC-01..10 & SARIF]
    L0 --> L1[L1 Multi-Skill Routing & Conflict Audit]
    L1 --> L2[L2 BranchGuard 7-Class Guard Retention]
    L2 --> L3[L3/L4 pass^k · Kotawala q · Judge Calibration]
    L3 --> L5[L5 SkillsBench 87 + Harbor Live Sandbox SSE]
    L5 --> GATE[Non-Compensatory Gate: review / hold / block]`,
    zh: {
      title: 'Skill-Lab · SkillScope V11 技能评测与准入平台',
      subtitle: 'V9 BranchGuard · V10 五层准入门禁（L0–L5）· V11 实时多模型矩阵与红队飞轮（私有仓 · 脱敏）',
      summary: '面向 AI Agent Skills 的本地化全链路回归实验室与评测平台：整合 Field Distiller 确定性回归复现、V9 条件分支与三态参考文件证据审计、V10 非补偿五层准入门禁（L0–L5）以及 V11 六模式实时执行飞轮（支持本地 Job Object 沙箱、Docker Harbor、多提供商矩阵与纵向漂移曲线）。',
      highlights: [
        'V11 实时测评飞轮：打通 full_admission / benchmark / matrix / redteam / bundle_routing / telemetry 六模式 HTTP+SSE 实时推送',
        'V10 非补偿五层门禁（L0–L5）：L0 静态安全扫描（SEC-01..10 + SARIF 2.1.0）、L1 路由碰撞、L2 渐进披露帕累托、L3/L4 pass^k 与统计功效 q、L5 SkillsBench 87 题适配',
        'V9 BranchGuard：独立抽取 7 类低频安全/回退条件分支与三态参考文件证据，防止压缩漏护栏误放行',
        '零额度离线核验：支持 mock + Windows Job Object 盲测与 --rescore 零消耗策略重评分，并附 Run A vs Run B 逐题对比'
      ],
      contributionNote: '独立主导架构与 V9→V11 全栈工程演化（私有实验室脱敏展示）'
    },
    en: {
      title: 'Skill-Lab · SkillScope V11 Evaluation Platform',
      subtitle: 'V9 BranchGuard · V10 L0–L5 Admission Gate · V11 Live Multi-Model & Red-Team Flywheel (Private · Redacted)',
      summary: 'A local-first AI Skill regression lab and evaluation platform uniting deterministic Field Distiller bug reproduction, V9 conditional branch retention auditing (BranchGuard), V10 non-compensatory five-layer L0–L5 admission gating, and V11 six-mode live execution with SSE dashboards and drift tracking.',
      highlights: [
        'V11 Live Flywheel: 6 execution modes (admission, benchmark, matrix, redteam, bundle routing, telemetry) over live HTTP+SSE',
        'V10 Non-Compensatory L0–L5 Gate: static security (SEC-01..10, SARIF), routing collision, BranchGuard, pass^k / statistical power q & SkillsBench 87',
        'V9 BranchGuard: audits 7 critical low-frequency guard classes and 3-state reference-file evidence to block unsafe prompt compression',
        'Zero-Quota Verification: local Windows Job Object sandbox, blind pytest+CTRF, HMAC receipts & zero-cost `--rescore` policy replay'
      ],
      contributionNote: 'Creator & lead architect through V9–V11 (private lab redacted)'
    }
  },
  {
    id: 'context-rail',
    name: 'ContextRail',
    fullName: 'wblxr408/ContextRail',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agents',
    featured: true,
    language: 'Python',
    stars: 1,
    commits: 21,
    updated: '2026-12',
    githubUrl: 'https://github.com/wblxr408/ContextRail',
    demoUrl: null,
    tech: ['Python', 'MCP', 'SQLite', 'Context Engineering', 'Local Workbench', 'Claude-Mem'],
    related: ['context-bridge', 'agh-plugin-contextrail', 'agent-workspace-runtime'],
    arch: `flowchart LR
    E[Native Tool & Session Events] --> D[Redaction & Event Identity]
    D --> W[Workscene & State Projection]
    W --> B[Layered Brief Assembler]
    B --> MCP[Bounded ContextRail MCP]
    MCP --> UI[Local Rail / Bridge Workbench]`,
    zh: {
      title: 'ContextRail',
      subtitle: '上下文最小重建引擎与本地工作现场恢复台',
      summary: '面向长周期 AI 开发会话的上下文最小重建系统：对原生工具事件去重与脱敏，维护工作现场与在途动作恢复，按 Token 余量逐层装配带字面原文引用的结构化简报与本地审阅界面。',
      highlights: [
        '分层简报与加载解释（brief / explain）：优先覆盖必选约束，再按预算动态装配正文并记录遗漏',
        '字面证据摘要与版本校验：确保压缩后的上下文不丢失原始需求账本与文件路径证据',
        '工作现场恢复（Workscene）：精确追踪任务变化、文件历史、交付物与未完成动作',
        '双向本地界面：与 Context Bridge 共享一致的本地审阅台与插件化 MCP 接口'
      ],
      contributionNote: '独立创建并持续迭代至 2026-12（21 commits）'
    },
    en: {
      title: 'ContextRail',
      subtitle: 'Minimal Context Reconstruction & Local Workscene Workbench',
      summary: 'A minimal context reconstruction runtime for long-horizon AI engineering sessions: deduplicates and redacts native tool events, preserves workscene continuity, and assembles budget-aware layered briefs grounded in verbatim source evidence.',
      highlights: [
        'Layered Brief & Explain Engine: prioritizes mandatory constraints before filling remaining budget with omission logs',
        'Grounded Summaries: preserves exact requirement ledgers, commit checks & verbatim citations',
        'Workscene Recovery: tracks live task drift, file history, deliverables & in-flight actions',
        'Integrated MCP Surface: powers both CLI sessions and the Agnes Harness ContextRail plugin'
      ],
      contributionNote: 'Creator & active maintainer through Dec 2026 (21 commits)'
    }
  },
  {
    id: 'context-bridge',
    name: 'context-bridge',
    fullName: 'wblxr408/context-bridge',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agents',
    featured: true,
    language: 'Python',
    stars: 1,
    commits: 6,
    updated: '2026-12',
    githubUrl: 'https://github.com/wblxr408/context-bridge',
    demoUrl: null,
    tech: ['Python', 'Basic Memory', 'MCP', 'BM25', 'Vector Search', 'SQLite', 'Checkpoint Lifecycle'],
    related: ['context-rail', 'agh-engineering-memory', 'atr'],
    arch: `flowchart TD
    CC[Codex & Claude Code] --> H[Prompt Hooks & Shared MCP]
    H --> L[EngineeringMemoryListener]
    L --> MD[Authoritative Markdown Vault]
    MD --> IDX[BM25 + Multilingual Vector + Rerank]
    L --> CP[Checkpoint Isolate / Restore / TTL]
    L --> OT[Otari Memory Research Desk]`,
    zh: {
      title: 'Context Bridge · Otari',
      subtitle: 'Codex 与 Claude Code 跨会话任务交接与长期记忆增强',
      summary: '构建在 Basic Memory 之上的跨宿主长期记忆与任务交接基础设施，并扩展 Otari 记忆研究台：支持中英文混合检索、事实修改历史追踪、受限只读 HTTP MCP 与完整 Checkpoint 摘要/隔离/恢复/到期删除闭环。',
      highlights: [
        '权威 Markdown + 派生索引：Markdown 作为单一真相源，SQLite 与向量缓存可随时从笔记重建',
        '混合检索管线：字词 BM25 + 多语向量 + 重排 + 有限关系扩展，返回可回读精确出处',
        '87 项端到端回归验收：覆盖 Codex/Claude Code 双端 MCP、30 秒 Hook、恢复与 TTL 删除',
        'Otari 记忆研究台：对话提取、官方资料核对、调用账本与中断恢复'
      ],
      contributionNote: '核心作者，与 ContextRail 构成个人记忆工程双柱'
    },
    en: {
      title: 'Context Bridge · Otari',
      subtitle: 'Resumable Handoffs & Evidence-Backed Long-Term Memory for Codex & Claude Code',
      summary: 'Enhances Basic Memory with cross-host task handoffs, verifiable fact histories, hybrid BM25 + multilingual vector search, full checkpoint isolation/TTL lifecycle, and the Otari memory research desk.',
      highlights: [
        'Markdown as Source of Truth: rebuildable SQLite, vector, and derived knowledge-page caches',
        'Hybrid Multilingual Recall: BM25 + semantic embeddings + reranking with verbatim provenance',
        '87 Passing E2E Regressions: verified across Codex & Claude Code hooks, MCP bridges & TTL cleanup',
        'Otari Workbench: conversation extraction, citation verification, call ledgers & crash resume'
      ],
      contributionNote: 'Creator & architect (continuously maintained Dec 2026)'
    }
  },
  {
    id: 'atr',
    name: 'ATR_Agent_Adaptive_Tool_System',
    fullName: 'wblxr408/ATR_Agent_Adaptive_Tool_System',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agents',
    featured: false,
    language: 'Python',
    stars: 1,
    commits: 5,
    updated: '2026-10',
    githubUrl: 'https://github.com/wblxr408/ATR_Agent_Adaptive_Tool_System',
    demoUrl: null,
    tech: ['Python', 'MCP', 'Docker', 'SQLite', 'FTS5', 'Sandbox Isolation', 'Hooks'],
    related: ['agent-workspace-runtime', 'context-bridge', 'skill-bookshelf'],
    arch: `flowchart LR
    A[Codex / Claude Code] --> H[On-Demand Hook]
    H --> REG[FTS5 Immutable Tool Registry]
    REG --> AUTH[Scoped Task Voucher & Budget]
    AUTH --> ISO[Non-Root No-Net Docker / Trusted Runner]
    ISO --> VER[Host Independent Acceptance Checks]`,
    zh: {
      title: 'ATR · Agent Adaptive Tool Runtime',
      subtitle: '面向 Codex 与 Claude Code 的本地工具复用与安全执行运行时',
      summary: '单用户本地部署的 Agent 工具运行时：提供无镜像 MCP 接入与按需 Hook、FTS5 不可变工具版本库、具体路径/参数粒度授权、无网络非 root Docker 隔离执行以及宿主独立行为验收。',
      highlights: [
        '零镜像原生接入：直接接入 Codex 与 Claude Code 并自动备份原有配置',
        '独立验收门控：宿主提供程序用例与文件规则，拒绝 Agent 自拟 checks 自证准入',
        '纵深沙箱隔离：非 root Docker、禁网、只读根文件系统与 CPU/内存/PID/费用硬限额',
        '一周用量观测：本地记录真实 Token、ATR 命中率与耗时对照，严谨区分指标与因果'
      ],
      contributionNote: '独立设计与实现（v0.3.1）'
    },
    en: {
      title: 'ATR · Agent Adaptive Tool Runtime',
      subtitle: 'Local Adaptive Tool Reuse Runtime with Trusted Governance & Docker Isolation',
      summary: 'A local-first agent tool runtime for Codex and Claude Code delivering zero-mirror MCP reuse, on-demand hooks, FTS5 versioned tool registries, fine-grained path authorization, non-root networkless Docker sandboxing, and independent host-side verification.',
      highlights: [
        'Zero-Mirror Integration: native installer for Codex & Claude Code with config backup',
        'Independent Acceptance Gate: host-defined checks prevent self-certified agent tool promotion',
        'Strict Execution Sandbox: non-root Docker, no-net, read-only root & shared global cost caps',
        'Usage Telemetry: 7-day real token, hit-rate & latency observation without inflated savings claims'
      ],
      contributionNote: 'Creator & systems architect (v0.3.1)'
    }
  },
  {
    id: 'waterguard',
    name: 'WaterGuard',
    fullName: 'wblxr408/WaterGuard',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agents',
    featured: true,
    language: 'Python',
    stars: 1,
    commits: 35,
    updated: '2026-10',
    githubUrl: 'https://github.com/wblxr408/WaterGuard',
    demoUrl: null,
    tech: ['Python', 'WNTR', 'EPANET', 'Agnes Harness', 'React', 'TypeScript', 'Multi-Agent'],
    related: ['homemind', 'adrs', 'agh-plugin-market'],
    arch: `flowchart LR
    INC[Pipe Burst / Contamination Alert] --> AG[Multi-Agent Dispatch Planner]
    AG --> SIM[WNTR / EPANET Hydraulic Solver]
    SIM --> CHK[Pressure & Safety Verification]
    CHK -->|Violates Threshold| AG
    CHK -->|Verified| UI[Traceable Emergency Workbench]`,
    zh: {
      title: 'WaterGuard · 水脉卫士',
      subtitle: '供水管网突发故障的应急调度、水力仿真验证与多 Agent 决策工作台',
      summary: '基于 Agnes Harness 与 WNTR / EPANET 真实水力求解器构建的城市供水管网应急指挥系统：多 Agent 协同生成关阀与调压方案，所有调度建议必须通过物理水力仿真校验并附带可追溯决策链。',
      highlights: [
        '真物理仿真闭环：接入 WNTR / EPANET 管网水力引擎，拒绝纯 LLM 幻觉式应急方案',
        '多 Agent 协同调度：故障隔离、水压保障、受影响用户评估与应急通知联动编排',
        'React + TypeScript 交互指挥台：实时呈现管网拓扑、节点压降与可追溯审批证据',
        '35 次工程提交迭代，支持标准集成规范与演示复现'
      ],
      contributionNote: '核心作者（35 commits）'
    },
    en: {
      title: 'WaterGuard',
      subtitle: 'Emergency Water-Network Dispatch, Hydraulic Verification & Multi-Agent Workbench',
      summary: 'Built on Agnes Harness, WNTR/EPANET hydraulic simulation, and React + TypeScript. Orchestrates multi-agent valve isolation and pressure restoration plans where every decision is verified against real hydraulic physics with full traceability.',
      highlights: [
        'Physics-Verified Dispatch: validates every agent valve plan against WNTR/EPANET hydraulic solvers',
        'Multi-Agent Coordination: combines fault isolation, pressure recovery & impact auditing',
        'Interactive Command Workbench: React + TypeScript topology map & traceable decision log',
        '35 verified commits with full architecture docs and integration standards'
      ],
      contributionNote: 'Creator & full-stack/agent engineer (35 commits)'
    }
  },
  {
    id: 'homemind',
    name: 'HomeMind',
    fullName: 'wblxr408/HomeMind',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agents',
    featured: true,
    language: 'Python',
    stars: 1,
    commits: 14,
    updated: '2026-12',
    githubUrl: 'https://github.com/wblxr408/HomeMind',
    demoUrl: null,
    tech: ['Python', 'LangGraph', 'RAG', 'Home Assistant', 'SQLite', 'MCP', 'Vosk', 'DQN', 'A2A'],
    related: ['hausragen', 'ascp', 'ruleflow', 'tapsync'],
    arch: `flowchart TD
    IN[Voice / NL Command] --> BSR[BSR Multi-Route Recall]
    BSR --> LSR[LSR Local Rerank]
    LSR --> RT[Edge-First Inference Router]
    RT --> PR[Privacy Redactor]
    PR --> DEC[LLM / Local Decider]
    DEC --> HA[Home Assistant REST / Simulator]
    HA -->|Read-Back State Match| ST[SQLite Session & Preference Store]`,
    zh: {
      title: 'HomeMind',
      subtitle: '端侧优先 AI 原生智能家居操作系统 · 中兴捧月方案',
      summary: '将家庭设备控制、个人记忆、端侧感知与持续学习统一在可观测执行流中的智能家居 Agent：BSR+LSR 渐进过滤、隐私脱敏端云协同、Home Assistant 真实回执校验、TAP 规则生成与 DQN 主动场景推荐。',
      highlights: [
        '严格物理回执：模拟/真实双 SQLite 网关绑定，仅在 Home Assistant 读回状态与目标一致时报告完成',
        'BSR → LSR → LLM 三级路由：本地优先降低云端调用，PrivacyRedactor 剥离敏感上下文',
        '自然语言转 TAP 规则 + DQN 主动推荐：结合时空传感与偏好闭环实现自适应家庭例程',
        'Web 与 CLI 共享同一任务状态与 A2A 多智能体通信总线'
      ],
      contributionNote: '核心作者（持续演化至 2026-12，14 commits）'
    },
    en: {
      title: 'HomeMind',
      subtitle: 'Edge-First AI Native Smart Home OS · ZTE Cup Architecture',
      summary: 'Unifies home device control, personal memory, edge perception, and continuous learning in an observable runtime: BSR/LSR progressive recall, privacy-redacted cloud collaboration, strict Home Assistant state read-back verification, NL-to-TAP rules, and DQN proactive recommendations.',
      highlights: [
        'Strict Physical Read-Back: mode-bound SQLite databases ensure real devices only report done upon verified state match',
        'BSR → LSR → LLM Pipeline: edge-first inference router with PII redaction before cloud calls',
        'NL-to-TAP & DQN Recommendations: generates conflict-checked rules and learns household routines',
        'Unified Web & CLI Runtime: shared A2A coordinator bus, session ledger & preference memory'
      ],
      contributionNote: 'Creator & lead architect (updated Dec 2026, 14 commits)'
    }
  },
  {
    id: 'hausragen',
    name: 'HausRAGen_JSPY',
    fullName: 'wblxr408/HausRAGen_JSPY',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agents',
    featured: false,
    language: 'HTML',
    stars: 1,
    commits: 7,
    updated: '2026-04',
    githubUrl: 'https://github.com/wblxr408/HausRAGen_JSPY',
    demoUrl: null,
    tech: ['Node.js', 'Express', 'Python', 'Flask', 'Sentence-Transformers', 'RAG', 'TAP Rules', 'Docker', 'PM2'],
    related: ['homemind', 'ruleflow', 'tapsync'],
    arch: `flowchart LR
    U[User Intent] --> EXP[Node.js Express :3000]
    EXP --> FLK[Python Flask ML :5001]
    FLK --> EMB[Sentence-Transformers + BSR/LSR Clustering]
    EXP --> LLM[8+ Multi-Provider AI Failover]
    EMB --> LLM --> TAP[Executable TAP Rule Code]`,
    zh: {
      title: 'HausRAGen',
      subtitle: '面向智能家居自动化代码生成的双服务语义 RAG 引擎',
      summary: '结合 Node.js Express 多服务商 AI 编排后端与 Python Flask 语义聚类微服务，从增强型 TAP 规则语料库检索相似自动化脚本，经 BSR/LSR 相似度重排生成新的触发-动作规则代码。',
      highlights: [
        'Node + Flask 双服务解耦，重型 Transformer 嵌入模型延迟加载降低冷启动耗时',
        '统一抽象 8+ LLM 服务商（Claude / DeepSeek / Qwen / GLM / Kimi 等）与自动降级',
        '基于 all-MiniLM-L6-v2 嵌入与余弦聚类的 TAP 语料解析与 Top-K 代码检索',
        '内置 PM2 进程管理、Docker 容器化与健康检查运维脚本'
      ],
      contributionNote: '独立创建（以 wblxr 提交 7 commits）'
    },
    en: {
      title: 'HausRAGen',
      subtitle: 'Dual-Service Semantic RAG Engine for Smart Home TAP Code Generation',
      summary: 'Combines a Node.js Express multi-provider AI orchestrator with a Python Flask ML microservice to semantically cluster and retrieve Trigger-Action Programming (TAP) scripts via sentence-transformers and synthesize new automation rules.',
      highlights: [
        'Clean Dual-Service Split: Express API (:3000) + lazy-loaded Flask ML service (:5001)',
        '8+ LLM Provider Failover: unified routing across Claude, DeepSeek, Qwen, GLM, Kimi & OpenAI-compatible APIs',
        'BSR/LSR Semantic Clustering: sentence-transformers embeddings over structured TAP corpora',
        'Production Ops Ready: PM2 ecosystem config, Dockerfiles & health-check scripts'
      ],
      contributionNote: 'Creator (7 commits under wblxr alias)'
    }
  },
  {
    id: 'github-research-agent',
    name: 'github-research-agent',
    fullName: 'kanna12580/github-research-agent',
    owner: 'kanna12580',
    visibility: 'public',
    role: 'contributor',
    domain: 'agents',
    featured: false,
    language: 'Python',
    stars: 1,
    commits: 8,
    updated: '2026-06',
    githubUrl: 'https://github.com/kanna12580/github-research-agent',
    demoUrl: null,
    tech: ['Python', 'LangGraph', 'Multi-Agent', 'PostgreSQL', 'RAG', 'SSE', 'TypeScript'],
    related: ['adrs', 'context-rail'],
    zh: {
      title: 'GitHub Research Agent',
      subtitle: '外部协作仓 · 证据驱动的开源项目多 Agent 深度对比分析系统',
      summary: '面向开源仓库的多 Agent 深度调研与横向比较平台。在协作仓中负责自主研究工作流核心模块、质量指标采集器、多格式知识库入库 API 与研究预算/输出长度分档控制。',
      highlights: [
        '实现 ResearchQualityCollector 与 JSONL/PG 持久化指标体系，支撑研究质量量化评估',
        '新增文档源 CRUD、多格式文本提取（PDF/DOCX/MD/JSON）与可配置分块入库 API 及前端管理台',
        '设计短/中/长三档报告长度与动态 Token/结果研究预算控制，并修复反思与流式引用链路',
        '定位修复 API 容器启动导出缺陷，保证 uvicorn 稳定启动'
      ],
      contributionNote: '外部仓库核心贡献者（8 次核心功能提交）'
    },
    en: {
      title: 'GitHub Research Agent',
      subtitle: 'External Collaboration · Evidence-Backed Multi-Agent OSS Analysis System',
      summary: 'A multi-agent system for analyzing and comparing GitHub open-source projects with grounded evidence. Built core workflow modules, quality metrics collection, multi-format document ingestion, and research budget controls.',
      highlights: [
        'Engineered ResearchQualityCollector & persistent evaluation metrics for report quality tracking',
        'Implemented full Document Source CRUD, multi-format ingestion (PDF/DOCX/MD/JSON) & chunking UI',
        'Built short/medium/long output-length tiers with dynamic token & query budget guards',
        'Enhanced reflection revision focus, streaming citation emission & resolved container boot bugs'
      ],
      contributionNote: 'External repository core contributor (8 verified commits)'
    }
  },
  {
    id: 'skill-bookshelf',
    name: 'skill-bookshelf',
    fullName: 'wblxr408/skill-bookshelf',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agents',
    featured: true,
    language: 'Python',
    stars: 1,
    commits: 13,
    updated: '2026-12',
    githubUrl: 'https://github.com/wblxr408/skill-bookshelf',
    demoUrl: 'https://bo-skill-bookshelf.vercel.app/',
    tech: ['Python', 'Codex Skills', 'Workflow Engineering', 'Deduplication', 'Static Web', 'Vercel'],
    related: ['atr', 'agh-plugin-field-distiller', 'agh-plugin-delivery-workflows'],
    zh: {
      title: 'Skill Bookshelf · 个人 AI 技能书橱',
      subtitle: '去重归并 295 份入口为 166 个可复用 AI Skill 与在线分发站',
      summary: '系统化沉淀 Codex 与 Claude Code 可复用工作流资产的开源书橱与静态 Web 站点：盘点跨目录 295 份入口，去重合并为 166 个逻辑 Skill 与 221 个版本快照，保留完整原作者归属、许可与一键下载分发包。',
      highlights: [
        '295 → 166 精密去重：输出逐项去重报告 JSON/Markdown，保留版本落点与来源追溯',
        '完整融合下载包：线上站点提供 11 项深度融合 Skill 与全量本地 Skill ZIP 一键获取',
        '合规归属审计：自动生成 ATTRIBUTION.md 并严格尊重禁止再分发条目的版权边界',
        '持续维护至 2026-12，与个人开发/研究日常高频联动'
      ],
      contributionNote: '独立创建并上线 Vercel（13 commits）'
    },
    en: {
      title: 'Skill Bookshelf',
      subtitle: 'Deduplicated Codex & AI Workflow Library (166 Logical Skills) + Live Site',
      summary: 'An organized, versioned repository and live web bookshelf for reusable AI agent skills. Audits 295 local skill entries across Codex, Claude Code, and plugin directories, deduplicating them into 166 logical skills with attribution, licensing compliance, and downloadable bundles.',
      highlights: [
        'Rigorous Deduplication: 295 entries reconciled into 166 logical skills across 221 preserved versions',
        'Live Distribution Portal: hosted at bo-skill-bookshelf.vercel.app with ready-to-install ZIP bundles',
        'Attribution & License Discipline: tracks upstream provenance and excludes non-redistributable assets',
        'Continuously maintained through Dec 2026 (13 verified commits)'
      ],
      contributionNote: 'Creator & publisher (13 commits + live Vercel site)'
    }
  },

  /* =========================================================================
     2. AGNES HARNESS ECOSYSTEM (19 REPOS: 1 OFFICIAL MARKET + 18 PLUGINS)
     ========================================================================= */
  {
    id: 'agh-plugin-market',
    name: 'agh-plugin-market',
    fullName: 'AgnesAI-Labs/agh-plugin-market',
    owner: 'AgnesAI-Labs',
    visibility: 'public',
    role: 'pr',
    domain: 'agnes',
    featured: true,
    language: 'JavaScript',
    stars: 3,
    commits: 18,
    updated: '2026-12',
    githubUrl: 'https://github.com/AgnesAI-Labs/agh-plugin-market',
    demoUrl: null,
    tech: ['JavaScript', 'Agnes Harness', 'Plugin Registry', 'GitHub Pages', 'JSON Schema', 'Open Source PRs'],
    related: ['agh-desktop-pet', 'agh-mountain-gate', 'agh-plugin-knowledge-graph', 'agh-engineering-memory'],
    arch: `flowchart LR
    DEV[18 Authored AGH Plugins] --> PR[19 Upstream PRs]
    PR --> MKT[AgnesAI-Labs/agh-plugin-market]
    MKT --> IDX[index.json on GitHub Pages]
    IDX --> CLI[Agnes Harness Runtime Install]`,
    zh: {
      title: 'Agnes Harness Official Plugin Market',
      subtitle: 'AgnesAI-Labs 官方插件市场核心贡献者 · 18 次合并提交 / 19 个 PR',
      summary: '向 AgnesAI-Labs 官方插件市场索引（Agnes Harness 4.8k★ 生态）持续提交并上架 18+ 款个人原创插件，涵盖工作流、知识图谱、安全审计、记忆桥接、3D 动效与桌面交互。',
      highlights: [
        '19 个 PR（18 个已合并入主干，1 个持续评审），覆盖插件清单规范、版本升级与元数据校验',
        '生态覆盖 4 大类：创意交互（桌面宠/山门3D/视频剪辑/启动动效）、记忆与知识图谱、安全与代码审查、研究与求职工作流',
        '所有上架插件均配套独立可验证开源仓库与标准化安装契约'
      ],
      contributionNote: 'AgnesAI-Labs 官方仓库高频外部贡献者（18 commits / 19 PRs）'
    },
    en: {
      title: 'Agnes Harness Official Plugin Market',
      subtitle: 'AgnesAI-Labs Ecosystem Contributor · 18 Merged Commits / 19 PRs',
      summary: 'Active external contributor to the official AgnesAI-Labs plugin marketplace registry powering Agnes Harness, authoring and shipping 18+ distinct plugins across creative UI, memory bridges, security audits, and research workflows.',
      highlights: [
        '19 upstream PRs (18 merged into main) publishing standardized plugin manifests & releases',
        'Spans 4 categories: Creative 3D/Motion, Knowledge & Memory, Security Review & Research/Career Workflows',
        'Each marketplace listing links to an independent, reproducible open-source plugin repository'
      ],
      contributionNote: 'External open-source contributor to AgnesAI-Labs (18 commits, 19 PRs)'
    }
  },
  {
    id: 'agh-desktop-pet',
    name: 'agh-desktop-pet',
    fullName: 'wblxr408/agh-desktop-pet',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'JavaScript',
    stars: 1,
    commits: 3,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-desktop-pet',
    demoUrl: null,
    tech: ['JavaScript', 'Agnes Harness', 'Canvas Animation', 'Desktop Companion'],
    related: ['agh-plugin-market', 'adopt-your-virtul-pet', 'agh-mountain-gate'],
    zh: {
      title: 'AGH Desktop Pet',
      subtitle: 'Agnes Harness 动态桌面宠物插件',
      summary: '为 Agnes Harness 打造的轻量化动态桌面宠物插件，具备状态驱动动作反馈与活泼桌面陪伴交互。',
      highlights: ['状态感知角色动画循环与轻量化交互层', '已向 AgnesAI-Labs 官方市场提交 v0.1.3 上架 PR'],
      contributionNote: '独立创作（3 commits，1★）'
    },
    en: {
      title: 'AGH Desktop Pet',
      subtitle: 'Animated Desktop Companion Plugin for Agnes Harness',
      summary: 'A lightweight animated Agnes desktop companion plugin featuring reactive state animations and ambient desktop interaction.',
      highlights: ['State-driven character animations with low-overhead rendering', 'Submitted to the official AgnesAI-Labs plugin marketplace (v0.1.3)'],
      contributionNote: 'Creator (3 commits, 1★)'
    }
  },
  {
    id: 'agh-mountain-gate',
    name: 'agh-mountain-gate',
    fullName: 'wblxr408/agh-mountain-gate',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'JavaScript',
    stars: 0,
    commits: 1,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-mountain-gate',
    demoUrl: null,
    tech: ['JavaScript', '3D Graphics', 'WebGL', 'Landscape Wallpaper', 'Agnes Harness'],
    related: ['agh-plugin-market', 'agh-plugin-startup-animation', 'agh-video-editing-studio'],
    zh: {
      title: 'Mountain Gate · 山门 3D',
      subtitle: 'Agnes Harness 3D 开场动效与山水动态壁纸（已上架 v2.0）',
      summary: '融合东方山水意境与实时 3D 渲染的 Agnes Harness 开场动画及沉浸式桌面动态壁纸插件。',
      highlights: ['实时 3D 场景开场转场与动态山水氛围壁纸', '已通过官方市场审核上线 @wblxr408/mountain-gate 2.0.0'],
      contributionNote: '独立创作并上架官方市场'
    },
    en: {
      title: 'Mountain Gate 3D',
      subtitle: '3D Opening Animation & Landscape Wallpaper for Agnes Harness (v2.0)',
      summary: 'An atmospheric 3D opening sequence and live landscape wallpaper plugin blending eastern mountain aesthetics with real-time browser rendering.',
      highlights: ['Real-time 3D opening choreography & ambient landscape wallpaper', 'Listed on official Agnes Harness marketplace as v2.0.0'],
      contributionNote: 'Creator & marketplace publisher'
    }
  },
  {
    id: 'agh-video-editing-studio',
    name: 'agh-video-editing-studio',
    fullName: 'wblxr408/agh-video-editing-studio',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'JavaScript',
    stars: 0,
    commits: 1,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-video-editing-studio',
    demoUrl: null,
    tech: ['JavaScript', 'Storyboard', 'Motion Design', 'Video Workflow', 'Agnes Harness'],
    related: ['agh-plugin-market', 'agh-mountain-gate', '4c-2027-solar-terms'],
    zh: {
      title: 'AGH Video Editing Studio',
      subtitle: 'Agnes Harness 视频剪辑、分镜与原创动效工作台（v2.0）',
      summary: '集成视频剪辑编排、可视化分镜设计与原创动态样本的 Agnes Harness 创作插件，已在官方市场发布 2.0.0 版本。',
      highlights: ['分镜规划与程序化动效样本一体化流水线', '上架官方插件市场 @wblxr408/video-editing-studio 2.0.0'],
      contributionNote: '独立创作并上架官方市场'
    },
    en: {
      title: 'AGH Video Editing Studio',
      subtitle: 'Video Editing, Storyboards & Motion Samples Plugin (v2.0)',
      summary: 'A creative workflow plugin for Agnes Harness providing programmatic video editing, storyboard templates, and original motion samples.',
      highlights: ['Unified storyboarding and procedural motion design samples', 'Published to AgnesAI-Labs marketplace as v2.0.0'],
      contributionNote: 'Creator & marketplace publisher'
    }
  },
  {
    id: 'agh-plugin-knowledge-graph',
    name: 'agh-plugin-knowledge-graph',
    fullName: 'wblxr408/agh-plugin-knowledge-graph',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'JavaScript',
    stars: 0,
    commits: 1,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-plugin-knowledge-graph',
    demoUrl: null,
    tech: ['JavaScript', 'Knowledge Graph', 'Offline Doc Browser', 'Agnes Harness'],
    related: ['agh-plugin-market', 'graphsci', 'agh-engineering-memory'],
    zh: {
      title: 'AGH Knowledge Graph',
      subtitle: '离线知识图谱与交互式文档浏览器插件（v2.0）',
      summary: '在 Agnes Harness 内提供纯离线知识图谱可视化与双向文档关系浏览能力，助力本地知识库探索。',
      highlights: ['零外网依赖的离线关系图谱与交互式文档检视', '官方市场上架 @wblxr408/knowledge-graph 2.0.0'],
      contributionNote: '独立创作并上架官方市场'
    },
    en: {
      title: 'AGH Knowledge Graph',
      subtitle: 'Offline Knowledge Graph & Interactive Document Browser (v2.0)',
      summary: 'An offline-first knowledge graph and interactive document explorer plugin for navigating local engineering knowledge inside Agnes Harness.',
      highlights: ['Zero-network graph rendering paired with document inspection', 'Published to official marketplace as v2.0.0'],
      contributionNote: 'Creator & marketplace publisher'
    }
  },
  {
    id: 'agh-plugin-qualitative-research',
    name: 'agh-plugin-qualitative-research',
    fullName: 'wblxr408/agh-plugin-qualitative-research',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'JavaScript',
    stars: 0,
    commits: 1,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-plugin-qualitative-research',
    demoUrl: null,
    tech: ['JavaScript', 'Qualitative Coding', 'Traceable Quotations', 'Research Workbench'],
    related: ['agh-plugin-market', 'agh-plugin-research-workflows', 'adrs'],
    zh: {
      title: 'AGH Qualitative Research Workbench',
      subtitle: '三级编码与可溯源引文访谈分析工作台（v0.6.1）',
      summary: '面向质性研究与用户访谈分析的 AGH 工作台，支持开放式/主轴/选择性三级编码与精确原文引文回溯。',
      highlights: ['三层编码体系与原文锚点双向溯源', '官方市场上架 @wblxr408/qualitative-research 0.6.1'],
      contributionNote: '独立创作并上架官方市场'
    },
    en: {
      title: 'AGH Qualitative Research Workbench',
      subtitle: 'Three-Level Interview Coding & Traceable Quotation Workbench',
      summary: 'A qualitative interview analysis studio inside Agnes Harness supporting three-tier coding taxonomies and exact source quotation traceability.',
      highlights: ['Three-level qualitative coding with direct transcript anchors', 'Listed on official marketplace as v0.6.1'],
      contributionNote: 'Creator & marketplace publisher'
    }
  },
  {
    id: 'agh-engineering-memory',
    name: 'agh-engineering-memory',
    fullName: 'wblxr408/agh-engineering-memory',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'JavaScript',
    stars: 0,
    commits: 1,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-engineering-memory',
    demoUrl: null,
    tech: ['JavaScript', 'MCP Bridge', 'Basic Memory', 'Antigravity', 'Agnes Harness'],
    related: ['context-bridge', 'agh-plugin-market', 'agh-plugin-contextrail'],
    zh: {
      title: 'AGH Engineering Memory Bridge',
      subtitle: '共享本地工程记忆与 Antigravity MCP 桥接插件（v0.2.0）',
      summary: '将现有共享本地 Basic Memory / Engineering Memory 服务无缝桥接到 Agnes Harness 与 Antigravity 的 MCP 适配层。',
      highlights: ['复用共享本地监听服务，打通跨工具个人工程知识库', '官方市场上架 @wblxr408/engineering-memory 0.2.0'],
      contributionNote: '独立创作并上架官方市场'
    },
    en: {
      title: 'AGH Engineering Memory Bridge',
      subtitle: 'AGH Plugin & Antigravity MCP Bridge for Shared Basic Memory',
      summary: 'Connects Agnes Harness and Antigravity to an existing shared local Engineering Memory / Basic Memory daemon via a lightweight MCP bridge.',
      highlights: ['Zero-duplication bridge reusing local EngineeringMemoryListener', 'Listed on official marketplace as v0.2.0'],
      contributionNote: 'Creator & marketplace publisher'
    }
  },
  {
    id: 'agh-plugin-startup-animation',
    name: 'agh-plugin-startup-animation',
    fullName: 'wblxr408/agh-plugin-startup-animation',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'JavaScript',
    stars: 0,
    commits: 1,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-plugin-startup-animation',
    demoUrl: null,
    tech: ['JavaScript', 'CSS Motion', 'Web UI', 'Agnes Harness'],
    related: ['agh-plugin-market', 'agh-mountain-gate'],
    zh: {
      title: 'AGH Startup Animation',
      subtitle: '轻量可跳过的 Agnes Harness Web 启动动画插件（v0.4.0）',
      summary: '精巧克制的 Agnes Harness Web 启动转场动效，支持一键跳过与动态降级。',
      highlights: ['短时高质感启动演出，兼顾性能与即时可跳过体验', '上架官方市场 @wblxr408/startup-animation 0.4.0'],
      contributionNote: '独立创作并上架官方市场'
    },
    en: {
      title: 'AGH Startup Animation',
      subtitle: 'Short, Skippable Web Boot Choreography for Agnes Harness (v0.4.0)',
      summary: 'A restrained, instantly skippable startup sequence plugin crafted for the Agnes Harness Web workspace.',
      highlights: ['Sub-second boot choreography with immediate skip control', 'Published on official marketplace as v0.4.0'],
      contributionNote: 'Creator & marketplace publisher'
    }
  },
  {
    id: 'agh-plugin-artex-evidence-review',
    name: 'agh-plugin-artex-evidence-review',
    fullName: 'wblxr408/agh-plugin-artex-evidence-review',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'Markdown',
    stars: 0,
    commits: 1,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-plugin-artex-evidence-review',
    demoUrl: null,
    tech: ['Security Audit', 'Evidence Register', 'Agnes Plugin', 'Skill Workflow'],
    related: ['agh-plugin-bughunter-code-review', 'agh-plugin-market'],
    zh: {
      title: 'AGH ARTEX Evidence Review',
      subtitle: '安全审计证据与整改记录可溯源对账插件（v1.0.0）',
      summary: '将防御性安全审计证据、整改记录与复核笔记整理为可追溯发现台账，辅助化解冲突证据与整改交接。',
      highlights: ['构建结构化、可审计的 Findings Register 与整改闭环', '官方市场合并上架 v1.0.0'],
      contributionNote: '独立创作并上架官方市场'
    },
    en: {
      title: 'AGH ARTEX Evidence Review',
      subtitle: 'Audit Evidence & Remediation Traceability Plugin (v1.0.0)',
      summary: 'Reconciles defensive security audit evidence, remediation records, and verification notes into a traceable findings register.',
      highlights: ['Structured findings register reconciling conflicting audit records', 'Published on AgnesAI-Labs marketplace as v1.0.0'],
      contributionNote: 'Creator & marketplace publisher'
    }
  },
  {
    id: 'agh-plugin-bughunter-code-review',
    name: 'agh-plugin-bughunter-code-review',
    fullName: 'wblxr408/agh-plugin-bughunter-code-review',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'Markdown',
    stars: 0,
    commits: 1,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-plugin-bughunter-code-review',
    demoUrl: null,
    tech: ['Defensive Security', 'Code Review', 'Diff Triage', 'Agnes Plugin'],
    related: ['agh-plugin-artex-evidence-review', 'agh-plugin-market'],
    zh: {
      title: 'AGH BugHunter Code Review',
      subtitle: '源码、Diff 与配置防御性安全审查插件（v1.0.0）',
      summary: '审查本地源码、提交补丁与配置文件中的安全缺陷，输出基于源码行号证据的修复报告。',
      highlights: ['面向合入前分诊与源码级证据报告的防御性审查工作流', '官方市场合并上架 v1.0.0'],
      contributionNote: '独立创作并上架官方市场'
    },
    en: {
      title: 'AGH BugHunter Code Review',
      subtitle: 'Source-Grounded Defensive Code Review Plugin (v1.0.0)',
      summary: 'Reviews local source code, patches, and configurations for security defects and authors evidence-grounded remediation reports.',
      highlights: ['Pre-merge defensive triage with file/line-backed findings', 'Published on AgnesAI-Labs marketplace as v1.0.0'],
      contributionNote: 'Creator & marketplace publisher'
    }
  },
  {
    id: 'agh-plugin-messy-etl',
    name: 'agh-plugin-messy-etl',
    fullName: 'wblxr408/agh-plugin-messy-etl',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'Markdown',
    stars: 0,
    commits: 2,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-plugin-messy-etl',
    demoUrl: null,
    tech: ['ETL', 'CSV/TSV Reconciliation', 'Human-in-the-Loop', 'Agnes Plugin'],
    related: ['agh-plugin-market', 'agh-plugin-delivery-workflows'],
    zh: {
      title: 'AGH Messy ETL · 文档对账',
      subtitle: '非规范 CSV/TSV 解析、存疑行人工复核与对账导出插件（v1.0.1）',
      summary: '借助运行时 Agent 解析杂乱 CSV/TSV 数据表，自动标出存疑行交由人工确认对账后导出洁净结果。',
      highlights: ['人机协同不确定行审核机制，避免静默数据脏写', '官方市场发布 v1.0.0 并迭代至 v1.0.1'],
      contributionNote: '独立创作（2 commits，已迭代至 v1.0.1）'
    },
    en: {
      title: 'AGH Messy ETL & Reconciliation',
      subtitle: 'Human-in-the-Loop CSV/TSV Parser & Reconciliation Plugin (v1.0.1)',
      summary: 'Uses the runtime agent to parse messy CSV/TSV datasets, isolate uncertain rows for human confirmation, and export reconciled tables.',
      highlights: ['Explicit uncertain-row review gates before clean CSV export', 'Published and iterated to v1.0.1 on the official marketplace'],
      contributionNote: 'Creator & maintainer (2 commits)'
    }
  },
  {
    id: 'agh-plugin-delivery-workflows',
    name: 'agh-plugin-delivery-workflows',
    fullName: 'wblxr408/agh-plugin-delivery-workflows',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'Markdown',
    stars: 0,
    commits: 2,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-plugin-delivery-workflows',
    demoUrl: null,
    tech: ['Delivery Workflows', 'Skill Packaging', 'Demo Adaptation', 'Agnes Plugin'],
    related: ['agh-plugin-market', 'skill-bookshelf'],
    zh: {
      title: 'AGH Delivery Workflows',
      subtitle: '参考工程演示适配与代表性工作流 Skill 封装插件（v1.0.0）',
      summary: '将参考工程快速改造为可交付演示 Demo，并围绕核心流程沉淀可复用 Skill 包。',
      highlights: ['标准化交付封装范式，已上架官方市场 v1.0.0'],
      contributionNote: '独立创作（2 commits）'
    },
    en: {
      title: 'AGH Delivery Workflows',
      subtitle: 'Reference Demo Adaptation & Workflow Skill Packager (v1.0.0)',
      summary: 'Adapts reference engineering projects into runnable demos and packages representative workflows into reusable Skills.',
      highlights: ['Standardizes demo adaptation and Skill delivery; listed as v1.0.0'],
      contributionNote: 'Creator (2 commits)'
    }
  },
  {
    id: 'agh-plugin-learning-card-workflow',
    name: 'agh-plugin-learning-card-workflow',
    fullName: 'wblxr408/agh-plugin-learning-card-workflow',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'Markdown',
    stars: 0,
    commits: 2,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-plugin-learning-card-workflow',
    demoUrl: null,
    tech: ['Learning Cards', 'Spaced Recall', 'Source Citations', 'Agnes Plugin'],
    related: ['agh-plugin-market', 'llm-career-map'],
    zh: {
      title: 'AGH Learning Card Workflow',
      subtitle: '难点分步拆解与带出处自测学习卡片生成插件（v1.0.0）',
      summary: '拆解复杂技术步骤，生成附带原文出处与自检题的高密度学习卡片。',
      highlights: ['融合出处锚点与自测验证的学习工作流，已上架 v1.0.0'],
      contributionNote: '独立创作（2 commits）'
    },
    en: {
      title: 'AGH Learning Card Workflow',
      subtitle: 'Source-Cited Study Cards & Self-Check Generator (v1.0.0)',
      summary: 'Breaks down difficult technical steps into source-grounded study cards with built-in self-check prompts.',
      highlights: ['Combines concept explanation, citations & self-testing; listed v1.0.0'],
      contributionNote: 'Creator (2 commits)'
    }
  },
  {
    id: 'agh-plugin-research-workflows',
    name: 'agh-plugin-research-workflows',
    fullName: 'wblxr408/agh-plugin-research-workflows',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'Markdown',
    stars: 0,
    commits: 2,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-plugin-research-workflows',
    demoUrl: null,
    tech: ['Claim Tracing', 'Data Figure Redraw', 'Defense Slides', 'Agnes Plugin'],
    related: ['agh-plugin-market', 'agh-plugin-adrs', 'icmr-experiments'],
    zh: {
      title: 'AGH Research Workflows',
      subtitle: '研究论断溯源、数据重绘图与答辩幻灯修订插件（v1.0.0）',
      summary: '覆盖科研交付后半程的三联工作流：追溯论文论断来源、基于原始数据重绘科研图表、迭代答辩演示文稿。',
      highlights: ['端到端打通证据核验、图表复现与答辩表达，上架 v1.0.0'],
      contributionNote: '独立创作（2 commits）'
    },
    en: {
      title: 'AGH Research Workflows',
      subtitle: 'Claim Tracing, Data-Driven Figure Redraw & Defense Slides (v1.0.0)',
      summary: 'Traces research claims back to source data, redraws figures from verified tables, and refines academic defense decks.',
      highlights: ['End-to-end academic verification & presentation pipeline; listed v1.0.0'],
      contributionNote: 'Creator (2 commits)'
    }
  },
  {
    id: 'agh-plugin-field-distiller',
    name: 'agh-plugin-field-distiller',
    fullName: 'wblxr408/agh-plugin-field-distiller',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'Markdown',
    stars: 0,
    commits: 1,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-plugin-field-distiller',
    demoUrl: null,
    tech: ['Troubleshooting Trace', 'Skill Distillation', 'SKILL.md', 'Agnes Plugin'],
    related: ['agh-plugin-market', 'skill-bookshelf'],
    zh: {
      title: 'AGH Field Distiller',
      subtitle: '排障轨迹蒸馏为可审阅 SKILL.md 自动化插件（v1.0.0）',
      summary: '从真实工程排障轨迹中自动提炼成功路径与避坑反例，草拟结构化可审阅的 SKILL.md。',
      highlights: ['将一次性踩坑经验沉淀为持久可复用 Agent 技能，上架 v1.0.0'],
      contributionNote: '独立创作并上架官方市场'
    },
    en: {
      title: 'AGH Field Distiller',
      subtitle: 'Troubleshooting Trace-to-SKILL.md Distiller (v1.0.0)',
      summary: 'Extracts winning steps and failed detours from real troubleshooting traces to draft reviewable SKILL.md workflows.',
      highlights: ['Turns ad-hoc debugging into durable team skills; listed v1.0.0'],
      contributionNote: 'Creator & marketplace publisher'
    }
  },
  {
    id: 'agh-plugin-submitflow',
    name: 'agh-plugin-submitflow',
    fullName: 'wblxr408/agh-plugin-submitflow',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'Markdown',
    stars: 0,
    commits: 1,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-plugin-submitflow',
    demoUrl: null,
    tech: ['Job Tracking', 'SubmitFlow', 'Local Ledger', 'Agnes Plugin'],
    related: ['submitflow', 'agh-plugin-market', 'agh-plugin-career-map'],
    zh: {
      title: 'AGH SubmitFlow Tracker',
      subtitle: '岗位检索与投递时间线追踪插件（v1.0.0）',
      summary: '将 SubmitFlow 岗位检索、收藏审阅与投递状态更新能力直接接入 Agnes Harness 对话工作流。',
      highlights: ['衔接 SubmitFlow 平台与本地求职追踪账本，上架 v1.0.0'],
      contributionNote: '独立创作并上架官方市场'
    },
    en: {
      title: 'AGH SubmitFlow Tracker',
      subtitle: 'Job Search & Application Timeline Tracker Plugin (v1.0.0)',
      summary: 'Brings SubmitFlow job search, saved listing review, and local application timeline updates directly into Agnes Harness.',
      highlights: ['Connects conversational workflows to local job-tracking records; listed v1.0.0'],
      contributionNote: 'Creator & marketplace publisher'
    }
  },
  {
    id: 'agh-plugin-contextrail',
    name: 'agh-plugin-contextrail',
    fullName: 'wblxr408/agh-plugin-contextrail',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'Markdown',
    stars: 0,
    commits: 1,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-plugin-contextrail',
    demoUrl: null,
    tech: ['ContextRail', 'MCP', 'Evidence Handoff', 'Agnes Plugin'],
    related: ['context-rail', 'agh-plugin-market', 'agh-engineering-memory'],
    zh: {
      title: 'AGH ContextRail Handoff',
      subtitle: '基于 ContextRail MCP 的精确任务交接与原文取证插件（v1.0.0）',
      summary: '通过配置好的 ContextRail MCP 在 Agnes Harness 中精确检索历史交接点与有界原始任务证据。',
      highlights: ['零全量上下文污染的精确 handoff 检索，上架 v1.0.0'],
      contributionNote: '独立创作并上架官方市场'
    },
    en: {
      title: 'AGH ContextRail Handoff',
      subtitle: 'Bounded Handoff & Task Evidence Retrieval Plugin (v1.0.0)',
      summary: 'Locates exact task handoffs and retrieves bounded original evidence via the configured ContextRail MCP server.',
      highlights: ['Precision handoff lookup without context bloat; listed v1.0.0'],
      contributionNote: 'Creator & marketplace publisher'
    }
  },
  {
    id: 'agh-plugin-adrs',
    name: 'agh-plugin-adrs',
    fullName: 'wblxr408/agh-plugin-adrs',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'Markdown',
    stars: 0,
    commits: 1,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-plugin-adrs',
    demoUrl: null,
    tech: ['ADRS', 'Research Desk', 'Evidence Audit', 'Agnes Plugin'],
    related: ['adrs', 'agh-plugin-market', 'agh-plugin-research-workflows'],
    zh: {
      title: 'AGH ADRS Research Desk',
      subtitle: 'ADRS 自主研究启动、状态巡检与留存证据阅览插件（v1.0.0）',
      summary: '在 Agnes Harness 内直接发起获批研究任务、查询 DAG 运行态并调阅 ADRS 留存报告与来源包。',
      highlights: ['将 ADRS 自主研究引擎无缝封装为标准 AGH 插件，上架 v1.0.0'],
      contributionNote: '独立创作并上架官方市场'
    },
    en: {
      title: 'AGH ADRS Research Desk',
      subtitle: 'ADRS Research Trigger, Monitor & Evidence Reader Plugin (v1.0.0)',
      summary: 'Starts owner-approved ADRS research runs, inspects live DAG progress, and reads retained reports and source packages.',
      highlights: ['Exposes the ADRS research engine cleanly inside Agnes Harness; listed v1.0.0'],
      contributionNote: 'Creator & marketplace publisher'
    }
  },
  {
    id: 'agh-plugin-career-map',
    name: 'agh-plugin-career-map',
    fullName: 'wblxr408/agh-plugin-career-map',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'agnes',
    featured: false,
    language: 'Markdown',
    stars: 0,
    commits: 1,
    updated: '2026-11',
    githubUrl: 'https://github.com/wblxr408/agh-plugin-career-map',
    demoUrl: null,
    tech: ['LLM Career Map', 'Role Routes', 'Learning Graph', 'Agnes Plugin'],
    related: ['llm-career-map', 'agh-plugin-market', 'agh-plugin-submitflow'],
    zh: {
      title: 'AGH LLM Career Map',
      subtitle: '六条 AI 岗位路线与前置知识点导航插件（v1.0.0）',
      summary: '连接 LLM Career Map 知识体系，在 Agnes Harness 中检索 Topic 掌握标准、前置依赖与原文链接。',
      highlights: ['支持 6 条岗位路线与 18 个核心 Topic 快速定位，上架 v1.0.0'],
      contributionNote: '独立创作并上架官方市场'
    },
    en: {
      title: 'AGH LLM Career Map',
      subtitle: 'Six-Route AI Career Navigator Plugin (v1.0.0)',
      summary: 'Searches topic criteria and navigates six engineering role routes with prerequisites and source links from LLM Career Map.',
      highlights: ['Interactive route & topic navigator inside Agnes Harness; listed v1.0.0'],
      contributionNote: 'Creator & marketplace publisher'
    }
  },

  /* =========================================================================
     3. ASCEND CANN OPERATORS, HPC, EDGE AI & ROBOTICS
     ========================================================================= */
  {
    id: 'hicann-ops-blas',
    name: 'ops-blas',
    fullName: 'hicann/ops-blas',
    owner: 'hicann',
    visibility: 'public',
    role: 'contributor',
    domain: 'systems',
    featured: true,
    language: 'C++',
    stars: 0,
    commits: 1,
    updated: '2026-10',
    githubUrl: 'https://github.com/hicann/ops-blas',
    demoUrl: null,
    tech: ['C++', 'Ascend C', 'Huawei CANN', 'BLAS', 'Ascend 950PR', 'Csyr2'],
    related: ['hicann-cann-ops-competitions', 'hicann-cann-outreach', 'ascend-com'],
    arch: `flowchart LR
    API[aclblasCsyr2 Host API] --> T[Tiling & Memory Alignment]
    T --> K[Ascend 950PR Vector / Cube Kernel]
    K --> OUT[Complex Symmetric Rank-2 Update]`,
    zh: {
      title: 'Huawei CANN · ops-blas (Csyr2)',
      subtitle: '华为昇腾 CANN 官方 BLAS 算子库贡献 · Ascend 950PR Csyr2 实现',
      summary: '向华为昇腾社区官方 BLAS 算子仓库 hicann/ops-blas 提交 Ascend 950PR 架构下的复数对称秩 2 更新算子 `Csyr2` 实现（`feat(syr2): add Ascend 950PR Csyr2`），进入上游算子库及其社区分支。',
      highlights: [
        '面向昇腾 950PR 硬件架构编写底层 C++ / Ascend C BLAS 算子 `Csyr2`',
        '严格对接 Host Tiling、精度规范与数值边界约束',
        '与社区算子设计文档（cann-ops-competitions）形成设计-实现完整闭环'
      ],
      contributionNote: '华为昇腾 CANN 社区开源贡献者（合并提交至 hicann/ops-blas）'
    },
    en: {
      title: 'Huawei CANN · ops-blas (Csyr2)',
      subtitle: 'Ascend CANN BLAS Operator Contribution · Ascend 950PR Csyr2 Kernel',
      summary: 'Contributed the complex symmetric rank-2 update operator `Csyr2` targeting Huawei Ascend 950PR architecture directly to the `hicann/ops-blas` C++ operator library.',
      highlights: [
        'Implemented Ascend 950PR `Csyr2` BLAS kernel in C++ / Ascend C',
        'Aligned host tiling, memory layout, and complex-number precision verification',
        'Paired end-to-end with published Ascend CANN operator design specifications'
      ],
      contributionNote: 'External C++ contributor to Huawei Ascend CANN (`hicann/ops-blas`)'
    }
  },
  {
    id: 'hicann-cann-ops-competitions',
    name: 'cann-ops-competitions',
    fullName: 'hicann/cann-ops-competitions',
    owner: 'hicann',
    visibility: 'public',
    role: 'contributor',
    domain: 'systems',
    featured: false,
    language: 'C++',
    stars: 0,
    commits: 2,
    updated: '2026-10',
    githubUrl: 'https://github.com/hicann/cann-ops-competitions',
    demoUrl: null,
    tech: ['C++', 'Ascend CANN', 'aclblasChpr', 'aclblasCsyr2', 'Operator Design Spec'],
    related: ['hicann-ops-blas', 'hicann-cann-outreach', 'ascend-com'],
    zh: {
      title: 'CANN Ops Competitions',
      subtitle: '华为昇腾社区算子任务 · aclblasChpr (950) & aclblasCsyr2 设计文档',
      summary: '在华为昇腾社区算子竞赛仓贡献 `aclblasChpr（950）`（复数埃尔米特压缩矩阵秩 1 更新）与 `aclblasCsyr2` 两篇底层算子技术设计文档。',
      highlights: [
        '系统推导压缩存储索引、Tiling 切分策略与流水并行掩盖方案',
        '直接支撑 `hicann/ops-blas` 实际算子代码落地'
      ],
      contributionNote: '华为昇腾社区任务贡献者（2 次合并提交）'
    },
    en: {
      title: 'CANN Ops Competitions',
      subtitle: 'Huawei Ascend Community Specs · aclblasChpr (950) & aclblasCsyr2',
      summary: 'Authored two Ascend CANN community operator design specifications (`aclblasChpr (950)` and `aclblasCsyr2`) covering packed-matrix indexing, host tiling, and pipeline scheduling.',
      highlights: [
        'Formalized memory tiling & vector/cube pipelining for complex BLAS operators',
        'Directly backed the upstream `hicann/ops-blas` C++ implementation'
      ],
      contributionNote: 'External contributor to `hicann/cann-ops-competitions` (2 commits)'
    }
  },
  {
    id: 'hicann-cann-outreach',
    name: 'cann-outreach',
    fullName: 'hicann/cann-outreach',
    owner: 'hicann',
    visibility: 'public',
    role: 'contributor',
    domain: 'systems',
    featured: false,
    language: 'C++',
    stars: 0,
    commits: 5,
    updated: '2026-09',
    githubUrl: 'https://github.com/hicann/cann-outreach',
    demoUrl: null,
    tech: ['C++', 'Ascend C', 'Custom Operators', 'SIMD / Vector'],
    related: ['hicann-ops-blas', 'hicann-cann-ops-competitions'],
    zh: {
      title: 'CANN Outreach · 东南大学专场',
      subtitle: '昇腾 CANN 训练营 4 项基础 Ascend C 算子提交（Sub/Mul/ReLU/Square）',
      summary: '参与华为昇腾 CANN 训练营东南大学专场，在官方 `hicann/cann-outreach` 仓库完整实现并提交 `op_01_sub`、`op_02_mul`、`op_03_relu` 与 `op_04_square` 四个 Ascend C 算子。',
      highlights: [
        '从零完成 Ascend C CopyIn → Compute → CopyOut 三级流水算子实现',
        '全部 4 项自定义算子通过测试并合入官方训练营仓库（5 commits）'
      ],
      contributionNote: '昇腾 CANN 训练营贡献者（5 commits）'
    },
    en: {
      title: 'CANN Outreach · SEU Bootcamp',
      subtitle: '4 Custom Ascend C Operators Submitted (`sub`, `mul`, `relu`, `square`)',
      summary: 'Implemented and submitted four Ascend C custom operators (`op_01_sub`, `op_02_mul`, `op_03_relu`, `op_04_square`) to the official `hicann/cann-outreach` repository during the SEU CANN Bootcamp.',
      highlights: [
        'Built CopyIn → Compute → CopyOut 3-stage Ascend C vector pipelines from scratch',
        'All 4 custom kernels verified and merged upstream (5 commits)'
      ],
      contributionNote: 'External contributor to `hicann/cann-outreach` (5 commits)'
    }
  },
  {
    id: 'ascend-com',
    name: 'Ascend ICT Challenge',
    fullName: 'Private · Huawei ICT Challenge (HPCG / CdistGrad / AReaL)',
    owner: 'Private Archive',
    visibility: 'private',
    role: 'creator',
    domain: 'systems',
    featured: false,
    language: 'C++',
    stars: 0,
    commits: 5,
    updated: '2026-12',
    githubUrl: null,
    demoUrl: null,
    tech: ['C++', 'Kunpeng HPCG', 'Ascend CdistGrad', 'AReaL RL', 'LaTeX', 'Performance Engineering'],
    related: ['hicann-ops-blas', 'hicann-cann-ops-competitions', 'optiz-qwen'],
    zh: {
      title: '华为 ICT 大赛挑战赛优化方案',
      subtitle: '鲲鹏 HPCG + 昇腾 CdistGrad 算子 + AReaL 训练并发优化（私有仓 · 脱敏）',
      summary: '第十一届华为 ICT 大赛挑战赛三赛道系统性能工程：针对鲲鹏 HPCG 复用前扫行依赖、昇腾 CdistGrad 共享 `x2` 块消除冗余广播、以及 AReaL 原始行直接打包微批优化端到端训练达标耗时。',
      highlights: [
        '鲲鹏 HPCG：按真实行依赖复用前扫贡献，压缩边界通信行索引开销',
        '昇腾 CdistGrad：多输出行共享 `x2` 分块并消除公开包装层冗余广播',
        'AReaL 强化学习训练：原始行微批打包复用序列长度，降低前向冗余与并发瓶颈'
      ],
      contributionNote: '私有参赛工程核心成员（脱敏展示，5 commits）'
    },
    en: {
      title: 'Huawei ICT Challenge Systems Optimization',
      subtitle: 'Kunpeng HPCG · Ascend CdistGrad · AReaL Training Optimization (Private · Redacted)',
      summary: 'Three-track high-performance computing effort for the 11th Huawei ICT Challenge: row-dependency reuse in Kunpeng HPCG, shared `x2` tiling and broadcast elimination in Ascend `CdistGrad`, and direct micro-batch packing in AReaL RL training.',
      highlights: [
        'Kunpeng HPCG: reuses forward-sweep contributions along true row dependencies to cut halo indexing cost',
        'Ascend CdistGrad: shares `x2` blocks across output rows and removes redundant broadcast overhead',
        'AReaL RL Training: packs micro-batches directly from raw rows to reduce forward passes and stall time'
      ],
      contributionNote: 'Private competition codebase contributor (redacted showcase, 5 commits)'
    }
  },
  {
    id: 'huawei-os',
    name: 'HUAWEI-OS · 鸿蒙安全审计与可靠续接',
    fullName: 'Private · HarmonyOS Distributed Security Audit & Stateful Handoff (HUAWEI-OS)',
    owner: 'Private Archive',
    visibility: 'private',
    role: 'creator',
    domain: 'systems',
    featured: true,
    language: 'ArkTS / Python',
    stars: 0,
    commits: 42,
    updated: '2026-12',
    githubUrl: null,
    demoUrl: null,
    tech: ['HarmonyOS', 'ArkTS', 'Protobuf v2', 'mTLS', 'SQLite Atomic TX', 'ABAC', 'State Capsule', 'Tamper-Evident Audit'],
    related: ['agent-monitor', 'agent-workspace-runtime', 'harmony-expense', 'context-rail'],
    arch: `flowchart LR
    SRC[Source Device · Control Plane] -->|Signed Protobuf v2 + Device Key Pinning| TR[Authenticated Loopback / Handoff Bus]
    SRC -->|CapsuleBuilder.ets| CAP[System State Capsule · Policy + Risk + Epoch]
    TR --> TGT[Target Device · Execution Plane]
    CAP --> TGT
    TGT -->|Fixed-Order 12-Step Re-Verify & Fail-Closed| EXE[Default-Deny Trusted Executor]
    EXE --> AUD[Correlated Tamper-Evident Audit Ledgers]`,
    zh: {
      title: '华为鸿蒙 OS · 分布式安全审计与状态胶囊可靠续接',
      subtitle: '控制面/执行面双进程零信任审计（Stage 1–3）+ 跨端任务带状态可靠续接（私有仓 · 脱敏）',
      summary: '面向华为鸿蒙 OS 操作系统智能创新的系统级治理与流转框架，融合两大核心主线：一是基于确定性 Protobuf v2 签名、mTLS 语义审计、SQLite 原子事务与固定顺序 12 步目标端复核的分布式 Agent 访问控制与防篡改审计（daac / QBit Stage 1–3）；二是面向跨设备 AI/GUI 任务流转的 ArkTS 系统级状态胶囊（State Capsule）与可靠续执行框架，解决接续慢、上下文断裂与跨端治理失效问题。',
      highlights: [
        '控制面/执行面双进程零信任闭环：确定性 Protobuf v2 签名信封、设备密钥绑定、一次性用户确认（绑定策略版本/epoch/风险等级）、persist-before-ACK 幂等撤销与 fail-closed 健康锁存',
        '双端独立防篡改审计账本关联：覆盖源端权限求交、目标端固定顺序复核（结构/重放/设备信任/ABAC/撤销）、受保护 opaque reference 结果隔离与 mTLS 语义审计桥接',
        '系统级状态胶囊可靠续接（ArkTS 原型）：实现 CapsuleBuilder、CapsuleSerializer、AuditLogger 与 EvidenceExporter，将跨端任务流转从「重做」升级为「带状态续执行」',
        '4 组可复现实验证据闭环：完成 EXP-001 正常恢复、EXP-002 页面漂移处理、EXP-003A 风险升级重确认与 EXP-003B 身份变更阻断验证（42 commits · 5 条核心分支，本地参考实现与模拟验证口径）'
      ],
      contributionNote: '私有系统创新工程核心作者（2026-07-03 建仓，跨 5 分支 42 commits，按隐私规范脱敏展示）'
    },
    en: {
      title: 'HarmonyOS · Distributed Security Audit & Reliable Stateful Handoff',
      subtitle: 'Dual-Process Zero-Trust Audit Control/Execution Planes + ArkTS State Capsule Continuation (Private · Redacted)',
      summary: 'A HarmonyOS-oriented systems innovation framework combining two core pillars: (1) zero-trust distributed agent access control & correlated tamper-evident audit ledgers (deterministic Protobuf v2 signing, device-key pinning, SQLite atomic epochs/revocations, fail-closed health latches & mTLS semantic auditing across Stages 1–3), and (2) an ArkTS system-level State Capsule prototype upgrading cross-device task handoff from restart-from-scratch to verifiable stateful continuation.',
      highlights: [
        'Control & Execution Plane Zero-Trust Loop: deterministic signed Protobuf v2 envelopes, pinned device keys, one-time risk-bound confirmations, persist-before-ACK revocation & fail-closed persistence latches',
        'Independent Tamper-Evident Audit Correlation: fixed-order target-side re-verification (replay, trust, signature, ABAC, revocation), opaque-reference result isolation & mTLS semantic audit bridge',
        'ArkTS State Capsule Continuation: implements CapsuleBuilder, CapsuleSerializer, AuditLogger & EvidenceExporter for resumable cross-device AI/GUI state transfer',
        '4 Verified Experiment Suites: EXP-001 normal recovery, EXP-002 page drift handling, EXP-003A risk-upgrade re-confirmation & EXP-003B identity-change blocking (42 commits across 5 branches; host-reference/simulated validation scope)'
      ],
      contributionNote: 'Core creator of private HarmonyOS systems repo (created Jul 3, 2026 · 42 commits · redacted)'
    }
  },
  {
    id: 'nexus',
    name: 'NEXUS',
    fullName: 'wblxr408/NEXUS',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'systems',
    featured: true,
    language: 'Python',
    stars: 3,
    commits: 30,
    updated: '2026-09',
    githubUrl: 'https://github.com/wblxr408/NEXUS',
    demoUrl: null,
    tech: ['Python', 'ROS2', 'UWB', 'Computer Vision', 'FanciSwarm', 'fcu_core', 'Sensor Fusion'],
    related: ['optiz-qwen', 'srtp-topology'],
    arch: `flowchart LR
    UWB[FanciSwarm UWB Ranging] --> FUS[Coordinate Transform & Fusion]
    VIS[Onboard Vision Detector] --> FUS
    FUS --> ROS[ROS2 fcu_core Node]
    ROS --> DEM[Centimeter-Level Target Tracking Demo]`,
    zh: {
      title: 'NEXUS · 无人机高精度定位',
      subtitle: 'ROS2 + FanciSwarm UWB + 视觉融合无人机目标定位工程（30 commits）',
      summary: '面向无人机系统的厘米级目标定位工程仓库：整合 ROS2 操作系统、FanciSwarm UWB 测距、视觉感知与官方 `fcu_core` 飞控工程，严格分离实测数据、预测结果与外部参考，形成代码-实验-答辩一体化体系。',
      highlights: [
        'ROS2 + UWB + 视觉多传感器坐标转换与定位算法精度横向对比框架',
        '严谨工程纪律：实测记录、预测推算与外部资料分离标记，杜绝无据结论进入答辩',
        '完整涵盖项目索引、模块选型图、实验日志与演示答辩材料（30 commits，3★）'
      ],
      contributionNote: '核心作者（30 commits，3★）'
    },
    en: {
      title: 'NEXUS · UAV Target Localization',
      subtitle: 'ROS2 + FanciSwarm UWB + Vision Fusion UAV Engineering (30 commits)',
      summary: 'A structured UAV target localization engineering workspace uniting ROS2, FanciSwarm UWB ranging, computer vision, and `fcu_core` flight-control packages with disciplined separation of measured experiments vs. projections.',
      highlights: [
        'Multi-sensor UWB + Vision localization benchmark & coordinate frame transformation pipeline',
        'Strict evidence governance separating hardware logs from external references',
        'Complete codebase, architecture module maps, experiments & defense artifacts (30 commits, 3★)'
      ],
      contributionNote: 'Creator & lead systems engineer (30 commits, 3★)'
    }
  },
  {
    id: 'optiz-qwen',
    name: 'optiz-qwen',
    fullName: 'wblxr408/optiz-qwen',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'systems',
    featured: false,
    language: 'Python',
    stars: 1,
    commits: 19,
    updated: '2026-09',
    githubUrl: 'https://github.com/wblxr408/optiz-qwen',
    demoUrl: null,
    tech: ['Python', 'Qwen3.5-2B', 'VLM', 'Edge Inference', 'PPU', 'Evaluation Harness'],
    related: ['ascend-com', 'nexus', 'hicann-ops-blas'],
    zh: {
      title: 'optiz-qwen · 端侧 AI 推理优化',
      subtitle: '东南大学端侧 Qwen3.5-2B VLM 推理优化与评测工作区（19 commits）',
      summary: '面向 PPU 赛道的 Qwen3.5-2B 视觉语言模型端侧部署优化工程，搭建规范的评测脚手架、公开自测链路与权重隔离管理体系。',
      highlights: [
        '集成主办方公开 DNDX 自测评测路径与清晰项目分层结构',
        '本地 ModelScope 权重严格隔离不入库，为算子/量化模块提供可复现基准（19 commits）'
      ],
      contributionNote: '核心作者（19 commits）'
    },
    en: {
      title: 'optiz-qwen · Edge VLM Optimization',
      subtitle: 'SEU Qwen3.5-2B Edge Deployment & Evaluation Workspace (19 commits)',
      summary: 'Edge-deployment optimization workspace for Qwen3.5-2B VLM on the PPU track, featuring an integrated public DNDX evaluation harness and reproducible benchmark scaffolding.',
      highlights: [
        'Integrated DNDX self-test pipeline into the modular evaluation layer',
        'Clean weight isolation and reproducible benchmarking architecture (19 commits)'
      ],
      contributionNote: 'Creator (19 commits)'
    }
  },

  /* =========================================================================
     4. FULL-STACK PRODUCTS, KNOWLEDGE MAPS & INTERACTIVE APPS
     ========================================================================= */
  {
    id: 'llm-career-map',
    name: 'llm-career-map',
    fullName: 'wblxr408/llm-career-map',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'products',
    featured: true,
    language: 'JavaScript',
    stars: 3,
    commits: 1,
    updated: '2026-10',
    githubUrl: 'https://github.com/wblxr408/llm-career-map',
    demoUrl: 'https://llm-master-web.vercel.app',
    tech: ['React', 'Vite', 'JavaScript', 'Mermaid', 'KaTeX', 'Interactive Demos', 'Vercel'],
    related: ['agh-plugin-career-map', 'submitflow', 'skill-bookshelf'],
    arch: `flowchart LR
    SRC[24 Curated Repos · 1,987 Docs] --> MAP[18 Topics × 6 Role Routes]
    MAP --> DEMO[8 Interactive Demos: RAG / Attention / ReAct / MCP / LoRA]
    MAP --> READ[Source-Aware Reader + Progress + Export]`,
    zh: {
      title: 'LLM Career Map · 大模型知识地图',
      subtitle: '24 个资料库 · 1,987 篇文档 · 6 条岗位路线 · 8 组交互机制动画',
      summary: '面向 AI 与计算机学习者的交互式学习与求职知识地图（已上线 Vercel）：串联角色选择→基础→专项→项目证据→求职面试全流程，内置 RAG、Attention、ReAct、MCP、KV Cache、LoRA 等 8 组可步进交互动画。',
      highlights: [
        '体量扎实：24 个开源资料仓库、1,987 份文档（1,206 篇全文 + 781 条出处索引）、7 篇原创指南',
        '6 条完整岗位路线：AI 应用/Agent、ML/LLM 算法、AI Infra、后端、前端、C/C++ 系统',
        '8 组步进交互原理动画：直观演示 RAG、Attention、Chunk Overlap、ReAct、MCP、Streaming、KV Cache 与 LoRA',
        '支持语法高亮、LaTeX 公式、Mermaid、本地书签进度、明暗模式与 JSON/CSV 导出'
      ],
      contributionNote: '独立设计与上线（3★ + Vercel 线上站点）'
    },
    en: {
      title: 'LLM Career Map',
      subtitle: '24 Repos · 1,987 Docs · 6 Role Routes · 8 Interactive Mechanism Demos',
      summary: 'An interactive learning and career navigation platform (live on Vercel) uniting LLM foundations, engineering evidence, and interview preparation with 8 step-by-step interactive demos covering RAG, Attention, ReAct, MCP, KV Cache, and LoRA.',
      highlights: [
        'Comprehensive Corpus: 24 curated repos, 1,987 documents, 18 structured topics & 7 original guides',
        '6 Engineering Role Routes: AI/Agent, ML/LLM, AI Infra, Backend, Frontend & C/C++ Systems',
        '8 Interactive Demos: step-through visualizers for RAG, Attention, ReAct, MCP, Streaming, KV Cache & LoRA',
        'Full Reader Craft: syntax highlighting, KaTeX math, Mermaid diagrams, local progress & JSON/CSV export'
      ],
      contributionNote: 'Creator & publisher (3★, live on Vercel)'
    }
  },
  {
    id: 'submitflow',
    name: 'SubmitFlow',
    fullName: 'wblxr408/SubmitFlow',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'products',
    featured: true,
    language: 'TypeScript',
    stars: 5,
    commits: 8,
    updated: '2026-07',
    githubUrl: 'https://github.com/wblxr408/SubmitFlow',
    demoUrl: null,
    tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'React Query', 'PostgreSQL 16', 'Playwright', 'Docker', 'Edge JWT'],
    related: ['agh-plugin-submitflow', 'llm-career-map'],
    arch: `flowchart LR
    W[Playwright Worker Container] --> PG[(PostgreSQL 16)]
    PG --> SC[6-Dim AI Scoring Engine]
    SC --> NEXT[Next.js 14 Edge JWT + React Query]
    NEXT --> PIPE[Application Tracking Pipeline]`,
    zh: {
      title: 'SubmitFlow',
      subtitle: 'CS/AI 实习校招聚合、六维 AI 评分与自动投递追踪平台（5★）',
      summary: '面向计算机与 AI 学生的全栈招聘情报与投递追踪系统：聚合 500+ 企业与 1000+ 岗位，内置六维加权 AI 推荐评分、Edge Runtime 零依赖 JWT 鉴权与 Playwright 容器化抓取 Worker。',
      highlights: [
        '六维 AI 推荐引擎：综合知名度、技能匹配、城市分级互通、截止紧迫性、转正率与新鲜度衰减',
        'Edge 兼容 JWT 认证：基于 jose HS256 校验，亚毫秒级中间件鉴权零 Node crypto 依赖',
        '三容器解耦架构：web（Next.js）、worker（Playwright + 定时批处理）、postgres 持久化卷',
        '8 家 LLM 服务商降级编排 + React Query 乐观更新无卡顿筛选'
      ],
      contributionNote: '独立全栈开发（8 commits，5★）'
    },
    en: {
      title: 'SubmitFlow',
      subtitle: 'CS/AI Recruiting Aggregator, 6D AI Recommender & Tracker (5★)',
      summary: 'A full-stack internship and campus-recruiting platform for CS/AI students featuring 500+ companies, a six-dimensional AI scoring engine, Edge-compatible JWT auth, and containerized Playwright scraping workers.',
      highlights: [
        '6D AI Scoring Engine: weighs prestige, skill match, tiered city interop, urgency, conversion & freshness',
        'Edge Runtime Auth: sub-millisecond `jose` HS256 middleware with zero Node polyfills',
        '3-Container Docker Architecture: clean split across Next.js web, Playwright worker & PostgreSQL 16',
        'Multi-Provider AI Orchestrator with structured validation and React Query optimistic updates'
      ],
      contributionNote: 'Creator & full-stack engineer (8 commits, 5★)'
    }
  },
  {
    id: 'echostar',
    name: 'EchoStar',
    fullName: 'wblxr408/EchoStar',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'products',
    featured: true,
    language: 'Vue',
    stars: 12,
    commits: 6,
    updated: '2026-06',
    githubUrl: 'https://github.com/wblxr408/EchoStar',
    demoUrl: null,
    tech: ['Vue 3', 'Vite', 'Pinia', 'Express', 'PostgreSQL', 'Redis', 'Map Interaction'],
    related: ['emotionhub', 'harmony-expense'],
    zh: {
      title: 'EchoStar · エコースター',
      subtitle: '与地图深度绑定的小众留声与情绪故事社区（最高星标 12★）',
      summary: '结合地理地图探索、情绪标签表达与地点故事留存的全栈社区产品：支持地图漫步发现附近故事、时光胶囊可见期控制、互动评论收藏体系及完整后台精选审核能力。',
      highlights: [
        'Vue 3 + Vite + Pinia 前端实现高沉浸地图交互、随机漫步流与个人故事中心',
        'Express + PostgreSQL + Redis 后端提供认证、地图索引、通知、举报与公告全套 API',
        '特色时光胶囊与可见时间段机制，GitHub 收获 12★'
      ],
      contributionNote: '核心架构与全栈模板主导（6 commits，12★）'
    },
    en: {
      title: 'EchoStar',
      subtitle: 'Map-Bound Spatial Story & Emotional Audio Community (12★)',
      summary: 'A full-stack location-based story and voice-memory application combining interactive map discovery, emotion tagging, random-walk feeds, time capsules, and content moderation.',
      highlights: [
        'Vue 3 + Vite + Pinia frontend for map exploration, publishing flows & user centers',
        'Express + PostgreSQL + Redis backend handling auth, geo-stories, notifications & moderation',
        'Time-capsule visibility windows & curated discovery — highest-starred public repo (12★)'
      ],
      contributionNote: 'Lead architect & full-stack contributor (6 commits, 12★)'
    }
  },
  {
    id: 'harmony-expense',
    name: 'SEU-SE-HarmonyExpense-App-',
    fullName: 'wblxr408/SEU-SE-HarmonyExpense-App-',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'products',
    featured: false,
    language: 'TypeScript',
    stars: 9,
    commits: 17,
    updated: '2026-03',
    githubUrl: 'https://github.com/wblxr408/SEU-SE-HarmonyExpense-App-',
    demoUrl: null,
    tech: ['HarmonyOS', 'ArkTS', 'TypeScript', 'Java', 'Mobile Engineering', 'Database Design'],
    related: ['emotionhub', 'echostar'],
    zh: {
      title: 'HarmonyExpense · 鸿蒙记账应用',
      subtitle: '东南大学软件工程鸿蒙移动开发与 Java 二次重构工程（9★）',
      summary: '东南大学软件工程导论团队大作业，涵盖原生鸿蒙移动记账全套功能、数据库/API 文档与安全机制，并于第二阶段重构成 Java 工程深化架构实践。',
      highlights: [
        '两代技术演进：第一阶段鸿蒙 ArkTS/TS 移动应用 + 第二阶段 Java 重构演练',
        '文档体系完备：涵盖架构设计、数据库 Schema、API 规范与测试安全手册（17 commits，9★）'
      ],
      contributionNote: '项目发起与两轮核心开发成员（17 commits，9★）'
    },
    en: {
      title: 'HarmonyExpense',
      subtitle: 'HarmonyOS Mobile Expense App & Java Architecture Refactoring (9★)',
      summary: 'Southeast University Software Engineering flagship team project built first as a HarmonyOS TypeScript/ArkTS mobile app and later refactored into Java for architectural practice.',
      highlights: [
        'Two-generation delivery: HarmonyOS mobile client followed by full Java architectural refactoring',
        'Complete engineering documentation: DB schema, API docs, test plan & security spec (17 commits, 9★)'
      ],
      contributionNote: 'Co-creator & core developer across both iterations (17 commits, 9★)'
    }
  },
  {
    id: 'emotionhub',
    name: 'EmotionHub',
    fullName: 'wblxr408/EmotionHub',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'products',
    featured: false,
    language: 'Java',
    stars: 5,
    commits: 20,
    updated: '2026-05',
    githubUrl: 'https://github.com/wblxr408/EmotionHub',
    demoUrl: null,
    tech: ['Java', 'Spring Boot', 'Docker', 'Backend Architecture', 'REST API'],
    related: ['echostar', 'harmony-expense'],
    zh: {
      title: 'EmotionHub',
      subtitle: '东南大学 Java 后端工程化全容器练手平台（20 commits · 5★）',
      summary: '由东南大学学生创立的后端工程实践平台，提供一键全量 Docker 容器启动脚本与标准 Java 服务端分层实践。',
      highlights: ['支持一键全量 Docker 启动部署，快速复现完整服务栈', '20 次持续工程迭代，收获 5★'],
      contributionNote: '核心作者（20 commits，5★）'
    },
    en: {
      title: 'EmotionHub',
      subtitle: 'Java Backend Engineering Practice Platform (20 commits · 5★)',
      summary: 'A containerized Java backend engineering platform initiated at Southeast University with one-command Docker deployment and clean service layering.',
      highlights: ['One-command full-stack Docker bring-up for instant local verification', '20 iterative engineering commits with 5★ community recognition'],
      contributionNote: 'Creator & backend developer (20 commits, 5★)'
    }
  },
  {
    id: 'adopt-your-virtul-pet',
    name: 'adopt-your-virtul-pet',
    fullName: 'hry11111/adopt-your-virtul-pet',
    owner: 'hry11111',
    visibility: 'public',
    role: 'contributor',
    domain: 'products',
    featured: false,
    language: 'TypeScript',
    stars: 0,
    commits: 1,
    updated: '2026-11',
    githubUrl: 'https://github.com/hry11111/adopt-your-virtul-pet',
    demoUrl: null,
    tech: ['TypeScript', 'moeru-ai/airi', 'Multimodal', '2D Layered LCD', 'Docker', 'Desktop Pet'],
    related: ['agh-desktop-pet', 'vigil-by-lanternlight'],
    zh: {
      title: 'WorkBuddy 液晶脸机械猫桌宠',
      subtitle: '外部协作仓 · 基于 airi 的多模态桌宠与《山间一盏》茶铺交付',
      summary: '在团队协作仓中交付完整 WorkBuddy 液晶脸机械猫桌宠版本及路演材料：基于 moeru-ai/airi 底座，融合中文语音情感线索、2D 分层液晶表情、5 种人格、16 款工具与《山间一盏》互动茶铺玩法。',
      highlights: [
        '独立可构建 Docker 交付工程（workbuddy/），课程 PR #21 四项必检全部通过',
        '整合确定性行为状态机、摄像头/麦克风多模态入口与硬件扩展接口'
      ],
      contributionNote: '外部协作仓核心交付贡献者（WorkBuddy 发行版与路演）'
    },
    en: {
      title: 'WorkBuddy LCD-Face Mechanical Cat',
      subtitle: 'External Collaboration · Multimodal Desktop Companion Built on airi',
      summary: 'Delivered the complete WorkBuddy release and roadshow package inside a team repo: a TypeScript Windows desktop companion based on `moeru-ai/airi` with layered 2D LCD expressions, 5 personalities, Chinese voice emotion cues, 16 tools, and a tea-shop mini-game.',
      highlights: [
        'Self-contained Dockerizable delivery passing all 4 mandatory course review checks',
        'Combines deterministic behavior state machines, multimodal A/V hooks & hardware extension interfaces'
      ],
      contributionNote: 'External collaborator delivering the WorkBuddy release'
    }
  },
  {
    id: 'seu-design-competition',
    name: 'SEU-design_competition',
    fullName: 'TimelessWind/SEU-design_competition',
    owner: 'TimelessWind',
    visibility: 'public',
    role: 'contributor',
    domain: 'products',
    featured: false,
    language: 'Python',
    stars: 0,
    commits: 1,
    updated: '2026-04',
    githubUrl: 'https://github.com/TimelessWind/SEU-design_competition',
    demoUrl: null,
    tech: ['Python', 'Competition Engineering', 'Team Collaboration'],
    related: ['4c-2027-solar-terms', 'vigil-by-lanternlight'],
    zh: {
      title: 'SEU Design Competition',
      subtitle: '外部协作仓 · 东南大学计算机设计竞赛项目',
      summary: '参与东南大学团队计算机设计竞赛协作仓库，负责初始工程脚手架与核心 Python 模块提交。',
      highlights: ['团队协作初始化提交与竞赛工程底座搭建'],
      contributionNote: '外部团队协作仓库贡献者'
    },
    en: {
      title: 'SEU Design Competition',
      subtitle: 'External Collaboration · Southeast University Design Contest Repo',
      summary: 'Collaborative Python repository for the Southeast University design competition, contributing the initial project scaffold and core module commit.',
      highlights: ['Authored initial foundation commit for team competition delivery'],
      contributionNote: 'External team repository contributor'
    }
  },
  {
    id: 'vigil-by-lanternlight',
    name: 'Vigil by Lanternlight · 灯影守望',
    fullName: 'Private · Vigil by Lanternlight (Godot 4.7)',
    owner: 'Private Archive',
    visibility: 'private',
    role: 'creator',
    domain: 'products',
    featured: true,
    language: 'GDScript',
    stars: 0,
    commits: 14,
    updated: '2026-12',
    githubUrl: null,
    demoUrl: null,
    tech: ['Godot 4.7', '2.5D Graphics', 'Vulkan', 'Shader', 'Game Design', 'Python Release Pipeline'],
    related: ['4c-2027-solar-terms', 'agh-mountain-gate'],
    zh: {
      title: '《灯影守望》Vigil by Lanternlight',
      subtitle: '2026 开源游戏开发大赛 2.5D 古今穿梭解谜冒险游戏（私有仓 · 脱敏）',
      summary: '取材温州龙湾永昌堡与汤和信俗的 2.5D 解谜冒险作品（Godot 4.7.2 + Vulkan）：打造「灯谱传闻」与「留影合鸣」双体协同解谜机制、暮色灯火光影、实体透印与自动化 Windows 发行打包流水线。',
      highlights: [
        '独创「留影合鸣」机制：录制走位、掌灯与鸣灯动作，让灯影与本体跨位置实时配合解谜',
        '完整工程管线：从白模规范、建筑三视图建模、实机验收至 SHA-256 自动化打包与演示分镜',
        '14 次密集迭代，完整交付 v1.0 Windows 可执行发行版与开发日志 1–3'
      ],
      contributionNote: '私有游戏仓库核心主创（脱敏展示，14 commits）'
    },
    en: {
      title: 'Vigil by Lanternlight',
      subtitle: '2.5D Time-Shifting Puzzle Adventure in Godot 4.7 (Private · Redacted)',
      summary: 'An original 2.5D puzzle-adventure game built in Godot 4.7.2 (Vulkan) for the 2026 Open-Source Game Dev Contest, inspired by Wenzhou Yongchang Castle. Features dual-self "lantern echo" cooperative puzzles, dusk shaders, and an automated release pipeline.',
      highlights: [
        'Lantern Echo Mechanic: record movement and lantern cues so your echo cooperates with you across the level',
        'Production Craft: whitebox-to-final art pipeline, custom audio ambience & SHA-256 Windows release scripts',
        '14 iterative commits delivering v1.0 playable build, devlogs 1–3 & showcase storyboard'
      ],
      contributionNote: 'Private game repo co-creator (redacted showcase, 14 commits)'
    }
  },
  {
    id: '4c-2027-solar-terms',
    name: '2027 4C · 二十四节气多赛道作品集',
    fullName: 'Private · 2027 4C Solar Terms Studio',
    owner: 'Private Archive',
    visibility: 'private',
    role: 'creator',
    domain: 'products',
    featured: false,
    language: 'TypeScript',
    stars: 0,
    commits: 4,
    updated: '2026-10',
    githubUrl: null,
    demoUrl: null,
    tech: ['Three.js', 'Remotion', 'Data Visualization', 'Interactive 3D', 'SCADA Analytics'],
    related: ['vigil-by-lanternlight', 'agh-video-editing-studio'],
    zh: {
      title: '2027 4C · 观天者 & 天时经纬',
      subtitle: '实时三维节气长卷、Remotion 信息可视化与大数据复盘多赛道工程（私有仓 · 脱敏）',
      summary: '面向计算机设计大赛（4C）的多赛道交互媒体与数据可视化作品集：包含实时三维粒子形变长卷《观天者：一寸影，一岁田》、Remotion 五视图信息可视化《天时经纬》以及苏南洪涝与风场 SCADA 大数据作品。',
      highlights: [
        '《观天者》v0.3.0：实时 3D 连续镜头、粒子形变、四季田野与 WAV 分轨声景',
        '《天时经纬》v0.4.0：谷穗/稻叶/田垄视觉编码、Remotion 五泳道与古书翻页今译',
        '大数据赛道：《雨线72》贝碧嘉洪涝复盘与《风场流光》两年中国风场 SCADA 实测分析'
      ],
      contributionNote: '私有参赛工作区作者（脱敏展示，4 commits）'
    },
    en: {
      title: '2027 4C · Observer of Seasons & Seasonal Atlas',
      subtitle: 'Real-Time 3D Interactive Media, Remotion DataViz & Big-Data Suite (Private · Redacted)',
      summary: 'A multi-track digital media and information visualization studio spanning the real-time 3D interactive scroll "Observer of Seasons", the 5-view Remotion data visualization "Seasonal Atlas", and SCADA/flood analytics works.',
      highlights: [
        'Observer of Seasons v0.3: real-time 3D continuous camera, particle morphing & multi-track WAV audio',
        'Seasonal Atlas v0.4: botanical data encoding (grain/canals/fields), Remotion 5-lane studio & offline HTML',
        'Big-Data Works: typhoon flood reconstruction and 2-year wind-farm SCADA visual telemetry'
      ],
      contributionNote: 'Private competition studio author (redacted showcase, 4 commits)'
    }
  },
  {
    id: 'wang-bo-archive',
    name: 'wang-bo-archive',
    fullName: 'wblxr408/wang-bo-archive',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'products',
    featured: false,
    language: 'HTML',
    stars: 1,
    commits: 9,
    updated: '2026-12',
    githubUrl: 'https://github.com/wblxr408/wang-bo-archive',
    demoUrl: 'https://wblxr408.github.io/wang-bo-archive/',
    tech: ['WebGL2 GLSL', 'ES Modules', 'Spring Physics', '3D Canvas Atlas', 'Web Audio', 'Spatial OS UI'],
    related: ['llm-career-map', 'skill-bookshelf'],
    zh: {
      title: 'Wang Bo Archive · Spatial Research OS',
      subtitle: '当前正在浏览的交互式空间研究操作系统作品集（零 CDN 依赖）',
      summary: '将个人作品集重构为浏览器内的交互式空间研究操作系统：自研 WebGL2 GLSL 流体场、Rauno 风格弹簧缩放 Dock、可拖拽悬浮 OS 窗口、真实交互终端、3D 知识星图与 ⌘K 全站命令面板，完整收录全部 54 个参与提交仓库。',
      highlights: [
        '纯零外部构建/CDN 脆弱依赖：内置本地字体、Mermaid 引擎与原生 ES Modules',
        '自研物理弹簧引擎、GLSL 着色器背景、3D 轨道星图与 Web Audio 程序化微音效',
        '支持中英双语、黑曜石暗色 / 陶瓷纸白双主题、键盘全快捷键与移动端自适应'
      ],
      contributionNote: '个人旗舰主页与交互工程试验场（9+ commits）'
    },
    en: {
      title: 'Wang Bo Archive · Spatial Research OS',
      subtitle: 'This Interactive Browser-Based Spatial Research OS Portfolio',
      summary: 'Re-architected as an interactive Spatial Research OS inside the browser: custom WebGL2 GLSL ambient shaders, hyperbolic spring magnification Dock, draggable OS windows, live command terminal, 3D constellation atlas, and ⌘K command palette indexing all 54 repositories.',
      highlights: [
        'Zero CDN Single Points of Failure: locally bundled typography, Mermaid & pure ES Modules',
        'Hand-crafted spring physics, GLSL shader field, 3D perspective star-map & Web Audio micro-synth',
        'Full ZH/EN i18n, Obsidian Dark / Porcelain Light themes, keyboard navigation & responsive sheets'
      ],
      contributionNote: 'Personal flagship portfolio & interactive UI craft lab'
    }
  },

  /* =========================================================================
     5. RESEARCH LINES & PRIVATE RESEARCH REPOS
     ========================================================================= */
  {
    id: 'colt-quantile-tracking',
    name: 'COLT · Online Quantile Tracking',
    fullName: 'Research Track · COLT 2027 (Learning Theory)',
    owner: 'Research Track',
    visibility: 'research',
    role: 'research',
    domain: 'research',
    featured: true,
    language: 'Research',
    stars: 0,
    commits: 0,
    updated: '2026-12',
    githubUrl: null,
    demoUrl: null,
    tech: ['Learning Theory', 'Online Quantile Tracking', 'Minimax Bounds', 'Conformal Prediction', 'Comparison Feedback', 'Lean Formalization'],
    related: ['secon-airweave', 'icmr-experiments', 'icme-reranking', 'multi-conf-essay'],
    arch: `flowchart LR
    FB["Comparison Feedback Bt + Budget K"] --> STAT["Stationary Benchmark BT = c*sqrt(T)"]
    STAT -->|"Excess <= delta"| COST["Forced sqrt(T)/delta Checks + log(1/delta)^(1/3) Lag"]
    COST --> PHASE["Variational Lag-Energy · Phase Transition at Ip"]`,
    zh: {
      title: 'COLT 2027 · 在线分位数追踪与平稳最优性代价',
      subtitle: '学习理论研究 · 二元比对反馈、硬检查预算 K 与分布漂移适应的精确极小极大权衡',
      summary: '面向在线校准、共形预测与自适应风险控制，建立二元比对反馈与路径硬检查预算 K 约束下「保护精确平稳最优性」与「适应分布漂移」之间的精确极小极大权衡：去除对数冗余刻画未知总 Kolmogorov 变差 V 的最优速率，证明将归一化平稳超额压至 δ 以内必同时付出 Ω(min{T, √T/δ}) 次检查与 Ω(min{T, log(1/δ)}^(1/3)) 漂移追踪倍数代价，并揭示临界指数 Iₚ 处的最坏漂移几何相变。',
      highlights: [
        '精确极小极大速率 R(T,K,V)：统一刻画全反馈速率 max{√T, T^(2/3)·V^(1/3)} 与受限检查代价 T/D、T√(V/D)，完全消除对数冗余',
        '精确前导常数下界 Bₜ = √(8p(1-p)/π)·√T + O(1)：证明即便在有界密度下 0 检查可保 O(√T) 速率，逼近精确前导常数仍必耗 Θ(min{T, √T/δ}) 次检查',
        '临界指数 Iₚ 几何相变：经由加权序贯秩检验转化为变分滞后能量问题，Iₚ 以上单次突变即达 1/e 天花板，Iₚ 以下渐进漂移以 Θ(s⁻²) 严格主导 s 次跳变',
        '严谨形式化纪律：配套 Lean 定理声明映射与独立数学审计，严格隔离已证定理与受限单比特反馈探索边界'
      ],
      contributionNote: 'COLT 2027 学习理论主线（含完整定理证明与 Lean 形式化声明映射）'
    },
    en: {
      title: 'COLT 2027 · Stationary Optimality Price in Online Quantile Tracking',
      subtitle: 'Learning Theory · Comparison Feedback, Inspection Budget K & Drift Minimax Tradeoffs',
      summary: 'Establishes the exact minimax tradeoff between protecting exact stationary optimality and adapting to distribution shift in online quantile tracking under comparison feedback and a hard pathwise budget of at most K inspections, uncovering an explicit constrained minimax curve and a phase transition in worst-case drift geometry.',
      highlights: [
        'Exact minimax rate R(T,K,V) for unknown total Kolmogorov variation V and arbitrary budget K without logarithmic overhead',
        'Sharp stationary constant Bₜ = √(8p(1-p)/π)·√T + O(1): matching Bₜ within δ√T demands Θ(min{T, √T/δ}) inspections even on bounded densities',
        'Variational lag-energy proof via weighted sequential-rank tests: exposes critical exponent Iₚ separating 1-jump saturation (1/e) from Θ(s⁻²) gradual-drift dominance',
        'Accompanied by a Lean theorem statement map and disciplined boundary separation for bit-feedback extensions'
      ],
      contributionNote: 'COLT 2027 learning-theory track (complete proofs & Lean theorem map)'
    }
  },
  {
    id: 'secon-airweave',
    name: 'AirWeave (SECON 2027)',
    fullName: 'Research Track · IEEE SECON 2027 (Wireless Edge FL)',
    owner: 'Research Track',
    visibility: 'research',
    role: 'research',
    domain: 'research',
    featured: true,
    language: 'Python',
    stars: 0,
    commits: 0,
    updated: '2026-12',
    githubUrl: null,
    demoUrl: null,
    tech: ['IEEE SECON', 'Multimodal Federated Learning', 'Wireless Uplink Scheduling', 'Paced UDP', 'Rank-1 Compression', 'ARM64 Profiling'],
    related: ['colt-quantile-tracking', 'icmr-experiments', 'icme-reranking', 'multi-conf-essay'],
    arch: `flowchart LR
    DL["Tight Wireless Deadline"] --> ENC["Priority 1: Sensor Encoders + Head"]
    ENC --> AIR["Remaining Airtime · Paced UDP"]
    AIR --> BM["Bitmask: Stalest Trunk Blocks (-90% Feedback)"]
    AIR --> SP["Spec: Quantized Rank-1 (+3.39pp F1, -8.1% Bytes)"]`,
    zh: {
      title: 'AirWeave · 无线多模态联邦学习部分更新协同（SECON 2027）',
      subtitle: '无线边缘系统研究 · 截止期感知限速 UDP、Bitmask 块优先与秩-1 频谱更新',
      summary: '面向紧无线截止期下多模态联邦学习「本地训完却因截断反复丢失稀缺传感器更新」的系统难题，提出交付驱动部分更新协同机制 AirWeave：优先保障传感器编码器与预测头，再将剩余空口时间分配给可独立解码的共享主干更新（Bitmask 块优先与免调度反馈的量化秩-1 因子 Spec），并完成 378 次蜂窝迹回放、ARM64 端侧剖析与真实 Wi-Fi 实测验证。',
      highlights: [
        '分层交付与双编解码：优先护航传感器编码器与预测头；Bitmask 将持续反馈开销从 277.1 kB 压缩至 28.8 kB；Spec 无需反馈直接发送量化秩-1 因子更新整块矩阵',
        '378 次真实蜂窝迹回放（PTB-XL / UCI-HAR / KU-HAR × 9 种蜂窝场景）：Spec 在第 200 轮稀缺模态 macro-F1 领先 Bitmask +3.39 pp（53.55% vs 50.16%），27 组配对胜出 22 组且上行字节再省 8.1%',
        '实机 Wi-Fi 端到端验证：限速 UDP 协同上传将截止期内零字节交付率从 TCP 的 62–74% 骤降至 0.5–8.1%；5 客户端 PTB-XL 场景下 Bitmask 均在 39.8s 达成 35% 稀缺客户端 F1',
        '理论与实验闭环：建立共享前缀交付空窗理论界与块误差分解，完成 ARM64 编解码实测，并诚实归档早期 ModalPulse 方案对照负结果'
      ],
      contributionNote: 'IEEE SECON 2027 无线边缘协同主线（378 次蜂窝回放 + Wi-Fi 实机 + ARM64 剖析）'
    },
    en: {
      title: 'AirWeave · Delivery-Based Partial-Update Wireless FL (SECON 2027)',
      subtitle: 'Wireless Edge Systems · Paced UDP, Bitmask Blocks & Quantized Rank-1 Updates',
      summary: 'Tackles repeated wireless deadline truncation in multimodal federated learning that starves shared trunk parameters of scarce sensor updates. Sends sensor encoders and prediction heads first, then uses remaining airtime for independently decodable Bitmask blocks or feedback-free quantized rank-1 Spec updates.',
      highlights: [
        'Paced UDP + per-modality delivery tracking: Bitmask cuts continuous feedback from 277.1 kB to 28.8 kB while Spec updates full matrices via quantized rank-1 factors with zero scheduling feedback',
        'Across 378 cellular trace replays on three sensing datasets, Spec lifts round-200 scarce-only macro-F1 by +3.39 pp over Bitmask (53.55% vs 50.16%), winning 22/27 paired runs with 8.1% fewer uplink bytes',
        'Live Wi-Fi testbed cuts zero-byte deadline-miss rate from 62–74% (TCP) down to 0.5–8.1%; 5-client PTB-XL Bitmask hits 35% scarce-client F1 across all seeds in 39.8s average',
        'Complete with lossless shared-prefix gap bounds, ARM64 codec profiling & archived ModalPulse ablation controls'
      ],
      contributionNote: 'IEEE SECON 2027 wireless edge research track (378 cellular replays + live Wi-Fi)'
    }
  },
  {
    id: 'icme-reranking',
    name: 'ICME · Best-of-N T2I Reranking',
    fullName: 'Research Track · IEEE ICME 2027 (T2I Reranking)',
    owner: 'Research Track',
    visibility: 'research',
    role: 'research',
    domain: 'research',
    featured: true,
    language: 'Python',
    stars: 0,
    commits: 0,
    updated: '2026-12',
    githubUrl: null,
    demoUrl: null,
    tech: ['IEEE ICME', 'Text-to-Image Reranking', 'Best-of-N Selection', 'VLM Verification', 'Score Calibration', 'HodgeRank'],
    related: ['icme-fewshot-iqa', 'icme-noisy-fewshot', 'icmr-experiments'],
    arch: `flowchart LR
    P["Pool N · BLIP-224 Stage 1"] -->|"Top-K"| VLM["Qwen2-VL-2B Anchored Log-Odds"]
    VLM -->|"Semantic Veto δ=0.5"| F["Final Eligible Set F"]
    F -->|"Post-Veto z-Norm"| WIN["0/187 Flips · -51.4% Reward Calls"]`,
    zh: {
      title: 'ICME 2027 · 文生图免训练 Best-of-N 重排：尺度解耦与两阶段淘汰不变性',
      subtitle: '多媒体生成评测研究 · 翻转阈值 τₓ、后否决可行集标准化与 51.4% 奖励模型省算',
      summary: '系统剖析免训练文生图 Best-of-N 两阶段重排（BLIP 初筛 + Qwen2-VL-2B 语义校验 + PickScore/HPS 偏好融合）中的尺度耦合与淘汰候选泄露问题：推导精确池级翻转阈值 τₓ，证实传统入围集标准化会让已否决候选反过来翻转最终胜者（187/678 组合翻转），提出最终可行集后否决标准化规则，一举清零两阶段翻转并将偏好模型调用削减 51.4%。',
      highlights: [
        '精确翻转阈值与权重解耦：推导池级翻转临界值 τₓ，在 GenAI-Rank（SDXL / DALL-E 3）与 TS2 回放中分离平均权重强度与池内标准差耦合效应',
        '两阶段淘汰候选不变性：初筛入围标准化消除第一阶段 28/1,731 次替换翻转；进一步在语义否决后的最终可行集 F 上标准化，彻底消除第二阶段 187/678（765/4,678）次否决泄露翻转',
        '预算省算与诚实权衡：单图可行时跳过偏好打分可将奖励评估从 5,646 次降至 2,742 次（−51.4%），同时显式量化双候选固定间距权衡 tanh(0.5)≈0.462 与四项人评 MOS 差异边界',
        '端到端预算拆解与昇腾评测：分离初筛剪枝误差与下游重排误差，对比点式 / 循环列表式 / HodgeRank 2B 评审及昇腾/CPU 实测加速（2.37–2.96×）'
      ],
      contributionNote: 'IEEE ICME 2027 多媒体研究（三篇 ICME 之一 · 文生图 Best-of-N 重排）'
    },
    en: {
      title: 'ICME 2027 · Semantic Score Scaling & Candidate Budgets in Best-of-N T2I Reranking',
      subtitle: 'Multimedia Generation · Switch Threshold τₓ, Post-Veto Invariance & 51.4% Reward Savings',
      summary: 'Analyzes score-scale coupling and rejected-candidate leakage in training-free two-stage Best-of-N text-to-image reranking (BLIP + Qwen2-VL-2B + PickScore/HPS). Derives exact switch thresholds τₓ and a post-veto normalization rule over the final eligible set F, eliminating all 187/678 veto-induced winner flips while cutting reward calls by 51.4%.',
      highlights: [
        'Exact switch threshold τₓ decoupling reward weight strength from pool-dispersion coupling on GenAI-Rank (SDXL, DALL-E 3) & TS2',
        'Strict two-stage rejected-candidate invariance: eliminates all 28/1,731 Stage-1 and 187/678 Stage-2 veto-induced winner flips',
        'Cuts shortlist preference-reward evaluations by 51.4% (5,646 → 2,742) while explicitly documenting the two-finalist tanh(0.5) trade-off',
        'Budget error decomposition comparing pointwise, cyclic listwise & HodgeRank 2B judges alongside Ascend/CPU timing (2.37–2.96×)'
      ],
      contributionNote: 'IEEE ICME 2027 research track (1 of 3 ICME papers · Best-of-N T2I Reranking)'
    }
  },
  {
    id: 'icme-fewshot-iqa',
    name: 'ICME · Few-Shot Generated IQA',
    fullName: 'Research Track · IEEE ICME 2027 (Few-Shot IQA · R-TED + PPEB-BMA)',
    owner: 'Research Track',
    visibility: 'research',
    role: 'research',
    domain: 'research',
    featured: true,
    language: 'Python',
    stars: 0,
    commits: 0,
    updated: '2026-12',
    githubUrl: null,
    demoUrl: null,
    tech: ['IEEE ICME', 'Generated IQA', 'Experimental Design', 'R-TED', 'Bayesian Model Averaging', 'Few-Shot Adaptation'],
    related: ['icme-reranking', 'icme-noisy-fewshot', 'icmr-experiments'],
    arch: `flowchart LR
    POOL["Unlabeled Pool U · Frozen Cues"] --> RTED["R-TED: Min Pairwise Gap Var 2tr(Σ·P_S,xx)"]
    RTED -->|"k=4..16 MOS"| BMA["PPEB-BMA: Truncated-t Sign-Constrained Closed Form"]
    BMA --> RES["4-MOS SRCC 0.7107 vs D-opt 0.6996 · Mean vs Evidence Audit"]`,
    zh: {
      title: 'ICME 2027 · 生成图像少标注质量评价：R-TED 主动选样与 PPEB-BMA',
      subtitle: '少样本质量评价研究 · 差值导向转导实验设计与闭式正先验贝叶斯模型平均',
      summary: '面向新生成模型或新评价维度仅有 4–16 个聚合 MOS 评分的极限预算，提出无标签主动选样规则 R-TED 与闭式正斜率约束估计器 PPEB-BMA：在保留截距观测的同时将其排除出排序方差目标，以 O(k|C|d²) 贪心降低两两分差不确定度，并用截断 Student-t 后验解析分离先验缩放与正交残差，跨 5,382 张图像验证少样本排序增益并独立拆解均值修正与证据权重效应。',
      highlights: [
        '差值导向主动选样 R-TED：面向排序任务最小化期望两两分差方差 2tr(Σ·P_S,xx)，规避 D-optimal 过度偏好高范数离群点的问题，复杂度 O(k|C|d²)',
        '闭式符号约束估计 PPEB-BMA：通过尖峰-半柯西残差与截断 Student-t 后验严格保持正先验斜率，无需微调编码器或迭代采样',
        '双基准五标尺实测（5,382 图）：4-MOS 下平均 SRCC 达 0.7107，稳定领先同预测器 D-optimal（0.6996，配对增益 +0.0111 [0.0032, 0.0197]）与随机选样（0.6905）',
        '诚实拆解与边界审计：在固定支持集上独立拆解均值修正（0.7124）与证据加权（0.7018），并完整标注 k=8/16 增益收窄与冻结 HPSv2.1 竞争边界'
      ],
      contributionNote: 'IEEE ICME 2027 多媒体研究（三篇 ICME 之一 · 生成图像少标注质量评价）'
    },
    en: {
      title: 'ICME 2027 · Few-Shot Generated Image Quality Assessment (R-TED & PPEB-BMA)',
      subtitle: 'Few-Shot IQA · Difference-Targeted Active Design & Sign-Constrained Bayesian Averaging',
      summary: 'Adapts frozen image-quality predictors to new generated-image rubrics from just 4–16 aggregate MOS ratings via Ranking-Targeted Transductive Experimental Design (R-TED) and closed-form Prior-Projected Bayesian Model Averaging (PPEB-BMA), isolating mean vs evidence sign constraints across 5,382 images.',
      highlights: [
        'R-TED minimizes pairwise score-gap variance 2tr(Σ·P_S,xx) in O(k|C|d²) without spending scarce labels on intercept variance or outliers',
        'Closed-form PPEB-BMA enforces a strictly positive prior slope via truncated Student-t posteriors without iterative sampling or encoder tuning',
        'Across 5 rubric-dataset panels (5,382 images), 4-MOS mean SRCC reaches 0.7107 vs 0.6996 D-optimal (+0.0111 [0.0032, 0.0197]) and 0.6905 random',
        'Isolates truncated coefficient means (0.7124) from evidence reweighting (0.7018) and honestly maps k=8,16 and zero-shot HPSv2.1 boundaries'
      ],
      contributionNote: 'IEEE ICME 2027 research track (2 of 3 ICME papers · Few-Shot Generated IQA)'
    }
  },
  {
    id: 'icme-noisy-fewshot',
    name: 'ICME · Noisy Few-Shot Reconstruction',
    fullName: 'Research Track · IEEE ICME 2027 (Noisy Labels & Class Counts)',
    owner: 'Research Track',
    visibility: 'research',
    role: 'research',
    domain: 'research',
    featured: true,
    language: 'Python',
    stars: 0,
    commits: 0,
    updated: '2026-12',
    githubUrl: null,
    demoUrl: null,
    tech: ['IEEE ICME', 'Noisy Few-Shot', 'Class-Count Quotas', 'Graph Flow Balance', 'Optimal Transport', 'NLL Risk Guards'],
    related: ['icme-fewshot-iqa', 'icme-reranking', 'icmr-experiments'],
    arch: `flowchart LR
    HIST["Noisy Histogram + True Class Counts"] --> PEEL["O(C) Leaf Peeling -> Within-Label Quotas"]
    PEEL --> DP["Joint Soft Membership (Exact DP / Sinkhorn OT)"]
    DP --> GDA["Rebuilt GDA (71.66% -> 75.35%) + 0.05-nat NLL Guard"]`,
    zh: {
      title: 'ICME 2027 · 噪声标注与类别计数驱动的免训练少样本分类器重建',
      subtitle: '鲁棒少样本识别研究 · O(C) 图流配额识别、DP/OT 联合归属与 0.05-nat 逐查询风险护栏',
      summary: '针对冻结视觉-语言少样本高斯判别式（GDA）易受单张错标支持图拖垮均值与协方差的问题，利用独立记录的真实类别总数与单邻错误图流量平衡，以 O(C) 剥叶算法识别所有非环错标配额，结合精确动态规划（DP）与最优传输（OT）求解组内槽位竞争并重建分类器，同时配备图失配可信度诊断与 0.05-nat 逐查询 NLL 确定性护栏。',
      highlights: [
        '有限样本直方图可识别性：单邻错误图下证明 O(C) 剥叶唯一识别所有非环错标计数，刻画有向环零空间歧义并给出配额偏差的 L₁ 分配误差下界',
        '计数约束判别式重建：用精确 DP / Sinkhorn OT 建模组内槽位竞争并重建类均值与共享散度，10 数据集 4-shot 错标准确率由 71.66% 提至 75.35%（NLL 0.927 → 0.791），优于同计数独立重建（74.47% / 0.824）',
        '图失配保护与 306,060 次查询审计：构建支持集可信度诊断 ρ、选择性全局回退与 0.05-nat 逐查询逐类 NLL 上限护栏，覆盖 84 组失配场景',
        '真实人工错标诚实评估：在分层人工标注上全局配额使全部 6/6 SigLIP 噪声面板精度提升，同时严格区分识别准确率、NLL 与校准 ECE 的不同行为'
      ],
      contributionNote: 'IEEE ICME 2027 多媒体研究（三篇 ICME 之一 · 错标少样本分类器重建）'
    },
    en: {
      title: 'ICME 2027 · Reconstructing Few-Shot Classifiers from Noisy Labels & Class Counts',
      subtitle: 'Robust Few-Shot Learning · O(C) Graph-Flow Quotas, Exact DP/OT & 0.05-nat NLL Guards',
      summary: 'Uses recorded true support class totals and flow balance on a single-neighbor error graph to identify off-cycle mislabel quotas in O(C) time, infer joint soft memberships via exact DP or optimal transport, and rebuild frozen vision-language GDA classifiers with deterministic 0.05-nat query-wise NLL guards.',
      highlights: [
        'Proves O(C) leaf-peeling identifiability of all off-cycle flip counts, characterizes cycle null-space ambiguity & derives L₁ quota-error lower bounds',
        'Count-constrained DP/OT discriminant rebuilding lifts 10-dataset 4-shot accuracy from 71.66% to 75.35% (NLL 0.927 → 0.791), beating independent same-count rebuilding (74.47% / 0.824)',
        'Evaluates credibility diagnostic ρ, selective global fallback & 0.05-nat query-wise NLL guards across 84 mismatch episodes (306,060 queries)',
        'Audits real stratified human noise: global quotas lift accuracy across all 6/6 SigLIP noisy panels while separating recognition accuracy from ECE calibration'
      ],
      contributionNote: 'IEEE ICME 2027 research track (3 of 3 ICME papers · Noisy Few-Shot Reconstruction)'
    }
  },
  {
    id: 'lightweight-uav-active-inspection',
    name: 'Lightweight UAV Active Inspection',
    fullName: 'Private · CSCWD 2027 UAV Active Identification & Abstention',
    owner: 'Private Archive',
    visibility: 'private',
    role: 'creator',
    domain: 'research',
    featured: true,
    language: 'Python',
    stars: 0,
    commits: 3,
    updated: '2026-12',
    githubUrl: null,
    demoUrl: null,
    tech: ['CSCWD', 'ROS 2 Humble', 'Gazebo 11', 'IMU/GNSS/UWB Fusion', 'NLOS Filtering', 'Next-Best-View', 'Selective Abstention'],
    related: ['nexus', 'srtp-topology', 'ruleflow', 'secon-airweave'],
    arch: `flowchart LR
    REF["Reference Image + 1.25s / 10cm Bound"] --> MATCH["Panel-Masked Wear Matching"]
    MATCH --> FUSE["NLOS & Maneuver-Aware IMU/GNSS/UWB Filter"]
    FUSE -->|"<=1 Feasible NBV"| CHECK["Dual Independent Identity & Pose Checks"]
    CHECK --> OUT["92.1–95.0% Recall · 0 False Accepts / Safe Abstain"]`,
    zh: {
      title: 'CSCWD 2027 · 轻量无人机带拒识的主动目标识别与定位',
      subtitle: '具身无人机视觉巡检研究 · 面板掩码磨损匹配、NLOS 融合滤波、单步 NBV 与双独立拒识校准',
      summary: '面向严格时限（1.25 s）与误差上界（10 cm）下的轻量无人机视觉巡检难题：针对同型号目标仅在被遮挡表面磨损处有差异、机动引入位姿漂移叠加 GNSS/UWB 非视距（NLOS）噪声以及视觉误配与位姿漂移相互污染阈值的三重耦合挑战，提出纯 CPU 机载主动巡检闭环——融合面板掩码磨损匹配、NLOS/机动感知融合滤波、至多一步可行最佳视角（NBV）机动与身份/位姿双独立校准拒识机制，完成 4,608 次在线仿真与室内四旋翼实机验证。',
      highlights: [
        '纯 CPU 主动巡检闭环：面板掩码磨损匹配隔离同款外框干扰，结合 NLOS/机动感知 IMU/GNSS/UWB 混合滤波与至多一步可行 NBV 机动暴露遮挡特征',
        '双独立校准安全拒识：将视觉身份校验与位姿漂移校验解耦标定，高不确定场景主动拒识交由人工复核，防止耦合阈值崩溃',
        '大规模在线与消融实证（4,608 次在线试验 + 144 次校准 + 864 次消融）：10 cm / 1.25 s 约束下召回率达 92.1%–95.0%，120 基准与 240 NBV/压力负查询实现 0 误接受',
        '强基线领先与实机飞行验证：三组独立测试集领先 5 个基线 43.0–76.9 pp（主测试集领先 40.4–67.5 pp），并在室内四旋翼实机完成机载 CPU 实时运行验证'
      ],
      contributionNote: '第一作者 · CSCWD 2027 轻量无人机主动巡检研究（私有仓脱敏展示，ROS 2 / Gazebo + 实机验证）'
    },
    en: {
      title: 'CSCWD 2027 · Active Object Identification & Localization with Abstention on Lightweight UAVs',
      subtitle: 'Embodied UAV Inspection · Panel-Masked Wear Matching, NLOS/Maneuver Fusion, 1-Step NBV & Dual Calibrated Abstention',
      summary: 'A CPU-only active UAV inspection loop solving strict 1.25 s / 10 cm localization of identical-model objects differing only in occluded wear under GNSS/UWB NLOS noise and maneuver drift. Combines panel-masked wear matching, NLOS- and maneuver-aware IMU/GNSS/UWB mixture filtering, at most one feasible NBV move, and two independently calibrated identity/pose checks for safe abstention.',
      highlights: [
        'CPU-only active loop pairing panel-masked wear matching with NLOS/maneuver-aware IMU/GNSS/UWB mixture filtering and <=1 feasible NBV move',
        'Decoupled identity and pose calibration checks enable safe abstention for human follow-up without coupled-threshold corruption',
        '4,608 online trials (10 cm, 1.25 s), 144 calibration runs & 864 ablations reach 92.1%–95.0% recall with zero false acceptances across 120 benchmark + 240 NBV/stress negative queries',
        'Beats 5 baselines by 43.0–76.9 pp on 3 independent sets (40.4–67.5 pp primary), confirmed via physical indoor quadrotor onboard flights'
      ],
      contributionNote: 'First author · CSCWD 2027 lightweight UAV active inspection (redacted private repo, ROS 2 / Gazebo + real flights)'
    }
  },
  {
    id: 'graphsci',
    name: 'GraphSci',
    fullName: 'Research Track · GraphSci',
    owner: 'Research Track',
    visibility: 'research',
    role: 'research',
    domain: 'research',
    featured: false,
    language: 'Research',
    stars: 0,
    commits: 0,
    updated: '2026-06',
    githubUrl: null,
    demoUrl: null,
    tech: ['Next.js', 'NestJS BFF', 'PostgreSQL', 'pgvector', 'Temporal', 'LangGraph', 'Knowledge Graph', 'OpenAPI'],
    related: ['adrs', 'agh-plugin-knowledge-graph', 'ascp'],
    arch: `flowchart TD
    P[Papers / Authors / Methods / Datasets] --> KG[Knowledge Graph + pgvector]
    KG --> SP[8 Research Spaces: Explore / Reasoning / Critique / Consensus / Memory Forest]
    SP --> BFF[NestJS BFF · 136 OpenAPI · ETag · SSE]
    BFF --> TMP[Temporal Durable Saga + Python AI/RAG]`,
    zh: {
      title: 'GraphSci · 研究发现操作系统',
      subtitle: '研究主线 · 8 大研究空间、无限画布与论证 DAG 知识发现平台',
      summary: '超越传统论文检索的知识发现平台设计：通过 Explore 无限画布、Reasoning 论证 DAG、Critique 多透镜评审、Memory Forest 分支记忆树等 8 个研究空间，结合 NestJS BFF 与 Temporal 持久化任务流重构科研导航体验。',
      highlights: [
        '8 大协同研究空间：Explore、Reasoning、Create、Critique、Validate、Consensus、Memory Forest 与 AI Everywhere',
        '工程级数据契约：136 个 OpenAPI 契约、pgvector + Prisma、If-Match 乐观锁与 Outbox/Temporal Saga',
        '隐私边界感知 AI：按个人/项目/团队知识层门控，私有手稿外搜自动脱敏'
      ],
      contributionNote: '核心研究愿景与系统架构蓝图'
    },
    en: {
      title: 'GraphSci · Research Discovery OS',
      subtitle: 'Research Track · 8 Research Spaces, Infinite Canvas & Argument DAGs',
      summary: 'A knowledge discovery operating system moving beyond keyword paper search: combines an infinite knowledge-graph canvas, argument DAGs, multi-lens critique, and branching Memory Forests atop a NestJS BFF + Temporal + pgvector architecture.',
      highlights: [
        '8 Research Spaces: Explore, Reasoning, Create, Critique, Validate, Consensus, Memory Forest & AI Everywhere',
        'Production Data Rigor: 136 OpenAPI contracts, pgvector + Prisma, `If-Match` optimistic deletes & Temporal sagas',
        'Privacy-Boundary AI: granular Personal/Project/Team knowledge gating with redacted draft search'
      ],
      contributionNote: 'Core research architecture & system design'
    }
  },
  {
    id: 'ascp',
    name: 'ASCP Framework',
    fullName: 'Research Track · Adaptive Semantic Consistency Preservation',
    owner: 'Research Track',
    visibility: 'research',
    role: 'research',
    domain: 'research',
    featured: false,
    language: 'Research',
    stars: 0,
    commits: 0,
    updated: '2026-05',
    githubUrl: null,
    demoUrl: null,
    tech: ['Formal Methods', 'Dependency Modeling', 'Temporal Logic', 'Constraint Solving', 'IoT Middleware'],
    related: ['ruleflow', 'tapsync', 'homemind'],
    arch: `flowchart LR
    RF[RuleFlow: Static Dependency Discovery] --> TS[TapSync: Constrained Execution]
    TS --> ASCP[ASCP: Adaptive Consistency Evolution]`,
    zh: {
      title: 'ASCP · 自适应语义一致性保持',
      subtitle: '研究主线 · 动态依赖建模、约束执行与规则演化三层理论框架',
      summary: '突破既有工作仅做静态冲突检测的局限，构建 RuleFlow（依赖发现）→ TapSync（约束执行）→ ASCP（自适应演化）三层框架，在规则集动态增删变更下持续维持物联网/智能体系统的语义一致性。',
      highlights: [
        '三层闭环：静态隐式依赖发现、运行时拓扑有序约束执行、环境变化下的自适应边界重算',
        '连接形式化方法（时序逻辑、约束求解）与真实智能家居/分布式中间件工程',
        '与 CSCWD 录用工作一脉相承的核心学术主线'
      ],
      contributionNote: '核心科研主线框架'
    },
    en: {
      title: 'ASCP · Adaptive Semantic Consistency Preservation',
      subtitle: 'Research Track · 3-Layer Dynamic Dependency & Adaptive Evolution Framework',
      summary: 'Goes beyond static conflict detection by unifying RuleFlow (dependency discovery), TapSync (runtime constraint enforcement), and ASCP (adaptive boundary evolution) to preserve semantic consistency under dynamic rule changes.',
      highlights: [
        'Three-layer formal architecture: Discovery → Constrained Execution → Adaptive Evolution',
        'Bridges temporal logic & constraint solving with practical IoT / multi-agent middleware',
        'Extends peer-reviewed CSCWD dependency research into adaptive runtime consistency'
      ],
      contributionNote: 'Core academic research framework'
    }
  },
  {
    id: 'ruleflow',
    name: 'RuleFlow',
    fullName: 'Research Track · RuleFlow (CSCWD)',
    owner: 'Research Track',
    visibility: 'research',
    role: 'research',
    domain: 'research',
    featured: false,
    language: 'Research',
    stars: 0,
    commits: 0,
    updated: '2025-11',
    githubUrl: null,
    demoUrl: null,
    tech: ['Static Analysis', 'Dependency Graph', 'TAP Rules', 'Graph Algorithms', 'CSCWD'],
    related: ['tapsync', 'ascp', 'homemind', 'hausragen'],
    zh: {
      title: 'RuleFlow · TAP 语义依赖发现',
      subtitle: '研究主线 · 面向触发-动作规则系统的隐式依赖静态发现（CSCWD）',
      summary: '针对触发-动作编程（TAP）中「规则 A 隐式影响规则 B」引发的级联故障，通过静态解析触发域与动作副作用构建有向语义依赖图，并对冲突类型与严重性进行形式化分类。',
      highlights: [
        '自动挖掘直接矛盾、资源争用、顺序敏感与级联副作用四类隐式耦合',
        '方法已获国际计算机支持协同设计大会（CSCWD）同行评审录用',
        '导出结构化依赖图直接驱动 TapSync 运行时执行守护'
      ],
      contributionNote: 'CSCWD 科研成果核心方法'
    },
    en: {
      title: 'RuleFlow · Semantic Dependency Discovery',
      subtitle: 'Research Track · Static Hidden-Dependency Analysis for TAP Systems (CSCWD)',
      summary: 'Statically analyzes Trigger-Action Programming (TAP) rule sets to uncover hidden couplings where Rule A’s action side-effects silently perturb Rule B’s trigger domain, classifying cascading conflicts before deployment.',
      highlights: [
        'Classifies contradiction, resource contention, ordering sensitivity & cascading side effects',
        'Accepted at the International Conference on Computer Supported Cooperative Work in Design (CSCWD)',
        'Produces structured dependency graphs consumed directly by TapSync at runtime'
      ],
      contributionNote: 'Peer-reviewed CSCWD research track'
    }
  },
  {
    id: 'tapsync',
    name: 'TapSync',
    fullName: 'Research Track · TapSync',
    owner: 'Research Track',
    visibility: 'research',
    role: 'research',
    domain: 'research',
    featured: false,
    language: 'Research',
    stars: 0,
    commits: 0,
    updated: '2026-02',
    githubUrl: null,
    demoUrl: null,
    tech: ['Execution Middleware', 'Topological Scheduling', 'Conflict Resolution', 'Reactive Systems'],
    related: ['ruleflow', 'ascp', 'homemind'],
    zh: {
      title: 'TapSync · 语义一致性执行中间件',
      subtitle: '研究主线 · 低于 10ms 开销的并发 TAP 规则拓扑有序调度中间件',
      summary: '与 RuleFlow 配套的运行时约束执行中间件：拦截并发触发的规则指令，对照依赖图动态规划拓扑执行序，实时阻断写后读与并发状态竞态。',
      highlights: [
        '消费 RuleFlow 依赖图，在单次规则分派 <10ms 开销内完成拓扑调度与冲突拦截',
        '弥合「发现依赖」与「保障真实执行正确」之间的工程鸿沟'
      ],
      contributionNote: 'RuleFlow-TapSync-ASCP 研究闭环执行层'
    },
    en: {
      title: 'TapSync · Consistency Enforcement Middleware',
      subtitle: 'Research Track · Sub-10ms Topological Scheduling for Concurrent TAP Rules',
      summary: 'The runtime counterpart to RuleFlow: intercepts concurrent rule dispatches, computes dependency-respecting topological execution schedules, and prevents write-after-read races with <10ms overhead.',
      highlights: [
        'Real-time conflict prevention & topological ordering in <10ms per dispatch',
        'Closes the loop between static dependency discovery and live execution safety'
      ],
      contributionNote: 'Execution-layer research system paired with RuleFlow'
    }
  },
  {
    id: 'agent-re',
    name: 'Agent Reverse Engineering',
    fullName: 'Research Track · Agent Reverse Engineering',
    owner: 'Research Track',
    visibility: 'research',
    role: 'research',
    domain: 'research',
    featured: false,
    language: 'Research',
    stars: 0,
    commits: 0,
    updated: '2026-04',
    githubUrl: null,
    demoUrl: null,
    tech: ['Ghidra', 'IDA', 'MCP', 'Code Graph', 'Behavioral Analysis'],
    related: ['adrs', 'atr', 'agh-plugin-bughunter-code-review'],
    zh: {
      title: 'Agent 逆向工程与代码图分析',
      subtitle: '探索研究 · 结合 Ghidra / IDA / MCP 解析智能体内部行为与结构',
      summary: '将二进制逆向工具（Ghidra、IDA）与 MCP 智能体工作流交叉结合，通过代码图提取与行为追踪理解复杂软件与智能体运行时的底层机制。',
      highlights: ['结合逆向分析工具与自动化代码图谱，打通系统底层理解与 Agent 安全架构设计'],
      contributionNote: '前沿交叉探索方向'
    },
    en: {
      title: 'Agent Reverse Engineering',
      subtitle: 'Exploration Track · Binary & Behavioral Code-Graph Analysis via Ghidra/IDA/MCP',
      summary: 'Applies reverse-engineering tooling (Ghidra, IDA) coupled with MCP agent workflows to extract code graphs and decode the internal mechanics of complex runtimes and agent binaries.',
      highlights: ['Cross-pollinates binary analysis with automated code-graph and agent security research'],
      contributionNote: 'Exploratory systems & security research track'
    }
  },
  {
    id: 'srtp-topology',
    name: 'SRTP Network Topology & Config Distribution',
    fullName: 'Private · Team SRTP (VLM Topology + Config Routing)',
    owner: 'Team Private',
    visibility: 'private',
    role: 'contributor',
    domain: 'research',
    featured: false,
    language: 'Python',
    stars: 0,
    commits: 2,
    updated: '2026-08',
    githubUrl: null,
    demoUrl: null,
    tech: ['Python', 'VLM', 'YOLO', 'OCR', 'Semantic Graph', 'Config Distribution'],
    related: ['nexus', 'icmr-experiments'],
    zh: {
      title: 'SRTP 网络拓扑理解与配置项分发',
      subtitle: '团队科研私有仓（脱敏）· VLM + YOLO + OCR 物理拓扑图恢复与语义分发',
      summary: '东南大学 SRTP 团队科研项目：融合原始拓扑图、YOLO 节点检测与 OCR 上下文，经 VLM 恢复物理连接输出 `topology_graph_v1`，并由 `nextgen_config_distribution_v07` 按确认拓扑语义路由配置项分发。',
      highlights: [
        '清晰双模块边界：raw_vlm + rich context 恢复 `semantic_graph_v2` → 稳定契约 `topology_graph_v1`',
        '保留兼容适配器与历史配置基线对比，严格隔离实验室上下游边界'
      ],
      contributionNote: 'SRTP 科研团队协作提交（私有仓脱敏展示，2 commits）'
    },
    en: {
      title: 'SRTP Network Topology & Config Distribution',
      subtitle: 'Private Team Research (Redacted) · VLM + YOLO + OCR Physical Topology Recovery',
      summary: 'SEU SRTP collaborative research pipeline recovering physical network topology graphs (`topology_graph_v1`) from raw diagrams, YOLO detections, and OCR via VLMs, driving semantic configuration-item routing (`v0.7`).',
      highlights: [
        'Two-stage architecture: multimodal VLM graph recovery → contract-bound semantic config routing',
        'Maintains strict boundary adapters and reproducible baseline checkpoints'
      ],
      contributionNote: 'Team SRTP contributor (private repo redacted, 2 commits)'
    }
  },
  {
    id: 'icmr-experiments',
    name: 'ICMR 2027 · Multimodal Vector Lakes',
    fullName: 'Private · ACM ICMR 2027 Nullspace Steering & Four-Route Archive',
    owner: 'Private Archive',
    visibility: 'private',
    role: 'creator',
    domain: 'research',
    featured: true,
    language: 'Python',
    stars: 0,
    commits: 1,
    updated: '2026-12',
    githubUrl: null,
    demoUrl: null,
    tech: ['ACM ICMR', 'Multimodal Retrieval', 'FAISS HNSW', 'Nullspace Steering', 'Dual QP', 'Fisher Gating', 'Zero-Reindex'],
    related: ['colt-quantile-tracking', 'secon-airweave', 'multi-conf-essay', 'adrs'],
    arch: `flowchart LR
    Q["Raw Cross-Modal Query q"] --> S1["Stage 1: Σ_T^-1 + Dual QP Nullspace Steering"]
    S1 -->|"Escapes 99.9% HNSW Island"| ANN["Frozen Unified FAISS HNSW (Zero Re-Index)"]
    ANN -->|"Top-K (16–32)"| S2["Stage 2: Pooled-Fisher Gate + Raw Cosine (~20µs)"]
    S2 --> OUT["98.5–100% Oracle Recovery · 12–34× Less Leakage"]`,
    zh: {
      title: 'ICMR 2027 · 统一多模态向量湖双平面零空间转向与图陷阱逃逸',
      subtitle: '多媒体检索研究 · 零重索引零元数据逃逸 FAISS HNSW 模态孤岛图陷阱',
      summary: '通过直接解剖 14,976 至 1,000,000 向量规模的真实 FAISS HNSW Level-0 邻接图，首次揭示统一多模态向量湖中的「模态孤岛图陷阱」：98.30%–99.998% 源模态顶点零跨模态连边，导致即便 100% 理想元数据预过滤（IDSelector）在 efSearch=1024（10.5–13.9 ms）下 Hit@1 仍坍塌至 0.0%–4.0%。提出无需重索引与元数据列的双平面最大间隔零空间转向，以 ~20 µs/query 开销实现跨 7 大冻结模型家族的近全量恢复与百万级 HNSW 逃逸（同步归档早期四路线对照实验库）。',
      highlights: [
        '解剖真实 FAISS Level-0 邻接图发现「模态孤岛图陷阱」：98.30%–99.998% 源顶点缺失跨模态出边，阐明为何原生元数据预过滤在冻结混合向量湖上彻底失灵',
        'Stage 1 目标零空间转向：仅用目标协方差 Σₜ 最小化目标流形排序畸变（Theorem 1），并以侵入校准对偶二次规划推广至 M≥3 异构复合查询（Theorem 2）',
        'Stage 2 混合 Fisher 联合门控与原余弦无损还原：仅在 Top-K（K=16–32）候选上以 ~20 µs/query 完成过滤与原始余弦恢复（Corollary 3），无需成对标注',
        '实证覆盖 7 大冻结模型家族（含 7B 指令多模态大模型 VLM2Vec-Qwen2VL-7B 与音文 CLAP）：98.5%–100.0% 过滤理想恢复、真实四模态湖视觉泄漏降 12×–34×、1M 规模延迟降 1.6×–2.7×'
      ],
      contributionNote: 'ACM ICMR 2027 多媒体检索主线（私有仓脱敏展示，含早期四路线基线归档）'
    },
    en: {
      title: 'ICMR 2027 · Dual-Plane Nullspace Steering for Unified Multimodal Vector Lakes',
      subtitle: 'Multimedia Retrieval · Zero-Reindex Escape from FAISS HNSW Modality-Island Trapping',
      summary: 'Direct level-0 adjacency anatomy on real FAISS HNSW indices (14,976 to 1,000,000 vectors) uncovers Modality-Island Graph Trapping: 98.30%–99.998% of source vertices have zero level-0 edges crossing into the target modality, causing even 100% oracle IDSelector pre-filtering to collapse to 0.0%–4.0% Hit@1. Introduces zero-reindex, zero-metadata Dual-Plane Max-Margin Nullspace Steering achieving 98.5%–100.0% oracle recovery in ~20 µs/query (alongside earlier 4-route baseline archive).',
      highlights: [
        'Uncovers Modality-Island Graph Trapping on real 14.9K–1M FAISS HNSW graphs (98.30%–99.998% zero cross-modal level-0 edges)',
        'Stage 1 minimizes target-manifold distortion using target covariance Σₜ alone (Theorem 1), extended to M≥3 composite lakes via intrusion-calibrated dual QP (Theorem 2)',
        'Stage 2 filters only top-K (16–32) candidates with pooled-covariance Fisher union gates & exact raw-cosine restoration in ~20 µs/query without paired labels (Corollary 3)',
        '98.5%–100.0% filtered-oracle recovery across 7 frozen model families (incl. 7B MLLMs & CLAP), 12×–34× lower visual leakage in a 4-modality lake & 1.6×–2.7× lower latency at 1M scale'
      ],
      contributionNote: 'ACM ICMR 2027 multimedia retrieval track (redacted private archive)'
    }
  },
  {
    id: 'multi-conf-essay',
    name: 'Multi-Conference Research Synthesis',
    fullName: 'Private · CSCWD / SECON / ICME / ICMR / COLT Workspace',
    owner: 'Private Archive',
    visibility: 'private',
    role: 'creator',
    domain: 'research',
    featured: false,
    language: 'Python',
    stars: 0,
    commits: 6,
    updated: '2026-03',
    githubUrl: null,
    demoUrl: null,
    tech: ['Academic Research', 'CSCWD', 'SECON', 'ICME', 'ICMR', 'COLT', 'Static Audit'],
    related: ['icmr-experiments', 'ruleflow', 'ascp'],
    zh: {
      title: '多顶会科研调研与代码质量审计库',
      subtitle: '学术科研私有仓（脱敏）· 覆盖 CSCWD / SECON / ICME / ICMR / COLT 五会议',
      summary: '汇总多方向学术调研、论文实验代码与系统安全/稳定性修复（环检测、空指针防护、递归栈边界、JSON 安全与前端 XSS 防护）的综合科研工作库。',
      highlights: ['跨越 CSCWD、SECON、ICME、ICMR、COLT 五大会议调研与实验脚本沉淀（6 commits）'],
      contributionNote: '私有科研仓库作者（脱敏展示，6 commits）'
    },
    en: {
      title: 'Multi-Conference Research Synthesis',
      subtitle: 'Private Academic Workspace (Redacted) · CSCWD / SECON / ICME / ICMR / COLT',
      summary: 'Unified research workspace spanning five academic venues with cross-conference survey reports, resource-coordination prototypes, and defensive code hardening (cycle detection, recursion bounds, XSS & JSON safety).',
      highlights: ['Synthesizes literature & prototypes across CSCWD, SECON, ICME, ICMR & COLT (6 commits)'],
      contributionNote: 'Private research repo author (redacted showcase, 6 commits)'
    }
  },

  /* =========================================================================
     6. SOFTWARE ARCHITECTURE & CS FOUNDATIONS
     ========================================================================= */
  {
    id: 'qt-seu',
    name: 'Qt',
    fullName: 'wblxr408/Qt',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'foundations',
    featured: false,
    language: 'C++',
    stars: 6,
    commits: 6,
    updated: '2026-09',
    githubUrl: 'https://github.com/wblxr408/Qt',
    demoUrl: null,
    tech: ['C++', 'Qt', 'Desktop GUI', 'Signals & Slots'],
    related: ['studio-cpp-seu', 'seu-sa-02'],
    zh: {
      title: 'SEU Qt C++ 桌面工程合集',
      subtitle: '东南大学暑期 Qt 满分实践项目集（6★）',
      summary: '东南大学 C++ / Qt 桌面应用课程实践合集，包含完整界面交互与事件驱动工程实现，在同学间收获 6★ 参考收藏。',
      highlights: ['完整 Qt 信号槽架构与多窗体桌面实战，满分交付（6 commits，6★）'],
      contributionNote: '独立完成（6 commits，6★）'
    },
    en: {
      title: 'SEU Qt C++ Projects',
      subtitle: 'Southeast University Qt Desktop Engineering Collection (6★)',
      summary: 'Full-score C++/Qt desktop software projects built during Southeast University summer engineering labs, starred by 6 fellow students.',
      highlights: ['Signals-and-slots desktop architecture & multi-window GUI workflows (6 commits, 6★)'],
      contributionNote: 'Creator (6 commits, 6★)'
    }
  },
  {
    id: 'seu-sa-02',
    name: 'SEU_SA_02',
    fullName: 'wblxr408/SEU_SA_02',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'foundations',
    featured: false,
    language: 'Python',
    stars: 1,
    commits: 9,
    updated: '2026-06',
    githubUrl: 'https://github.com/wblxr408/SEU_SA_02',
    demoUrl: null,
    tech: ['Python', 'Software Architecture', 'Team Engineering', 'Design Patterns'],
    related: ['seu-sa-wb', 'harmony-expense'],
    zh: {
      title: 'SEU Software Architecture · 团队大作业',
      subtitle: '东南大学软件学院软件体系结构课程大型团队工程（9 commits）',
      summary: '东南大学软件学院软件体系结构（SA）课程第二阶段五人团队项目，实践分层解耦、模块契约与架构演化文档。',
      highlights: ['多成员协作架构设计与 Python 模块实现（9 commits）'],
      contributionNote: '仓库维护与核心开发成员（9 commits）'
    },
    en: {
      title: 'SEU Software Architecture · Team Project',
      subtitle: 'SEU Software Architecture Course Major Team System (9 commits)',
      summary: 'Five-member Southeast University Software Architecture course project practicing layered decoupling, module contracts, and architectural evolution.',
      highlights: ['Collaborative architectural design & Python implementation (9 commits)'],
      contributionNote: 'Repo maintainer & core developer (9 commits)'
    }
  },
  {
    id: 'seu-sa-wb',
    name: 'SEU_SA_WB',
    fullName: 'wblxr408/SEU_SA_WB',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'foundations',
    featured: false,
    language: 'Python',
    stars: 1,
    commits: 3,
    updated: '2026-04',
    githubUrl: 'https://github.com/wblxr408/SEU_SA_WB',
    demoUrl: null,
    tech: ['Python', 'Pipe-and-Filter', 'Event-Driven', 'Layered Architecture', 'OOP'],
    related: ['seu-sa-02'],
    zh: {
      title: 'SEU SA · 多架构风格对比实验',
      subtitle: '用不同软件体系结构风格重构同一小型系统的对照实验',
      summary: '东南大学软件体系结构个人实验仓库：分别以主程序-子程序、面向对象、事件驱动、管道-过滤器等经典架构风格实现同一业务问题并横向剖析权衡。',
      highlights: ['直观对比 4+ 经典架构风格的可扩展性与耦合差异（3 commits）'],
      contributionNote: '独立实验仓库（3 commits）'
    },
    en: {
      title: 'SEU SA · Multi-Style Architecture Labs',
      subtitle: 'Comparative Software Architecture Style Implementations in Python',
      summary: 'Individual Software Architecture lab implementing the same software problem across distinct architectural styles (Main-Subroutine, OOP, Event-Driven, Pipe-and-Filter) to compare trade-offs.',
      highlights: ['Side-by-side structural comparison of classic architectural patterns (3 commits)'],
      contributionNote: 'Creator (3 commits)'
    }
  },
  {
    id: 'studio-cpp-seu',
    name: 'studio_cpp_seu',
    fullName: 'wblxr408/studio_cpp_seu',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'foundations',
    featured: false,
    language: 'C++',
    stars: 3,
    commits: 2,
    updated: '2025-09',
    githubUrl: 'https://github.com/wblxr408/studio_cpp_seu',
    demoUrl: null,
    tech: ['C++', 'Algorithms', 'SEU Foundations'],
    related: ['qt-seu', 'notes-and-papers-seu'],
    zh: {
      title: 'SEU C++ Studio',
      subtitle: '东南大学 C++ 编程实践与语法特性实验库（3★）',
      summary: '东南大学阶段沉淀的 C++ 编程练习、新特性探索与系统基础代码存档。',
      highlights: ['C++ 核心特性实验与工程启蒙存档（3★）'],
      contributionNote: '独立维护（2 commits，3★）'
    },
    en: {
      title: 'SEU C++ Studio',
      subtitle: 'Southeast University C++ Practice & Feature Lab (3★)',
      summary: 'Foundational C++ programming exercises and modern language-feature explorations archived at Southeast University.',
      highlights: ['Early C++ engineering foundations & practice archive (3★)'],
      contributionNote: 'Creator (2 commits, 3★)'
    }
  },
  {
    id: 'notes-and-papers-seu',
    name: 'notes-and-papers-of-SEUer-s-cs',
    fullName: 'wblxr408/notes-and-papers-of-SEUer-s-cs',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'foundations',
    featured: false,
    language: 'Markdown',
    stars: 1,
    commits: 4,
    updated: '2025-09',
    githubUrl: 'https://github.com/wblxr408/notes-and-papers-of-SEUer-s-cs',
    demoUrl: null,
    tech: ['CS Notes', 'Academic Papers', 'SEU Open Knowledge'],
    related: ['studio-ai-notes', 'llm-career-map'],
    zh: {
      title: 'SEU CS 笔记与论文存档',
      subtitle: '东南大学计算机核心课程笔记与精读论文资料库',
      summary: '整理归档东南大学计算机科学与软件工程阶段的核心课程笔记、复习脉络与论文资料。',
      highlights: ['早期公开知识沉淀，后演化为 LLM Career Map 等系统化知识平台（4 commits）'],
      contributionNote: '独立归档（4 commits）'
    },
    en: {
      title: 'SEU CS Notes & Papers Archive',
      subtitle: 'Southeast University Computer Science Study Notes & Paper Collection',
      summary: 'Open archive of undergraduate computer science study notes, exam syntheses, and annotated papers from Southeast University.',
      highlights: ['Early public knowledge archive that evolved into structured platforms like LLM Career Map'],
      contributionNote: 'Creator (4 commits)'
    }
  },
  {
    id: 'studio-ai-notes',
    name: 'studio_AI_notes',
    fullName: 'wblxr408/studio_AI_notes',
    owner: 'wblxr408',
    visibility: 'public',
    role: 'creator',
    domain: 'foundations',
    featured: false,
    language: 'Markdown',
    stars: 1,
    commits: 1,
    updated: '2025-09',
    githubUrl: 'https://github.com/wblxr408/studio_AI_notes',
    demoUrl: null,
    tech: ['AI Intro', 'Optimization Theory', 'Probability Theory'],
    related: ['notes-and-papers-seu', 'llm-career-map'],
    zh: {
      title: 'AI 数学与理论基础笔记',
      subtitle: '人工智能导论、最优化方法与概率论系统笔记',
      summary: '涵盖人工智能导论、凸优化与最优化方法、概率统计核心推导的开源学习笔记。',
      highlights: ['夯实机器学习与智能体决策背后的数学基础'],
      contributionNote: '独立归档'
    },
    en: {
      title: 'AI Theory & Math Notes',
      subtitle: 'Intro to AI, Optimization Methods & Probability Study Notes',
      summary: 'Structured study notes covering Introduction to Artificial Intelligence, numerical optimization methods, and probability theory.',
      highlights: ['Mathematical foundation underlying ML, RL & autonomous agent design'],
      contributionNote: 'Creator'
    }
  }
];

/**
 * 16-Month Chronological Creation Waves (2025.09 -> 2026.12)
 * Strictly grounded in verified GitHub API `created_at` (40 owned public repos),
 * verified first-commit dates (7 external repos), and milestone months (9 redacted private repos).
 * Sum = 56 repos (explicitly preserving quiet trough months with 0 new repos).
 */
export const TIMELINE_WAVES = [
  {
    month: '2025.09',
    count: 4,
    kind: 'peak',
    tag: { zh: '▲ 波峰 · SEU CS 建档起步', en: '▲ PEAK · SEU CS Foundations' },
    title: { zh: '9 月集中建仓：Qt 工程、C++ 与 CS/AI 笔记体系', en: 'Sept Kickoff: Qt C++, Core CS & AI Math Notes' },
    desc: {
      zh: '2025-09-25 单日集中建立 4 个基础仓：Qt 满分大作业、东南大学 CS 论文资料库、C++ 工程与 AI 数学笔记，奠定后续全部系统的底层功底。',
      en: 'Established 4 foundational repos on Sep 25, 2025: Qt C++ app, SEU CS archives, C++ lab & AI math notes.'
    },
    repos: [
      { id: 'qt-seu', date: '09-25' },
      { id: 'studio-cpp-seu', date: '09-25' },
      { id: 'notes-and-papers-seu', date: '09-25' },
      { id: 'studio-ai-notes', date: '09-25' }
    ]
  },
  {
    month: '2025.10',
    count: 1,
    kind: 'normal',
    tag: { zh: '↘ 移动全栈深耕', en: '↘ HarmonyOS + Java Sprint' },
    title: { zh: 'HarmonyExpense 鸿蒙/Java 双代记账应用立项', en: 'HarmonyExpense Dual-Gen App Launch' },
    desc: {
      zh: '2025-10-20 建立 SEU-SE-HarmonyExpense-App-（9★），深耕 ArkTS 鸿蒙端与 Java 后端完整工程闭环。',
      en: 'Launched SEU-SE-HarmonyExpense-App- (9★) spanning ArkTS HarmonyOS and Java backend.'
    },
    repos: [{ id: 'harmony-expense', date: '10-20' }]
  },
  {
    month: '2025.11',
    count: 0,
    kind: 'trough',
    tag: { zh: '▽ 波谷 · 沉淀与持续迭代', en: '▽ TROUGH · Consolidation' },
    title: { zh: '无新建公开仓 · 聚焦课程工程与鸿蒙项目打磨', en: 'Quiet Consolidation · Deepening Active Coursework' },
    desc: {
      zh: '零新仓波谷期：专注推进已有工程迭代与软件工程核心课程积累。',
      en: 'Zero new repos created — focused on refining ongoing coursework and existing projects.'
    },
    repos: []
  },
  {
    month: '2025.12',
    count: 0,
    kind: 'trough',
    tag: { zh: '▽ 波谷 · 期末考核与蓄力', en: '▽ TROUGH · Finals & Reading' },
    title: { zh: '期末季与论文文献前期积累', en: 'Semester Exams & Literature Preparation' },
    desc: {
      zh: '零新仓波谷期：完成学期考核，同时阅读智能家居自动化与知识图谱方向早期文献。',
      en: 'Zero new repos — completed finals while surveying smart-home automation & KG literature.'
    },
    repos: []
  },
  {
    month: '2026.01',
    count: 1,
    kind: 'normal',
    tag: { zh: '↗ 寒假全栈复苏', en: '↗ Winter Full-Stack Restart' },
    title: { zh: 'EmotionHub 情绪地图全栈应用建仓', en: 'EmotionHub Spatial Full-Stack Launch' },
    desc: {
      zh: '2026-01-24 创建 EmotionHub（5★），落地地图交互、情感可视化与前后端全栈实践。',
      en: 'Created EmotionHub (5★) on Jan 24, 2026 for interactive spatial emotion mapping.'
    },
    repos: [{ id: 'emotionhub', date: '01-24' }]
  },
  {
    month: '2026.02',
    count: 0,
    kind: 'trough',
    tag: { zh: '▽ 波谷 · 休整与春季构思', en: '▽ TROUGH · Ideation Pause' },
    title: { zh: '春节休整与春季多项目架构构思', en: 'Break & Spring Architecture Planning' },
    desc: {
      zh: '零新仓波谷期：为 3–5 月连续交付的地图社区、软件体系结构与 RAG 引擎做技术预研。',
      en: 'Quiet planning trough ahead of the March–May full-stack & RAG delivery wave.'
    },
    repos: []
  },
  {
    month: '2026.03',
    count: 4,
    kind: 'peak',
    tag: { zh: '▲ 波峰 · 春季产品与 RAG 爆发', en: '▲ PEAK · Full-Stack & RAG Surge' },
    title: { zh: 'EchoStar（12★）、HausRAGen 与软件体系结构集中建仓', en: 'EchoStar (12★), HausRAGen & Software Arch Wave' },
    desc: {
      zh: '单月新建 4 仓：SEU_SA_WB（03-07）、高星空间音频地图社区 EchoStar（03-11，12★）、双服务语义 RAG 引擎 HausRAGen（03-29）及五会议科研综合归档。',
      en: '4 repos launched: SEU_SA_WB, EchoStar (12★), HausRAGen dual-service TAP RAG & multi-conference research synthesis.'
    },
    repos: [
      { id: 'seu-sa-wb', date: '03-07' },
      { id: 'echostar', date: '03-11' },
      { id: 'hausragen', date: '03-29' },
      { id: 'multi-conf-essay', date: '私有' }
    ]
  },
  {
    month: '2026.04',
    count: 3,
    kind: 'high',
    tag: { zh: '● 高位延续 · 智能家居 Agent', en: '● HIGH · Smart Home Agent OS' },
    title: { zh: 'HomeMind 端侧智能家居 OS 与设计竞赛协作', en: 'HomeMind Edge OS & SEU Competition' },
    desc: {
      zh: '新建 HomeMind（04-12，BSR→LSR→LLM + Home Assistant 物理回执）、外部协作 SEU-design_competition（04-14）与 SEU_SA_02（04-19）。',
      en: 'Launched HomeMind (Apr 12), contributed to SEU-design_competition (Apr 14) & SEU_SA_02 (Apr 19).'
    },
    repos: [
      { id: 'homemind', date: '04-12' },
      { id: 'seu-design-competition', date: '04-14' },
      { id: 'seu-sa-02', date: '04-19' }
    ]
  },
  {
    month: '2026.05',
    count: 3,
    kind: 'high',
    tag: { zh: '● 高位延续 · ADRS 旗舰启航', en: '● HIGH · ADRS Flagship Launch' },
    title: { zh: 'SubmitFlow（5★）与 ADRS 自主深度研究引擎诞生', en: 'SubmitFlow (5★) & ADRS LangGraph DAG Born' },
    desc: {
      zh: '关键转折月：05-04 建仓 SubmitFlow（5★），05-13 同日启动旗舰仓 Agentic-Deep-Research-System（持续演化至 219 commits）及外部协作仓 github-research-agent。',
      en: 'Pivotal month: created SubmitFlow (May 4), flagship ADRS (May 13, 219c) & co-built github-research-agent.'
    },
    repos: [
      { id: 'submitflow', date: '05-04' },
      { id: 'adrs', date: '05-13' },
      { id: 'github-research-agent', date: '05-13' }
    ]
  },
  {
    month: '2026.06',
    count: 2,
    kind: 'normal',
    tag: { zh: '↘ 端侧 VLM 与个人档案建仓', en: '↘ Edge VLM & Portfolio Origin' },
    title: { zh: 'optiz-qwen 端侧大模型与 wang-bo-archive 建仓', en: 'optiz-qwen Edge VLM & Wang Bo Archive' },
    desc: {
      zh: '06-17 建立 Qwen3.5-2B 端侧部署评测框架 optiz-qwen，06-21 正式建立本个人作品集仓库 wang-bo-archive。',
      en: 'Created optiz-qwen edge VLM harness (Jun 17) and initialized wang-bo-archive (Jun 21).'
    },
    repos: [
      { id: 'optiz-qwen', date: '06-17' },
      { id: 'wang-bo-archive', date: '06-21' }
    ]
  },
  {
    month: '2026.07',
    count: 1,
    kind: 'normal',
    tag: { zh: '↗ 鸿蒙 OS 安全与续接', en: '↗ HarmonyOS Security & Handoff' },
    title: { zh: 'HUAWEI-OS 鸿蒙分布式安全审计与状态胶囊可靠续接（42 commits）', en: 'HUAWEI-OS Distributed Security Audit & Stateful Handoff (42c)' },
    desc: {
      zh: '2026-07-03 建仓私有系统创新工程 HUAWEI-OS，7 月内密集推进 42 次提交（5 条分支）：落地控制面/执行面双进程零信任安全审计（Stage 1–3）与 ArkTS 状态胶囊可靠续接 EXP-001~003B 实验。',
      en: 'Launched private HarmonyOS systems repo HUAWEI-OS on Jul 3, 2026 (42 commits across 5 branches): dual-process zero-trust security audit & ArkTS State Capsule continuation experiments.'
    },
    repos: [{ id: 'huawei-os', date: '07-03' }]
  },
  {
    month: '2026.08',
    count: 2,
    kind: 'normal',
    tag: { zh: '↗ 机器人与物理拓扑启动', en: '↗ ROS2 UAV & Topology Research' },
    title: { zh: 'NEXUS 厘米级无人机定位与 SRTP 拓扑恢复启动', en: 'NEXUS ROS2 UAV & SRTP Topology' },
    desc: {
      zh: '08-18 建立 NEXUS（30 commits，FanciSwarm UWB + 视觉 + ROS2），同步推进团队 SRTP 物理网络拓扑恢复科研仓。',
      en: 'Created NEXUS ROS2 UAV localization (Aug 18, 30c) alongside SRTP topology recovery research.'
    },
    repos: [
      { id: 'nexus', date: '08-18' },
      { id: 'srtp-topology', date: '私有' }
    ]
  },
  {
    month: '2026.09',
    count: 4,
    kind: 'peak',
    tag: { zh: '▲ 波峰 · 昇腾 CANN 与上下文工程', en: '▲ PEAK · Ascend CANN & Context Infra' },
    title: { zh: '切入华为昇腾官方算子仓，同步开创 ContextRail 与技能书橱', en: 'Huawei Ascend CANN, ContextRail & Skill Bookshelf' },
    desc: {
      zh: '09-04 与 09-10 连续向华为昇腾 hicann/cann-outreach 与 cann-ops-competitions 提交 Ascend C 算子与设计规范；月末连建 ContextRail（09-23）与 skill-bookshelf（09-27）。',
      en: 'Contributed Ascend C operators to Huawei hicann repos (Sep 4/10), then launched ContextRail (Sep 23) & skill-bookshelf (Sep 27).'
    },
    repos: [
      { id: 'hicann-cann-outreach', date: '09-04' },
      { id: 'hicann-cann-ops-competitions', date: '09-10' },
      { id: 'context-rail', date: '09-23' },
      { id: 'skill-bookshelf', date: '09-27' }
    ]
  },
  {
    month: '2026.10',
    count: 6,
    kind: 'peak',
    tag: { zh: '▲▲ 高波峰 · 算子、知识地图与 Agent 基建', en: '▲▲ HIGH PEAK · BLAS, Career Map & Infra' },
    title: { zh: '单月 6 仓连发：昇腾 950PR Csyr2、WaterGuard、知识地图与 ATR', en: '6-Repo Surge: Ascend 950PR Csyr2, WaterGuard, Career Map & ATR' },
    desc: {
      zh: '秋季主力爆发月：WaterGuard（10-02，35c）、合入华为 hicann/ops-blas 950PR Csyr2（10-10）、llm-career-map（10-12）、context-bridge（10-13）、ATR 工具运行时（10-19）与 4C 节气多赛道工程。',
      en: '6 launches: WaterGuard (Oct 2), hicann/ops-blas 950PR Csyr2 (Oct 10), llm-career-map (Oct 12), context-bridge (Oct 13), ATR (Oct 19) & 4C Solar Terms.'
    },
    repos: [
      { id: 'waterguard', date: '10-02' },
      { id: 'hicann-ops-blas', date: '10-10' },
      { id: 'llm-career-map', date: '10-12' },
      { id: 'context-bridge', date: '10-13' },
      { id: 'atr', date: '10-19' },
      { id: '4c-2027-solar-terms', date: '私有' }
    ]
  },
  {
    month: '2026.11',
    count: 20,
    kind: 'super',
    tag: { zh: '▲▲▲ 超级波峰 · Agnes 19 仓生态爆发', en: '▲▲▲ SUPER PEAK · Agnes 19-Repo Ecosystem' },
    title: { zh: '48 小时密集开源 18 款 Agnes 插件并合入官方市场 + 桌宠协作', en: '18 Original Agnes Plugins + Official Market PRs + Desktop Pet' },
    desc: {
      zh: '全年最高建仓波峰（20 仓）：2026-11-20/21 两日集中开源 18 款 Agnes Harness 原创插件并向 AgnesAI-Labs/agh-plugin-market 发起 19 个 PR（18 次合并），11-29 协作提交 WorkBuddy 桌宠。',
      en: 'All-time creation peak (20 repos): open-sourced 18 Agnes Harness plugins on Nov 20–21, merged 18 PRs into AgnesAI-Labs/agh-plugin-market & contributed adopt-your-virtul-pet (Nov 29).'
    },
    repos: [
      { id: 'agh-plugin-market', date: '11-21' },
      { id: 'agh-mountain-gate', date: '11-20' },
      { id: 'agh-video-editing-studio', date: '11-20' },
      { id: 'agh-plugin-knowledge-graph', date: '11-20' },
      { id: 'agh-desktop-pet', date: '11-21' },
      { id: 'adopt-your-virtul-pet', date: '11-29' }
    ],
    extraCount: 14,
    extraLabel: { zh: '+ 其余 14 个 Agnes 插件仓（11-20/21）', en: '+ 14 more Agnes plugin repos (Nov 20–21)' }
  },
  {
    month: '2026.12',
    count: 6,
    kind: 'peak',
    tag: { zh: '▲▲ 收官波峰 · EDR / V11 / 虚拟化闭环', en: '▲▲ PEAK · Agent EDR, V11 Gate & AWR' },
    title: { zh: 'AgentMonitor EDR、Skill-Lab V11、AWR、ICT 挑战赛与《灯影守望》', en: 'AgentMonitor EDR, Skill-Lab V11, AWR, ICT HPC & Vigil Game' },
    desc: {
      zh: '年底高密度系统收官（6 项私有/在研工程 + 全线核心仓冲刺推送）：交付 Rust+WinFsp+IFC 引擎 AWR、系统级 AgentMonitor、Skill-Lab V11 准入门禁、华为 ICT 三赛道优化、2.5D 游戏《灯影守望》与 ICMR 基线。',
      en: 'Year-end systems surge (6 private core systems + flagship pushes): AWR Rust/WinFsp/IFC, AgentMonitor EDR, Skill-Lab V11, Huawei ICT HPC, Vigil by Lanternlight & ICMR.'
    },
    repos: [
      { id: 'agent-workspace-runtime', date: '12月' },
      { id: 'agent-monitor', date: '12月' },
      { id: 'skill-lab', date: '12月' },
      { id: 'ascend-com', date: '12月' },
      { id: 'vigil-by-lanternlight', date: '12月' },
      { id: 'icmr-experiments', date: '12月' }
    ]
  }
];

export const TIMELINE = TIMELINE_WAVES;

export const WRITING = [
  {
    id: 'w-agent-harness',
    date: '2026 · 12',
    tag: { zh: 'Agent 运行时', en: 'Agent Runtimes' },
    title: {
      zh: '从 Tool Calling 到可验证 Harness：为什么自治智能体需要状态机、硬预算与写隔离',
      en: 'From Tool Calling to Verifiable Harnesses: State Machines, Hard Budgets & Write Isolation'
    },
    summary: {
      zh: '结合 ADRS（219 commits）、ATR 与 AWR（Rust + WinFsp）的真实工程教训，拆解多智能体长任务崩溃恢复、MCP 最小权限代理与宿主独立验收的边界设计。',
      en: 'Distilling engineering lessons from ADRS, ATR, and AWR (Rust + WinFsp) on crash-safe supervision, least-privilege MCP proxies, and independent acceptance gates.'
    },
    relatedRepo: 'adrs'
  },
  {
    id: 'w-context-rail',
    date: '2026 · 11',
    tag: { zh: '上下文工程', en: 'Context Engineering' },
    title: {
      zh: '上下文最小重建：如何在不丢失字面证据的前提下实现跨会话任务交接',
      en: 'Minimal Context Reconstruction: Cross-Session Handoffs Without Losing Verbatim Evidence'
    },
    summary: {
      zh: '剖析 ContextRail 与 Context Bridge 的分层简报算法：Markdown 权威真相源、混合 BM25+向量检索与逐来源遗漏解释如何遏制长会话幻觉漂移。',
      en: 'How ContextRail and Context Bridge pair Markdown sources of truth with layered brief assembly and omission logs to prevent context drift across Codex and Claude Code.'
    },
    relatedRepo: 'context-rail'
  },
  {
    id: 'w-ascend-blas',
    date: '2026 · 10',
    tag: { zh: '算子与 HPC', en: 'Ascend CANN & HPC' },
    title: {
      zh: '昇腾 950PR BLAS 算子手记：Csyr2 / Chpr 分块调度与压缩矩阵访存优化',
      en: 'Ascend 950PR BLAS Kernel Notes: Tiling & Packed-Matrix Memory Layout for Csyr2 / Chpr'
    },
    summary: {
      zh: '复盘向华为昇腾 hicann 社区提交 Ascend C 算子与设计规范的底层细节：三级流水掩盖、复数对称更新切分以及 ICT 挑战赛 HPCG/CdistGrad 性能瓶颈分析。',
      en: 'Technical notes from contributing Ascend C kernels (`Csyr2`, `Chpr`) to Huawei CANN and optimizing HPCG / CdistGrad memory access patterns.'
    },
    relatedRepo: 'hicann-ops-blas'
  },
  {
    id: 'w-semantic-consistency',
    date: '2026 · 05',
    tag: { zh: '语义一致性科研', en: 'Semantic Consistency' },
    title: {
      zh: '隐式语义依赖：触发-动作规则系统（RuleFlow → TapSync → ASCP）的演化与守护',
      en: 'Hidden Semantic Dependencies: From RuleFlow Discovery to TapSync & ASCP Adaptive Consistency'
    },
    summary: {
      zh: '从 CSCWD 录用工作出发，讨论规则 A 隐式扰动规则 B 的静态图建模、亚 10ms 拓扑执行守护以及动态环境下的自适应一致性保持。',
      en: 'Tracing the CSCWD research arc from static hidden-dependency discovery in TAP rules to sub-10ms runtime enforcement and adaptive consistency boundaries.'
    },
    relatedRepo: 'ascp'
  }
];

export const ARCHIVE_STATS = (() => {
  const pub = ENTRIES.filter(e => e.visibility === 'public');
  const priv = ENTRIES.filter(e => e.visibility === 'private');
  const res = ENTRIES.filter(e => e.visibility === 'research');
  const ext = ENTRIES.filter(e => e.owner !== 'wblxr408' && e.visibility === 'public');
  const totalStars = pub.reduce((s, e) => s + (e.stars || 0), 0);
  const totalCommits = ENTRIES.reduce((s, e) => s + (e.commits || 0), 0);
  return {
    totalEntries: ENTRIES.length,        // 59
    totalGitHubRepos: pub.length + priv.length, // 54
    publicRepos: pub.length,             // 47
    ownPublicRepos: pub.length - ext.length, // 40
    externalPublicRepos: ext.length,     // 7
    privateRepos: priv.length,           // 7
    researchTracks: res.length,          // 5
    agnesRepos: ENTRIES.filter(e => e.domain === 'agnes').length, // 19
    totalStars,
    totalCommits
  };
})();
