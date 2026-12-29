# 🧱 Arabic Dev Wall — جدار المطورين العرب

> **Maintenance mode (2026-12-29):** This project is in maintenance mode. Adding your developer card remains open and welcome. Nonessential feature development is frozen; work is limited to reliability, accessibility, data validation, and essential fixes that preserve the working wall. Feature requests outside that scope may be closed as not planned. The project is not being deleted or archived.

> Every Arab developer deserves a card on the wall. Add yours in **3 minutes** — one JSON file, one pull request, zero conflicts.
>
> كل مطور عربي ليه كارت على الجدار. ضيف نفسك في **3 دقايق** — ملف JSON واحد، PR واحد، من غير أي تعارضات.

[![Validate profiles](https://github.com/mohmad-dev/arabic-dev-wall/actions/workflows/validate.yml/badge.svg)](https://github.com/mohmad-dev/arabic-dev-wall/actions/workflows/validate.yml)
![Developers](https://img.shields.io/badge/developers-join_the_wall-brightgreen)

**🌐 Live wall:** https://mohmad-dev.github.io/arabic-dev-wall/

---

## Why? ليه؟

- **Your first open-source PR** — perfect for beginners, students, and Hacktoberfest. أول مساهمة ليك في الأوبن سورس.
- **Be discoverable** — companies and collaborators browse the wall by country and stack. الشركات بتدور هنا.
- **No conflicts, ever** — you only add *your own* file `developers/<your-github-username>.json`. محدش بيعدل ملف حد.
- **Auto-checked** — CI validates your file in seconds. لو في غلطة هيقولك تصلح ايه بالظبط.

## Add yourself in 3 minutes — ضيف نفسك في 3 دقايق

1. **Fork** this repo (button top-right).
2. Create a new file: `developers/<your-github-username>.json`
   (e.g. `developers/mohmad-dev.json`) with this content:

```json
{
  "name": "Mohamed Ahmed",
  "country": "Egypt",
  "stack": ["Laravel", "Node.js", "TypeScript", "Next.js"],
  "github": "mohmad-dev",
  "portfolio": "https://portfolio-mohamed-marei-d284.vercel.app/",
  "tagline": "Backend & SaaS engineer building ERP/CRM systems"
}
```

3. Open a **Pull Request**. That's it — CI checks your file, and once merged your card appears on the wall automatically. 🎉

> من الموبايل؟ ينفع! افتح GitHub من المتصفح، اعمل Fork، وبعدين Add file ← Create new file واكتب المسار والبيانات.

## Fields — الحقول

| Field | Required | Description |
|---|---|---|
| `name` | ✅ | Your display name |
| `country` | ✅ | Your country (e.g. Egypt, Saudi Arabia, Morocco) |
| `stack` | ✅ | 1–8 technologies you work with |
| `github` | ✅ | Your GitHub username — **must match the file name** |
| `portfolio` | optional | Portfolio / website URL (https) |
| `tagline` | optional | One short line about you (max 120 chars) |
| `lookingForWork` | optional | `true` shows a green "Open to work" badge |
| `twitter` / `linkedin` | optional | Usernames only, no URLs |

## Rules — القواعد

- Cards are for **Arab developers**, wherever in the world you live. Everyone, from any country, is welcome to help improve the wall itself (design, filters, translations).
- One file per person, named exactly after your GitHub username.
- Only edit your own file.
- Real people only — no fake profiles, no ads.
- Keep it friendly. See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Run locally

```bash
node scripts/validate.mjs     # validate all profiles
node scripts/build-wall.mjs   # generate site/data.json for the wall page
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). In maintenance mode, wall changes are limited to reliability, accessibility, validation, and essential fixes.

## License

MIT — see [LICENSE](LICENSE).
