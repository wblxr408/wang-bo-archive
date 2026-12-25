/**
 * ============================================================================
 * LIVING HUB DATA STORE — 游乐场 · 面试八股文笔记 · 项目拆解笔记
 * ============================================================================
 * 持续更新指南（1 文件增量维护）：
 * 1. 新增「面试八股文笔记」：向下方 INTERVIEW_NOTES 数组头部追加一个对象即可自动渲染并接入 ⌘K 检索。
 * 2. 新增「项目拆解笔记」：向下方 TEARDOWN_NOTES 数组头部追加一个对象即可自动渲染、关联源码弹窗并接入 ⌘K。
 * 3. 可选字段 externalUrl：若单篇笔记托管在飞书/语雀/GitHub/独立 Vercel 页面，填入链接即可一键外链跳转。
 */

export const PLAYGROUND_PORTAL = {
  id: 'bo-playground',
  url: 'https://bo-playground.vercel.app/',
  domainLabel: 'bo-playground.vercel.app',
  slogan: 'SERIOUS ABOUT PLAY.',
  ticker: 'STAY CURIOUS ✳ KEEP MAKING ✳ HAVE FUN',
  updated: '2026-12',
  zh: {
    kicker: '01 // VERCEL LIVE PORTAL',
    title: "BO'S PLAYGROUND — 王博的个人游乐场",
    subtitle: '学习工具、工程笔记、求职导航与个人创意作品的互动聚合站——每一站，都是新世界。',
    cta: '进入个人游乐场 ↗',
    companionCta: '打开学习陪练 ↓',
    stations: [
      { code: 'LEARN', name: '学习与课程站点', desc: '交互式知识工具、课程复习站与高频概念实验场', href: 'https://bo-playground.vercel.app/#learn' },
      { code: 'RESEARCH', name: '科研探索入口', desc: '文献脉络、方法实验与知识发现工作台聚合', href: 'https://bo-playground.vercel.app/#research' },
      { code: 'CAREER', name: '求职与成长路线', desc: '大模型岗位地图、投递追踪与能力自检导航', href: 'https://bo-playground.vercel.app/#career' },
      { code: 'COMPANION', name: '学习陪练 Study Companion', desc: '随时可启动的轻量化学习陪练小工具与专注入口', href: 'https://bo-playground.vercel.app/study-companion/' }
    ]
  },
  en: {
    kicker: '01 // VERCEL LIVE PORTAL',
    title: "BO'S PLAYGROUND — Personal Interactive Hub",
    subtitle: 'Interactive hub of learning tools, study companions, career maps & creative experiments deployed on Vercel.',
    cta: "Launch BO'S PLAYGROUND ↗",
    companionCta: 'Study Companion ↓',
    stations: [
      { code: 'LEARN', name: 'Learning & Course Tools', desc: 'Interactive course companions, flashcards & concept labs', href: 'https://bo-playground.vercel.app/#learn' },
      { code: 'RESEARCH', name: 'Research Portals', desc: 'Literature workflows, experiments & knowledge discovery stations', href: 'https://bo-playground.vercel.app/#research' },
      { code: 'CAREER', name: 'Career & Recruiting', desc: 'LLM career roadmaps, tracking decks & readiness hubs', href: 'https://bo-playground.vercel.app/#career' },
      { code: 'COMPANION', name: 'Study Companion', desc: 'Downloadable study companion & focused practice station', href: 'https://bo-playground.vercel.app/study-companion/' }
    ]
  }
};

export const BAGU_TRACKS = [
  { id: 'all', zh: '全部主题', en: 'All' },
  { id: 'llm-agent', zh: '大模型 / Agent', en: 'LLM & Agent' },
  { id: 'db-cache', zh: '数据库 / Redis', en: 'DB & Redis' },
  { id: 'os-net', zh: 'OS / 计网', en: 'OS & Network' },
  { id: 'lang-sys', zh: 'C++ / Rust / 并发', en: 'C++ / Rust' }
];

/**
 * 面试八股文笔记（持续更新）
 * 字段说明：id, track, tag, updated, status('living'|'core'|'new'), externalUrl(可选), zh/en: { title, summary, takeaways[], qa[[问,答],...], pitfalls[] }
 */
