import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    data: z.coerce.date(),
    rascunho: z.boolean().default(false),
  }),
});

// Páginas de serviço/tema: uma por intenção de busca (SEO). O corpo em Markdown é o conteúdo principal.
const servicos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicos' }),
  schema: z.object({
    seoTitle: z.string().max(62),
    description: z.string().max(160),
    h1: z.string(),
    migalha: z.string(),
    servico: z.string(),
    lead: z.string(),
    cta: z.string().default('Agendar consulta'),
    sinaisTitulo: z.string(),
    sinaisIntro: z.string().optional(),
    sinais: z.array(z.string()),
    faq: z.array(z.object({ p: z.string(), r: z.string() })),
    relacionados: z.array(z.string()).default([]),
    areaServed: z.enum(['local', 'brasil']).default('local'),
  }),
});

export const collections = { blog, servicos };
