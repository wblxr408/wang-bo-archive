/**
 * Wang Bo Archive — Cindy.app Exact UI & Motion Replica App Controller
 * Integrates all 54 contributed GitHub repos (40 owned + 7 external + 7 private redacted)
 * + 5 research tracks (59 total) with full ZH/EN bilingual switching, chamfered Dossier modal,
 * local lazy Mermaid architecture renderer, ⌘K command palette, and hero click-to-glitch swap.
 */
import { ARCHIVE_STATS, DOMAINS, ENTRIES, LANG_COLORS, PROFILE, TIMELINE_WAVES, WRITING } from '../data/archive-data.js';
import { BAGU_TRACKS, INTERVIEW_NOTES, PLAYGROUND_PORTAL, TEARDOWN_NOTES, TEARDOWN_TRACKS } from '../data/notes-data.js';
import { FIELD_HANDBOOKS, SEVEN_STACK_SPECS } from '../data/handbooks-data.js';
import { initCindyMotion, initHarnessDeckHop } from './cindy-fx.js';

let mermaidPromise = null;
function loadMermaid() {
  if (window.mermaid) return Promise.resolve(window.mermaid);
  if (mermaidPromise) return mermaidPromise;
  mermaidPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = './assets/mermaid.min.js';
    s.onload = () => resolve(window.mermaid);
    s.onerror = () => { mermaidPromise = null; reject(new Error('Mermaid unavailable')); };
    document.head.appendChild(s);
  });
  return mermaidPromise;
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const I18N = {
  zh: {
    nav: ['代表工程', '七件套架构', '系统与算子', `全量 ${ARCHIVE_STATS.totalEntries} 仓`, '科研主线', '建仓波形', '六大手册', '游乐场·笔记'],
    navCta: `检索 ${ARCHIVE_STATS.totalGitHubRepos} 仓库`,
    heroTag: 'CONSIDER IT BUILT · AI-NATIVE SYSTEMS ARCHITECT',
    heroTitlePre: '造系统，不止',
    heroTitleAccent: '写代码。',
    heroLead: `王博（wblxr408），东南大学软件工程。自研七件套 AI-Native 运行时（AWR · ADRS · ATR · ContextRail · Context Bridge · Skill-Lab V11 · AgentMonitor），贯通昇腾 950PR 算子、鸿蒙零信任安全审计与 ${ARCHIVE_STATS.totalGitHubRepos} 个真实工程仓库。`,
    heroCtaPrimary: `撕开档案 · 进入七件套与 ${ARCHIVE_STATS.totalGitHubRepos} 仓`,
    heroCtaGh: `GitHub ☆ ${ARCHIVE_STATS.totalStars} · ${ARCHIVE_STATS.totalCommits}+ Commits`,
    heroSublink: `⌘K 一键检索全量 ${ARCHIVE_STATS.totalEntries} 项工程、6 部原创手册与笔记 →`,
    portalPrompt: '不靠 Prompt 祈祷——用确定性系统让智能体真正上生产。',
    portalStampTop: 'CONSIDER',
    portalStampBot: 'IT BUILT',
    s01Name: 'FLAGSHIP SHOWCASE',
    s01Title: '不写一次性 Demo，只造<span class="red">可交互的真实系统</span>。',
    s01Lead: '点击下方任意设备工作台切换明暗并置顶；每一张卡片背后都是可验证架构、真实提交与线上或本机实测证据。',
    s02Name: 'SEVEN-SYSTEM AI-NATIVE STACK',
    s02Title: '一套完整的 <span class="red">AI-Native 七件套操作系统</span>。',
    s02Lead: '不止是“会调工具的 Agent”——点击上方 7 张系统牌或下方 7 联标签，深度检视 Rust+WinFsp 并行写隔离、240 页全网深潜、零依赖 EDR 止损、L0–L5 技能门禁、最小上下文重建、跨宿主记忆与非 root 沙箱如何咬合成闭环。',
    s03Name: 'SYSTEMS & PRODUCTS',
    s03Title: '下潜昇腾与鸿蒙内核，上探<span class="red">全栈真实产品</span>。',
    s03Lead: '既能合入华为昇腾 950PR BLAS 算子、落地鸿蒙双进程安全审计与 ROS2 厘米级无人机定位，也能交付 17 站 Vercel 游乐场矩阵与高完成度交互应用。',
    s03Note: `所有 ${ARCHIVE_STATS.externalPublicRepos} 个外部开源/协作仓提交均已核验 GitHub Commit 记录；${ARCHIVE_STATS.privateRepos} 个私有/在研系统（含 AWR、AgentMonitor、Skill-Lab V11、HUAWEI-OS 等）严格脱敏呈现，零私有链接外泄。`,
    s04Name: `ALL ${ARCHIVE_STATS.totalEntries} REPOSITORIES`,
    s04Title: `<span class="red">${ARCHIVE_STATS.totalGitHubRepos} 仓源码证据</span>，拒绝空洞简历。`,
    s04Lead: '覆盖全部自有公开仓、外部上游贡献、脱敏核心系统与科研主线——按领域、可见性或关键词毫秒级检索，点击任意行展开完整架构弹窗。',
    searchPh: '搜索七件套、六大手册、语言或组织（如 AWR / ADRS / AgentMonitor / HUAWEI-OS / Ascend / Hot100）...',
    s05Name: 'RESEARCH TRACKS',
    s05Title: '从现象追到底层机制的<span class="red">五条科研主线</span>。',
    s05Lead: '不堆叠表面功能，持续追问两个根问题：知识如何被结构化发现，隐式规则依赖如何在动态环境中维持语义一致。',
    mfKicker: 'ENGINEERING MANIFESTO // DETERMINISTIC SYSTEMS',
    mfTitle: '不靠 Prompt 祈祷，靠确定性系统兜底。',
    s06Name: 'CREATION WAVEFORM 2025.09–2026.12',
    s06Title: '16 个月建仓脉冲：<span class="red">真实波峰与蓄力波谷</span>。',
    s06Lead: `严格按 GitHub API 真实 created_at 建仓日期与外部仓首次提交时间逐月校准（共 ${ARCHIVE_STATS.totalGitHubRepos} 仓），用竖立连续波形如实呈现 6 个高产波峰与 3 个蓄力波谷——点击任意波峰节点或仓库徽章即可深入检视。`,
    s07Name: 'ORIGINAL FIELD HANDBOOKS',
    s07Title: '六部原创<span class="red">实战工程手册</span> · 目录与概要预览。',
    s07Lead: '把一线工程落地、底层算子调优、校招核心原理与复杂现场交付沉淀为六册体系化原典（Agent · Java 后端 · AI 大模型 · 算子开发 · Hot 100 · FDE）。下方开放各册核心主张、内容概要与完整章节目录大纲预览。',
    s08Name: 'PLAYGROUND & LIVING NOTES',
    s08Title: '17 站个人游乐场与<span class="red">持续演进的活水笔记</span>。',
    s08Lead: '以 Vercel 为主阵地，串联 BO\'S PLAYGROUND 17 个学习/科研/求职互动站，并开放「面试八股文笔记」与「项目拆解笔记」两大增量知识版面。',
    baguDesc: '聚焦大模型推理、Agent 运行时安全、MySQL/Redis、操作系统计网与 C++/Rust 底层——每篇浓缩核心机制、高频追问与常见反例，持续增量更新。',
    teardownDesc: '以真实项目拆解为导向：统一按「场景瓶颈 → 架构链路 → 性能/安全/成本/自进化权衡 → 面试深挖追问」解剖工程决策，可一键直达源码架构图。',
    dhLead: `Vercel 主阵地矩阵（Profile · BO'S PLAYGROUND 17 站 · LLM Career Map · Skill Bookshelf）· 七件套自研内核 + 六部原创工程手册。`,
    faqTitle: '关于这份档案的<span class="red">常见问题</span>。',
    faqs: [
      ['01', `为什么这里收录了 ${ARCHIVE_STATS.totalGitHubRepos} 个工程仓库 + ${ARCHIVE_STATS.researchTracks} 条研究线？`, `本档案全面核验了 GitHub 账号 wblxr408（含早期别名 Wblxr）下的全部 ${ARCHIVE_STATS.ownPublicRepos} 个自有原创公开仓、${ARCHIVE_STATS.externalPublicRepos} 个外部组织/团队实际提交仓（含 AgnesAI-Labs/agh-plugin-market 18 commits / 19 PRs 与华为昇腾 hicann 3 个 C++ 算子仓），并完整纳入 ${ARCHIVE_STATS.privateRepos} 个本机私有/在研核心工程（含最新 AgentMonitor、Skill-Lab V11、AWR）与 ${ARCHIVE_STATS.researchTracks} 条科研主线。`],
      ['02', '私有仓库（PRIVATE）卡片为什么没有 GitHub 链接？', '涉及核心在研基础设施（AgentMonitor 系统级 EDR、Skill-Lab SkillScope V11、AWR 工作区虚拟化引擎）、参赛工程（华为 ICT 挑战赛、2027 4C、《灯影守望》）与团队科研（SRTP 网络拓扑、ICMR 2027）的 9 个工程保持私有，本页严格按脱敏规范展示架构简介与核验成果，绝不暴露私有链接或敏感路径。'],
      ['03', '首页人物头像可以交互吗？', '可以！直接点击首页右侧的人物立绘，即可触发与 cindy.app 一致的 10 步 RGB 故障扫描切换动效，在「红蓝轮廓光主态（WANG BO // READY）」与「高对比深红异态（WANG BO // ALTER EGO）」之间切换。'],
      ['04', '翻页的红色带子拉扯动效怎么触发？', '在首页向下滚动鼠标滚轮（或直接点击红色主按钮 / 底部 SCROLL），字母右侧的红色光标方块会先横向射出变成斜切红带并跑马滚动，随后上下边缘撕开拉扯铺满全屏，呈现 7 行交错文字、实时 EXEC 进度 HUD 与盖章大字，再无缝切入下方的斜切速度感应横幅与奶油纸内容区。'],
      ['05', 'Agnes Harness 生态的 19 个仓库分别是什么？', '包括向官方市场 AgnesAI-Labs/agh-plugin-market 提交的 18 次合并提交 / 19 个 PR，以及 18 个独立开源的原创插件仓：涵盖 3D 山门壁纸、桌面宠物、视频分镜工坊、离线知识图谱、三级质性访谈工作台、Basic Memory MCP 桥接、安全审计（ARTEX/BugHunter）、文档对账与研究/求职工作流。'],
      ['06', '如何快速找到某个技术栈相关的全部项目？', '按下键盘 ⌘K / Ctrl+K 或 / 键即可呼出全站极速命令面板，直接输入 AgentMonitor、Skill-Lab、Ascend、LangGraph、MCP、Rust、Vue、Godot、Agnes 等关键词即可定位并一键打开工程详情弹窗。']
    ],
    palPh: '输入仓库名、技术栈（AgentMonitor / Skill-Lab / Ascend / Agnes / Rust）或快速跳转...'
  },
  en: {
    nav: ['Flagship', '7-System Stack', 'Systems', `All ${ARCHIVE_STATS.totalEntries}`, 'Research', 'Waveform', '6 Handbooks', 'Playground & Wiki'],
    navCta: `Explore ${ARCHIVE_STATS.totalGitHubRepos} Repos`,
    heroTag: 'CONSIDER IT BUILT · AI-NATIVE SYSTEMS ARCHITECT',
    heroTitlePre: 'Build Systems. ',
    heroTitleAccent: 'Not Demos.',
    heroLead: `Wang Bo (wblxr408), Software Engineering at SEU. Creator of a 7-system AI-Native Runtime Stack (AWR · ADRS · ATR · ContextRail · Context Bridge · Skill-Lab V11 · AgentMonitor), Ascend 950PR BLAS kernels, HarmonyOS zero-trust audit & ${ARCHIVE_STATS.totalGitHubRepos} verified repos.`,
    heroCtaPrimary: `Pull Open Stack · ${ARCHIVE_STATS.totalGitHubRepos} Repos`,
    heroCtaGh: `GitHub ☆ ${ARCHIVE_STATS.totalStars} · ${ARCHIVE_STATS.totalCommits}+ Commits`,
    heroSublink: `⌘K Search ${ARCHIVE_STATS.totalEntries} artifacts, 6 handbooks & living notes →`,
    portalPrompt: 'Never pray to prompts — ship deterministic systems for production agents.',
    portalStampTop: 'CONSIDER',
    portalStampBot: 'IT BUILT',
    s01Name: 'FLAGSHIP SHOWCASE',
    s01Title: 'Skip throwaway demos. Build <span class="red">verifiable systems</span>.',
    s01Lead: 'Click any workbench card below to flip Light/Dark preview and bring it forward; every system ships with architecture proofs and verified commits.',
    s02Name: 'SEVEN-SYSTEM AI-NATIVE STACK',
    s02Title: 'A complete <span class="red">7-System AI-Native OS Stack</span>.',
    s02Lead: 'Click any fanned system card or switcher tab below to inspect AWR (Rust+WinFsp CoW), ADRS (240p deep read), AgentMonitor EDR, Skill-Lab V11 (L0–L5 gate), ContextRail, Context Bridge (87 E2E) & ATR in full architectural detail.',
    s03Name: 'SYSTEMS & PRODUCTS',
    s03Title: 'From Ascend & HarmonyOS kernels to <span class="red">shipped products</span>.',
    s03Lead: 'Equally at home merging Ascend 950PR C++ BLAS operators and HarmonyOS dual-process security audits as shipping a 17-site Vercel interactive playground.',
    s03Note: `All ${ARCHIVE_STATS.externalPublicRepos} external OSS / team repo contributions are verified by GitHub commit history; ${ARCHIVE_STATS.privateRepos} private systems (AWR, AgentMonitor, Skill-Lab V11, HUAWEI-OS) are strictly redacted with zero private URL exposure.`,
    s04Name: `ALL ${ARCHIVE_STATS.totalEntries} REPOSITORIES`,
    s04Title: `<span class="red">${ARCHIVE_STATS.totalGitHubRepos} verified repos</span>, zero fluff.`,
    s04Lead: 'Filter instantaneously by domain, visibility, or keyword across owned public repos, upstream OSS PRs, redacted core runtimes, and research tracks.',
    searchPh: 'Search 7-system stack, 6 handbooks, languages or orgs (AWR / ADRS / HUAWEI-OS / Hot100 / FDE)...',
    s05Name: 'RESEARCH TRACKS',
    s05Title: 'Five long-horizon <span class="red">first-principles tracks</span>.',
    s05Lead: 'Asking two foundational questions: how structured graphs drive discovery, and how hidden rule dependencies stay consistent under dynamic execution.',
    mfKicker: 'ENGINEERING MANIFESTO // DETERMINISTIC SYSTEMS',
    mfTitle: 'Stop praying to prompts. Back agents with deterministic systems.',
    s06Name: 'CREATION WAVEFORM 2025.09–2026.12',
    s06Title: '16-month creation pulse: <span class="red">real peaks &amp; troughs</span>.',
    s06Lead: `Audited strictly by GitHub API created_at & external first-commit dates across all ${ARCHIVE_STATS.totalGitHubRepos} repos — rendered as a vertical monotone waveform revealing 6 real sprint peaks and 3 quiet consolidation troughs.`,
    s07Name: 'ORIGINAL FIELD HANDBOOKS',
    s07Title: 'Six original <span class="red">engineering handbooks</span> · TOC previews.',
    s07Lead: 'Distilling production agent runtimes, Java backend internals, LLM inference, Ascend C kernels, Algorithms Hot 100, and FDE field delivery into six structured monographs. Preview titles, overviews, and full chapter outlines below.',
    s08Name: 'PLAYGROUND & LIVING NOTES',
    s08Title: '17-site Playground & <span class="red">Living Knowledge Notes</span>.',
    s08Lead: 'Anchored on Vercel: connecting BO\'S PLAYGROUND (17 interactive learning/research/career sites) with two continuously updated knowledge streams.',
    baguDesc: 'High-frequency core principles across LLM inference, Agent security, MySQL/Redis, OS/Networking & C++/Rust — distilled into takeaways, follow-up Q&As, and pitfalls.',
    teardownDesc: 'Deconstructing real production systems through a 4-stage lens: Bottlenecks → Architecture → Perf/Security/Cost/Evolution Trade-offs → Deep Interview Follow-ups.',
    dhLead: `Vercel-first Constellation (Profile · BO'S PLAYGROUND 17 Sites · Career Map · Skill Bookshelf) · 7-System Stack + 6 Field Handbooks.`,
    faqTitle: 'Frequently asked <span class="red">questions</span>.',
    faqs: [
      ['01', `Why are ${ARCHIVE_STATS.totalGitHubRepos} repos + ${ARCHIVE_STATS.researchTracks} research tracks indexed here?`, `Audits every verified contribution under wblxr408 (including early alias Wblxr): ${ARCHIVE_STATS.ownPublicRepos} owned public repos, ${ARCHIVE_STATS.externalPublicRepos} external OSS/team repos, plus ${ARCHIVE_STATS.privateRepos} redacted private systems (including AgentMonitor, Skill-Lab V11, AWR) and ${ARCHIVE_STATS.researchTracks} core research lines.`],
      ['02', 'Why do Private (redacted) cards omit GitHub links?', 'Core in-progress runtimes (AgentMonitor, Skill-Lab V11, AWR), competition builds (Huawei ICT, 2027 4C, Vigil by Lanternlight), and lab repos remain private and are showcased strictly as public-safe summaries with zero private links exposed.'],
      ['03', 'Is the hero character interactive?', 'Yes — click Wang Bo’s portrait on the right side of the hero to trigger the 10-step RGB glitch swap between READY and ALTER EGO variants.'],
      ['04', 'How does the ribbon-split portal transition work?', 'Scroll down from the hero (or click the red CTA / SCROLL cue): the red cursor shoots horizontally into a chamfered marquee band, then pulls apart vertically to tear open the full-screen crimson halftone portal before handing off across the velocity-skewed ticker into Section 01.'],
      ['05', 'What spans the 19-repo Agnes Harness ecosystem?', '18 merged commits / 19 PRs to AgnesAI-Labs/agh-plugin-market plus 18 original open-source plugin repos spanning 3D wallpapers, desktop pets, video storyboards, offline knowledge graphs, qualitative coding, Basic Memory MCP bridges, defensive security reviews, ETL reconciliation, and research/career workflows.'],
      ['06', 'How can I jump straight to a specific tech stack?', 'Press ⌘K / Ctrl+K or / anywhere to launch the command palette and fuzzy-search all artifacts by repo name, org, language, or keyword.']
    ],
    palPh: 'Search repos, stacks (AgentMonitor / Skill-Lab / Ascend / Agnes / Rust) or sections...'
  }
};

