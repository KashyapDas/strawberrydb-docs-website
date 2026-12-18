# StrawberryDB Documentation Website

Interactive static documentation site for **StrawberryDB** (`npm i strawberrydb`), built with **React**, **TypeScript**, **Vite**, **React Router DOM**, **Tailwind CSS**, and **GSAP + ScrollTrigger**.

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

## Building for Production (`dist/` folder)

```bash
npm run build
```

This runs TypeScript type-checking and compiles the static bundle into the `dist/` folder, ready to deploy to Cloudflare Pages, Cloudflare Workers, Netlify, or Vercel.

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
strawberrydb-docs/
├── public/
│   ├── strawberry.svg       # Strawberry logo favicon
│   └── _redirects           # SPA fallback for static hosts
├── src/
│   ├── components/
│   │   ├── common/          # StrawberryLogo, CodeBlock, Badge, OpenSourceBanner
│   │   ├── layout/          # Navbar, Footer, DocsLayout, DocsSidebar
│   │   ├── home/            # HeroSection, ProxyArchitecture, FeatureBento, QuickStartStrip
│   │   ├── docs/            # ApiMethodCard, ConnectorMethodCard, ParameterTable, CalloutBox
│   │   └── playground/      # OperationsExplorer, SchemaBuilder, ConnectorSimulator
│   ├── data/                # Verified links, PDF API reference data & playground templates
│   ├── hooks/               # GSAP ScrollTrigger reveal hook
│   ├── pages/               # Routed pages via react-router-dom
│   ├── types/               # TypeScript interfaces
│   ├── App.tsx              # Route definitions
│   ├── index.css            # Base styles & dot-grid effects
│   ├── main.tsx             # Entry point
│   └── vite-env.d.ts        # Vite TypeScript client types
├── dist/                    # Generated automatically by `npm run build`
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Links

- **npm Package:** https://www.npmjs.com/package/strawberrydb?activeTab=readme
- **GitHub Repository:** https://github.com/KashyapDas/StrawberryDB
- **GitHub Profile:** https://github.com/kashyapdas
- **LinkedIn (Collaborate / Contact):** https://www.linkedin.com/in/kashyap-jyoti-das-a36769290/

## What's Covered

1. Overview & Proxy Architecture
2. Connecting (`connectSandBox`)
3. Supported Data Types & `strawberryField` Properties
4. API Reference (all 6 Proxy methods)
5. Database Connectors (`mongoToPostgres` & `postgresToMongoose` pipe migrations + interactive simulator)
6. Quick Parameter Summary (all 9 methods)
