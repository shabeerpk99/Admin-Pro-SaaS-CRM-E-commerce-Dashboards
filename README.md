# Aether Admin Dashboard

Modern SaaS admin dashboard template built with React, Vite, Tailwind CSS v4, and Recharts.

## What Is Included
- 3 dashboard variants: SaaS, CRM, E-commerce
- 24 routed pages (dashboards, auth, workspace, business, forms, support)
- Responsive sidebar and navbar (mobile, tablet, desktop)
- Light/dark mode + theme customizer (accent and radius)
- Charts (area, bar, line, pie), advanced table, and validated forms

## Tech Stack
- React 19
- Vite 8
- Tailwind CSS 4
- React Router DOM 7
- Recharts 3
- React Hook Form + Zod

## Quick Start
```bash
npm install
npm run dev
```

## Build Commands
```bash
npm run lint
npm run build
npm run preview
```

## Main Routes
- `/` SaaS Dashboard
- `/dashboard/crm` CRM Dashboard
- `/dashboard/ecommerce` E-commerce Dashboard

## Folder Structure
```text
src/
  components/
  layouts/
  pages/
    dashboards/
    auth/
    workspace/
    business/
    settings/
    forms/
    support/
  utils/
```

## ThemeForest Files
Included docs:
- docs/BUYER_ONBOARDING.md
- docs/DEPLOYMENT.md
- docs/FAQ.md

Commercial files:
- CHANGELOG.md
- SUPPORT.md
- ROADMAP.md
- LICENSE.md

## Packaging Notes
- Include: `src`, `public`, `docs`, `package.json`, `package-lock.json`, config files, and commercial docs
- Exclude: `node_modules`, `dist`