class CindyWangBoArchive {
  constructor() {
    this.lang = localStorage.getItem('wb_cindy_lang') || 'zh';
    this.charaAlt = false;
    this.activePillar = null;
    this.activeStackId = 'agent-workspace-runtime';
    this.waveScale = 'sqrt';
    this.activeWaveMonth = '2026.11';
    this.baguTrack = 'all';
    this.teardownTrack = 'all';
    this.filter = { q: '', domain: 'all', vis: 'all', sort: 'updated' };
    this.palOpen = false;
    this.palIdx = 0;
    this.palItems = [];
    this.stopDeckHop = null;

    this.renderPage();
    this.motion = initCindyMotion(() => I18N[this.lang].portalPrompt);
    this.bindEvents();
    this.handleHash();
  }

  t(k) { return I18N[this.lang][k]; }

  renderPage() {
    const lang = this.lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    // Nav labels
    const navLabels = this.t('nav');
    document.querySelectorAll('.nav-links a').forEach((a, i) => {
      if (navLabels[i]) a.textContent = navLabels[i];
    });
    document.getElementById('navCtaBtn').textContent = this.t('navCta');
    document.getElementById('localeLabel').textContent = lang === 'zh' ? '中文' : 'EN';
    document.querySelectorAll('.locale-rail button').forEach((b) =>
      b.classList.toggle('active', b.dataset.setLang === lang)
    );

    // Hero copy
    document.getElementById('heroTag').textContent = this.t('heroTag');
    document.getElementById('heroTitle').innerHTML =
      `${this.t('heroTitlePre')}<span class="accent glitch" data-text="${esc(this.t('heroTitleAccent'))}">${esc(this.t('heroTitleAccent'))}</span>`;
    document.getElementById('heroLead').textContent = this.t('heroLead');
    document.getElementById('heroCtaPrimary').textContent = this.t('heroCtaPrimary');
    document.getElementById('heroCtaGh').textContent = this.t('heroCtaGh');
    document.getElementById('heroSublink').textContent = this.t('heroSublink');

    // Portal lockup
    document.getElementById('portalStampTop').textContent = this.t('portalStampTop');
    document.getElementById('portalStampBot').innerHTML = `${esc(this.t('portalStampBot'))}<span class="ps-caret">_</span>`;

    // Section 01: Flagship Interactive Tilt Devices
    document.getElementById('s01Name').textContent = this.t('s01Name');
    document.getElementById('s01Title').innerHTML = this.t('s01Title');
    document.getElementById('s01Lead').textContent = this.t('s01Lead');
    this.renderDeviceShowcase();
    this.renderBenefits();

    // Section 02: 7-Card Fanned Stack + Interactive Deep-Dive Stage + Flywheel + 4 Core Pillars + Orca
    document.getElementById('s02Name').textContent = this.t('s02Name');
    document.getElementById('s02Title').innerHTML = this.t('s02Title');
    document.getElementById('s02Lead').textContent = this.t('s02Lead');
    this.renderHarnessDeck();
    this.renderStackDeepDive();
    this.renderStackFlywheel();
    this.renderFourPillars();
    this.renderOrcaPipeline();

    // Section 03: Systems & Asymmetric Bento
    document.getElementById('s03Name').textContent = this.t('s03Name');
    document.getElementById('s03Title').innerHTML = this.t('s03Title');
    document.getElementById('s03Lead').textContent = this.t('s03Lead');
    document.getElementById('s03Note').textContent = this.t('s03Note');
    this.renderSystemsAndBento();

    // Section 04: Complete 59-Repo Matrix + Agnes 19-Repo Ecosystem
    document.getElementById('s04Name').textContent = this.t('s04Name');
    document.getElementById('s04Title').innerHTML = this.t('s04Title');
    document.getElementById('s04Lead').textContent = this.t('s04Lead');
    document.getElementById('rwSearch').placeholder = this.t('searchPh');
    this.renderOssHighlights();
    this.renderRepoFilters();
    this.renderRepoRows();
    this.renderAgnesEcosystem();

    // Section 05: Research Tracks
    document.getElementById('s05Name').textContent = this.t('s05Name');
    document.getElementById('s05Title').innerHTML = this.t('s05Title');
    document.getElementById('s05Lead').textContent = this.t('s05Lead');
    this.renderResearchRows();

    // Manifesto
    document.getElementById('mfKicker').textContent = this.t('mfKicker');
    document.getElementById('mfTitle').textContent = this.t('mfTitle');
    this.renderManifestoCards();

    // Section 06: Timeline
    document.getElementById('s06Name').textContent = this.t('s06Name');
    document.getElementById('s06Title').innerHTML = this.t('s06Title');
    document.getElementById('s06Lead').textContent = this.t('s06Lead');
    this.renderTimeline();

    // Section 07: Six Original Field Handbooks (TOC Preview) + 4 Field Monographs
    document.getElementById('s07Name').textContent = this.t('s07Name');
    document.getElementById('s07Title').innerHTML = this.t('s07Title');
    document.getElementById('s07Lead').textContent = this.t('s07Lead');
    this.renderHandbooks();
    this.renderWritingCards();

    // Section 08: Living Hub (BO'S PLAYGROUND + Interview Bagu Notes + Project Teardown Notes)
    document.getElementById('s08Name').textContent = this.t('s08Name');
    document.getElementById('s08Title').innerHTML = this.t('s08Title');
    document.getElementById('s08Lead').textContent = this.t('s08Lead');
    this.renderLivingHub();

    // Connect red block & FAQ
    document.getElementById('dhLead').textContent = this.t('dhLead');
    document.getElementById('faqTitle').innerHTML = this.t('faqTitle');
    this.renderFaq();

    document.getElementById('palInput').placeholder = this.t('palPh');
  }

  renderDeviceShowcase() {
    const lang = this.lang;
    const adrs = ENTRIES.find((e) => e.id === 'adrs');
    const mon = ENTRIES.find((e) => e.id === 'agent-monitor');
    const lab = ENTRIES.find((e) => e.id === 'skill-lab');
    const llm = ENTRIES.find((e) => e.id === 'llm-career-map');

    document.getElementById('deviceShowcaseInner').innerHTML = `
      <article class="dev-card dev-desktop" data-dark="true" data-dev-card>
        <div class="dev-bar">
          <div class="dev-dots"><i></i><i></i><i></i></div>
          <span>wblxr408 / Agentic-Deep-Research-System · 219 COMMITS</span>
          <span>FLAGSHIP</span>
        </div>
        <div class="dev-body">
          <div class="dev-kicker">AUTONOMOUS RESEARCH // LANGGRAPH DAG</div>
          <div class="dev-title">${esc(adrs[lang].title)}</div>
          <p class="dev-desc">${esc(adrs[lang].summary)}</p>
          <div class="dev-dag">
            <div class="dev-node"><strong>01 PLANNER</strong><br/>Dynamic DAG + Budget Cap</div>
            <div class="dev-node"><strong>02 PARALLEL</strong><br/>Search · Browse · RAG</div>
            <div class="dev-node"><strong>03 POLICY GATE</strong><br/>McpPolicyProxy · 250/250</div>
          </div>
          <div class="dev-foot">
            <span>Python · FastAPI · pgvector · SSE · ★ 5</span>
            <button type="button" class="dev-open-btn" data-open-entry="adrs">${lang === 'zh' ? '检视架构 ↗' : 'INSPECT ↗'}</button>
          </div>
        </div>
      </article>

      <article class="dev-card dev-laptop" data-dark="false" data-dev-card>
        <div class="dev-bar">
          <div class="dev-dots"><i></i><i></i><i></i></div>
          <span>AgentMonitor · NEW · :8787/dashboard</span>
          <span>PRIVATE</span>
        </div>
        <div class="dev-body">
          <div class="dev-kicker">SYSTEM-LEVEL AGENT EDR // A2ABREAK 18 CONTROLS</div>
          <div class="dev-title">${esc(mon[lang].title)}</div>
          <p class="dev-desc">${esc(mon[lang].subtitle)}</p>
          <div class="dev-dag cols-2">
            <div class="dev-node"><strong>WORM CHAIN</strong><br/>SQLite WAL · Causal Trace</div>
            <div class="dev-node"><strong>4-STAGE STOP</strong><br/>Revoke · Freeze → Gold Eval</div>
          </div>
          <div class="dev-foot">
            <span>TypeScript · Node 22 · Zero-Dep</span>
            <button type="button" class="dev-open-btn" data-open-entry="agent-monitor">${lang === 'zh' ? '检视 ↗' : 'OPEN ↗'}</button>
          </div>
        </div>
      </article>

      <article class="dev-card dev-skill" data-dark="false" data-dev-card>
        <div class="dev-bar">
          <div class="dev-dots"><i></i><i></i><i></i></div>
          <span>Skill-Lab · SkillScope V11 · NEW</span>
          <span>PRIVATE</span>
        </div>
        <div class="dev-body">
          <div class="dev-kicker">L0–L5 ADMISSION GATE // BRANCHGUARD + LIVE SSE</div>
          <div class="dev-title">${esc(lab[lang].title)}</div>
          <div class="dev-dag">
            <div class="dev-node"><strong>L0–L2</strong><br/>SARIF · BranchGuard</div>
            <div class="dev-node"><strong>L3–L4</strong><br/>pass^k · Power q</div>
            <div class="dev-node"><strong>V11 LIVE</strong><br/>6 Modes · Job Object</div>
          </div>
          <div class="dev-foot">
            <span>Python · Node · Harbor · Drift Curve</span>
            <button type="button" class="dev-open-btn" data-open-entry="skill-lab">${lang === 'zh' ? '检视 ↗' : 'OPEN ↗'}</button>
          </div>
        </div>
      </article>

      <article class="dev-card dev-live" data-dark="true" data-dev-card>
        <div class="dev-bar">
          <div class="dev-dots"><i></i><i></i></div>
          <span>llm-master-web.vercel.app</span>
          <span>LIVE ★ 3</span>
        </div>
        <div class="dev-body">
          <div class="dev-kicker">KNOWLEDGE MAP // 24 REPOS · 1,987 DOCS</div>
          <div class="dev-title">${esc(llm[lang].title)}</div>
          <p class="dev-desc">${esc(llm[lang].subtitle)}</p>
          <div class="dev-foot">
            <span>React + Vite · 6 Role Routes · 8 Interactive Demos</span>
            <button type="button" class="dev-open-btn" data-open-entry="llm-career-map">${lang === 'zh' ? '详情 ↗' : 'OPEN ↗'}</button>
          </div>
        </div>
      </article>
    `;
  }

