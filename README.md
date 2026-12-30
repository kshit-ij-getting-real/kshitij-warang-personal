# Kshitij Warang — personal website

A static Astro site. Vercel deploys changes to the `main` branch.

## Write an essay or note

Create a Markdown file in `src/content/writing/`, such as `my-first-note.md`.

```md
---
title: "My first note"
description: "A short summary."
date: 2026-12-30
kind: note
---

Write your Markdown here.
```

Use `kind: essay` for long-form pieces or `kind: note` for short notes. Posts appear in date order, and Astro creates an article page automatically. For an essay hosted elsewhere, add an `externalUrl` field to the frontmatter.

The repository is public: do not commit private drafts. Store private drafts in your own writing workspace until you are ready to publish. A `draft: true` entry is omitted from the generated website, but its source is still public.

## Local development

```sh
npm install
npm run dev
npm run build
```

The production output is in `dist/`.
