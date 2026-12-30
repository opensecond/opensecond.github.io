import type { APIRoute } from 'astro';
import { BENCHMARKS } from '../../data/eval/benchmarks';
import { EVAL_RUNS } from '../../data/eval/runs';

export const GET: APIRoute = () => {
  return new Response(
    JSON.stringify(
      {
        schema: 'opensecond.eval.public.v1',
        benchmarks: BENCHMARKS,
        runs: EVAL_RUNS,
      },
      null,
      2,
    ),
    {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
    },
  );
};
