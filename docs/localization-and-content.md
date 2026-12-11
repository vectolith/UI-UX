# Localization and content design

Localization is a system requirement, not a final translation pass.

## Content principles

Use concise, specific, action-oriented language. Name controls by their outcome. Keep labels distinct from helper text, errors, and status. Explain consequences before irreversible actions. Avoid idioms, culture-specific metaphors, unexplained abbreviations, and text embedded in images.

## Internationalization requirements

- Store user-facing strings outside layout and logic.
- Use locale-aware date, time, number, currency, and measurement formatting.
- Support plural rules, grammatical variation, and locale-specific ordering.
- Support right-to-left direction and bidirectional text isolation.
- Allow text expansion and font fallback without clipping.
- Use Unicode-aware search, sorting, and input validation.
- Do not assume names, addresses, phone numbers, or postal codes follow one country's format.
- Keep time zones explicit when a date/time has operational meaning.

## Content states

Define loading, empty, success, warning, error, permission-denied, offline, stale, and partial-result messages. Error copy should explain what happened, what remains safe, and the next available action. Never expose secrets, stack traces, internal identifiers, or sensitive data in user-facing errors.

## Content governance

Each string should have a stable key, context, description, variable definitions, and owner. Pseudo-localization should be part of layout QA. Translation review should include context and screenshots for high-impact flows.
