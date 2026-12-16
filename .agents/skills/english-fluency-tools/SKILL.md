---
name: english-fluency-tools
description: Project-specific guidance for developing the English Fluency Tools website, including its timed practice activities, browser speech features, local learning datasets, UI conventions, and progress tracking. Use when implementing, debugging, or extending this project.
---

# English Fluency Tools — Development Skill

## 1. Product definition

English Fluency Tools is a practical exercise platform. Users select a tool and practise through short, repeatable activities. The primary outcome is helping learners think in English, form sentences faster, and speak with greater confidence.

This is not a traditional course platform and must not become an AI tutor.

### Product principles
- No AI, LLM, chatbot, or OpenAI integration.
- Exercises use predefined content and deterministic logic.
- Activities should be quick to start, easy to repeat, and usable on mobile.
- Be transparent about browser speech capability and its limitations.
- Keep the first implementation simple; do not introduce a backend unless requested.

## 2. Main practice tools

### Word to Sentence Challenge
- Show one word at a time.
- Let the user choose a time limit (initial options: 15, 30, 60 seconds).
- User writes or speaks a sentence using the word.
- Support start, pause/resume, reset, skip, and next-word behavior as specified by the feature.
- Save completed attempts and session summary.
- Show meaning/example only when the exercise design calls for hints or review.

### Random Word Speaking
- Present words sequentially.
- Configure time per word and difficulty.
- Let users record or transcribe their spoken sentence where supported.
- Support manual next/skip and optional automatic progression.

### Speak on a Topic
- Show a predefined topic and optional prompt points.
- Offer configurable speaking durations (for example 30 seconds, 1, 2, or 5 minutes).
- Provide a visible timer and optional recording/transcription.
- Save session duration and completion state.

### Sentence Builder
- Present shuffled words or phrase fragments.
- Allow keyboard-accessible selection/reordering; drag-and-drop may be an enhancement, not the only interaction.
- Check against predefined accepted answers.
- Support multiple valid answers when explicitly included in the dataset.
- Explain the expected answer after submission.

### Question Answer Challenge
- Display predefined questions by topic and difficulty.
- Give a configurable response time.
- Support typed and browser speech input where available.
- Do not imply semantic evaluation; record completion or compare only against explicitly defined criteria.

### Tongue Twisters
- Organize predefined text by difficulty.
- Provide speech playback, repeat, and optional recording.
- Speech recognition may show a transcript but must not be presented as precise pronunciation scoring.

### Picture Description
- Use locally stored or project-provided images with appropriate alt text.
- Display a prompt and optional vocabulary hints.
- Provide timer, typed response, and optional recording/transcription.

### Hindi to English
- Show predefined Hindi prompts.
- Compare typed answers against predefined accepted translations.
- Show one or more sample translations and explanations.
- Do not claim that a simple exact string comparison understands every valid translation.

## 3. Shared interaction patterns

Build shared components/hooks rather than reimplementing the same behavior in each tool.

Potential shared units:
- Countdown timer: start, pause, resume, reset, completion callback.
- Speech recognition controller: support detection, permission/error states, start/stop, transcript.
- Text-to-speech controls: voice selection when available, rate, play/pause/cancel.
- Media recording controls: permission, recording state, stop, cleanup.
- Difficulty selector.
- Exercise progress indicator.
- Session summary.
- Local progress repository.

Use the actual repository's naming and structure if these units already exist.

### Timer rules
- Avoid multiple competing intervals for one timer.
- Clean up timers on unmount and when sessions reset.
- Prevent negative time values and duplicate completion callbacks.
- Pause must preserve remaining time.
- Handle tab visibility/background behavior deliberately and consistently.
- Keep timer logic testable independently from UI.

### Speech recognition rules
- Feature-detect browser support; never assume it exists.
- Request microphone access only after a clear user action.
- Handle denied permission, unavailable device, unsupported browser, no speech, and recognition errors.
- Provide a typed-input fallback.
- Explain that recognition quality and availability vary by browser, operating system, language, and network.
- Do not store or upload audio unless the user explicitly requests such behavior.

