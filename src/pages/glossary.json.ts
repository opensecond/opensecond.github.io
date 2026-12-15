import type { APIRoute } from 'astro';
import { getSortedGlossary, toPublicGlossaryItem } from '../lib/glossary';

export const GET: APIRoute = async () => {
  const entries = await getSortedGlossary();
  const body = {
    count: entries.length,
    pillars: ['cognition', 'runtime', 'connectors'],
    terms: entries.map(toPublicGlossaryItem),
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