  renderBenefits() {
    const lang = this.lang;
    document.getElementById('experienceBenefits').innerHTML = lang === 'zh' ? `
      <div class="benefit-item" data-reveal>
        <div class="benefit-num">${ARCHIVE_STATS.totalGitHubRepos}</div>
        <h3>全量核验参与提交与核心仓库</h3>
        <p>完整收录 ${ARCHIVE_STATS.ownPublicRepos} 个自有公开仓、${ARCHIVE_STATS.externalPublicRepos} 个外部组织/协作实际提交仓与 ${ARCHIVE_STATS.privateRepos} 个本机私有/在研核心系统（含最新 AgentMonitor、Skill-Lab V11 与 AWR）。</p>
      </div>
      <div class="benefit-item" data-reveal style="--d:90ms">
        <div class="benefit-num">${ARCHIVE_STATS.agnesRepos}</div>
        <h3>Agnes Harness 插件生态</h3>
        <p>向 AgnesAI-Labs 官方市场提交 18 次合并提交 / 19 个 PR，沉淀 18 款独立开源插件，覆盖 3D、记忆、安全与科研工作流。</p>
      </div>
      <div class="benefit-item" data-reveal style="--d:180ms">
        <div class="benefit-num">${ARCHIVE_STATS.totalCommits}+</div>
        <h3>持续迭代与源码证据</h3>
        <p>核心仓 ADRS 达 219+ commits、WaterGuard 35 commits、NEXUS 30 commits，覆盖 Python / TS / C++ / Rust / Vue / Java。</p>
      </div>
    ` : `
      <div class="benefit-item" data-reveal>
        <div class="benefit-num">${ARCHIVE_STATS.totalGitHubRepos}</div>
        <h3>Verified Contributed &amp; Core Repos</h3>
        <p>${ARCHIVE_STATS.ownPublicRepos} owned public repos, ${ARCHIVE_STATS.externalPublicRepos} external OSS/team repos, plus ${ARCHIVE_STATS.privateRepos} redacted private systems (including AgentMonitor, Skill-Lab V11 &amp; AWR).</p>
      </div>
      <div class="benefit-item" data-reveal style="--d:90ms">
        <div class="benefit-num">${ARCHIVE_STATS.agnesRepos}</div>
        <h3>Agnes Harness Ecosystem</h3>
        <p>18 merged commits / 19 PRs to AgnesAI-Labs official market plus 18 open-source plugins spanning 3D, memory, security &amp; research.</p>
      </div>
      <div class="benefit-item" data-reveal style="--d:180ms">
        <div class="benefit-num">${ARCHIVE_STATS.totalCommits}+</div>
        <h3>Source-Verified Commits</h3>
        <p>Sustained engineering cadence across ADRS (219c), WaterGuard (35c), NEXUS (30c), Ascend CANN C++, Rust &amp; full-stack apps.</p>
      </div>
    `;

    document.getElementById('experienceOwnership').innerHTML = lang === 'zh' ? `
      <div class="own-box">
        <h4>外部开源真实贡献（${ARCHIVE_STATS.externalPublicRepos} 个外部仓）</h4>
        <p>涵盖华为昇腾社区 <code>hicann/ops-blas</code>（950PR Csyr2 算子）、<code>cann-ops-competitions</code>、<code>cann-outreach</code>、<code>AgnesAI-Labs/agh-plugin-market</code> 及多校内/跨团队 AI 协作仓。</p>
      </div>
      <div class="own-box">
        <h4>严格脱敏与证据纪律（${ARCHIVE_STATS.privateRepos} 个私有仓 + ${ARCHIVE_STATS.researchTracks} 条科研线）</h4>
        <p>未公开的核心基础设施（AgentMonitor EDR、Skill-Lab V11、Rust+WinFsp AWR）与竞赛/科研仓（华为 ICT、2027 4C、《灯影守望》、SRTP/ICMR）均以安全脱敏卡呈现，零私有链接外泄。</p>
      </div>
    ` : `
      <div class="own-box">
        <h4>Upstream Open-Source Contributions (${ARCHIVE_STATS.externalPublicRepos} External Repos)</h4>
        <p>Merged commits in Huawei Ascend <code>hicann/ops-blas</code> (950PR Csyr2), <code>cann-ops-competitions</code>, <code>cann-outreach</code>, <code>AgnesAI-Labs/agh-plugin-market</code>, and collaborative multi-agent/pet repos.</p>
      </div>
      <div class="own-box">
        <h4>Redacted Privacy &amp; Evidence Discipline (${ARCHIVE_STATS.privateRepos} Private + ${ARCHIVE_STATS.researchTracks} Research)</h4>
        <p>Core runtimes (AgentMonitor EDR, Skill-Lab V11, Rust+WinFsp AWR), competition entries (Huawei ICT, 2027 4C, Vigil by Lanternlight), and lab repos (SRTP, ICMR) are showcased safely with zero private URL exposure.</p>
      </div>
    `;
  }

  renderHarnessDeck() {
    const lang = this.lang;
    const deckEl = document.getElementById('harnessDeck');
    deckEl.dataset.pillarLock = this.activePillar ? '1' : '0';
    deckEl.innerHTML = SEVEN_STACK_SPECS.map((item) => {
      const e = ENTRIES.find((x) => x.id === item.id);
      const sel = this.activeStackId === item.id ? 'selected' : '';
      return `
        <article class="h-card ${item.dashed ? 'dashed' : ''} ${sel}" data-select-stack="${esc(item.id)}" data-pillars="${item.pillars.join(',')}" role="button" tabindex="0">
          <div class="hc-idx">${esc(item.deckTag)}</div>
          <div>
            <div class="hc-name">${esc(item.short)}</div>
            <div class="hc-sub">${esc(e[lang].subtitle.slice(0, 22))}</div>
            <div class="hc-pill-row">
              ${item.badges[lang].map((b) => `<span class="hc-dim-tag">${esc(b)}</span>`).join('')}
            </div>
          </div>
          <div class="hc-foot">${esc(e.language)} · ${lang === 'zh' ? '深度展开 ↓' : 'INSPECT ↓'}</div>
        </article>
      `;
    }).join('');

    if (this.stopDeckHop) this.stopDeckHop();
    this.stopDeckHop = initHarnessDeckHop(deckEl, document.getElementById('harnessToken'));
    if (this.activePillar) this.applyPillarHighlight(this.activePillar);
  }

