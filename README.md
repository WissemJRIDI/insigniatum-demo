# Insigniatum

Interactive computer-architecture learning PWA — RISC-V, pipelines and the memory hierarchy, visualised.

[![CI](https://github.com/WissemJRIDI/insigniatum-demo/actions/workflows/ci.yml/badge.svg)](https://github.com/WissemJRIDI/insigniatum-demo/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org)

[Quick start](#quick-start) · [Topics](#topics) · [Architecture](docs/architecture.md) · [Report a bug](https://github.com/WissemJRIDI/insigniatum-demo/issues)

![Real capture: Insigniatum topic tour with RISC-V pipeline, memory and instruction-format diagrams](docs/assets/demo.gif)

*Real screen capture of the running app (headless Chromium) — home, topic overview, RISC-V tabs (pipeline / memory hierarchy / instruction formats), processor, memory and microcontroller topics. [MP4 version](docs/assets/demo.mp4).*

## Highlights

- **Seven topic areas** — fundamentals, RISC-V, processor architecture, memory systems, peripherals, microcontrollers, parallel processing.
- **Interactive visualisations** — pipeline stages, instruction formats and memory-hierarchy diagrams as React components, not static slides.
- **Installable PWA** — offline-capable via a service worker, manifest icons for Android/iOS/Windows.
- **Dark/light mode**, breadcrumb navigation, reading-progress and table-of-contents helpers.

## Quick start

```bash
git clone https://github.com/WissemJRIDI/insigniatum-demo.git
cd insigniatum-demo
npm ci
npm run dev        # http://localhost:3000
```

Production: `npm run build && npm start`. No environment variables, no backend, no accounts.

## Topics

| Route | Covers |
|---|---|
| `/topics/grundlagen` | Fundamentals of computer architecture |
| `/topics/riscv` | RISC-V ISA, instruction formats |
| `/topics/prozessorarchitektur` | Processor architecture, pipelining |
| `/topics/speichersysteme` | Cache hierarchy, paging, TLB |
| `/topics/peripherie` | Peripherals and buses |
| `/topics/mikrocontroller` | Microcontrollers |
| `/topics/parallelverarbeitung` | Parallel processing |

Content is in German, matching the course material it was written alongside.

## How it works

```mermaid
flowchart LR
  P[Topic pages] --> C[Visualisation components]
  C --> V[visx / d3 / reactflow]
  P --> L[Layout + navigation]
  L --> T[next-themes dark/light]
  P --> SW[Service worker PWA]
```

See [docs/architecture.md](docs/architecture.md).

## Limitations

- Static educational content — no quizzes with scoring, no accounts, no progress sync.
- Content is German-only; the UI chrome is partly English.
- Written as a personal study aid; not affiliated with or endorsed by any university.
- `next-pwa` service worker is generated at build time; first load must be online.

## Status

| Area | State |
|---|---|
| Topic pages + visualisations | Supported |
| PWA install/offline | Supported |
| Dark/light mode | Supported |
| Exercises with scoring | Planned |
| English content | Planned |

## Contributing

Issues and PRs welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE). Icons/diagrams in `public/` are original geometric artwork generated for this project; see [docs/assets-licences.md](docs/assets-licences.md).
