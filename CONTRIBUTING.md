# Contributing — المساهمة

## Add your card (3 minutes)

1. Fork the repo.
2. Add `developers/<your-github-username>.json` (copy the example in the README).
3. Open a PR titled `Add <your-github-username>`.

CI will validate your file. If it fails, the log tells you exactly what to fix — push a fix to the same branch and it re-checks automatically.

### Common mistakes
- File name ≠ `github` field → rename the file to match your username exactly (lowercase).
- Trailing comma in JSON → remove it.
- `stack` as a string → it must be an array: `["Laravel", "React"]`.
- Portfolio without `https://` → add it.

## Maintenance mode

As of 2026-12-29 this project is in maintenance mode:

- Adding or updating your own developer card remains open and welcome.
- Nonessential feature development is frozen. Please do not open PRs for new
  features, gamification, themes, generators, or other scope expansion.
- Accepted wall changes are limited to reliability, accessibility, data
  validation, security, and essential fixes that preserve the working product.
- Keep the site dependency-free (plain HTML/CSS/JS in `site/`).
- Run `node scripts/validate.mjs` before opening a PR.
- One change per PR, with a screenshot for visual changes.
- If unsure whether a change is essential, open an issue first and explain the
  concrete problem it fixes.

## بالعربي

اعمل Fork، ضيف ملفك في `developers/` باسم اليوزر بتاعك على GitHub، وافتح PR. لو الـCI قال في غلطة، صلحها في نفس الـbranch وهيعيد الفحص لوحده. متعدلش ملف حد غيرك.
