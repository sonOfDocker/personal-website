import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One file per article and language: src/content/blog/<lang>/<slug>.md
const blog = defineCollection({
  loader: glob({ pattern: '{en,es}/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    lang: z.enum(['en', 'es']),
    topics: z.array(z.string()).min(1),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
