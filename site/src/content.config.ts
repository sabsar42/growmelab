import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    category: z.enum(['Social Media', 'Websites', 'UI/UX', 'Branding']),
    sector: z.string(),
    summary: z.string(),
    // Path relative to the JSON file, e.g. "../../assets/work/kiddos.png". Without it, a branded mockup is shown.
    image: image().optional(),
    // Real social posts, shown whole on the project page. `text` is both caption and image description.
    posts: z.array(z.object({ image: image(), text: z.string() })).default([]),
    tone: z.enum(['green', 'navy', 'sand', 'leaf']).default('green'),
    kicker: z.string(),
    headline: z.string(),
    sub: z.string().optional(),
    featured: z.boolean().default(false),
    placeholder: z.boolean().default(true),
    order: z.number().default(0),
  }),
});

const plans = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/plans' }),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    tagline: z.string(),
    features: z.array(z.string()),
    highlight: z.boolean().default(false),
  }),
});

const faqs = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/faqs' }),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    order: z.number(),
  }),
});

export const collections = { projects, plans, faqs };