  renderStackDeepDive() {
    const lang = this.lang;
    const stageEl = document.getElementById('stackDeepDive');
    if (!stageEl) return;
    const spec = SEVEN_STACK_SPECS.find((s) => s.id === this.activeStackId) || SEVEN_STACK_SPECS[0];
    const c = spec[lang];

    stageEl.innerHTML = `
      <div class="stack-tabs" role="tablist" aria-label="Seven-System Deep Dive Tabs">
        ${SEVEN_STACK_SPECS.map((s, idx) => `
          <button type="button" class="stack-tab ${s.id === spec.id ? 'active' : ''}" data-select-stack="${esc(s.id)}" role="tab" aria-selected="${s.id === spec.id}">
            <span>0${idx + 1} // ${s.pillars[0].toUpperCase()}</span>
            <strong>${esc(s.short)}</strong>
          </button>
        `).join('')}
      </div>

      <div class="stack-body">
        <div>
          <div class="sb-meta">
            <span class="sb-layer">${esc(spec.layer)}</span>
            <span class="sb-cindy-tag">${esc(spec.cindyBadge[lang])}</span>
          </div>
          <h3 class="sb-title">${esc(c.name)}</h3>
          <div class="sb-punch">${esc(c.punch)}</div>
          <p class="sb-lead">${esc(c.lead)}</p>

          <div class="sb-pipe">
            ${c.pipeline.map((p) => `
              <div class="sb-step">
                <div class="sb-step-num">STEP ${esc(p.step)}</div>
                <strong>${esc(p.name)}</strong>
                <p>${esc(p.detail)}</p>
              </div>
            `).join('')}
          </div>

          <div class="sb-contrast">
            <div class="sb-vs bad">
              <b>✕ ${lang === 'zh' ? '常见脆性方案痛点' : 'WHY TYPICAL DEMOS BREAK'}</b>
              ${esc(c.before)}
            </div>
            <div class="sb-vs good">
              <b>✓ ${lang === 'zh' ? '本系统确定性解法' : 'DETERMINISTIC ENGINE FIX'}</b>
              ${esc(c.after)}
            </div>
          </div>
        </div>

        <div class="sb-right">
          <div class="sb-stats">
            ${c.stats.map(([val, lbl]) => `
              <div class="sb-stat">
                <strong>${esc(val)}</strong>
                <span>${esc(lbl)}</span>
              </div>
            `).join('')}
          </div>

          <ul class="sb-caps">
            ${c.capabilities.map((cap) => `<li>${esc(cap)}</li>`).join('')}
          </ul>

          <div class="sb-foot">
            <div class="hc-pill-row" style="margin:0">
              ${spec.badges[lang].map((b) => `<span class="hc-dim-tag" style="font-size:11px;padding:3px 8px">${esc(b)}</span>`).join('')}
            </div>
            <button type="button" class="btn-red" style="padding:10px 18px;font-size:13px" data-open-entry="${esc(spec.id)}">
              ${lang === 'zh' ? '展开 Mermaid 架构与源码证据 ↗' : 'Open Mermaid & Source Dossier ↗'}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  renderStackFlywheel() {
    const lang = this.lang;
    const fwEl = document.getElementById('stackFlywheel');
    if (!fwEl) return;
    const steps = lang === 'zh' ? [
      { id: 'context-rail', code: '01 · 现场与记忆', title: 'ContextRail + Bridge', desc: '分层简报最小重建 + Markdown 权威记忆，拒绝上下文垃圾桶。' },
      { id: 'adrs', code: '02 · 规划与深潜', title: 'ADRS 动态 DAG', desc: '千级 URL 深潜、硬预算监督器与 250/250 事实引用终审。' },
      { id: 'agent-workspace-runtime', code: '03 · 隔离与工具', title: 'AWR + ATR 执行面', desc: 'WinFsp CoW 并行写隔离、IFC 污点与非 root 禁网沙箱。' },
      { id: 'agent-monitor', code: '04 · 运行期 EDR', title: 'AgentMonitor 止损', desc: 'A2ABreak 18 项在线阻断、WORM 哈希链与四级联防处置。' },
      { id: 'skill-lab', code: '05 · 准入与进化 ↺', title: 'Skill-Lab V11 飞轮', desc: '事故一键冻结转回归金标，L0–L5 门禁 + 零额度重评反哺全栈。' }
    ] : [
      { id: 'context-rail', code: '01 · MEMORY & BRIEF', title: 'ContextRail + Bridge', desc: 'Layered minimal briefs + authoritative Markdown memory vault.' },
      { id: 'adrs', code: '02 · PLAN & RESEARCH', title: 'ADRS Dynamic DAG', desc: '1,000+ URL deep dives, hard budget caps & 250/250 citation audit.' },
      { id: 'agent-workspace-runtime', code: '03 · ISOLATE & EXEC', title: 'AWR + ATR Runtime', desc: 'WinFsp CoW parallel overlays, IFC taint & no-net Docker tools.' },
      { id: 'agent-monitor', code: '04 · RUNTIME EDR', title: 'AgentMonitor Contain', desc: 'A2ABreak 18 controls, WORM causal chain & 4-stage containment.' },
      { id: 'skill-lab', code: '05 · GATE & EVOLVE ↺', title: 'Skill-Lab V11 Flywheel', desc: 'Freeze incidents into gold evals; L0–L5 gate & zero-cost rescore.' }
    ];

    fwEl.innerHTML = `
      <div class="fw-head">
        <span>// ${lang === 'zh' ? '七件套如何咬合成一条会自我进化的 AI-NATIVE 闭环（点击任意环节切换上方精讲）' : 'HOW ALL 7 SYSTEMS INTERLOCK INTO ONE SELF-EVOLVING AI-NATIVE LOOP'}</span>
        <span>CLICK TO FOCUS ↗</span>
      </div>
      <div class="fw-nodes">
        ${steps.map((st) => `
          <button type="button" class="fw-node" data-select-stack="${esc(st.id)}">
            <span>${esc(st.code)}</span>
            <strong>${esc(st.title)}</strong>
            <small>${esc(st.desc)}</small>
          </button>
        `).join('')}
      </div>
    `;
  }

  renderFourPillars() {
    const lang = this.lang;
    const pillars = [
      {
        key: 'perf',
        num: '01 // PERFORMANCE',
        icon: '⚡',
        title: { zh: '性能', en: 'Performance' },
        sub: 'LATENCY · THROUGHPUT · MIN-REBUILD',
        desc: {
          zh: 'ContextRail 分层简报最小上下文重建、HomeMind BSR→LSR 端侧优先路由、华为昇腾 950PR Csyr2 / 鲲鹏 HPCG 算子优化与 AgentMonitor 零依赖 Node 22 + SQLite WAL 低开销采集。',
          en: 'ContextRail minimal context reconstruction, HomeMind BSR→LSR edge-first routing, Ascend 950PR Csyr2 / HPCG kernels & zero-dep Node 22 + SQLite WAL telemetry.'
        },
        refs: [
          { id: 'context-rail', lbl: 'ContextRail' },
          { id: 'hicann-ops-blas', lbl: '950PR Csyr2' },
          { id: 'agent-monitor', lbl: 'SQLite WAL' },
          { id: 'tapsync', lbl: '<10ms TapSync' }
        ]
      },
      {
        key: 'security',
        num: '02 // SECURITY',
        icon: '🛡',
        title: { zh: '安全', en: 'Security' },
        sub: 'A2ABREAK · HARMONYOS · IFC · WINFSP',
        desc: {
          zh: 'AgentMonitor 落地 A2ABreak v2.0 18 项控制 + WORM 哈希链；华为鸿蒙 HUAWEI-OS 双进程零信任审计与状态胶囊可靠续接；AWR ContextVault IFC + WinFsp 写隔离与 Skill-Lab SARIF 门禁。',
          en: 'AgentMonitor A2ABreak v2.0 + WORM hash-chain; HarmonyOS HUAWEI-OS dual-process zero-trust audit & stateful handoff; AWR ContextVault IFC + WinFsp CoW & Skill-Lab SARIF gate.'
        },
        refs: [
          { id: 'agent-monitor', lbl: 'AgentMonitor' },
          { id: 'huawei-os', lbl: 'HUAWEI-OS 审计' },
          { id: 'agent-workspace-runtime', lbl: 'AWR IFC+CoW' },
          { id: 'adrs', lbl: 'McpPolicyProxy' }
        ]
      },
      {
        key: 'cost',
        num: '03 // COST',
        icon: '¥',
        title: { zh: '成本', en: 'Cost' },
        sub: 'HARD CAP · ZERO-QUOTA · EDGE ROUTE',
        desc: {
          zh: 'ADRS 监督器强制执行 Token / 美元 / 工具调用三级硬预算上限；Skill-Lab 支持零额度 mock 与 --rescore 离线策略重评；ATR 零镜像复用与 7 日 Token 遥测 + HomeMind 端侧压缩云端调用。',
          en: 'ADRS supervisor-enforced hard Token/USD/tool budget caps; Skill-Lab zero-quota mock & --rescore offline replay; ATR zero-mirror reuse + HomeMind edge offload.'
        },
        refs: [
          { id: 'adrs', lbl: 'ADRS 3-Tier Cap' },
          { id: 'skill-lab', lbl: '--rescore' },
          { id: 'atr', lbl: 'ATR Telemetry' },
          { id: 'homemind', lbl: 'Edge First' }
        ]
      },
      {
        key: 'evolution',
        num: '04 // SELF-EVOLUTION',
        icon: '∞',
        title: { zh: '自进化', en: 'Self-Evolution' },
        sub: 'INCIDENT→EVAL · DRIFT · DISTILLATION',
        desc: {
          zh: 'AgentMonitor 一键把线上事故冻结为 Agent-Mini-Lake 金标评测与 3-trial 回归；Skill-Lab V11 持续追踪纵向漂移曲线；Field Distiller 自动将排障轨迹蒸馏为可复用 SKILL.md 技能。',
          en: 'AgentMonitor freezes live incidents into Agent-Mini-Lake gold evals & 3-trial regression; Skill-Lab V11 longitudinal drift flywheel; Field Distiller trace→SKILL.md synthesis.'
        },
        refs: [
          { id: 'agent-monitor', lbl: 'Incident→Eval' },
          { id: 'skill-lab', lbl: 'V11 Flywheel' },
          { id: 'agh-plugin-field-distiller', lbl: 'Distiller' },
          { id: 'homemind', lbl: 'RAG+DQN' }
        ]
      }
    ];

    const icons = {
      perf: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2L4 14h6l-1 8 11-13h-6.5L13 2z"/></svg>',
      security: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l8 3.5V11c0 5.2-3.4 9.9-8 11-4.6-1.1-8-5.8-8-11V5.5L12 2zm-1 13.4l5.2-5.2-1.4-1.4L11 12.6 8.7 10.3l-1.4 1.4 3.7 3.7z"/></svg>',
      cost: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 4l6 8 6-8M12 12v8M7 13h10M7 16.5h10"/></svg>',
      evolution: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M18.2 8a4.2 4.2 0 0 1 0 8c-2.8 0-4.4-2.5-6.2-4s-3.4-4-6.2-4a4.2 4.2 0 1 0 0 8c2.8 0 4.4-2.5 6.2-4s3.4-4 6.2-4z"/></svg>'
    };
    const wrap = document.getElementById('fourPillars');
    if (!wrap) return;
    wrap.innerHTML = pillars.map((p) => `
      <div class="fp-card ${this.activePillar === p.key ? 'active' : ''}" data-pillar="${p.key}" role="button" tabindex="0">
        <div class="fp-top">
          <span>${p.num}</span>
          <span>${lang === 'zh' ? '联动卡片 ↗' : 'FILTER ↗'}</span>
        </div>
        <div class="fp-title">
          <span class="fp-title-main"><i class="fp-icon">${icons[p.key]}</i>${esc(p.title[lang])}</span>
          <small>${esc(p.sub)}</small>
        </div>
        <p class="fp-desc">${esc(p.desc[lang])}</p>
        <div class="fp-metrics">
          ${p.refs.map((r) => `<button type="button" data-open-entry="${esc(r.id)}">${esc(r.lbl)} ↗</button>`).join('')}
        </div>
      </div>
    `).join('');
  }

  applyPillarHighlight(pillarKey) {
    const deckEl = document.getElementById('harnessDeck');
    const tokenEl = document.getElementById('harnessToken');
    const cards = deckEl ? [...deckEl.querySelectorAll('.h-card')] : [];
    const fpCards = [...document.querySelectorAll('#fourPillars .fp-card')];

    fpCards.forEach((el) => el.classList.toggle('active', el.dataset.pillar === pillarKey));
    if (!deckEl) return;

    if (!pillarKey) {
      deckEl.dataset.pillarLock = '0';
      cards.forEach((c) => c.classList.remove('pillar-hit', 'pillar-dim'));
      if (tokenEl) tokenEl.textContent = 'WANG BO ◆';
      return;
    }

    const labelMap = {
      perf: '⚡ PERFORMANCE',
      security: '◆ SECURITY',
      cost: '¥ COST CAP',
      evolution: '∞ SELF-EVOLVE'
    };
    deckEl.dataset.pillarLock = '1';
    if (tokenEl) {
      tokenEl.textContent = labelMap[pillarKey] || 'WANG BO ◆';
      tokenEl.style.transform = 'translate3d(-50%, 0, 0)';
    }
    cards.forEach((c) => {
      const list = (c.dataset.pillars || '').split(',');
      const hit = list.includes(pillarKey);
      c.classList.remove('lit');
      c.classList.toggle('pillar-hit', hit);
      c.classList.toggle('pillar-dim', !hit);
    });
  }

  renderOrcaPipeline() {
    const lang = this.lang;
    document.getElementById('orcaStages').innerHTML = lang === 'zh' ? `
      <div class="orca-stage">
        <div class="os-lbl">01 / PLAN &amp; RECONSTRUCT</div>
        <div class="os-title">上下文最小重建与任务规划</div>
        <p style="font-size:13px;color:var(--muted-ink)">ContextRail 分层简报 + Context Bridge 混合 BM25/向量检索，在硬 Token 预算内精确装配可执行 DAG。</p>
      </div>
      <div class="orca-stage">
        <div class="os-lbl">02 / PARALLEL EXECUTE</div>
        <div class="os-title">多领域自治 Agent 并行执行</div>
        <div class="os-workers">
          <div class="os-worker" data-open-entry="adrs"><b>ADRS</b>Search · Browse · RAG</div>
          <div class="os-worker" data-open-entry="waterguard"><b>WaterGuard</b>WNTR / EPANET 仿真</div>
          <div class="os-worker" data-open-entry="homemind"><b>HomeMind</b>BSR/LSR · Home Assistant</div>
        </div>
      </div>
      <div class="orca-stage">
        <div class="os-lbl">03 / MONITOR, GATE &amp; ISOLATE</div>
        <div class="os-title">行为监控、五层准入与写隔离</div>
        <p style="font-size:13px;color:var(--muted-ink)">AgentMonitor 四级止损与 WORM 审计 + Skill-Lab L0–L5 准入门禁 + AWR IFC/WinFsp 写隔离，拒绝无据交付。</p>
      </div>
    ` : `
      <div class="orca-stage">
        <div class="os-lbl">01 / PLAN &amp; RECONSTRUCT</div>
        <div class="os-title">Minimal Context &amp; DAG Planning</div>
        <p style="font-size:13px;color:var(--muted-ink)">ContextRail layered briefs + Context Bridge hybrid BM25/vector recall assemble executable DAGs within hard budgets.</p>
      </div>
      <div class="orca-stage">
        <div class="os-lbl">02 / PARALLEL EXECUTE</div>
        <div class="os-title">Domain-Specific Parallel Workers</div>
        <div class="os-workers">
          <div class="os-worker" data-open-entry="adrs"><b>ADRS</b>Search · Browse · RAG</div>
          <div class="os-worker" data-open-entry="waterguard"><b>WaterGuard</b>WNTR Hydraulic Sim</div>
          <div class="os-worker" data-open-entry="homemind"><b>HomeMind</b>BSR/LSR · HA Readback</div>
        </div>
      </div>
      <div class="orca-stage">
        <div class="os-lbl">03 / MONITOR, GATE &amp; ISOLATE</div>
        <div class="os-title">EDR Containment, L0–L5 Gate &amp; Isolation</div>
        <p style="font-size:13px;color:var(--muted-ink)">AgentMonitor 4-stage containment + Skill-Lab L0–L5 admission gate + AWR IFC/WinFsp overlays enforce verifiable execution.</p>
      </div>
    `;
  }

  renderSystemsAndBento() {
    const lang = this.lang;
    const accessItems = [
      { id: 'huawei-os', tag: 'HARMONYOS // 42 COMMITS', zh: ['鸿蒙 OS 安全审计与可靠续接', '双进程零信任审计（Protobuf v2/mTLS）+ ArkTS 状态胶囊续执行'], en: ['HarmonyOS Audit & Handoff', 'Zero-trust dual-process audit + ArkTS State Capsule continuation'] },
      { id: 'hicann-ops-blas', tag: 'HUAWEI CANN // C++', zh: ['昇腾 950PR Csyr2 算子', '合入 hicann/ops-blas 官方 BLAS 算子库'], en: ['Ascend 950PR Csyr2', 'Merged into official hicann/ops-blas'] },
      { id: 'ascend-com', tag: 'ICT CHALLENGE // PRIVATE', zh: ['HPCG · CdistGrad · AReaL', '第十一届华为 ICT 挑战赛三赛道性能优化'], en: ['HPCG · CdistGrad · AReaL', '11th Huawei ICT Challenge 3-track perf'] },
      { id: 'nexus', tag: 'ROS2 UAV // 30 COMMITS', zh: ['NEXUS 厘米级无人机定位', 'FanciSwarm UWB + 视觉 + fcu_core ROS2'], en: ['NEXUS UAV Localization', 'FanciSwarm UWB + Vision + ROS2 fcu_core'] }
    ];

    document.getElementById('accessOptions').innerHTML = accessItems.map((it) => `
      <div class="ao-cell" data-open-entry="${it.id}">
        <div class="ao-tag">${it.tag}</div>
        <h4>${esc(it[lang][0])}</h4>
        <p>${esc(it[lang][1])}</p>
      </div>
    `).join('');

    const groups = [
      {
        zh: ['AI Agent、监控治理与上下文基础设施', '自主研究、系统级 Agent EDR、技能准入评测、跨会话记忆与本地工具运行时'],
        en: ['AI Agents, EDR Governance & Context Infra', 'Autonomous research, system-level Agent EDR, skill admission gating, memory & tool runtimes'],
        ids: ['adrs', 'agent-workspace-runtime', 'agent-monitor', 'skill-lab', 'context-rail', 'context-bridge', 'atr', 'waterguard', 'homemind', 'hausragen', 'github-research-agent', 'skill-bookshelf']
      },
      {
        zh: ['鸿蒙 OS、昇腾 CANN 算子与端侧机器人', '鸿蒙安全审计与状态胶囊续接、C++ 底层算子、HPCG、无人机 ROS2 与端侧 VLM'],
        en: ['HarmonyOS, Ascend CANN & Robotics', 'HarmonyOS security audit & handoff, Ascend C kernels, HPCG, ROS2 UAV & edge VLM'],
        ids: ['huawei-os', 'hicann-ops-blas', 'hicann-cann-ops-competitions', 'hicann-cann-outreach', 'ascend-com', 'nexus', 'optiz-qwen']
      },
      {
        zh: ['软件架构与东南大学 CS 积淀', 'Qt 满分工程、软件体系结构多风格对比与学科笔记'],
        en: ['Architecture & SEU Foundations', 'Qt C++ engineering, software architecture style labs & CS notes'],
        ids: ['qt-seu', 'seu-sa-02', 'seu-sa-wb', 'studio-cpp-seu', 'notes-and-papers-seu', 'studio-ai-notes']
      },
      {
        zh: ['全栈产品、知识地图与互动游戏作品', '从 Vercel 线上产品到 12★ 地图社区、鸿蒙应用与 Godot 2.5D 游戏'],
        en: ['Full-Stack Products, Maps & Games', 'Live Vercel platforms, 12★ spatial app, HarmonyOS, 4C 3D media & Godot 2.5D game'],
        ids: ['llm-career-map', 'submitflow', 'echostar', 'harmony-expense', 'emotionhub', 'adopt-your-virtul-pet', 'seu-design-competition', 'vigil-by-lanternlight', '4c-2027-solar-terms', 'wang-bo-archive']
      }
    ];

    document.getElementById('toolGroups').innerHTML = groups.map((g) => `
      <article class="tg-card" data-spot data-reveal>
        <div class="tg-head">
          <h3>${esc(g[lang][0])}</h3>
          <span class="tg-count">${g.ids.length} ${lang === 'zh' ? '项' : 'REPOS'}</span>
        </div>
        <p class="tg-desc">${esc(g[lang][1])}</p>
        <div class="tg-chips">
          ${g.ids.map((id) => {
            const e = ENTRIES.find((x) => x.id === id);
            if (!e) return '';
            return `<button type="button" class="tg-chip ${e.visibility === 'private' ? 'priv' : ''}" data-open-entry="${esc(e.id)}">
              ${e.visibility === 'private' ? '🔒 ' : ''}${esc(e.name)}
            </button>`;
          }).join('')}
        </div>
      </article>
    `).join('');
  }

  renderOssHighlights() {
    const lang = this.lang;
    document.getElementById('ossStrip').innerHTML = lang === 'zh'
      ? `<span><strong>VERIFIED CORPUS</strong> // ${ARCHIVE_STATS.totalGitHubRepos} REPOS (${ARCHIVE_STATS.ownPublicRepos} OWN PUBLIC · ${ARCHIVE_STATS.externalPublicRepos} EXTERNAL OSS · ${ARCHIVE_STATS.privateRepos} PRIVATE REDACTED) + ${ARCHIVE_STATS.researchTracks} RESEARCH TRACKS</span><span>★ ${ARCHIVE_STATS.totalStars} · ${ARCHIVE_STATS.totalCommits}+ COMMITS</span>`
      : `<span><strong>VERIFIED CORPUS</strong> // ${ARCHIVE_STATS.totalGitHubRepos} REPOS (${ARCHIVE_STATS.ownPublicRepos} OWNED · ${ARCHIVE_STATS.externalPublicRepos} EXTERNAL OSS · ${ARCHIVE_STATS.privateRepos} PRIVATE REDACTED) + ${ARCHIVE_STATS.researchTracks} RESEARCH</span><span>★ ${ARCHIVE_STATS.totalStars} · ${ARCHIVE_STATS.totalCommits}+ COMMITS</span>`;

    document.getElementById('companionBlock').innerHTML = lang === 'zh' ? `
      <div class="comp-card" data-open-entry="agh-plugin-market" style="cursor:pointer">
        <div class="comp-num">01 // AGNESAI-LABS</div>
        <h3>18 次合并提交 · 19 个 PR</h3>
        <p>深度参与 Agnes Harness（4.8k★）官方插件市场索引建设，上架 18 款原创工作流、3D 视效、记忆与安全插件。</p>
      </div>
      <div class="comp-card" data-open-entry="hicann-ops-blas" style="cursor:pointer">
        <div class="comp-num">02 // HUAWEI HICANN</div>
        <h3>3 大昇腾官方算子仓</h3>
        <p>向 ops-blas、cann-ops-competitions 与 cann-outreach 提交 950PR Csyr2、Chpr 设计文档与 4 项 Ascend C 算子。</p>
      </div>
      <div class="comp-card" data-open-entry="github-research-agent" style="cursor:pointer">
        <div class="comp-num">03 // TEAM COLLABS</div>
        <h3>跨团队实战协作提交</h3>
        <p>核心参与 github-research-agent（8 commits）、WorkBuddy 液晶脸机械猫桌宠、SEU 竞赛仓及 SRTP 拓扑科研仓。</p>
      </div>
    ` : `
      <div class="comp-card" data-open-entry="agh-plugin-market" style="cursor:pointer">
        <div class="comp-num">01 // AGNESAI-LABS</div>
        <h3>18 Merged Commits · 19 PRs</h3>
        <p>Published 18 original plugins into the official Agnes Harness marketplace spanning 3D visuals, memory bridges & security audits.</p>
      </div>
      <div class="comp-card" data-open-entry="hicann-ops-blas" style="cursor:pointer">
        <div class="comp-num">02 // HUAWEI HICANN</div>
        <h3>3 Official Ascend CANN Repos</h3>
        <p>Contributed Ascend 950PR Csyr2 kernel, Chpr/Csyr2 design specs, and 4 custom Ascend C bootcamp operators.</p>
      </div>
      <div class="comp-card" data-open-entry="github-research-agent" style="cursor:pointer">
        <div class="comp-num">03 // TEAM COLLABS</div>
        <h3>Cross-Team Engineering</h3>
        <p>Core contributions across github-research-agent (8 commits), WorkBuddy LCD desktop cat, SEU design contest & SRTP topology research.</p>
      </div>
    `;
  }