export const INTERVIEW_NOTES = [
  {
    id: 'bagu-llm-kv-flash',
    track: 'llm-agent',
    tag: 'LLM 推理底层',
    updated: '2026-12',
    status: 'living',
    externalUrl: null,
    zh: {
      title: 'KV Cache、FlashAttention 与长上下文显存账本',
      summary: '拆清 Prefill vs Decode 计算/访存瓶颈、FlashAttention IO-Aware 分块在线 Softmax、PagedAttention 与 GQA/MLA 显存压缩公式。',
      takeaways: [
        'Prefill 阶段是 Compute-Bound（大矩阵 GEMM 并行算完 Prompt）；Decode 阶段每次仅生成 1 token，频繁搬运权重与 KV Cache，是典型 Memory-Bandwidth Bound。',
        'FlashAttention 核心不在减少 FLOPs，而是将 Q/K/V 按块加载进 GPU SRAM，利用 Online Softmax 增量归并，避免把 O(N²) 注意力矩阵写回慢速 HBM。',
        'PagedAttention 把 KV Cache 切成固定大小的逻辑/物理 Block（类比 OS 虚拟内存分页），把显存内部碎片从 60%+ 压到 <4%，显著拉高 Batch Size 吞吐。',
        '单层 KV Cache 字节数 ≈ 2 × batch × seq_len × n_kv_heads × head_dim × dtype_bytes；GQA 共享 KV 头、DeepSeek MLA 做低秩投影进一步压缩长上下文成本。'
      ],
      qa: [
        ['为什么 Decode 阶段 GPU 算力利用率往往很低？', '因为每次前向仅处理长度为 1 的新 Token，算术强度（FLOPs/Byte）远低于硬件屋顶线拐点，瓶颈在从 HBM 读取模型权重和历史 KV Cache 的显存带宽；工程上通过 Continuous Batching、Speculative Decoding 与量化（FP8/AWQ）拉高吞吐。'],
        ['FlashAttention 如何在不看到整行分母的情况下做 Softmax？', '维护局部最大值 m_i 与归一化因子 l_i；遇到新分块时按 exp(m_old - m_new) 对旧累加结果重新缩放，数学上与标准 Softmax 严格等价且仅占用 O(N) HBM。'],
        ['长上下文推理时如何做系统级成本控制？', '结合 Prefix Caching（复用公共系统提示词 KV）、分层摘要重建（如 ContextRail）与按阶段路由小/大模型，避免全量历史无节制进入高价上下文窗口。']
      ],
      pitfalls: [
        '误以为 FlashAttention 靠稀疏近似省算力（实际是精确注意力 + 硬件分级存储优化）。',
        '忘记在显存预算中计入激活值、框架预留碎片与多并发 Batch 的 KV Cache 峰值。'
      ]
    },
    en: {
      title: 'KV Cache, FlashAttention & Long-Context Memory Math',
      summary: 'Prefill compute-bound vs Decode memory-bound dynamics, IO-Aware Online Softmax tiling, PagedAttention & GQA/MLA compression.',
      takeaways: [
        'Prefill is compute-bound (batched GEMM), whereas autoregressive Decode is memory-bandwidth bound reading weights + KV cache per token.',
        'FlashAttention keeps exact attention while tiling Q/K/V into fast SRAM using Online Softmax to avoid materializing O(N²) matrices in HBM.',
        'PagedAttention virtualizes KV blocks like OS paging, eliminating contiguous fragmentation and lifting concurrent batch throughput.'
      ],
      qa: [
        ['Why is GPU utilization low during Decode?', 'Low arithmetic intensity per token hits the HBM bandwidth ceiling; Continuous Batching, quantization, and speculative decoding raise effective throughput.'],
        ['How does Online Softmax stay mathematically exact?', 'It tracks running row max m_i and denominator l_i, rescaling prior accumulators by exp(m_old - m_new) as new tiles arrive.']
      ],
      pitfalls: [
        'Confusing FlashAttention with approximate sparse attention — it is exact attention optimized for the SRAM/HBM hierarchy.'
      ]
    }
  },
  {
    id: 'bagu-agent-runtime-security',
    track: 'llm-agent',
    tag: 'Agent 架构与安全',
    updated: '2026-12',
    status: 'living',
    externalUrl: null,
    zh: {
      title: 'Agent 编排范式、MCP 工具协议与纵深安全防线',
      summary: '对比 ReAct / Plan-and-Execute / 有向状态图（LangGraph DAG）、Tool Calling 容错预算与间接提示词注入的最小权限隔离。',
      takeaways: [
        '简单任务用 ReAct 循环足够，但多阶段科研/工程流必须显式化为状态机/DAG（持久化 Checkpoint + 可恢复节点 + 硬预算上限），否则极易陷入死循环与 Token 失控。',
        'MCP 把「模型上下文」与「工具执行面」标准化解耦，但接入外部 Server 后必须加一层策略代理（白名单、参数校验、敏感脱敏与只读优先），绝不把原始宿主权限裸露给模型。',
        'Agent 安全不能只靠 System Prompt 劝阻：需在运行时落地信息流控制（IFC 污点标记）、工作区写隔离（CoW/Sandbox）与不可篡改审计链（WORM Hash Chain）。'
      ],
      qa: [
        ['如何防止 Agent 陷入无限工具调用或失控烧钱？', '在编排层设置硬性监督器（Supervisor Cap）：同时卡死最大步数、Token/USD 预算、单工具调用频次与墙钟超时，触顶后强制走收敛总结分支而非粗暴抛错。'],
        ['RAG 召回质量差导致 Agent 幻觉怎么系统排查？', '拆解为四段评估：切块粒度与元数据保留 → 混合检索（BM25 + 向量 + Rerank）召回率 → 上下文噪声压缩 → 生成阶段的强制引用锚点核验。']
      ],
      pitfalls: [
        '把所有历史工具输出全文堆进上下文，引发「Lost in the Middle」与高延迟高账单。',
        '仅在 Prompt 中声明「不要泄露密钥」却未在工具代理与网络层做硬阻断。'
      ]
    },
    en: {
      title: 'Agent Orchestration, MCP & Defense-in-Depth Security',
      summary: 'ReAct vs LangGraph DAG state machines, supervisor budget caps, MCP policy proxies & runtime IFC/WORM containment.',
      takeaways: [
        'Complex multi-step workflows need explicit checkpointed DAGs with hard step/token/USD ceilings rather than unbounded ReAct loops.',
        'MCP standardizes tool boundaries, requiring an explicit policy proxy (allowlists, redaction, read-only defaults) between model intent and host execution.',
        'Prompt instructions alone never stop indirect prompt injection — enforce runtime IFC quarantine, CoW isolation, and WORM audit trails.'
      ],
      qa: [
        ['How do you stop runaway tool loops & token burn?', 'Enforce a supervisor budget across step count, wall clock, tool calls, and USD cost that gracefully routes to synthesis when capped.']
      ],
      pitfalls: [
        'Dumping raw tool payloads into context instead of bounded layered briefs.'
      ]
    }
  },
  {
    id: 'bagu-mysql-mvcc-lock',
    track: 'db-cache',
    tag: 'MySQL InnoDB',
    updated: '2026-12',
    status: 'core',
    externalUrl: null,
    zh: {
      title: 'InnoDB B+ 树索引、MVCC ReadView 与间隙锁死锁',
      summary: '高频必考：聚簇/二级索引回表、覆盖索引与索引下推（ICP）、RC/RR 级别 ReadView 差异及 Next-Key Lock 锁范围判定。',
      takeaways: [
        'B+ 树非叶子节点仅存键与页指针，单页 16KB 扇出极高（3 层即可支撑千万级行），且叶子节点双向链表天然适配范围扫描与 ORDER BY。',
        'MVCC 由隐藏列（trx_id、roll_pointer）+ Undo Log 版本链 + ReadView 组成：RC 每次普通 SELECT 重建 ReadView，RR 仅在事务首次快照读生成并复用。',
        'InnoDB 在 RR 下用快照读防普通幻读，用当前读（SELECT ... FOR UPDATE）加 Next-Key Lock（记录锁 + 间隙锁）阻断区间新插入，但范围条件缺失索引时会退化为锁全表。'
      ],
      qa: [
        ['RR 隔离级别下 InnoDB 彻底解决幻读了吗？', '没有 100% 彻底：若事务先执行普通快照读，期间另一事务插入并提交，当前事务随后执行针对该新行的 UPDATE（当前读）会把其 trx_id 改成自己，再快照读就能看到新行；彻底规避需一开始就用当前读或串行化。'],
        ['两阶段提交（2PC）为什么能保证 Redo Log 与 Binlog 一致？', 'Redo 先写 Prepare，再写 Binlog，最后写 Redo Commit；崩溃恢复时若 Redo 处于 Prepare，检查 Binlog 完整则提交、缺失则回滚，确保主从复制不丢不错。']
      ],
      pitfalls: [
        '混淆回表成本与联合索引最左前缀（范围查询 > / < 后的列无法继续利用索引有序性，但 >= / <= 与 IN 情况需按版本与执行计划具体分析）。'
      ]
    },
    en: {
      title: 'InnoDB B+Tree, MVCC ReadView & Next-Key Locks',
      summary: 'Clustered vs secondary index lookups, ICP, RC vs RR ReadView lifecycle, 2PC Redo/Binlog consistency & deadlock diagnosis.',
      takeaways: [
        '3-level 16KB B+Tree pages support tens of millions of rows with predictable disk I/O and doubly-linked leaf scans.',
        'RC creates a fresh ReadView per snapshot SELECT; RR reuses the first snapshot ReadView throughout the transaction.'
      ],
      qa: [
        ['Does RR completely eliminate phantom reads?', 'Not under mixed snapshot + current-read updates; starting with SELECT ... FOR UPDATE locks the gap via Next-Key Locks.']
      ],
      pitfalls: [
        'Missing indexes on FOR UPDATE predicates escalate row locks into full-table scans locking every gap.'
      ]
    }
  },
  {
    id: 'bagu-redis-io-cache',
    track: 'db-cache',
    tag: 'Redis 高并发',
    updated: '2026-12',
    status: 'core',
    externalUrl: null,
    zh: {
      title: 'Redis 事件循环、持久化 CoW 与缓存一致性取舍',
      summary: '单线程为什么快、6.0 多线程 IO 边界、RDB/AOF 混合持久化、缓存穿透/击穿/雪崩治理与延迟双删/Canal 同步。',
      takeaways: [
        'Redis 快在纯内存 + 高效数据结构（SDS/SkipList/Listpack）+ epoll IO 多路复用 + 无锁单线程命令执行；6.0+ 仅把网络读写与协议解析交给多线程，命令执行仍保原子单线程。',
        'RDB bgsave 与 AOF rewrite 依赖 Linux fork() + Copy-on-Write，内存过大（>10GB）或写入密集时会触发页表复制抖动与内存翻倍风险。',
        '缓存一致性工程首选「先更新数据库，再删缓存（Cache-Aside）」+ 兜底 TTL；强一致敏感场景引入 Binlog（Canal）异步重试删除，避免复杂分布式事务拖垮吞吐。'
      ],
      qa: [
        ['为什么是「删缓存」而不是「更新缓存」？', '一是并发写时「更新缓存」极易出现 A 先写库、B 后写库但 A 后写缓存导致脏数据长期驻留；二是懒加载避免冷数据白白消耗计算与内存。'],
        ['大 Key 和热 Key 分别怎么定位和治理？', '大 Key 用 --bigkeys / MEMORY USAGE 排查，靠拆分 Hash/压缩/UNLINK 异步释放治理；热 Key 用监控统计发现，靠本地二级缓存（Caffeine）+ 多副本分片后缀打散单分片瓶颈。']
      ],
      pitfalls: [
        '在生产环境误用 KEYS * 或大集合 DEL 阻塞主线程（应使用 SCAN 游标迭代与 UNLINK）。'
      ]
    },
    en: {
      title: 'Redis Event Loop, CoW Persistence & Cache Consistency',
      summary: 'epoll single-threaded execution, Redis 6+ threaded I/O, RDB/AOF CoW pitfalls & Cache-Aside consistency trade-offs.',
      takeaways: [
        'Memory speed + epoll + lock-free single-threaded command execution deliver microsecond latency; Redis 6+ parallelizes only socket I/O.',
        'Prefer update-DB-then-delete-cache (Cache-Aside) plus Binlog retry for eventual consistency without write-ordering races.'
      ],
      qa: [
        ['Why delete cache instead of updating it?', 'Eliminates out-of-order concurrent write races and avoids computing values for cold keys never read again.']
      ],
      pitfalls: [
        'Running blocking KEYS * or synchronous DEL on multi-million-element keys in production.'
      ]
    }
  },
  {
    id: 'bagu-os-net-tcp-epoll',
    track: 'os-net',
    tag: '操作系统 & 计网',
    updated: '2026-12',
    status: 'core',
    externalUrl: null,
    zh: {
      title: 'TCP 可靠传输、TLS 1.3 握手与 Linux epoll / 零拷贝',
      summary: '三次握手与四次挥手 TIME_WAIT、拥塞控制（慢启动/BBR）、select/poll/epoll 本质差异与 mmap/sendfile 零拷贝路径。',
      takeaways: [
        '三次握手防历史失效 SYN 滞留建立半开连接并同步双方初始序列号；主动关闭方停留 TIME_WAIT 2MSL，确保最后 ACK 送达且旧连接迟到报文在网络中消亡。',
        'epoll 通过红黑树管理 fd、事件驱动回调加入就绪链表（rdlist），仅返回活跃连接，彻底消除 select/poll 每次调用 O(N) 线性扫描与全量用户/内核拷贝。',
        '传统 read+write 需 4 次上下文切换与 4 次数据拷贝；sendfile + DMA Scatter-Gather 压到 2 次切换、0 次 CPU 拷贝，适合静态文件与 Kafka 顺序日志分发。'
      ],
      qa: [
        ['epoll 边缘触发（ET）为什么必须搭配非阻塞 IO？', 'ET 仅在状态从不可读变为可读时通知一次，必须循环 read 直到返回 EAGAIN；若使用阻塞 socket，最后一次读会在缓冲区空时永久挂起整个事件循环线程。'],
        ['TLS 1.3 相比 1.2 为什么能从 2-RTT 降到 1-RTT？', 'TLS 1.3 精简了不安全密码套件，客户端在首包 ClientHello 就直接猜测并携带 ECDHE 密钥交换参数（key_share），服务端一次回复即可完成密钥派生与加密。']
      ],
      pitfalls: [
        '把虚拟内存缺页中断与磁盘 IO 混为一谈（需区分 Minor Page Fault 与 Major Page Fault）。'
      ]
    },
    en: {
      title: 'TCP Handshake, TLS 1.3 & Linux epoll / Zero-Copy',
      summary: 'TIME_WAIT 2MSL mechanics, epoll RB-tree + ready list, ET non-blocking rule & sendfile DMA zero-copy path.',
      takeaways: [
        'TIME_WAIT (2MSL) guarantees final ACK retransmission and drains delayed packets from closed connections.',
        'epoll replaces O(N) fd scanning with an event-driven ready list; ET mode mandates non-blocking read loops until EAGAIN.'
      ],
      qa: [
        ['How does TLS 1.3 cut handshake latency to 1-RTT?', 'ClientHello optimistically includes ECDHE key_share parameters so key derivation completes in one round trip.']
      ],
      pitfalls: [
        'Using blocking sockets with epoll Edge-Triggered mode stalls the event loop.'
      ]
    }
  },
  {
    id: 'bagu-cpp-rust-memory',
    track: 'lang-sys',
    tag: 'C++ / Rust 系统编程',
    updated: '2026-12',
    status: 'living',
    externalUrl: null,
    zh: {
      title: 'C++ 虚表 / RAII / 移动语义 vs Rust 所有权与无畏并发',
      summary: '面向底层与高性能开发：vptr/vtable 内存布局、shared_ptr 循环引用与线程安全、完美转发及 Rust 借用检查器的零开销安全哲学。',
      takeaways: [
        'C++ 多态通过对象头部隐式 vptr 指向类共享 vtable 实现动态派发；析构函数在基类必须声明 virtual，否则通过基类指针 delete 会跳过派生类析构引发泄漏。',
        'std::shared_ptr 控制块引用计数增减本身原子线程安全，但读写同一 shared_ptr 对象或所指业务数据并非线程安全；环形依赖需用 std::weak_ptr 破环。',
        'Rust 用「单一所有者 + 任意个不可变借用 OR 唯一可变借用」加 Send/Sync trait，在编译期静态消除悬垂指针、二次释放与数据竞争，无需 GC 停顿。'
      ],
      qa: [
        ['std::move 真的移动了内存吗？', '没有。std::move 只是编译期强制转换为右值引用（static_cast<T&&>），真正窃取堆指针并把源对象置空的是类自己实现的移动构造函数/移动赋值运算符。'],
        ['为什么在 AWR 工作区隔离引擎中选用 Rust 写核心层？', '需要在 Windows WinFsp 文件系统回调的热路径里保证零 GC 停顿、确定性资源释放与严格并发内存安全，Rust 与底层 Win32/FUSE FFI 衔接天然可靠。']
      ],
      pitfalls: [
        '在 C++ 构造函数/析构函数中调用虚函数（此时派生类尚未构造完成或已销毁，不会发生动态多态派发）。'
      ]
    },
    en: {
      title: 'C++ vtable / RAII / Move vs Rust Ownership & Concurrency',
      summary: 'Virtual dispatch layout, shared_ptr thread-safety nuances, zero-copy move semantics & Rust compile-time borrow checking.',
      takeaways: [
        'std::move is a pure cast to rvalue reference; actual pointer stealing happens inside the move constructor.',
        'Rust enforces aliasing XOR mutability + Send/Sync at compile time, delivering C++-class latency without GC pauses.'
      ],
      qa: [
        ['Is std::shared_ptr completely thread-safe?', 'Only its atomic refcount is thread-safe; concurrent mutation of the same shared_ptr instance or pointee still requires synchronization.']
      ],
      pitfalls: [
        'Calling virtual functions inside C++ constructors/destructors resolves statically to the current class.'
      ]
    }
  }
];

