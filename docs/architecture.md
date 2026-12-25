# Architecture

Next.js (pages router) + TypeScript + Tailwind. Each topic is a page under
`pages/topics/`; shared visualisations live in `components/`
(`RISCVPipeline`, `PipelineStages`, `MemoryHierarchy`, `InstructionFormat`)
built on visx/d3/reactflow/mermaid. `components/layout/Layout.tsx` provides
navigation, breadcrumbs, reading progress and theme switching
(`next-themes`). `next-pwa` generates the service worker into `public/` at
build time (disabled in development). There is no backend or database;
`pages/api/` is intentionally empty of stateful routes.
