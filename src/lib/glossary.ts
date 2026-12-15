import { getCollection, type CollectionEntry } from 'astro:content';
import katex from 'katex';
import { SITE, type PillarId } from '../consts';
import { PILLARS, pillarOf, slugOf } from '../data/pillars';

export type GlossaryEntry = CollectionEntry<'glossary'>;

export async function getSortedGlossary(): Promise<GlossaryEntry[]> {
  const entries = await getCollection('glossary');
  const knownIds = new Set(entries.map((entry) => entry.id));

  for (const entry of entries) {
    for (const relatedId of entry.data.related) {
      if (!knownIds.has(relatedId)) {
        throw new Error(`Glossary entry "${entry.id}" references unknown related slug "${relatedId}"`);
      }
    }
  }

  return entries.sort((a, b) => a.data.title.localeCompare(b.data.title, 'en', { sensitivity: 'base' }));
}

export interface ModuleLink {
  label: string;
  href: string;
  pillar: PillarId;
}

/**
 * Where a glossary `modules` reference points: the module's explainer when it has one,
 * otherwise the crate source on GitHub (or the pillar page).
 */
export async function moduleLink(ref: string): Promise<ModuleLink> {
  const pillar = pillarOf(ref);
  const slug = slugOf(ref);
  const entry = (await getCollection('modules')).find((e) => e.id === ref);
  if (entry) {
    const crateName = entry.data.crateName;
    // An explainer that covers several crates is named after its pillar.
    const label = crateName.includes('·') ? `${PILLARS[pillar].name} ${slug}` : crateName;
    return { label, href: `/${pillar}/${slug}/`, pillar };
  }
  const crate = PILLARS[pillar].crates.find((c) => c.name.endsWith(`-${slug}`));
  if (crate) {
    return {
      label: crate.name,
      href: crate.explainer ? `/${pillar}/${crate.explainer}/${crate.section ?? ''}` : `${PILLARS[pillar].repo}/tree/main/crates/${crate.name}`,
      pillar,
    };
  }
  return { label: `${PILLARS[pillar].name}: ${slug}`, href: `/${pillar}/`, pillar };
}

export function toPublicGlossaryItem(entry: GlossaryEntry) {
  return {
    slug: entry.id,
    ...entry.data,
    url: `${SITE.origin}/glossary/${entry.id}/`,
  };
}

export interface PopoverTermItem {
  title: string;
  short_intuition: string;
  real_life_example: string;
  url: string;
}

export function toPopoverPayload(entries: GlossaryEntry[]): Record<string, PopoverTermItem> {
  return Object.fromEntries(
    entries.map(({ id, data }) => [
      id,
      {
        title: data.title,
        short_intuition: data.short_intuition,
        real_life_example: data.real_life_example,
        url: `/glossary/${id}/`,
      },
    ]),
  );
}

function escapeHtml(raw: string): string {
  return raw.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function renderInlineFormatting(raw: string): string {
  return raw
    .split(/(`[^`]+`)/g)
    .map((segment) => {
      if (segment.startsWith('`') && segment.endsWith('`') && segment.length >= 2) {
        return `<code>${escapeHtml(segment.slice(1, -1))}</code>`;
      }
      return segment
        .split(/(\$[^$\n]+?\$)/g)
        .map((part) => {
          if (part.length > 2 && part.startsWith('$') && part.endsWith('$')) {
            return katex.renderToString(part.slice(1, -1), { throwOnError: true, output: 'htmlAndMathml' });
          }
          return escapeHtml(part)
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/\*([^*]+)\*/g, '<em>$1</em>');
        })
        .join('');
    })
    .join('');
}

export function renderProseParagraphs(text: string): string[] {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph) => renderInlineFormatting(paragraph.trim()))
    .filter(Boolean);
}
