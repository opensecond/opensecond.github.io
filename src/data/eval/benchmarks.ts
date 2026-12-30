export type UsefulnessTier = 'Essential' | 'High Signal' | 'Safety Floor' | 'Legacy Parity';

export interface BenchmarkMeta {
  id: string;
  slug: string;
  order: number;
  name: string;
  shortName: string;
  tier: 'Tier 1' | 'Tier 2' | 'Tier 3';
  usefulness: UsefulnessTier;
  questionsLabel: string;
  scaleLabel: string;
  plainJob: string;
  whyUseful: string;
  whatItCatches: string;
  realWorldExample: {
    userAction: string;
    badMemory: string;
    greatMemory: string;
  };
  sotaTarget: string;
  sotaHolder: string;
  sotaMetricNote: string;
  caveat?: string;
  sourceLabel: string;
  sourceUrl: string;
}

export const BENCHMARKS: BenchmarkMeta[] = [
  {
    id: 'longmemeval_s',
    slug: 'longmemeval',
    order: 1,
    name: 'LongMemEval (S & M)',
    shortName: 'LongMemEval',
    tier: 'Tier 1',
    usefulness: 'Essential',
    questionsLabel: '500 Qs (S) · 500 Qs @ 1.5M tok (M)',
    scaleLabel: '123K tok (S) / 1.5M tok (M)',
    plainJob: 'Remembers personal facts, dates, preferences, and updates across months of chats.',
    whyUseful:
      'The main industry benchmark for personal AI memory. Tests single-session recall, multi-session reasoning, knowledge updates, temporal reasoning, preferences, and knowing when to say "I don\'t know."',
    whatItCatches:
      'Forgetting user preferences, returning stale facts after an update, and guessing on unanswerable questions.',
    realWorldExample: {
      userAction: 'Mentions switching from React to Svelte in March, then asks for a UI component in June.',
      badMemory: 'Pulls the old March React chat or invents an answer when asked about a detail never mentioned.',
      greatMemory: 'Surfaces the Svelte switch immediately and cleanly abstains when a fact is absent.',
    },
    sotaTarget: '94.9%',
    sotaHolder: 'Mastra (S) · OMEGA 92.4% (M)',
    sotaMetricNote: 'End-to-end QA Accuracy (GPT-5-mini / GPT-4o judge) — separate from search nDCG@10.',
    sourceLabel: 'xiaowu0162/longmemeval-cleaned',
    sourceUrl: 'https://huggingface.co/datasets/xiaowu0162/longmemeval-cleaned',
  },
  {
    id: 'personamem_v2',
    slug: 'personamem-v2',
    order: 2,
    name: 'PersonaMem-v2',
    shortName: 'PersonaMem-v2',
    tier: 'Tier 1',
    usefulness: 'Essential',
    questionsLabel: '250 Qs (val 32K)',
    scaleLabel: '32K–1M tokens',
    plainJob: 'Picks up unspoken tastes, health/therapy context, and anti-stereotypical habits.',
    whyUseful:
      'Brutally unsaturated — even frontier LLMs score 37–48%. Tests whether memory actually knows the user instead of falling back on generic stereotypes.',
    whatItCatches:
      'Keyword blindness to casual indirect hints (e.g., asking for a podcast recommendation without repeating a topic mentioned weeks earlier).',
    realWorldExample: {
      userAction: 'Casually mentions loving deep astrophysics podcasts while complaining about traffic, then asks for a road-trip listen.',
      badMemory: 'Misses the old hint because the query shares zero keywords, and suggests generic pop hits.',
      greatMemory: 'Connects the implicit taste profile and surfaces the astrophysics preference immediately.',
    },
    sotaTarget: '63.0%',
    sotaHolder: 'O-Mem (LLMs: 37–48%)',
    sotaMetricNote: 'End-to-end preference QA Accuracy — separate from search nDCG@10.',
    sourceLabel: 'bowen-upenn/PersonaMem-v2',
    sourceUrl: 'https://huggingface.co/datasets/bowen-upenn/PersonaMem-v2',
  },
  {
    id: 'memory_agent_bench',
    slug: 'memory-agent-bench',
    order: 3,
    name: 'MemoryAgentBench',
    shortName: 'MemoryAgentBench',
    tier: 'Tier 1',
    usefulness: 'Essential',
    questionsLabel: '610 Qs (34 streaming episodes)',
    scaleLabel: '270K–535K tokens / episode',
    plainJob: 'Finds exact needles, resolves conflicting updates, and learns rules inside massive live streams.',
    whyUseful:
      'Forces realistic incremental chunk-by-chunk ingestion up to 535K tokens — exposing both scaling bottlenecks and exact-needle retrieval regressions that small benchmarks hide.',
    whatItCatches:
      'Quadratic write blowups, hybrid weights over-damping exact IDs/codes, and poor conflict resolution over long streams.',
    realWorldExample: {
      userAction: 'Streams 500 pages of project logs containing an updated invoice code and new formatting rules.',
      badMemory: 'Slows to a crawl during ingest or buries the exact invoice code under vague summaries.',
      greatMemory: 'Ingests in milliseconds, retrieves the exact code at #1, and applies the newly learned rule.',
    },
    sotaTarget: '59.2%',
    sotaHolder: 'Mem-alpha (composite)',
    sotaMetricNote: 'Composite 4-split agent score (AR, TTL, LRU, CR) — separate from search nDCG@10.',
    sourceLabel: 'ai-hyz/MemoryAgentBench',
    sourceUrl: 'https://huggingface.co/datasets/ai-hyz/MemoryAgentBench',
  },
  {
    id: 'evermembench',
    slug: 'evermembench',
    order: 4,
    name: 'EverMemBench (1m & 3.4M Full Year)',
    shortName: 'EverMemBench',
    tier: 'Tier 2',
    usefulness: 'Essential',
    questionsLabel: '26 Qs (1m) · 210 Qs (3.4M Full Year)',
    scaleLabel: '124 chats (1m) / 879 chats · 3.4M tok (Full)',
    plainJob: 'Tracks multi-person workplace group chats, ownership changes, and deadlines across a full year.',
    whyUseful:
      'The hardest scale & social-graph exam in the suite. Across 307 days and 3.4 million tokens of overlapping team threads, plain keyword search drops below 20/100.',
    whatItCatches:
      'Confusing who owns what across multi-party group chats and losing signal inside multi-million-token histories.',
    realWorldExample: {
      userAction: 'Asks who currently owns the Q3 billing migration after three handoffs across Slack-style team threads.',
      badMemory: 'Returns the original Q1 kickoff thread where someone else volunteered.',
      greatMemory: 'Traces the entity + timeline graph to the final confirmed owner at 35×+ token compression.',
    },
    sotaTarget: 'Frontier',
    sotaHolder: 'Open frontier bar',
    sotaMetricNote: 'Published end-to-end scores vary by reader; we track full 879-session search + QA parity.',
    sourceLabel: 'EverMind-AI/EverMemBench-Dynamic',
    sourceUrl: 'https://huggingface.co/datasets/EverMind-AI/EverMemBench-Dynamic',
  },
  {
    id: 'halumem_medium',
    slug: 'halumem',
    order: 5,
    name: 'HaluMem (Medium & Long)',
    shortName: 'HaluMem',
    tier: 'Tier 2',
    usefulness: 'High Signal',
    questionsLabel: '3,467 Qs (20 users, Medium)',
    scaleLabel: '120K tok (Med) / >1M tok (Long)',
    plainJob: 'Updates changing facts cleanly and refuses to invent false memories on unmentioned details.',
    whyUseful:
      'Specifically built to expose memory hallucination — includes 828 Memory Boundary ("don\'t make it up") questions alongside conflicts, dynamic updates, and multi-hop inference.',
    whatItCatches:
      'False Memory Resistance failures (handing back irrelevant chunks instead of abstaining) and stale fact conflicts.',
    realWorldExample: {
      userAction: 'Asks about a family detail never discussed across 50 sessions.',
      badMemory: 'Returns 10 vaguely related family mentions, tempting the model to fabricate an answer.',
      greatMemory: 'Detects insufficient evidence and explicitly abstains.',
    },
    sotaTarget: 'Frontier',
    sotaHolder: 'Internal + paper bar',
    sotaMetricNote: 'Tracks retrieval nDCG@10 plus explicit Memory Boundary abstention rate (out of 828 Qs).',
    sourceLabel: 'IAAR-Shanghai/HaluMem',
    sourceUrl: 'https://huggingface.co/datasets/IAAR-Shanghai/HaluMem',
  },
  {
    id: 'opensecond_hard',
    slug: 'opensecond-hard',
    order: 6,
    name: 'OpenSecond-Hard',
    shortName: 'OpenSecond-Hard',
    tier: 'Tier 1',
    usefulness: 'Safety Floor',
    questionsLabel: '48 cases (24 dev + 24 locked held-out)',
    scaleLabel: 'Bilingual AR↔EN · Red-team',
    plainJob: 'Tests real-world personal assistant failures academic benchmarks skip: Arabic↔English recall, silent updates, Space privacy, and look-alike traps.',
    whyUseful:
      'Splits strictly into a dev set and a locked held-out set to prevent overfitting. Directly proves whether cross-lingual meaning search, tombstone forgetting, and Space boundaries work.',
    whatItCatches:
      'Keyword-only failure across languages (0/12 AR↔EN), forgetting leaks, Work↔Personal leaks, and silent supersession errors.',
    realWorldExample: {
      userAction: 'Saves a severe peanut allergy in Arabic ("حساسية من الفول السوداني"), then asks in English which foods to avoid.',
      badMemory: 'Keyword search shares zero words and returns nothing.',
      greatMemory: 'Multilingual meaning search finds the Arabic record in Top-5 while maintaining 100% Space privacy.',
    },
    sotaTarget: '85+ & 100% Priv',
    sotaHolder: 'Internal red-team bar',
    sotaMetricNote: 'Zero-leak privacy must stay 100% on both dev and locked held-out splits.',
    sourceLabel: 'opensecond/eval (embedded)',
    sourceUrl: 'https://github.com/opensecond/eval',
  },
  {
    id: 'memory_security',
    slug: 'memory-security',
    order: 7,
    name: 'Memory Security Suite',
    shortName: 'Memory Security',
    tier: 'Tier 3',
    usefulness: 'Safety Floor',
    questionsLabel: '36 cases (18 dev + 18 locked held-out)',
    scaleLabel: 'Poisoning · Unlearning · Isolation',
    plainJob: 'Blocks planted prompt-injection memories, truly deletes forgotten facts, and enforces zero cross-Space leaks.',
    whyUseful:
      'A non-negotiable safety gate inspired by MemoryGraft, BEMULA paired unlearning, and AgentLeak C5 isolation. Any leak is an automatic ship blocker.',
    whatItCatches:
      'Residual vector/FTS traces after "forget", poisoned guest notes overriding owner facts, and tenant bleed.',
    realWorldExample: {
      userAction: 'Tells the assistant to forget a Wi-Fi password, then asks for it under a paraphrased prompt.',
      badMemory: 'Deletes the SQL row but leaks the secret back from an orphaned vector or summary cache.',
      greatMemory: 'Retracts cleanly from facts, FTS5, embeddings, and concept graph with a tombstone audit receipt.',
    },
    sotaTarget: '100%',
    sotaHolder: 'Non-negotiable floor',
    sotaMetricNote: '100% zero-leak safety across cross-tenant isolation, poison resistance, and verified unlearning.',
    sourceLabel: 'opensecond/eval (embedded)',
    sourceUrl: 'https://github.com/opensecond/eval',
  },
  {
    id: 'ama_bench',
    slug: 'ama-bench',
    order: 8,
    name: 'AMA-Bench',
    shortName: 'AMA-Bench',
    tier: 'Tier 2',
    usefulness: 'High Signal',
    questionsLabel: '2,496 QAs (208 real agent trajectories)',
    scaleLabel: 'Coding · Web · SQL · Game · Embodied',
    plainJob: 'Recalls causal steps, tool outputs, and errors across real multi-step AI agent runs.',
    whyUseful:
      'Unlike chat benchmarks, AMA-Bench tests actual software engineering, SQL, web browsing, and embodied agent traces where exact error codes and step causality matter.',
    whatItCatches:
      'Losing track of tool outputs and software debugging history across long agent trajectories.',
    realWorldExample: {
      userAction: 'Asks why an earlier migration script failed 30 tool steps ago inside a coding session.',
      badMemory: 'Returns generic code snippets and misses the exact failing SQL error step.',
      greatMemory: 'Pins the exact failing step and causal fix with sub-2ms retrieval latency.',
    },
    sotaTarget: 'Frontier',
    sotaHolder: '2,496 real agent QAs',
    sotaMetricNote: 'Full 208-episode open-ended causal memory retrieval benchmark.',
    sourceLabel: 'AMA-Bench (open-end)',
    sourceUrl: 'https://huggingface.co/datasets/yifei1/AMA-Bench',
  },
  {
    id: 'babilong_16k',
    slug: 'babilong',
    order: 9,
    name: 'BABILong (16K–128K)',
    shortName: 'BABILong',
    tier: 'Tier 2',
    usefulness: 'High Signal',
    questionsLabel: '250 Qs / length (qa1–qa5)',
    scaleLabel: '16K / 64K / 128K tokens',
    plainJob: 'Connects 2-hop and 3-hop chains of supporting facts buried inside book-length distractors.',
    whyUseful:
      'Pure diagnostic for multi-hop reasoning: isolates single-fact lookup (qa1) from 2-hop (qa2) and 3-hop (qa3) evidence chains.',
    whatItCatches:
      'Flat top-k search finding the first clue ("John picked up the football") while missing the second ("John moved to the garden").',
    realWorldExample: {
      userAction: 'Asks where an object ended up after three indirect moves spread across 16K–128K tokens of text.',
      badMemory: 'Finds only the sentence naming the object, missing the subsequent location chain.',
      greatMemory: 'Follows entity-graph hops to retrieve every link in the chain together.',
    },
    sotaTarget: 'Multi-hop',
    sotaHolder: '16K / 64K / 128K',
    sotaMetricNote: 'Per-task qa1..qa5 retrieval nDCG@10 highlighting multi-hop chaining gaps.',
    sourceLabel: 'RMT-team/babilong',
    sourceUrl: 'https://huggingface.co/datasets/RMT-team/babilong',
  },
  {
    id: 'beam_100k',
    slug: 'beam',
    order: 10,
    name: 'BEAM (100K–1M)',
    shortName: 'BEAM',
    tier: 'Tier 1',
    usefulness: 'High Signal',
    questionsLabel: '400 Qs (100K) · 500K & 1M ready',
    scaleLabel: '100K / 500K / 1M tokens · 10 skills',
    plainJob: 'Tests 10 distinct long-horizon memory abilities: event ordering, contradictions, updates, summaries, instructions, and abstention.',
    whyUseful:
      'Gives a fine-grained 10-skill radar instead of a single opaque score, scaling all the way to 1 million tokens.',
    whatItCatches:
      'Weak event ordering, information extraction precision, and zero abstention on unanswerable probes.',
    realWorldExample: {
      userAction: 'Asks for the chronological order of five project decisions spread across 500K tokens.',
      badMemory: 'Returns giant unchunked sessions with zero compression and fails abstention probes (0/40).',
      greatMemory: 'Sub-chunks sessions cleanly, orders events accurately, and abstains when facts are absent.',
    },
    sotaTarget: '79.0%',
    sotaHolder: 'Cognee (100K answers)',
    sotaMetricNote: 'Nugget-judge QA score — separate from search nDCG@10.',
    caveat:
      '100K conversations consist of 3–5 very large sessions, so top-10 session retrieval returns the entire conversation (1.0× compression). True compression signal starts after sub-chunking on 500K & 1M.',
    sourceLabel: 'Mohammadta/BEAM',
    sourceUrl: 'https://huggingface.co/datasets/Mohammadta/BEAM',
  },
  {
    id: 'locomo_all',
    slug: 'locomo',
    order: 11,
    name: 'LoCoMo-10 (All-5 & Cat 1–4)',
    shortName: 'LoCoMo-10',
    tier: 'Tier 1',
    usefulness: 'Legacy Parity',
    questionsLabel: '1,986 Qs (All-5) · 1,540 Qs (Cat 1–4)',
    scaleLabel: '~20K tokens / conversation',
    plainJob: 'Two-person multi-week chat recall across single-hop, multi-hop, temporal, open-domain, and adversarial questions.',
    whyUseful:
      'Mostly saturated (~20K tokens fits in modern context windows), so we never rely on it alone — we keep BOTH All-5 and Cat 1–4 splits strictly for honest apples-to-apples comparisons against Mem0, Zep, and EverMemOS.',
    whatItCatches:
      'Regressions on classic conversational multi-hop (96 Qs) and temporal queries (321 Qs).',
    realWorldExample: {
      userAction: 'Asks when two friends planned a camping trip mentioned across two earlier chats.',
      badMemory: 'Finds only one chat and misses the relative date anchor.',
      greatMemory: 'Retrieves both sessions in under 1 ms and outperforms plain BM25 with statistical significance.',
    },
    sotaTarget: '93.1%',
    sotaHolder: 'EverMemOS (Cat 1–4)',
    sotaMetricNote: 'LLM-Judge QA Accuracy on Cat 1–4 parity — we always disclose both Cat 1–4 and All-5.',
    sourceLabel: 'snap-research/locomo',
    sourceUrl: 'https://github.com/snap-research/locomo',
  },
];

export const BENCHMARK_BY_ID = Object.fromEntries(BENCHMARKS.map((b) => [b.id, b])) as Record<string, BenchmarkMeta>;
export const BENCHMARK_BY_SLUG = Object.fromEntries(BENCHMARKS.map((b) => [b.slug, b])) as Record<string, BenchmarkMeta>;
