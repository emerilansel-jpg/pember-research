import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    author: z.string().trim().min(1).default('Pember Research Team'),
    category: z.string(),
    tags: z.array(z.union([z.string(), z.number()]).transform((v) => String(v).trim())).default([]),
    description: z.string(),
    featured_image: z.string().optional(),
  }),
});

export const collections = { research };