### Speech synthesis rules
- Use browser `speechSynthesis` when available.
- Handle voice lists that load asynchronously.
- Provide sensible defaults and configurable rate.
- Cancel ongoing speech when changing exercises or leaving the relevant view.
- Do not promise a particular voice exists on every device.

### MediaRecorder rules
- Feature-detect `MediaRecorder` and supported MIME types.
- Request microphone permission on user action.
- Stop active tracks and release resources on completion/unmount.
- Clearly communicate whether recordings remain local and whether they are retained.
- Do not add audio upload or remote storage without explicit approval.

## 4. Data and persistence

Keep exercise content separate from UI. Suggested dataset files (adapt to the actual repository):
- `words.json`
- `speaking-topics.json`
- `sentence-builder.json`
- `questions.json`
- `tongue-twisters.json`
- `picture-prompts.json`
- `hindi-to-english.json`

Use TypeScript types for each dataset. Validate data shape at boundaries when practical.

Suggested content fields:
- Stable `id`
- `level` or `difficulty`
- `prompt` / `word` / `text`
- Optional `meaningHi`, `hints`, `example`, `acceptedAnswers`, and `explanation`

Do not assume every exercise type shares one universal schema if that makes the data unclear.

### LocalStorage
- Use only in client-side code; avoid reading `window` during server rendering.
- Centralize keys and serialization logic.
- Handle missing, invalid, or older stored data safely.
- Version persisted structures if changes could break existing user data.
- Store only the minimum required progress and preferences.
- Do not store sensitive information.

Suggested progress fields:
- Completed exercise/session IDs
- Session date and duration
- Exercise type
- Attempt count
- User-selected preferences
- Streak data derived from dated sessions

Do not fabricate progress or hardcode dashboard metrics. Derive displayed values from stored data.

## 5. UI and accessibility

- Follow existing design tokens and component library.
- Aim for a clean, calm, professional learning interface.
- Use responsive layouts, especially for timers and microphone controls on mobile.
- Make the active word, prompt, or question the visual focus.
- Ensure timer state is communicated with text, not color alone.
- Use semantic headings, form labels, accessible button names, and visible focus states.
- Support keyboard interaction for sentence ordering and all primary actions.
- Respect reduced-motion preferences.
- Provide useful empty, error, unsupported-browser, and permission-denied states.
- Avoid decorative controls that do not work.

## 6. Architecture and code quality

- Inspect the repository before assuming its folder layout.
- Follow established import aliases, naming conventions, and formatting.
- Keep domain logic separate from React presentation where practical.
- Avoid unnecessary dependencies; use installed packages first.
- Avoid broad refactors while implementing a focused feature.
- Do not duplicate timer, speech, storage, or session-summary logic.
- Keep components reasonably small and focused.
- Use explicit types for props, datasets, and persisted state.
- Handle async operations and browser APIs defensively.

## 7. Testing and verification

For relevant changes:
- Test timer start/pause/resume/reset and time-up behavior.
- Test random selection and dataset edge cases.
- Test accepted-answer handling.
- Test persistence with empty, valid, and malformed storage.
- Test unsupported speech API and permission-denied states where practical.
- Run available lint, type-check, unit tests, and build scripts.
- Do not claim checks passed unless they were actually run.

## 8. Adding a new practice tool

1. Inspect existing tool pages, shared components, data types, and navigation.
2. Identify reusable timer, speech, storage, and summary functionality.
3. Define the exercise data type and add predefined content.
4. Implement the smallest complete user flow: start, practise, finish, review.
5. Add responsive and accessible states.
6. Persist meaningful results using the existing progress mechanism.
7. Add tests and run relevant checks.
8. Update this skill only if the new feature introduces a reusable convention or changes architecture.

## 9. Task execution expectations

When asked to implement a feature:
- Read `AGENTS.md` and this skill.
- Inspect relevant files before editing.
- State assumptions only when they materially affect implementation.
- Do not ask the user to repeat project rules documented here.
- Make focused changes and preserve existing behavior.
- Summarize changed files, implementation details, checks, and known limitations.
