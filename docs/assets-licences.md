# Asset licences

| Asset | Source | Licence |
|---|---|---|
| `public/icons/*`, `public/android/*`, `public/ios/*`, `public/windows11/*`, `favicon.ico` | Generated from the project's own geometric `icon.svg` (simple rectangles) via `scripts/generate-icons.js` | MIT (this repo) |
| `public/images/*.svg` | Hand-authored diagrams for this project | MIT (this repo) |
| Fonts | System font stack only (Arial/Helvetica) — no webfont files shipped | n/a |
| Dependencies | See `package-lock.json`; all permissive (MIT/ISC/Apache-2.0/BSD) | respective |

Removed before public release: default Next.js/Vercel scaffold SVGs and
generated service-worker files (regenerated at build).
