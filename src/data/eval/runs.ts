import run001 from './runs/run-001.json';
import run002 from './runs/run-002.json';
import run003 from './runs/run-003.json';
import run004 from './runs/run-004.json';
import run005 from './runs/run-005.json';
import run006 from './runs/run-006.json';
import run007 from './runs/run-007.json';
import run008 from './runs/run-008.json';
import run009 from './runs/run-009.json';
import run010 from './runs/run-010.json';

export interface CategoryScore {
  name: string;
  questions: number;
  ndcg10: number;
  r5: number;
}

export interface E2eQaScore {
  questions: number;
  localQaPct: number;
  bm25QaPct: number;
  recencyQaPct: number;
  abstentionPct?: number;
  readerModel: string;
}

export interface E2eQaSummary {
  readerModel: string;
  judgeModel: string;
  tracksEvaluated: number;
  questionsEvaluated: number;
  disclosure: string;
}

export interface ExamRunScore {
  questions: number;
  standalone: number;
  hybrid?: number;
  ensemble: number;
  bm25: number;
  recency: number;
  secondaryLabel?: string;
  p95Ms: number;
  hybridP95Ms?: number;
  compression: string;
  abstention?: string;
  privacy?: string;
  holmVerdict: 'ship' | 'tie' | 'inconclusive' | 'regressed';
  verdictLabel: string;
  verdictTone: 'ok' | 'warn' | 'danger';
  note: string;
  e2eQa?: E2eQaScore;
  categories: CategoryScore[];
}

export interface EvalRun {
  runId: string;
  label: string;
  date: string;
  commit: string;
  commitTitle: string;
  runtimeLabel: string;
  totalUniqueQuestions: number;
  totalEvaluations: number;
  protocolChecksPassed: string;
  e2eQaSummary?: E2eQaSummary;
  summary: string;
  scores: Record<string, ExamRunScore>;
}

export const EVAL_RUNS: EvalRun[] = [
  run001 as EvalRun,
  run002 as EvalRun,
  run003 as EvalRun,
  run004 as EvalRun,
  run005 as EvalRun,
  run006 as EvalRun,
  run007 as EvalRun,
  run008 as EvalRun,
  run009 as EvalRun,
  run010 as EvalRun,
];

export const LATEST_RUN: EvalRun = EVAL_RUNS[EVAL_RUNS.length - 1];
export const BASELINE_RUN: EvalRun = EVAL_RUNS[0];

export function scoreDelta(examId: string): number | null {
  const prev = BASELINE_RUN.scores[examId]?.standalone;
  const curr = LATEST_RUN.scores[examId]?.standalone;
  if (typeof prev !== 'number' || typeof curr !== 'number') return null;
  return Math.round((curr - prev) * 10) / 10;
}

export function bestLocalScore(score: ExamRunScore): { value: number; mode: string } {
  const candidates: Array<{ value: number; mode: string }> = [
    { value: score.standalone, mode: 'Standalone' },
    { value: score.ensemble, mode: 'Ensemble' },
  ];
  if (typeof score.hybrid === 'number') {
    candidates.push({ value: score.hybrid, mode: 'Hybrid' });
  }
  candidates.sort((a, b) => b.value - a.value);
  return candidates[0];
}