  renderRepoFilters() {
    const lang = this.lang;
    const domWrap = document.getElementById('rwDomainPills');
    domWrap.innerHTML = [
      `<button type="button" class="rw-pill ${this.filter.domain === 'all' ? 'active' : ''}" data-fdom="all">${lang === 'zh' ? '全部领域' : 'All'} (${ENTRIES.length})</button>`,
      ...DOMAINS.map((d) => {
        const cnt = ENTRIES.filter((e) => e.domain === d.id).length;
        return `<button type="button" class="rw-pill ${this.filter.domain === d.id ? 'active' : ''}" data-fdom="${d.id}">${esc(d[lang].short)} (${cnt})</button>`;
      })
    ].join('');

    const visOpts = lang === 'zh'
      ? [['all', `全部 (${ARCHIVE_STATS.totalEntries})`], ['public', `公开仓 (${ARCHIVE_STATS.publicRepos})`], ['external', `外部贡献 (${ARCHIVE_STATS.externalPublicRepos})`], ['private', `私有脱敏 (${ARCHIVE_STATS.privateRepos})`], ['research', `科研主线 (${ARCHIVE_STATS.researchTracks})`]]
      : [['all', `All (${ARCHIVE_STATS.totalEntries})`], ['public', `Public (${ARCHIVE_STATS.publicRepos})`], ['external', `External (${ARCHIVE_STATS.externalPublicRepos})`], ['private', `Private (${ARCHIVE_STATS.privateRepos})`], ['research', `Research (${ARCHIVE_STATS.researchTracks})`]];

    document.getElementById('rwVisPills').innerHTML = visOpts.map(([k, l]) =>
      `<button type="button" class="rw-pill ${this.filter.vis === k ? 'active' : ''}" data-fvis="${k}">${l}</button>`
    ).join('') + `<span class="rw-count" id="rwCount"></span>`;

    const sortSel = document.getElementById('rwSort');
    sortSel.innerHTML = lang === 'zh'
      ? `<option value="updated">按最近活跃</option><option value="commits">按提交数</option><option value="stars">按星标数</option><option value="name">按名称 A-Z</option>`
      : `<option value="updated">Latest Push</option><option value="commits">Most Commits</option><option value="stars">Most Stars</option><option value="name">Name A–Z</option>`;
    sortSel.value = this.filter.sort;
  }

