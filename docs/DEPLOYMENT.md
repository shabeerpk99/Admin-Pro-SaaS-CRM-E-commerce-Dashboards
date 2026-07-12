# Deployment Guide

## Build
1. npm install
2. npm run build

Output is generated in dist/.

## Local Production Preview
1. npm run preview
2. Open local preview URL shown in terminal.

## Netlify
- Build command: npm run build
- Publish directory: dist
- Redirect all routes to /index.html for SPA routing.

## Vercel
- Build command: npm run build
- Output directory: dist
- Configure rewrites to serve /index.html for unmatched routes.

## Traditional Hosting
- Upload dist contents to web root.
- Configure server fallback rules:
  - Apache: rewrite unknown paths to /index.html
  - Nginx: try_files $uri /index.html

## Post-Deploy Checklist
- Verify all routes load via direct URL refresh.
- Verify dark mode and customizer persistence.
- Verify chart pages and auth forms render correctly.
