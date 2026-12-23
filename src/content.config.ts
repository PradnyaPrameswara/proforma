import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const markdown = (name: string) => glob({ pattern: '*.md', base: `./src/content/${name}` });

export const projectCategories = ['Architecture', 'Interior', 'Decoration', 'Exterior'] as const;

export const questionTopics = ['Working with us', 'Using this site'] as const;

const blog = defineCollection({
  loader: markdown('blog'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      readMinutes: z.number().int().positive(),
      cover: image(),
      coverAlt: z.string(),
      author: z.string(),
      authorPhoto: image(),
    }),
});

const projects = defineCollection({
  loader: markdown('projects'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      category: z.enum(projectCategories),
      order: z.number().int(),
      featured: z.boolean(),
      cover: image(),
      coverAlt: z.string(),
      /** Portrait crop used by the featured grid on the home page. */
      card: image().optional(),
      cardAlt: z.string().optional(),
      client: z.string(),
      budget: z.string(),
      date: z.coerce.date(),
      location: z.string(),
      service: z.string(),
    }),
});

const services = defineCollection({
  loader: markdown('services'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      order: z.number().int(),
      priceUsd: z.number().positive(),
      cover: image(),
      coverAlt: z.string(),
    }),
});

const team = defineCollection({
  loader: markdown('team'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      description: z.string(),
      order: z.number().int(),
      photo: image(),
      /** Shown on the profile only when set. */
      email: z.email().optional(),
      phone: z.string().optional(),
    }),
});

const faq = defineCollection({
  loader: markdown('faq'),
  schema: z.object({
    question: z.string(),
    /** One or two sentences. Shown at the top of the page, in lists and to search engines. */
    answer: z.string(),
    topic: z.enum(questionTopics),
    order: z.number().int(),
    related: z.array(z.object({ label: z.string(), href: z.string().startsWith('/') })).min(1),
  }),
});

export const collections = { blog, faq, projects, services, team };
