# Qyntrax Tech LTD — Onuoha Emmanuel Portfolio Package

This package gathers the supplied portfolio materials into one archive without mixing or overwriting the source and deployment files.

## Contents

- `source-project/` — complete editable React + TypeScript + Vite project, including its existing `src/`, `public/`, configuration, dependencies manifest, and included build output.
- `ready-to-upload-build/` — separately preserved production-build files from the supplied ready-to-upload archive. Upload the *contents* of this folder to a static host if deploying that prebuilt version.
- `personal-reference/` — the supplied CV PDF.

## Recommended deployment

For ongoing development, connect the repository containing the source project to your host and use:

- Build command: `npm ci && npm run build`
- Publish directory: `dist`

Run `npm run build` locally first to confirm the production build. Do not commit secrets or private API keys.

## Branding and third-party notices

Qyntrax Tech LTD is the requested portfolio/development brand. Keep third-party library licences and required notices from dependencies. This package does not assert transfer of copyright in third-party components.