  getFilteredRepos() {
    const q = this.filter.q.toLowerCase();
    let list = ENTRIES.filter((e) => {
      if (this.filter.domain !== 'all' && e.domain !== this.filter.domain) return false;
      if (this.filter.vis === 'public' && e.visibility !== 'public') return false;
      if (this.filter.vis === 'external' && !(e.visibility === 'public' && e.owner !== 'wblxr408')) return false;
      if (this.filter.vis === 'private' && e.visibility !== 'private') return false;
      if (this.filter.vis === 'research' && e.visibility !== 'research') return false;
      if (q) {
        const hay = [e.id, e.name, e.fullName, e.owner, e.language, ...(e.tech || []), e.zh.title, e.zh.subtitle, e.zh.summary, e.en.title, e.en.subtitle, e.en.summary].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (this.filter.sort === 'commits') return (b.commits || 0) - (a.commits || 0) || b.updated.localeCompare(a.updated);
      if (this.filter.sort === 'stars') return (b.stars || 0) - (a.stars || 0) || (b.commits || 0) - (a.commits || 0);
      if (this.filter.sort === 'name') return a.name.localeCompare(b.name);
      return b.updated.localeCompare(a.updated) || (b.commits || 0) - (a.commits || 0);
    });
  }

  renderRepoRows() {
    const lang = this.lang;
    const list = this.getFilteredRepos();
    const cntEl = document.getElementById('rwCount');
    if (cntEl) cntEl.textContent = lang === 'zh' ? `显示 ${list.length} / ${ENTRIES.length} 项` : `Showing ${list.length} / ${ENTRIES.length}`;

    const rowsEl = document.getElementById('rwRows');
    if (list.length === 0) {
      rowsEl.innerHTML = `<div style="padding:36px;text-align:center;color:var(--muted-ink)">${lang === 'zh' ? '未找到匹配仓库，试试清空关键词。' : 'No matching repositories.'}</div>`;
      return;
    }

    rowsEl.innerHTML = list.map((e) => {
      const dom = DOMAINS.find((d) => d.id === e.domain);
      const badge = e.visibility === 'private'
        ? '<span class="rw-tag priv">PRIVATE</span>'
        : e.visibility === 'research'
          ? '<span class="rw-tag res">RESEARCH</span>'
          : e.owner !== 'wblxr408'
            ? `<span class="rw-tag ext">${esc(e.owner)}</span>`
            : '';
      return `
        <div class="rw-row" data-open-entry="${esc(e.id)}" tabindex="0" role="button">
          <div>
            <div class="rw-name">${esc(e.name)} ${badge}</div>
            <div class="rw-sub">${esc(e[lang].subtitle)}</div>
          </div>
          <div class="rw-mono">${esc(dom?.[lang].short || '')}</div>
          <div class="rw-mono">${esc(e.language || '—')}</div>
          <div class="rw-mono rw-right">${e.commits ? `${e.commits}c` : '—'}${e.stars ? ` · ★${e.stars}` : ''}</div>
          <div class="rw-mono rw-right">${esc(e.updated)}</div>
        </div>
      `;
    }).join('');
  }

  renderAgnesEcosystem() {
    const lang = this.lang;
    const agnesHighlight = [
      'agh-plugin-market', 'agh-mountain-gate', 'agh-desktop-pet', 'agh-video-editing-studio',
      'agh-plugin-knowledge-graph', 'agh-plugin-qualitative-research', 'agh-engineering-memory', 'agh-plugin-artex-evidence-review'
    ];
    document.getElementById('marketGrid').innerHTML = agnesHighlight.map((id) => {
      const e = ENTRIES.find((x) => x.id === id);
      return `<div class="mp-card" data-open-entry="${esc(e.id)}">
        <strong>${esc(e[lang].title)}</strong>
        <span>${esc(e[lang].subtitle)}</span>
      </div>`;
    }).join('');

    const groups = lang === 'zh' ? [
      ['创意交互与 3D 视效插件（4 仓）', 'Mountain Gate 3D 开场壁纸（v2.0）、AGH Desktop Pet 桌面宠、Video Editing Studio 视频分镜动效工坊（v2.0）与 Startup Animation 启动动画（v0.4.0）。'],
      ['知识图谱、访谈研究与记忆桥接（4 仓）', 'Offline Knowledge Graph 离线文档浏览器（v2.0）、Qualitative Research 三级质性编码台（v0.6.1）、Engineering Memory Basic Memory MCP 桥接与 ContextRail Handoff 插件。'],
      ['防御性安全审计与数据对账（3 仓）', 'ARTEX Evidence Review 审计证据对账台、BugHunter Code Review 源码安全审查与 Messy ETL 人工复核 CSV/TSV 对账导出（v1.0.1）。'],
      ['研究、求职与技能蒸馏工作流（7 仓 + 官方市场）', '覆盖 ADRS Research Desk、Research Workflows、Learning Card、Field Distiller（排障蒸馏 SKILL.md）、Delivery Workflows、SubmitFlow Tracker 与 Career Map，全部通过 PR 上架 AgnesAI-Labs 官方索引。']
    ] : [
      ['Creative Motion & 3D Plugins (4 Repos)', 'Mountain Gate 3D wallpaper (v2.0), AGH Desktop Pet, Video Editing Studio (v2.0) & skippable Startup Animation (v0.4.0).'],
      ['Knowledge Graph, Qualitative Coding & Memory (4 Repos)', 'Offline Knowledge Graph browser (v2.0), 3-level Qualitative Research workbench, Engineering Memory MCP bridge & ContextRail Handoff.'],
      ['Defensive Security & ETL Reconciliation (3 Repos)', 'ARTEX Evidence Review findings register, BugHunter source-grounded code review & Messy ETL human-in-the-loop reconciliation (v1.0.1).'],
      ['Research, Career & Skill Workflows (7 Repos + Market)', 'ADRS Desk, Research Workflows, Learning Cards, Field Distiller, Delivery Workflows, SubmitFlow Tracker & Career Map — published via 19 upstream PRs.']
    ];

    document.getElementById('agnesAccordions').innerHTML = groups.map(([title, body], idx) => `
      <details class="ecosystem-method" ${idx === 0 ? 'open' : ''}>
        <summary><span>${esc(title)}</span><span class="em-plus">+</span></summary>
        <div class="em-body">${esc(body)}</div>
      </details>
    `).join('');
  }

  renderResearchRows() {
    const lang = this.lang;
    const ids = ['graphsci', 'ascp', 'ruleflow', 'tapsync', 'agent-re', 'srtp-topology', 'icmr-experiments'];
    document.getElementById('researchList').innerHTML = ids.map((id, i) => {
      const e = ENTRIES.find((x) => x.id === id);
      return `
        <article class="trust-row" data-open-entry="${esc(e.id)}">
          <div class="tr-num">0${i + 1}</div>
          <div class="tr-body">
            <h3>${esc(e[lang].title)} ${e.visibility === 'private' ? '<span class="rw-tag priv" style="vertical-align:middle;margin-left:6px">PRIVATE</span>' : ''}</h3>
            <p>${esc(e[lang].subtitle)}</p>
          </div>
          <div class="tr-arrow">${lang === 'zh' ? '检视 ↗' : 'INSPECT ↗'}</div>
        </article>
      `;
    }).join('');
  }

  renderManifestoCards() {
    const lang = this.lang;
    document.getElementById('mfGrid').innerHTML = PROFILE.philosophy[lang].map((p, i) => `
      <div class="mf-item">
        <div class="mfi-num">0${i + 1} // PRINCIPLE</div>
        <h4>${esc(p.title)}</h4>
        <p>${esc(p.desc)}</p>
      </div>
    `).join('');
  }

  renderTimeline() {
    const lang = this.lang;
    const sqrtBtn = document.getElementById('waveScaleSqrt');
    const linBtn = document.getElementById('waveScaleLin');
    if (sqrtBtn) {
      sqrtBtn.textContent = lang === 'zh' ? '平滑波幅 √N' : 'Balanced √N';
      sqrtBtn.classList.toggle('active', this.waveScale === 'sqrt');
    }
    if (linBtn) {
      linBtn.textContent = lang === 'zh' ? '线性比例 1:1' : 'Linear 1:1';
      linBtn.classList.toggle('active', this.waveScale === 'linear');
    }

    const statsEl = document.getElementById('waveStats');
    if (statsEl) {
      const peaks = TIMELINE_WAVES.filter((w) => w.kind === 'peak' || w.kind === 'super').length;
      const troughs = TIMELINE_WAVES.filter((w) => w.kind === 'trough').length;
      const total = TIMELINE_WAVES.reduce((s, w) => s + w.count, 0);
      statsEl.innerHTML = lang === 'zh' ? `
        <div class="ws-box"><span>SUPER PEAK</span><strong>2026.11 · 20 仓</strong></div>
        <div class="ws-box"><span>PEAKS / TROUGHS</span><strong>${peaks} 波峰 · ${troughs} 波谷</strong></div>
        <div class="ws-box"><span>TIME SPAN</span><strong>16 个连续自然月</strong></div>
        <div class="ws-box"><span>VERIFIED SUM</span><strong>${total} 仓建仓核验</strong></div>
      ` : `
        <div class="ws-box"><span>SUPER PEAK</span><strong>2026.11 · 20 Repos</strong></div>
        <div class="ws-box"><span>PEAKS / TROUGHS</span><strong>${peaks} Peaks · ${troughs} Troughs</strong></div>
        <div class="ws-box"><span>TIME SPAN</span><strong>16 Calendar Months</strong></div>
        <div class="ws-box"><span>VERIFIED SUM</span><strong>${total} Verified Repos</strong></div>
      `;
    }

    const listEl = document.getElementById('timelineList');
    if (!listEl) return;
    listEl.innerHTML = TIMELINE_WAVES.map((w) => `
      <div class="wave-row ${w.kind} ${this.activeWaveMonth === w.month ? 'active' : ''}" data-wave-month="${esc(w.month)}">
        <div class="wr-top">
          <div class="wr-left">
            <span class="wr-month">${esc(w.month)}</span>
            <span class="wr-badge ${w.kind}">${esc(w.tag[lang])}</span>
          </div>
          <span class="wr-num">${w.count > 0 ? `+${w.count} ${lang === 'zh' ? '仓' : 'REPOS'}` : (lang === 'zh' ? '0 新仓 · 沉淀' : '0 · TROUGH')}</span>
        </div>
        <div class="wr-title">${esc(w.title[lang])}</div>
        ${w.repos.length ? `
          <div class="tl-tags">
            ${w.repos.map((item) => {
              const r = ENTRIES.find((x) => x.id === item.id);
              if (!r) return '';
              return `<button type="button" data-open-entry="${esc(r.id)}">${r.visibility === 'private' ? '🔒 ' : ''}${esc(r.name)} <em>${esc(item.date)}</em></button>`;
            }).join('')}
            ${w.extraCount ? `<button type="button" class="tl-more" data-filter-agnes>${esc(w.extraLabel[lang])} ↗</button>` : ''}
          </div>
        ` : ''}
      </div>
    `).join('');

    this.renderWaveFocusCard();
    requestAnimationFrame(() => this.drawVerticalWaveSvg());
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => this.drawVerticalWaveSvg());
    }
    if (!this._waveRO && window.ResizeObserver && listEl) {
      this._waveRO = new ResizeObserver(() => this.drawVerticalWaveSvg());
      this._waveRO.observe(listEl);
    }
  }

  renderWaveFocusCard() {
    const lang = this.lang;
    const card = document.getElementById('waveFocusCard');
    if (!card) return;
    const w = TIMELINE_WAVES.find((x) => x.month === this.activeWaveMonth) || TIMELINE_WAVES[TIMELINE_WAVES.length - 2];
    card.innerHTML = `
      <div class="wfc-head">
        <span>${esc(w.month)} // ${esc(w.tag[lang])}</span>
        <span>${w.count} ${lang === 'zh' ? '仓' : 'REPOS'}</span>
      </div>
      <h4>${esc(w.title[lang])}</h4>
      <p>${esc(w.desc[lang])}</p>
    `;
  }

  drawVerticalWaveSvg() {
    const axisCol = document.getElementById('waveAxisCol');
    const listEl = document.getElementById('timelineList');
    if (!axisCol || !listEl) return;
    const rows = [...listEl.querySelectorAll('.wave-row')];
    if (!rows.length) return;

    const totalH = Math.max(400, listEl.offsetHeight);
    const colW = Math.max(90, axisCol.clientWidth || 186);
    const baseX = 16;
    const maxAmp = Math.max(40, colW - 56);
    const maxCount = Math.max(...TIMELINE_WAVES.map((w) => w.count), 1);

    // Map each row's exact vertical midpoint to (x, y)
    const pts = rows.map((row, idx) => {
      const w = TIMELINE_WAVES[idx];
      const y = row.offsetTop + row.offsetHeight * 0.5;
      const ratio = this.waveScale === 'linear'
        ? (w.count / maxCount)
        : (Math.sqrt(w.count) / Math.sqrt(maxCount));
      const x = baseX + ratio * maxAmp;
      return { x, y, w };
    });

    // Fritsch-Carlson Monotone Cubic Hermite Spline along Y (zero negative overshoot at 0-repo troughs!)
    const n = pts.length;
    const d = [];
    for (let i = 0; i < n - 1; i++) {
      const dy = Math.max(1, pts[i + 1].y - pts[i].y);
      d.push((pts[i + 1].x - pts[i].x) / dy);
    }
    const m = new Array(n).fill(0);
    m[0] = d[0] || 0;
    m[n - 1] = d[n - 2] || 0;
    for (let i = 1; i < n - 1; i++) {
      if (d[i - 1] * d[i] <= 0) m[i] = 0;
      else m[i] = (d[i - 1] + d[i]) * 0.5;
    }
    for (let i = 0; i < n - 1; i++) {
      if (Math.abs(d[i]) < 1e-6) {
        m[i] = 0;
        m[i + 1] = 0;
      } else {
        const a = m[i] / d[i];
        const b = m[i + 1] / d[i];
        const s = Math.hypot(a, b);
        if (s > 3) {
          const t = 3 / s;
          m[i] = t * a * d[i];
          m[i + 1] = t * b * d[i];
        }
      }
    }

    let lineD = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < n - 1; i++) {
      const dy = pts[i + 1].y - pts[i].y;
      const cp1y = pts[i].y + dy / 3;
      const cp1x = Math.max(baseX, pts[i].x + (m[i] * dy) / 3);
      const cp2y = pts[i + 1].y - dy / 3;
      const cp2x = Math.max(baseX, pts[i + 1].x - (m[i + 1] * dy) / 3);
      lineD += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${pts[i + 1].x.toFixed(1)} ${pts[i + 1].y.toFixed(1)}`;
    }
    const areaD = `M ${baseX} ${pts[0].y.toFixed(1)} L ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)} ${lineD.slice(lineD.indexOf('C'))} L ${baseX} ${pts[n - 1].y.toFixed(1)} Z`;

    const gridXs = [0.25, 0.5, 0.75, 1].map((f) => (baseX + f * maxAmp).toFixed(1));
    axisCol.innerHTML = `
      <svg class="wave-svg" viewBox="0 0 ${colW} ${totalH}" width="${colW}" height="${totalH}" aria-label="Vertical repository creation waveform">
        <defs>
          <linearGradient id="waveFillGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="rgba(244,61,63,0.10)"/>
            <stop offset="55%" stop-color="rgba(244,61,63,0.28)"/>
            <stop offset="100%" stop-color="rgba(244,61,63,0.52)"/>
          </linearGradient>
        </defs>
        ${gridXs.map((gx) => `<line class="wave-gridline" x1="${gx}" y1="6" x2="${gx}" y2="${totalH - 6}"/>`).join('')}
        <line class="wave-baseline" x1="${baseX}" y1="6" x2="${baseX}" y2="${totalH - 6}"/>
        <path class="wave-area" d="${areaD}"/>
        <path class="wave-line" d="${lineD}"/>
        ${pts.map(({ x, y, w }) => {
          const isPeak = w.kind === 'peak' || w.kind === 'super';
          const isActive = w.month === this.activeWaveMonth;
          const r = w.kind === 'super' ? 6.5 : isPeak ? 5.2 : w.kind === 'trough' ? 3.6 : 4.2;
          return `
            <line class="wave-leader" x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${colW}" y2="${y.toFixed(1)}"/>
            ${(isPeak || isActive) ? `<circle class="wave-pulse" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r + 4.5).toFixed(1)}"/>` : ''}
            <circle class="wave-dot ${w.kind}" data-wave-month="${esc(w.month)}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>
            <text class="wave-count-lbl ${w.kind}" x="${Math.min(colW - 22, x + 9).toFixed(1)}" y="${(y + 3.5).toFixed(1)}">${w.count > 0 ? `+${w.count}` : '0'}</text>
          `;
        }).join('')}
      </svg>
    `;
  }

  renderHandbooks() {
    const lang = this.lang;
    const grid = document.getElementById('handbookGrid');
    if (!grid) return;
    const subKicker = document.getElementById('writingSubKicker');
    if (subKicker) {
      subKicker.textContent = lang === 'zh'
        ? '// ENGINEERING POST-MORTEMS · 专题机制复盘手记'
        : '// ENGINEERING POST-MORTEMS · TECHNICAL ESSAYS';
    }

    grid.innerHTML = FIELD_HANDBOOKS.map((hb) => {
      const c = hb[lang];
      const previewToc = c.toc.slice(0, 4);
      return `
        <article class="hb-card" data-open-handbook="${esc(hb.id)}" role="button" tabindex="0">
          <div class="hb-cover-bar">
            <span>${esc(hb.vol)} // ${esc(hb.code)}</span>
            <span>${hb.chaptersCount} ${lang === 'zh' ? '章大纲' : 'CHAPTERS'}</span>
          </div>
          <div class="hb-cover-word">${esc(hb.accent)}</div>
          <h3 class="hb-title">${esc(c.title)}</h3>
          <div class="hb-tagline">${esc(c.tagline)}</div>
          <p class="hb-overview">${esc(c.overview)}</p>
          <ul class="hb-toc-preview">
            ${previewToc.map(([ch, txt]) => `<li><b>${esc(ch)}</b><span>${esc(txt)}</span></li>`).join('')}
          </ul>
          <div class="hb-tags">${c.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
          <div class="hb-foot">
            <span>${lang === 'zh' ? '目录与概要预览' : 'TOC & OVERVIEW'}</span>
            <em>${lang === 'zh' ? '展开全册目录 ↗' : 'FULL OUTLINE ↗'}</em>
          </div>
        </article>
      `;
    }).join('');
  }

  openHandbookModal(hbId) {
    const hb = FIELD_HANDBOOKS.find((x) => x.id === hbId);
    if (!hb) return;
    const lang = this.lang;
    const c = hb[lang];
    const repo = ENTRIES.find((x) => x.id === hb.relatedRepo);
    const dialog = document.getElementById('dossierDialog');
    dialog.innerHTML = `
      <div class="cm-head">
        <span>ORIGINAL HANDBOOK // ${esc(hb.vol)} · ${esc(hb.code)} · ${esc(hb.updated)}</span>
        <button type="button" class="cm-close" data-close-modal>ESC ✕</button>
      </div>
      <div class="cm-body">
        <div class="cm-pills">
          <span class="cm-pill red">${esc(hb.vol)} · ${lang === 'zh' ? '原创工程手册 · 目录预览' : 'FIELD HANDBOOK · TOC PREVIEW'}</span>
          <span class="cm-pill">${hb.chaptersCount} ${lang === 'zh' ? '章完整大纲' : 'Chapters'}</span>
          ${c.tags.map((t) => `<span class="cm-pill">${esc(t)}</span>`).join('')}
        </div>
        <h2 class="cm-h2">${esc(c.title)}</h2>
        <div class="cm-sub">${esc(c.tagline)}</div>
        <p class="cm-summary">${esc(c.overview)}</p>
        <div class="cm-note">${esc(c.takeaway)}</div>

        <div class="cm-sec">${lang === 'zh' ? '// 完整章节目录大纲（TABLE OF CONTENTS PREVIEW）' : '// FULL CHAPTER OUTLINE (TOC PREVIEW)'}</div>
        <div class="cm-toc-list">
          ${c.toc.map(([ch, title]) => `
            <div class="cm-toc-row">
              <b>${esc(ch)}</b>
              <span>${esc(title)}</span>
            </div>
          `).join('')}
        </div>

        <div class="cm-actions" style="margin-top:20px;margin-bottom:0">
          ${repo ? `<button type="button" class="btn-red" style="padding:9px 18px;font-size:13px" data-open-entry="${esc(repo.id)}">${lang === 'zh' ? `检视关联实战工程 ${repo.name} ↗` : `Inspect Linked Project ${repo.name} ↗`}</button>` : ''}
          <a class="btn-line" style="padding:9px 18px;font-size:13px" href="https://github.com/wblxr408" target="_blank" rel="noopener">${lang === 'zh' ? '关注手册更新与技术交流 ↗' : 'Follow Updates on GitHub ↗'}</a>
        </div>
      </div>
    `;
    if (!dialog.open) dialog.showModal();
    history.replaceState(null, '', `#handbook/${hb.id}`);
  }

  renderWritingCards() {
    const lang = this.lang;
    document.getElementById('writingGrid').innerHTML = WRITING.map((w, idx) => `
      <article class="p-card ${idx === 1 ? 'highlight' : ''}" data-open-entry="${esc(w.relatedRepo)}">
        <div class="pc-meta"><span>${esc(w.tag[lang])}</span><span>${esc(w.date)}</span></div>
        <h3>${esc(w.title[lang])}</h3>
        <p>${esc(w.summary[lang])}</p>
        <div class="pc-link">${lang === 'zh' ? '检视关联系统架构 ↗' : 'Inspect linked system ↗'}</div>
      </article>
    `).join('');
  }

  renderLivingHub() {
    const lang = this.lang;
    const pg = PLAYGROUND_PORTAL;
    const pgCopy = pg[lang];

    // Top 3-panel quick portal cards
    const portalsEl = document.getElementById('hubPortals');
    if (portalsEl) {
      portalsEl.innerHTML = `
        <a class="hp-card featured" href="${esc(pg.url)}" target="_blank" rel="noopener">
          <div class="hp-top">
            <span>01 // VERCEL PLAYGROUND</span>
            <span class="hp-live"><i class="live-dot"></i>LIVE</span>
          </div>
          <h3>BO'S PLAYGROUND · ${lang === 'zh' ? '个人游乐场' : 'Interactive Hub'}</h3>
          <p>${esc(pgCopy.subtitle)}</p>
          <div class="hp-foot">${esc(pg.domainLabel)} ↗</div>
        </a>
        <button type="button" class="hp-card" data-jump-panel="baguPanel">
          <div class="hp-top">
            <span>02 // INTERVIEW BAGU</span>
            <span class="hp-live"><i class="live-dot"></i>${INTERVIEW_NOTES.length} ${lang === 'zh' ? '篇 · 持续更新' : 'NOTES'}</span>
          </div>
          <h3>${lang === 'zh' ? '面试八股文笔记' : 'Interview Fundamentals'}</h3>
          <p>${lang === 'zh' ? '大模型推理、Agent 安全、MySQL/Redis、OS 计网与 C++/Rust 底层核心考点与高频追问。' : 'LLM inference, Agent security, DB/Redis, OS/Net & C++/Rust distilled Q&As.'}</p>
          <div class="hp-foot">${lang === 'zh' ? '直达八股文笔记面板 ↓' : 'Jump to Bagu Notes ↓'}</div>
        </button>
        <button type="button" class="hp-card" data-jump-panel="teardownPanel">
          <div class="hp-top">
            <span>03 // PROJECT TEARDOWN</span>
            <span class="hp-live"><i class="live-dot"></i>${TEARDOWN_NOTES.length} ${lang === 'zh' ? '篇 · 持续更新' : 'CASES'}</span>
          </div>
          <h3>${lang === 'zh' ? '项目拆解笔记' : 'Project Teardown Notes'}</h3>
          <p>${lang === 'zh' ? '以真实工程项目拆解为导向：背景瓶颈 → 架构链路 → 四维权衡 → 面试深挖追问。' : '4-stage engineering deconstructions: Bottlenecks → Arch → Trade-offs → Interview Hooks.'}</p>
          <div class="hp-foot">${lang === 'zh' ? '直达项目拆解面板 ↓' : 'Jump to Teardown Notes ↓'}</div>
        </button>
      `;
    }

    // Panel 1: Featured BO'S PLAYGROUND Stage
    const pgEl = document.getElementById('playgroundFeature');
    if (pgEl) {
      pgEl.innerHTML = `
        <article class="pg-feature-card">
          <div>
            <div class="pg-badge-row">
              <span>${esc(pgCopy.kicker)}</span>
              <span class="pg-domain-pill">${esc(pg.domainLabel)}</span>
            </div>
            <div class="pg-display">SERIOUS ABOUT <span>PLAY.</span></div>
            <div class="pg-cn-title">${esc(pgCopy.title)}</div>
            <p class="pg-sub">${esc(pgCopy.subtitle)}</p>
            <div class="pg-ticker-mini">${esc(pg.ticker)}</div>
            <div class="pg-actions">
              <a class="btn-red" href="${esc(pg.url)}" target="_blank" rel="noopener" data-magnetic>${esc(pgCopy.cta)}</a>
              <a class="btn-line" href="https://bo-playground.vercel.app/study-companion/" target="_blank" rel="noopener">${esc(pgCopy.companionCta)}</a>
            </div>
          </div>
          <div class="pg-stations">
            ${pgCopy.stations.map((s) => `
              <a class="pg-station" href="${esc(s.href)}" target="_blank" rel="noopener">
                <span class="pg-st-code">${esc(s.code)} // STATION</span>
                <strong>${esc(s.name)} ↗</strong>
                <span>${esc(s.desc)}</span>
              </a>
            `).join('')}
          </div>
        </article>
      `;
    }

    // Panel 2 & 3 Headings
    const bTitle = document.getElementById('baguPanelTitle');
    const bDesc = document.getElementById('baguPanelDesc');
    const bLive = document.getElementById('baguLiveLbl');
    const tTitle = document.getElementById('teardownPanelTitle');
    const tDesc = document.getElementById('teardownPanelDesc');
    const tLive = document.getElementById('teardownLiveLbl');
    if (bTitle) bTitle.textContent = lang === 'zh' ? '面试八股文笔记' : 'Interview Bagu Notes';
    if (bDesc) bDesc.textContent = this.t('baguDesc');
    if (bLive) bLive.textContent = lang === 'zh' ? `持续更新 · ${INTERVIEW_NOTES.length} 篇` : `LIVING · ${INTERVIEW_NOTES.length}`;
    if (tTitle) tTitle.textContent = lang === 'zh' ? '项目拆解笔记' : 'Project Teardown Notes';
    if (tDesc) tDesc.textContent = this.t('teardownDesc');
    if (tLive) tLive.textContent = lang === 'zh' ? `持续更新 · ${TEARDOWN_NOTES.length} 篇` : `LIVING · ${TEARDOWN_NOTES.length}`;

    this.renderBaguPanel();
    this.renderTeardownPanel();

    const bar = document.getElementById('hubUpdateBar');
    if (bar) {
      bar.innerHTML = lang === 'zh'
        ? `<span><strong>LIVING NOTES // 持续更新接口</strong> — 在 <code>data/notes-data.js</code> 追加条目即可同步更新两个笔记版面与 ⌘K 检索</span><span>PRIMARY HOST: VERCEL (wblxr-profile.vercel.app)</span>`
        : `<span><strong>LIVING NOTES // INCREMENTAL FEED</strong> — Append entries to <code>data/notes-data.js</code> to update both panels &amp; ⌘K search</span><span>PRIMARY HOST: VERCEL</span>`;
    }
  }

  renderBaguPanel() {
    const lang = this.lang;
    const pillsEl = document.getElementById('baguTrackPills');
    const listEl = document.getElementById('baguNoteList');
    if (!pillsEl || !listEl) return;

    pillsEl.innerHTML = BAGU_TRACKS.map((tr) => {
      const cnt = tr.id === 'all' ? INTERVIEW_NOTES.length : INTERVIEW_NOTES.filter((n) => n.track === tr.id).length;
      return `<button type="button" class="np-pill ${this.baguTrack === tr.id ? 'active' : ''}" data-bagu-track="${tr.id}">${esc(tr[lang])} (${cnt})</button>`;
    }).join('');

    const items = this.baguTrack === 'all' ? INTERVIEW_NOTES : INTERVIEW_NOTES.filter((n) => n.track === this.baguTrack);
    listEl.innerHTML = items.map((n) => `
      <button type="button" class="note-card" data-open-bagu="${esc(n.id)}">
        <div class="nc-meta">
          <span>${esc(n.tag)} · ${n.status === 'living' ? (lang === 'zh' ? '持续更新' : 'LIVING') : 'CORE'}</span>
          <span>${esc(n.updated)} · ${lang === 'zh' ? '阅读 ↗' : 'READ ↗'}</span>
        </div>
        <h4>${esc(n[lang].title)}</h4>
        <p>${esc(n[lang].summary)}</p>
        <div class="nc-tags">
          <span class="nc-tag">${n[lang].takeaways.length} ${lang === 'zh' ? '条核心机制' : 'Takeaways'}</span>
          <span class="nc-tag red">${n[lang].qa.length} ${lang === 'zh' ? '道高频追问' : 'Q&As'}</span>
        </div>
      </button>
    `).join('');
  }

  renderTeardownPanel() {
    const lang = this.lang;
    const pillsEl = document.getElementById('teardownTrackPills');
    const listEl = document.getElementById('teardownNoteList');
    if (!pillsEl || !listEl) return;

    pillsEl.innerHTML = TEARDOWN_TRACKS.map((tr) => {
      const cnt = tr.id === 'all' ? TEARDOWN_NOTES.length : TEARDOWN_NOTES.filter((n) => n.track === tr.id).length;
      return `<button type="button" class="np-pill ${this.teardownTrack === tr.id ? 'active' : ''}" data-td-track="${tr.id}">${esc(tr[lang])} (${cnt})</button>`;
    }).join('');

    const items = this.teardownTrack === 'all' ? TEARDOWN_NOTES : TEARDOWN_NOTES.filter((n) => n.track === this.teardownTrack);
    listEl.innerHTML = items.map((n) => `
      <button type="button" class="note-card" data-open-teardown="${esc(n.id)}">
        <div class="nc-meta">
          <span>${esc(n.badge)}</span>
          <span>${esc(n.updated)} · ${lang === 'zh' ? '拆解 ↗' : 'INSPECT ↗'}</span>
        </div>
        <h4>${esc(n[lang].title)}</h4>
        <p>${esc(n[lang].summary)}</p>
        <div class="nc-tags">
          ${(n.pillars || []).map((p) => `<span class="nc-tag red">${esc(p)}</span>`).join('')}
          <span class="nc-tag">${lang === 'zh' ? '背景 · 架构 · 取舍 · 追问' : '4-Stage Teardown'}</span>
        </div>
      </button>
    `).join('');
  }

  renderFaq() {
    document.getElementById('faqList').innerHTML = this.t('faqs').map(([num, q, a], i) => `
      <details class="faq-item" ${i === 0 ? 'open' : ''}>
        <summary>
          <span class="faq-num">${num}</span>
          <span>${esc(q)}</span>
          <span class="faq-plus">+</span>
        </summary>
        <div class="faq-ans">${esc(a)}</div>
      </details>
    `).join('');
  }

  /* =========================================================================
     INTERACTIVE HANDLERS (GLITCH CHARACTER SWAP, MODAL, ⌘K PALETTE, SCROLL)
     ========================================================================= */
  bindEvents() {
    // Hero Portrait Click-to-Glitch Swap (Cindy exact 0.7s swap!)
    const charaStage = document.getElementById('charaStage');
    const charaImg = document.getElementById('charaImg');
    const charaTagText = document.getElementById('charaTagText');
    let glitchBusy = false;

    charaStage.addEventListener('click', () => {
      if (glitchBusy) return;
      glitchBusy = true;
      charaStage.classList.add('glitching');
      setTimeout(() => {
        this.charaAlt = !this.charaAlt;
        if (this.charaAlt) {
          charaImg.src = './assets/hero-wangbo-alt.jpg';
          charaImg.style.filter = 'contrast(1.18) saturate(1.42) hue-rotate(-14deg) brightness(0.96)';
          charaTagText.textContent = 'WANG BO // ALTER EGO';
        } else {
          charaImg.src = './assets/hero-wangbo.jpg';
          charaImg.style.filter = '';
          charaTagText.textContent = 'WANG BO // READY';
        }
      }, 300);
      setTimeout(() => {
        charaStage.classList.remove('glitching');
        glitchBusy = false;
      }, 720);
    });

    // Smooth cinematic scroll THROUGH the ribbon-split portal when clicking Hero primary CTA or SCROLL cue
    const scrollThroughPortal = () => {
      const heroPin = document.getElementById('heroPin');
      const targetY = heroPin ? heroPin.offsetHeight - 40 : window.innerHeight * 1.85;
      const startY = window.scrollY;
      const dur = 1250;
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        window.scrollTo(0, startY + (targetY - startY) * ease);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    document.getElementById('heroCtaPrimary').addEventListener('click', scrollThroughPortal);
    document.getElementById('heroScrollCue').addEventListener('click', scrollThroughPortal);
    document.getElementById('navCtaBtn').addEventListener('click', () => {
      document.getElementById('repos').scrollIntoView({ behavior: 'smooth' });
    });

    // Device showcase interactive Light/Dark toggle & bring-to-front
    document.getElementById('deviceShowcaseInner').addEventListener('click', (e) => {
      if (e.target.closest('[data-open-entry]')) return;
      const card = e.target.closest('[data-dev-card]');
      if (!card) return;
      document.querySelectorAll('[data-dev-card]').forEach((c) => c.classList.remove('front'));
      card.classList.add('front');
      card.dataset.dark = card.dataset.dark === 'true' ? 'false' : 'true';
    });

    // Section 02 Four Core Pillars interactive cross-highlighting with 5-card fanned deck
    const pillarsWrap = document.getElementById('fourPillars');
    if (pillarsWrap) {
      pillarsWrap.addEventListener('click', (e) => {
        if (e.target.closest('[data-open-entry]')) return;
        const card = e.target.closest('.fp-card[data-pillar]');
        if (!card) return;
        const key = card.dataset.pillar;
        this.activePillar = this.activePillar === key ? null : key;
        this.applyPillarHighlight(this.activePillar);
      });
      pillarsWrap.addEventListener('pointerover', (e) => {
        if (this.activePillar) return;
        const card = e.target.closest('.fp-card[data-pillar]');
        if (card) this.applyPillarHighlight(card.dataset.pillar);
      });
      pillarsWrap.addEventListener('pointerleave', () => {
        if (!this.activePillar) this.applyPillarHighlight(null);
      });
    }

    // Locale slide-down rail
    const locBtn = document.getElementById('localeTrigger');
    const locRail = document.getElementById('localeRail');
    locBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      locRail.classList.toggle('open');
    });
    locRail.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-set-lang]');
      if (!btn) return;
      this.lang = btn.dataset.setLang;
      localStorage.setItem('wb_cindy_lang', this.lang);
      locRail.classList.remove('open');
      this.renderPage();
    });
    document.addEventListener('click', () => locRail.classList.remove('open'));

    // Repo workbench search / filters / sort
    document.getElementById('rwSearch').addEventListener('input', (e) => {
      this.filter.q = e.target.value.trim();
      this.renderRepoRows();
    });
    document.getElementById('rwSort').addEventListener('change', (e) => {
      this.filter.sort = e.target.value;
      this.renderRepoRows();
    });
    document.getElementById('rwDomainPills').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-fdom]');
      if (!b) return;
      this.filter.domain = b.dataset.fdom;
      this.renderRepoFilters();
      this.renderRepoRows();
    });
    document.getElementById('rwVisPills').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-fvis]');
      if (!b) return;
      this.filter.vis = b.dataset.fvis;
      this.renderRepoFilters();
      this.renderRepoRows();
    });

    // Vertical Waveform Timeline scale toggle, month focus & Agnes jump
    document.addEventListener('click', (e) => {
      const scaleBtn = e.target.closest('[data-wave-scale]');
      if (scaleBtn) {
        this.waveScale = scaleBtn.dataset.waveScale;
        this.renderTimeline();
        return;
      }
      if (e.target.closest('[data-filter-agnes]')) {
        this.filter.domain = 'agnes';
        this.filter.vis = 'all';
        this.renderRepoFilters();
        this.renderRepoRows();
        document.getElementById('repos')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      const waveHit = e.target.closest('[data-wave-month]');
      if (waveHit && !e.target.closest('[data-open-entry]')) {
        this.activeWaveMonth = waveHit.dataset.waveMonth;
        document.querySelectorAll('.wave-row').forEach((r) => r.classList.toggle('active', r.dataset.waveMonth === this.activeWaveMonth));
        this.renderWaveFocusCard();
        this.drawVerticalWaveSvg();
      }
    });
    window.addEventListener('resize', () => this.drawVerticalWaveSvg(), { passive: true });

    // Global open dossier modal, 7-system deep dive switcher, handbook TOC, note readers & palette
    document.addEventListener('click', (e) => {
      const stackBtn = e.target.closest('[data-select-stack]');
      if (stackBtn) {
        this.activeStackId = stackBtn.dataset.selectStack;
        this.renderStackDeepDive();
        document.querySelectorAll('#harnessDeck .h-card').forEach((card) => {
          card.classList.toggle('selected', card.dataset.selectStack === this.activeStackId);
        });
        if (stackBtn.closest('.fw-node')) {
          document.getElementById('stackDeepDive')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        return;
      }
      const hbOpen = e.target.closest('[data-open-handbook]');
      if (hbOpen) {
        e.preventDefault();
        this.openHandbookModal(hbOpen.dataset.openHandbook);
        return;
      }
      const jumpBtn = e.target.closest('[data-jump-panel]');
      if (jumpBtn) {
        const target = document.getElementById(jumpBtn.dataset.jumpPanel);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      const baguTrackBtn = e.target.closest('[data-bagu-track]');
      if (baguTrackBtn) {
        this.baguTrack = baguTrackBtn.dataset.baguTrack;
        this.renderBaguPanel();
        return;
      }
      const tdTrackBtn = e.target.closest('[data-td-track]');
      if (tdTrackBtn) {
        this.teardownTrack = tdTrackBtn.dataset.tdTrack;
        this.renderTeardownPanel();
        return;
      }
      const baguOpen = e.target.closest('[data-open-bagu]');
      if (baguOpen) {
        e.preventDefault();
        this.openBaguModal(baguOpen.dataset.openBagu);
        return;
      }
      const tdOpen = e.target.closest('[data-open-teardown]');
      if (tdOpen) {
        e.preventDefault();
        this.openTeardownModal(tdOpen.dataset.openTeardown);
        return;
      }
      const entryTrigger = e.target.closest('[data-open-entry]');
      if (entryTrigger) {
        e.preventDefault();
        this.openDossierModal(entryTrigger.dataset.openEntry);
        return;
      }
      if (e.target.closest('[data-open-palette]')) {
        e.preventDefault();
        this.openPalette();
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-open-entry]')) {
        e.preventDefault();
        this.openDossierModal(e.target.dataset.openEntry);
      }
      const inInput = e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA';
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.palOpen ? this.closePalette() : this.openPalette();
      } else if (!inInput && e.key === '/') {
        e.preventDefault();
        this.openPalette();
      } else if (this.palOpen) {
        if (e.key === 'Escape') this.closePalette();
        else if (e.key === 'ArrowDown') { e.preventDefault(); this.palIdx = Math.min(this.palItems.length - 1, this.palIdx + 1); this.syncPalHighlight(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); this.palIdx = Math.max(0, this.palIdx - 1); this.syncPalHighlight(); }
        else if (e.key === 'Enter') { e.preventDefault(); this.runPalItem(this.palItems[this.palIdx]); }
      }
    });

    // Dossier dialog close
    const dialog = document.getElementById('dossierDialog');
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog || e.target.closest('[data-close-modal]')) dialog.close();
    });

    // Command palette events
    const palOverlay = document.getElementById('palOverlay');
    const palInput = document.getElementById('palInput');
    palOverlay.addEventListener('click', (e) => {
      if (e.target === palOverlay) this.closePalette();
    });
    palInput.addEventListener('input', () => {
      this.palIdx = 0;
      this.renderPalette(palInput.value.trim());
    });
  }

  async openDossierModal(entryId) {
    const e = ENTRIES.find((x) => x.id === entryId);
    if (!e) return;
    const lang = this.lang;
    const copy = e[lang];
    const dom = DOMAINS.find((d) => d.id === e.domain);
    const dialog = document.getElementById('dossierDialog');

    const actions = [];
    if (e.githubUrl) {
      actions.push(`<a class="btn-red" style="padding:10px 20px;font-size:13.5px" href="${esc(e.githubUrl)}" target="_blank" rel="noopener">GitHub Repository ↗</a>`);
    } else if (e.visibility === 'private') {
      actions.push(`<span class="cm-pill red">🔒 ${lang === 'zh' ? '私有仓库 · 源码未公开' : 'Private Repo · Source Redacted'}</span>`);
    }
    if (e.demoUrl) {
      actions.push(`<a class="btn-line" style="padding:9px 18px;font-size:13.5px" href="${esc(e.demoUrl)}" target="_blank" rel="noopener">${lang === 'zh' ? '访问在线站点 ↗' : 'Live Demo ↗'}</a>`);
    }

    const related = (e.related || []).map((id) => ENTRIES.find((x) => x.id === id)).filter(Boolean);

    dialog.innerHTML = `
      <div class="cm-head">
        <span>${esc(e.fullName)} · ${esc(e.updated)}</span>
        <button type="button" class="cm-close" data-close-modal>ESC ✕</button>
      </div>
      <div class="cm-body">
        <div class="cm-pills">
          <span class="cm-pill red">${esc(dom?.[lang].short || '')}</span>
          ${e.visibility === 'private' ? '<span class="cm-pill red">PRIVATE · REDACTED</span>' : `<span class="cm-pill">${esc(e.owner)}</span>`}
          ${e.language ? `<span class="cm-pill">${esc(e.language)}</span>` : ''}
          ${e.commits ? `<span class="cm-pill">${e.commits} commits</span>` : ''}
          ${e.stars ? `<span class="cm-pill">★ ${e.stars}</span>` : ''}
        </div>
        <h2 class="cm-h2">${esc(copy.title)}</h2>
        <div class="cm-sub">${esc(copy.subtitle)}</div>
        <div class="cm-actions">${actions.join('')}</div>
        <p class="cm-summary">${esc(copy.summary)}</p>
        <div class="cm-note">${esc(copy.contributionNote)}</div>

        <div class="cm-sec">${lang === 'zh' ? '// 核心技术与交付亮点' : '// KEY ENGINEERING HIGHLIGHTS'}</div>
        <ul class="cm-list">${(copy.highlights || []).map((h) => `<li>${esc(h)}</li>`).join('')}</ul>

        ${e.arch ? `
          <div class="cm-sec">${lang === 'zh' ? '// 系统架构流程图' : '// ARCHITECTURE DIAGRAM'}</div>
          <div class="cm-mermaid"><div class="mermaid" id="modalMermaid">${esc(e.arch)}</div></div>
        ` : ''}

        <div class="cm-sec">${lang === 'zh' ? '// 技术栈' : '// TECH STACK'}</div>
        <div class="cm-tech">${(e.tech || []).map((t) => `<span>${esc(t)}</span>`).join('')}</div>

        ${related.length ? `
          <div class="cm-sec">${lang === 'zh' ? '// 语义关联仓库（点击跳转）' : '// RELATED WORKS'}</div>
          <div class="cm-tech">${related.map((r) => `<button type="button" class="rw-pill" data-open-entry="${esc(r.id)}">${esc(r.name)} ↗</button>`).join('')}</div>
        ` : ''}
      </div>
    `;

    if (!dialog.open) dialog.showModal();
    history.replaceState(null, '', `#repo/${e.id}`);

    if (e.arch) {
      try {
        const mermaid = await loadMermaid();
        mermaid.initialize({
          startOnLoad: false,
          theme: 'base',
          securityLevel: 'loose',
          flowchart: { useMaxWidth: true, htmlLabels: true, curve: 'basis' },
          themeVariables: {
            primaryColor: '#16151e',
            primaryBorderColor: '#f43d3f',
            primaryTextColor: '#f3ede2',
            lineColor: '#a9c6e8',
            secondaryColor: '#0f0e15',
            edgeLabelBackground: '#16151e'
          }
        });
        const node = document.getElementById('modalMermaid');
        if (node) await mermaid.run({ nodes: [node] });
      } catch {}
    }
  }

  openBaguModal(noteId) {
    const n = INTERVIEW_NOTES.find((x) => x.id === noteId);
    if (!n) return;
    const lang = this.lang;
    const c = n[lang];
    const dialog = document.getElementById('dossierDialog');
    dialog.innerHTML = `
      <div class="cm-head">
        <span>INTERVIEW BAGU // ${esc(n.tag)} · ${esc(n.updated)}</span>
        <button type="button" class="cm-close" data-close-modal>ESC ✕</button>
      </div>
      <div class="cm-body">
        <div class="cm-pills">
          <span class="cm-pill red">${lang === 'zh' ? '面试八股文笔记 · 持续更新' : 'INTERVIEW BAGU · LIVING'}</span>
          <span class="cm-pill">${esc(n.tag)}</span>
          <span class="cm-pill">${esc(n.updated)}</span>
        </div>
        <h2 class="cm-h2">${esc(c.title)}</h2>
        <p class="cm-summary">${esc(c.summary)}</p>
        ${n.externalUrl ? `<div class="cm-actions"><a class="btn-red" style="padding:9px 18px;font-size:13px" href="${esc(n.externalUrl)}" target="_blank" rel="noopener">${lang === 'zh' ? '打开外链完整笔记 ↗' : 'Open External Note ↗'}</a></div>` : ''}

        <div class="cm-sec">${lang === 'zh' ? '// 01 核心机制与底层结论' : '// 01 CORE MECHANISMS'}</div>
        <ul class="cm-list">${(c.takeaways || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>

        <div class="cm-sec">${lang === 'zh' ? '// 02 面试高频追问与作答链路' : '// 02 HIGH-FREQUENCY INTERVIEW Q&A'}</div>
        <div class="cm-qa-list">
          ${(c.qa || []).map(([q, a]) => `
            <div class="cm-qa-item">
              <div class="cm-qa-q">Q: ${esc(q)}</div>
              <div class="cm-qa-a">A: ${esc(a)}</div>
            </div>
          `).join('')}
        </div>

        ${(c.pitfalls && c.pitfalls.length) ? `
          <div class="cm-sec">${lang === 'zh' ? '// 03 易错反例与扣分坑点' : '// 03 COMMON PITFALLS'}</div>
          <ul class="cm-list">${c.pitfalls.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        ` : ''}
      </div>
    `;
    if (!dialog.open) dialog.showModal();
    history.replaceState(null, '', `#note/${n.id}`);
  }

  openTeardownModal(noteId) {
    const n = TEARDOWN_NOTES.find((x) => x.id === noteId);
    if (!n) return;
    const lang = this.lang;
    const c = n[lang];
    const repo = ENTRIES.find((x) => x.id === n.relatedRepo);
    const dialog = document.getElementById('dossierDialog');
    dialog.innerHTML = `
      <div class="cm-head">
        <span>PROJECT TEARDOWN // ${esc(n.badge)} · ${esc(n.updated)}</span>
        <button type="button" class="cm-close" data-close-modal>ESC ✕</button>
      </div>
      <div class="cm-body">
        <div class="cm-pills">
          <span class="cm-pill red">${lang === 'zh' ? '项目拆解笔记 · 持续更新' : 'PROJECT TEARDOWN · LIVING'}</span>
          ${(n.pillars || []).map((p) => `<span class="cm-pill red">${esc(p)}</span>`).join('')}
          <span class="cm-pill">${esc(n.updated)}</span>
        </div>
        <h2 class="cm-h2">${esc(c.title)}</h2>
        <p class="cm-summary">${esc(c.summary)}</p>
        <div class="cm-actions">
          ${repo ? `<button type="button" class="btn-red" style="padding:9px 18px;font-size:13px" data-open-entry="${esc(repo.id)}">${lang === 'zh' ? `检视关联工程 ${repo.name} 架构图 ↗` : `Inspect Linked Repo ${repo.name} ↗`}</button>` : ''}
          ${n.externalUrl ? `<a class="btn-line" style="padding:9px 18px;font-size:13px" href="${esc(n.externalUrl)}" target="_blank" rel="noopener">${lang === 'zh' ? '外链全文 ↗' : 'External Doc ↗'}</a>` : ''}
        </div>

        <div class="cm-sec">${lang === 'zh' ? '// 01 业务场景与核心瓶颈' : '// 01 CONTEXT & BOTTLENECKS'}</div>
        <div class="cm-td-block">${esc(c.problem)}</div>

        <div class="cm-sec">${lang === 'zh' ? '// 02 系统架构与关键链路' : '// 02 ARCHITECTURE & DATA FLOW'}</div>
        <div class="cm-td-block">${esc(c.architecture)}</div>

        <div class="cm-sec">${lang === 'zh' ? '// 03 性能 · 安全 · 成本 · 自进化权衡取舍' : '// 03 ENGINEERING TRADE-OFFS'}</div>
        <ul class="cm-list">${(c.tradeoffs || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>

        <div class="cm-sec">${lang === 'zh' ? '// 04 面试官深挖追问清单' : '// 04 DEEP INTERVIEW FOLLOW-UPS'}</div>
        <ul class="cm-list">${(c.interviewHooks || []).map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      </div>
    `;
    if (!dialog.open) dialog.showModal();
    history.replaceState(null, '', `#teardown/${n.id}`);
  }

  openPalette() {
    this.palOpen = true;
    this.palIdx = 0;
    const ov = document.getElementById('palOverlay');
    const inp = document.getElementById('palInput');
    ov.classList.add('open');
    inp.value = '';
    this.renderPalette('');
    setTimeout(() => inp.focus(), 30);
  }

  closePalette() {
    this.palOpen = false;
    document.getElementById('palOverlay').classList.remove('open');
  }

  renderPalette(query) {
    const lang = this.lang;
    const q = query.toLowerCase();

    const hubHits = [];
    const pgHay = `playground 游乐场 bo-playground vercel 学习陪练 study-companion ${PLAYGROUND_PORTAL[lang].title} ${PLAYGROUND_PORTAL[lang].subtitle}`.toLowerCase();
    if (!q || pgHay.includes(q)) {
      hubHits.push({
        label: PLAYGROUND_PORTAL[lang].title,
        sub: `${PLAYGROUND_PORTAL.domainLabel} · ${PLAYGROUND_PORTAL[lang].subtitle}`,
        kbd: 'PLAYGROUND',
        run: () => window.open(PLAYGROUND_PORTAL.url, '_blank', 'noopener')
      });
    }
    for (const hb of FIELD_HANDBOOKS) {
      const hay = `手册 handbook book ${hb.id} ${hb.code} ${hb.accent} ${hb.zh.title} ${hb.zh.tagline} ${hb.zh.tags.join(' ')} ${hb.en.title}`.toLowerCase();
      if (q && hay.includes(q)) {
        hubHits.push({
          label: `${hb.vol} · ${hb[lang].title}`,
          sub: `${lang === 'zh' ? '原创手册目录预览' : 'Handbook TOC'} · ${hb[lang].tagline}`,
          kbd: 'HANDBOOK',
          run: () => this.openHandbookModal(hb.id)
        });
      }
    }
    for (const n of INTERVIEW_NOTES) {
      const hay = `八股 面试 bagu interview ${n.id} ${n.tag} ${n.zh.title} ${n.zh.summary} ${n.en.title}`.toLowerCase();
      if (q && hay.includes(q)) {
        hubHits.push({
          label: n[lang].title,
          sub: `${lang === 'zh' ? '面试八股文笔记' : 'Interview Bagu'} · ${n.tag}`,
          kbd: 'BAGU',
          run: () => this.openBaguModal(n.id)
        });
      }
    }
    for (const n of TEARDOWN_NOTES) {
      const hay = `拆解 teardown 项目 笔记 ${n.id} ${n.badge} ${n.relatedRepo} ${n.zh.title} ${n.zh.summary} ${n.en.title}`.toLowerCase();
      if (q && hay.includes(q)) {
        hubHits.push({
          label: n[lang].title,
          sub: `${lang === 'zh' ? '项目拆解笔记' : 'Teardown'} · ${n.badge}`,
          kbd: 'TEARDOWN',
          run: () => this.openTeardownModal(n.id)
        });
      }
    }

    const repoHits = ENTRIES.filter((e) => {
      if (!q) return e.featured;
      const hay = [e.id, e.name, e.fullName, e.owner, e.language, ...(e.tech || []), e.zh.title, e.zh.subtitle, e.en.title, e.en.subtitle].join(' ').toLowerCase();
      return hay.includes(q);
    }).map((e) => ({
      label: e[lang].title,
      sub: `${e.fullName} · ${e[lang].subtitle}`,
      kbd: e.visibility === 'private' ? 'LOCK' : (e.language || 'REPO'),
      run: () => this.openDossierModal(e.id)
    }));

    const hits = [...hubHits, ...repoHits].slice(0, 14);

    this.palItems = hits;
    const listEl = document.getElementById('palList');
    if (hits.length === 0) {
      listEl.innerHTML = `<div style="padding:26px;text-align:center;color:var(--muted-ink)">${lang === 'zh' ? '无匹配条目' : 'No matches'}</div>`;
      return;
    }
    listEl.innerHTML = hits.map((it, i) => `
      <button type="button" class="pal-row ${i === this.palIdx ? 'active' : ''}" data-pidx="${i}">
        <div><div class="pal-lbl">${esc(it.label)}</div><div class="pal-sub">${esc(it.sub)}</div></div>
        <span class="pal-kbd">${esc(it.kbd)}</span>
      </button>
    `).join('');
    listEl.onclick = (e) => {
      const b = e.target.closest('[data-pidx]');
      if (b) this.runPalItem(this.palItems[Number(b.dataset.pidx)]);
    };
  }

  syncPalHighlight() {
    document.querySelectorAll('#palList .pal-row').forEach((r, i) => {
      r.classList.toggle('active', i === this.palIdx);
      if (i === this.palIdx) r.scrollIntoView({ block: 'nearest' });
    });
  }

  runPalItem(item) {
    if (!item) return;
    this.closePalette();
    item.run();
  }

  handleHash() {
    if (location.hash.startsWith('#repo/')) {
      const id = location.hash.slice(6);
      setTimeout(() => this.openDossierModal(id), 350);
    } else if (location.hash.startsWith('#handbook/')) {
      const id = location.hash.slice(10);
      setTimeout(() => this.openHandbookModal(id), 350);
    } else if (location.hash.startsWith('#note/')) {
      const id = location.hash.slice(6);
      setTimeout(() => this.openBaguModal(id), 350);
    } else if (location.hash.startsWith('#teardown/')) {
      const id = location.hash.slice(10);
      setTimeout(() => this.openTeardownModal(id), 350);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__WANG_BO_ARCHIVE__ = new CindyWangBoArchive();
});
