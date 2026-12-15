import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pillar = z.enum(['cognition', 'runtime', 'connectors']);

const modules = defineCollection({
  loader: glob({
    pattern: '**/*.mdx',
    base: './src/content/modules',
    generateId: ({ entry }) => entry.replace(/\.mdx$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    crateName: z.string(),
    description: z.string().max(320),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    status: z.enum(['live', 'planned']).default('live'),
    repoPath: z.string(),
  }),
});

const glossary = defineCollection({
  loader: glob({
    pattern: '**/*.yaml',
    base: './src/content/glossary',
    generateId: ({ entry }) => entry.replace(/\.yaml$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    pillars: z.array(pillar).min(1),
    short_intuition: z.string(),
    real_life_example: z.string(),
    full_explanation: z.string(),
    related: z.array(z.string()).default([]),
    modules: z.array(z.string()).min(1),
    contexts: z
      .array(
        z.object({
          pillar,
          modules: z.array(z.string()).min(1),
          example: z.string(),
          explanation: z.string(),
        }),
      )
      .optional(),
  }),
});

export const collections = { modules, glossary };
