# English Fluency Tools — Repository Instructions

## Project purpose
Build a responsive collection of practical, interactive English-speaking and fluency exercises. This is a tools platform, not an AI tutor or course marketplace.

## Non-negotiable constraints
- Do not integrate AI, LLMs, OpenAI, or chatbot APIs.
- Prefer browser-native capabilities and local/predefined learning content.
- Do not add paid external API dependencies without explicit approval.
- Inspect the existing repository before changing architecture or dependencies.
- Reuse existing components, hooks, utilities, and styles. Avoid unrelated refactors.
- Never claim speech recognition or pronunciation scoring is supported when the browser/API cannot provide it.
- Provide text-based fallbacks when speech recognition is unavailable or permission is denied.

## Stack and conventions
- Follow the stack and versions already present in `package.json`.
- Prefer Next.js App Router, React, TypeScript, Tailwind CSS, and existing UI components when already configured.
- Use strict, explicit TypeScript types. Keep content/data separate from presentation.
- Keep components focused and reusable; avoid oversized page components.
- Use accessible labels, keyboard-friendly controls, responsive layouts, and clear loading/empty/error states.

## Product conventions
- Practice tools include timed word-to-sentence, random-word speaking, topic speaking, sentence building, question-answer challenges, tongue twisters, picture description, and Hindi-to-English practice.
- Shared behavior such as timers, recording controls, speech playback, difficulty selection, and session summaries should be implemented once and reused.
- Persist lightweight preferences and practice history using the repository's established storage approach. If LocalStorage is used, handle client-only access and malformed/missing data safely.
- Keep exercises and answer keys in typed local datasets unless the project explicitly adopts a database.

## Working process
1. Read this file and the project skill before implementing a substantial feature.
2. Inspect only the relevant files first; search broader only when necessary.
3. Make the smallest complete change that satisfies the request.
4. Add or update tests where practical.
5. Run relevant lint, type-check, and test/build commands available in the repository.
6. Report changed files, behavior implemented, checks run, and unresolved limitations.
7. Update project documentation when an architectural decision or shared convention materially changes.
