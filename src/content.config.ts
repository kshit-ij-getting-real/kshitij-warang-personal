import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const writing = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(""),
    date: z.coerce.date(),
    kind: z.enum(["essay", "note"]),
    draft: z.boolean().default(false),
    externalUrl: z.string().url().optional(),
  }),
});

export const collections = { writing };
