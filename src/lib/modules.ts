import { getCollection, type CollectionEntry } from 'astro:content';
import type { PillarId } from '../consts';
import { PILLARS, pillarOf, slugOf } from '../data/pillars';

export type ModuleEntry = CollectionEntry<'modules'>;

/** A pillar's explainers, in the pillar's reading order. */
export async function modulesOf(pillar: PillarId): Promise<ModuleEntry[]> {
  const order = PILLARS[pillar].order;
  const entries = await getCollection('modules', (e) => pillarOf(e.id) === pillar);
  const rank = (e: ModuleEntry) => {
    const i = order.indexOf(slugOf(e.id));
    return i === -1 ? order.length : i;
  };
  return entries.sort((a, b) => rank(a) - rank(b) || a.id.localeCompare(b.id));
}

/** The short name of an explainer's title, before the colon. */
export function shortTitle(entry: ModuleEntry): string {
  const t = entry.data.title;
  const i = t.indexOf(':');
  return i === -1 ? t : t.slice(i + 1).trim();
}
