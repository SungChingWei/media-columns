import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['教育', '時事']).default('教育'),
    outlet: z.string(),
    originalUrl: z.union([z.string().url(), z.literal('')]).optional(),
    summary: z.string(),
    cover: z.string().optional(),
    order: z.union([z.number(), z.literal('')]).nullish(),
    featured: z.boolean().nullish().transform((v) => v ?? false),
    tags: z.array(z.string()).nullish().transform((v) => v ?? []),
    videoId: z.string().optional(),
    audioUrl: z.string().optional(),
    shortIds: z.array(z.string()).nullish().transform((v) => v ?? []),
    clipIds: z.array(z.string()).nullish().transform((v) => v ?? []),
  }),
});

export const collections = { articles };
