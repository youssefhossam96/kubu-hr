# KUBU HR

Private source repository for the KUBU HR application.

## Application files

- `public/index.html` — application shell and Supabase JS loader
- `public/app.js` — employee and manager application logic
- `public/logo.jpg` — KUBU brand logo
- `public/icon.png` — app icon
- `public/manifest.webmanifest` — installable web app manifest
- `wrangler.jsonc` — Cloudflare Workers static-assets configuration

## Cloudflare deployment

This repository is connected to the existing Cloudflare Worker `kubustaff`.

- Production branch: `main`
- Root directory: `/`
- Build command: leave empty
- Deploy command: `npx wrangler deploy`
- Assets directory: `./public`

Cloudflare should deploy commits pushed to `main`. Do not rename the Worker or change the Supabase project configuration without checking the existing production setup.

## Database migration

The Supabase schema migration has already been applied to the project. The workbook import is intentionally separate and must not be run until the updated application has been deployed and login/payroll have been tested. Keep the migration package and its reconciliation steps as the source of truth for importing workbook data.

## Safety

Never commit Supabase service-role keys, employee passwords, or private payroll exports to this repository. The browser app uses the Supabase publishable key only.
