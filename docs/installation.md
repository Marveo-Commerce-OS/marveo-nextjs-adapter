# Installation

## What This Adapter Is

This adapter connects a Marveo-ready Next.js website to MarveoOS so content, forms, and operational events can be managed centrally.

## What This Adapter Is Not

- Not a website builder
- Not a visual editor
- Not automatic JSX rewriting
- Not a frontend replacement

## Install

```bash
npm install marveo-nextjs-adapter
```

or

```bash
npm install @marveo/nextjs-adapter
```

## Basic Setup

1. Create a Marveo config object.
2. Define your content manifest.
3. Expose `/api/marveo/manifest`.
4. Expose `/api/marveo/revalidate`.
5. Use `getMarveoContent` helpers in server-rendered pages.
6. Send forms with `submitMarveoForm`.

## Minimal Example

```ts
import { createMarveoAdapter, createContentManifest } from 'marveo-nextjs-adapter';

const config = {
  siteId: 'site_marketing_001',
  workspaceId: 'ws_abc123',
  marveoApiUrl: 'https://api.getmarveo.com',
  adapterSecret: process.env.MARVEO_ADAPTER_SECRET || '',
  environment: 'production',
  fallbackMode: 'safe',
  revalidationSecret: process.env.MARVEO_REVALIDATION_SECRET || '',
};

const manifest = createContentManifest({
  siteId: config.siteId,
  workspaceId: config.workspaceId,
  pages: [],
});

export const marveo = createMarveoAdapter(config, manifest);
```