export const TEARDOWN_TRACKS = [
  { id: 'all', zh: '全部拆解', en: 'All' },
  { id: 'agent-arch', zh: 'Agent 架构', en: 'Agent Arch' },
  { id: 'sec-eval', zh: '安全 / 监控 / 评测', en: 'Security & Eval' },
  { id: 'sys-kernel', zh: '底层系统 / 算子', en: 'Systems & Kernels' }
];

/**
 * 以项目拆解为导向的笔记（持续更新）
 * 每篇均按统一 4 段工程解剖结构沉淀：背景瓶颈 -> 架构链路 -> 四维权衡 -> 面试深挖追问
 */
export const TEARDOWN_NOTES = [
  {
    id: 'td-adrs-dag',
    track: 'agent-arch',
    relatedRepo: 'adrs',
    badge: '219 COMMITS · FLAGSHIP',
    updated: '2026-12',
    status: 'living',
    externalUrl: null,
    pillars: ['成本', '安全', '性能'],
    zh: {
      title: 'ADRS 拆解：防崩溃、有硬预算上限的 LangGraph 自主深度研究引擎',
      summary: '如何解决长链路 Research Agent「跑飞烧钱、半路崩溃全丢、工具越权与引用造假」四大痛点。',
      problem: '传统多 Agent 研究脚本采用无边界 ReAct 循环：一旦搜索结果含噪声或网页卡死，要么死循环烧空额度，要么进程异常丢失中间取证，且模型常捏造未访问过的来源链接。',
      architecture: '采用 Planner 动态生成可执行 DAG → 并行执行节点（Search / Playwright / pgvector RAG / PDF）→ McpPolicyProxy 纵深策略代理 → 三级预算监督器 → 250/250 证据锚点审核器，全过程通过 SSE 实时推送状态快照并落盘 Checkpoint。',
      tradeoffs: [
        '成本 vs 召回深度：宁可在 Supervisor 层强制卡死 Token / USD / 工具步数三级上限并优雅触发收敛汇总，也不放任尾部低收益检索拉长等待。',
        '安全 vs 灵活性：所有外部工具调用强制经过 McpPolicyProxy 白名单与敏感信息脱敏，牺牲少量零配置便利换取生产级可控边界。',
        '性能 vs 一致性：取证节点并发扇出拉低墙钟延迟，最终汇合处做统一证据去重与来源校验保证引用真实。'
      ],
      interviewHooks: [
        '如果并行 DAG 某个子任务超时或被反爬拦截，状态机如何降级而不拖垮整篇研究报告？',
        '如何量化验证最终报告的「事实引用真实率」，而不只凭 LLM-as-a-Judge 主观打分？',
        '高并发多用户提交研究任务时，FastAPI + SSE + pgvector 的连接池与背压怎么设计？'
      ]
    },
    en: {
      title: 'ADRS Teardown: Crash-Safe, Budget-Capped LangGraph Research DAG',
      summary: 'Solving runaway token spend, mid-run crash loss, tool privilege escalation & fabricated citations in deep-research agents.',
      problem: 'Unbounded ReAct research loops burn tokens on noisy pages, lose progress on crashes, and frequently hallucinate unvisited citations.',
      architecture: 'Dynamic Planner DAG → Parallel Search/Playwright/pgvector RAG workers → McpPolicyProxy allowlist/redaction → 3-tier supervisor budget caps → 250/250 citation verification over SSE checkpoints.',
      tradeoffs: [
        'Cost vs Depth: Hard Token/USD/step caps route cleanly to synthesis rather than letting tail searches spiral.',
        'Security vs Convenience: Every tool call crosses McpPolicyProxy allowlisting and PII redaction.'
      ],
      interviewHooks: [
        'How does the DAG degrade gracefully when a single parallel search branch times out?',
        'How do you objectively audit citation grounding beyond subjective LLM-as-a-Judge scores?'
      ]
    }
  },
  {
    id: 'td-agent-monitor-edr',
    track: 'sec-eval',
    relatedRepo: 'agent-monitor',
    badge: 'NEW · SYSTEM EDR',
    updated: '2026-12',
    status: 'living',
    externalUrl: null,
    pillars: ['安全', '自进化', '性能'],
    zh: {
      title: 'AgentMonitor 拆解：系统级 Agent EDR 如何打通「实时止损 → 事故转金标评测」',
      summary: '把端点安全（EDR）思维引入多 Agent 运行时：A2ABreak 18 项控制、WORM 哈希链审计与 Agent-Mini-Lake 闭环回归。',
      problem: 'Agent 一旦接入 Shell、文件系统与跨协议 A2A/MCP 委派，单靠日志事后翻看根本来不及止损，且每次踩过的安全事故若不固化成回归评测，下次模型或提示词变动就会复发。',
      architecture: '零第三方重依赖 Node 22 + SQLite WAL 引擎：采集层捕获全阶段因果 Trace → 检测层落地 A2ABreak v2.0 18 项安全基线与 WORM 哈希防篡改链 → 处置层 `--mode enforce` 四级联防（告警→吊销令牌→冻结租约→进程隔离）→ 进化层一键将事故样本冻结为金标评测包跑 3-trial 回归。',
      tradeoffs: [
        '性能 vs 完备采集：放弃重型 Kafka/ES 栈，单机选 Node 22 原生能力 + SQLite WAL 写入模式，极低常驻开销即可承载高吞吐事件流。',
        '安全 vs 误杀率：四级分级止损把「可疑告警」与「不可逆破坏硬拦截」分离，避免误报直接中断正常开发流。',
        '自进化闭环：把 Incident 直接编译为可复放 Eval Case，让每一次线上惊险都变成永久免疫力。'
      ],
      interviewHooks: [
        'WORM 哈希链在本地 SQLite 里如何防篡改校验，若中间某条记录被删改如何 O(N) 定位断点？',
        '为什么回归评测采用 3-trial 而不是单次运行，这和 LLM 非确定性有什么数学关系？'
      ]
    },
    en: {
      title: 'AgentMonitor Teardown: System EDR & Incident-to-Gold-Eval Flywheel',
      summary: 'Applying EDR discipline to multi-agent runtimes: A2ABreak 18 controls, WORM hash-chain & 4-stage containment.',
      problem: 'Post-hoc logs cannot stop destructive agent tool chains, and uncaptured incidents regress after every prompt or model update.',
      architecture: 'Zero-dep Node 22 + SQLite WAL causal collector → A2ABreak v2.0 18-control detector + WORM hash chain → 4-stage enforce containment → one-click freeze into Agent-Mini-Lake 3-trial gold regression packs.',
      tradeoffs: [
        'Performance: Single-node SQLite WAL eliminates heavyweight telemetry clusters while keeping microsecond write latency.',
        'Self-Evolution: Every real incident compiles directly into a permanent regression fixture.'
      ],
      interviewHooks: [
        'How does a WORM hash chain detect row deletion or tampering inside SQLite?',
        'Why run 3-trial regression instead of single-shot pass/fail on stochastic agents?'
      ]
    }
  },
  {
    id: 'td-skill-lab-v11',
    track: 'sec-eval',
    relatedRepo: 'skill-lab',
    badge: 'NEW · V11 FLYWHEEL',
    updated: '2026-12',
    status: 'living',
    externalUrl: null,
    pillars: ['自进化', '安全', '成本'],
    zh: {
      title: 'Skill-Lab V11 拆解：AI 技能的 L0–L5 五层准入门禁与零额度策略重评',
      summary: '怎样像管理生产微服务一样评测 AI Skill：从静态 SARIF 扫描、BranchGuard、pass^k 统计功效到纵向漂移飞轮。',
      problem: '社区与团队沉淀了上百个 SKILL.md，但普遍存在三大隐患：隐蔽越权指令、模型升级后触发率静默退化，以及每次调整评分策略就得重烧一遍昂贵的真实 API 额度。',
      architecture: 'L0 静态安全扫描（SEC-01..10 输出 SARIF 2.1.0）→ L1/L2 结构契约与 V9 BranchGuard 分支隔离 → L3/L4 Harbor 沙箱执行与 pass^k / 统计功效 q 评估 → V11 Live SSE 6 模式面板 + Windows Job Object 进程树回收 + 纵向漂移曲线。',
      tradeoffs: [
        '成本 vs 策略迭代速度：引入 zero-quota `mock` 与 `--rescore` 离线重评，调整门禁阈值与打分规则零 Token 消耗、秒级回归历史轨迹。',
        '稳定性 vs 执行速度：用 pass^k（多次均过才算稳定）替代虚高的 pass@k，宁可淘汰偶发蒙对的脆弱 Skill，也要守住上线下限。'
      ],
      interviewHooks: [
        'pass@k 和 pass^k 在评估 Agent Skill 可靠性时有什么本质差别？',
        'Windows 下杀掉失控子进程树为什么需要 Job Object 而不能只杀父 PID？'
      ]
    },
    en: {
      title: 'Skill-Lab V11 Teardown: L0–L5 Admission Gate & Zero-Quota Rescoring',
      summary: 'Production-grade gating for AI Skills: SARIF static security, BranchGuard, pass^k reliability & longitudinal drift curves.',
      problem: 'Prompt/skill libraries silently degrade across model updates, hide risky shell instructions, and cost real API budget on every rubric tweak.',
      architecture: 'L0 SARIF static scan → V9 BranchGuard isolation → L3–L4 sandbox runs with pass^k & power q → V11 Live SSE + Windows Job Object cleanup + offline --rescore.',
      tradeoffs: [
        'Cost: --rescore replays captured trajectories offline at zero token spend.',
        'Reliability: pass^k enforces consistent success rather than lucky pass@k outliers.'
      ],
      interviewHooks: [
        'Why is pass^k strictly more meaningful than pass@k for production agent skills?',
        'Why are Windows Job Objects required to reliably terminate runaway child process trees?'
      ]
    }
  },
  {
    id: 'td-awr-cow',
    track: 'sys-kernel',
    relatedRepo: 'agent-workspace-runtime',
    badge: 'RUST · WINFSP · IFC',
    updated: '2026-12',
    status: 'living',
    externalUrl: null,
    pillars: ['安全', '性能'],
    zh: {
      title: 'AWR 拆解：多 Agent 并行改代码如何用 Rust + WinFsp CoW 与 IFC 彻底隔离',
      summary: '抛弃笨重的全量仓库拷贝，在文件系统层用写时复制虚拟工作区 + ContextVault 污点隔离支撑多 Agent 安全并发。',
      problem: '多个编码 Agent 在同一本地仓库并行执行时，直接写工作区会互相踩踏编译产物与 Git 索引；而为每个 Agent 全量 clone 数 GB 仓库又慢且浪费磁盘。',
      architecture: 'Rust 核心服务通过 WinFsp 挂载轻量 Copy-on-Write 虚拟视图（零拷贝只读共享底层基线、写入落独立增量层）→ 租约与变更束（Bundle）原子提审合并 → ContextVault 信息流控制（IFC）对跨工作区敏感上下文自动打标隔离。',
      tradeoffs: [
        '性能 vs 隔离粒度：CoW 虚拟工作区秒级创建、零冗余磁盘拷贝，比 Docker volume 全复制快一个数量级，同时保持宿主机原生工具链零适配成本。',
        '安全边界：命名管道受限会话 + 显式范围授权（scope grant），把最小权限从应用层下沉到运行时内核接口。'
      ],
      interviewHooks: [
        'WinFsp 用户态文件系统回调链路下，如何降低高频 `stat`/`readdir` 带来的额外内核-用户态切换开销？',
        '多 Agent 并发修改同一文件的不同区域时，变更束合并冲突如何做可验证回滚？'
      ]
    },
    en: {
      title: 'AWR Teardown: Rust + WinFsp CoW & ContextVault IFC Isolation',
      summary: 'Replacing slow full-repo clones with copy-on-write virtual workspaces and taint-tracked IFC boundaries.',
      problem: 'Concurrent coding agents corrupt shared worktrees and build caches, while full multi-GB clones waste time and disk.',
      architecture: 'Rust + WinFsp Copy-on-Write overlays → leased atomic bundle merges → ContextVault IFC taint tracking across restricted pipe sessions.',
      tradeoffs: [
        'Performance: Instant workspace spin-up without duplicating repo blobs while keeping native host toolchains.'
      ],
      interviewHooks: [
        'How do you minimize user/kernel context-switch overhead on frequent stat/readdir callbacks in WinFsp?'
      ]
    }
  },
  {
    id: 'td-ascend-csyr2',
    track: 'sys-kernel',
    relatedRepo: 'hicann-ops-blas',
    badge: 'HUAWEI ASCEND 950PR',
    updated: '2026-12',
    status: 'core',
    externalUrl: null,
    pillars: ['性能'],
    zh: {
      title: '昇腾 950PR Csyr2 算子拆解：片上 UB 切分、双缓冲流水与复数对称访存',
      summary: '合入华为昇腾官方 `hicann/ops-blas` 的复数对称秩-2 更新算子实战复盘：从数学对称性到硬件访存对齐。',
      problem: '复数对称矩阵秩-2 更新 A := αxy^T + αyx^T + A 只需更新上/下三角并处理复数实虚部交错，若按朴素稠密矩阵暴力搬运，会浪费一半带宽且极易在昇腾 AI Core Unified Buffer 上发生 Bank Conflict 与内存越界。',
      architecture: 'Host 侧 Tiling 推导按多核负载均衡与 32B 对齐切分块坐标 → Kernel 侧采用 CopyIn / Compute / CopyOut 三段双缓冲（Double Buffer）掩盖 GM→UB 搬运延迟 → 向量指令复用中间列向量并严格处理边界尾块与复数共轭/非共轭语义。',
      tradeoffs: [
        '性能 vs 代码复杂度：针对下/上三角块做按核均衡切分而非简单按行均分（避免前核空闲、后核过载），以更高 Tiling 推导复杂度换取多核满载。',
        '精度纪律：全规模随机复数矩阵与极端非对齐维度（素数 N、奇偶 lda）逐元素与 CPU 标杆对拍，拒绝仅测整齐 2 的幂。'
      ],
      interviewHooks: [
        '三角矩阵多核并行时，直接按行均分为什么会造成严重负载不均？应该如何映射块索引？',
        '双缓冲（Double Buffer）为什么会减少单块可用 UB 容量，如何在块大小与掩盖延迟间求最优？'
      ]
    },
    en: {
      title: 'Ascend 950PR Csyr2 Kernel Teardown: Tiling, Double Buffering & Alignment',
      summary: 'Upstream Huawei hicann/ops-blas complex symmetric rank-2 update kernel optimization on Ascend NPU.',
      problem: 'Naive dense tiling wastes 50% bandwidth on triangular matrices and suffers core load imbalance and 32B alignment penalties.',
      architecture: 'Balanced triangular Host Tiling → 3-stage Double-Buffered CopyIn/Compute/CopyOut in Ascend C UB → strict non-power-of-two tail validation.',
      tradeoffs: [
        'Performance: Balanced block scheduling prevents trailing cores from bottlenecking triangular updates.'
      ],
      interviewHooks: [
        'Why does naive row-splitting cause severe load imbalance on triangular matrix kernels?'
      ]
    }
  }
];
