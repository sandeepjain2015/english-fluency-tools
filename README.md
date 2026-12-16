# English Fluency Tools

A responsive English fluency practice platform built with Next.js App Router, React, and TypeScript.

## Getting started

```bash
npm install
npm run dev
```

## Current functionality

The homepage introduces the practice experience and links to the tool library. The dashboard lists eight tools with difficulty and estimated duration. Word to Sentence Challenge is interactive and stores finished sessions locally. Other tool detail routes and progress tracking remain planned for later phases.

Word challenge content lives in `src/data/word-challenge.ts`; the reusable countdown hook is in `src/hooks/use-countdown.ts`, and versioned browser session storage is handled by `src/lib/practice-storage.ts`.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```
