# marveo-nextjs-adapter

Lightweight adapter bridge for connecting existing Next.js websites to MarveoOS.

## Product Intent

This package helps Marveo manage content, forms, enquiries, and operational publishing events for a Marveo-ready Next.js website without redesigning the frontend.

## What This Is

- Integration bridge between Next.js and MarveoOS
- Structured content manifest contract
- Safe content fetch with fallback mode
- Form submission bridge
- Revalidation + health handlers

## What This Is Not

- Not a website builder
- Not a visual editor
- Not automatic JSX rewriting
- Not a replacement frontend

## Install

```bash
npm install marveo-nextjs-adapter
```

## Quick Start

1. Create config.
2. Define manifest with pages, sections, fields, forms.
3. Expose manifest route.
4. Expose revalidation route.
5. Expose health route.
6. Fetch managed content with fallback helpers.
7. Forward forms to MarveoOS.

## Example

```ts
import {
  createMarveoAdapter,
  createContentManifest,
  defineField,
  definePage,
  defineSection,
} from 'marveo-nextjs-adapter';

const config = {
  siteId: 'site_001',
  workspaceId: 'ws_001',
  marveoApiUrl: 'https://api.getmarveo.com',
  adapterSecret: process.env.MARVEO_ADAPTER_SECRET || '',
  environment: 'production',
  fallbackMode: 'safe',
  revalidationSecret: process.env.MARVEO_REVALIDATION_SECRET || '',
};

const manifest = createContentManifest({
  siteId: config.siteId,
  workspaceId: config.workspaceId,
  pages: [
    definePage({
      key: 'home',
      route: '/',
      sections: [
        defineSection({
          key: 'hero',
          label: 'Hero',
          fields: [
            defineField({
              key: 'headline',
              type: 'text',
              label: 'Headline',
              defaultValue: 'Operate Smarter. Scale Faster.',
            }),
          ],
        }),
      ],
    }),
  ],
});

export const marveo = createMarveoAdapter(config, manifest);
```

## Exported MVP APIs

- `createMarveoAdapter`
- `definePage`, `defineSection`, `defineField`, `defineForm`
- `createContentManifest`
- `getMarveoContent`, `getMarveoField`, `getMarveoImage`
- `submitMarveoForm`
- `createMarveoManifestHandler`
- `createMarveoRevalidateHandler`
- `createMarveoHealthHandler`

## Docs

- docs/installation.md
- docs/content-manifest.md
- docs/forms-and-enquiries.md
- docs/revalidation.md
- docs/security.md
- docs/marveo-marketing-integration.md
- docs/publishing.md

## Examples

- examples/next-app-router
- examples/next-pages-router
- examples/marveo-marketing-manifest.ts

## Claim Boundary

Correct claim:

"Marveo can manage Marveo-ready Next.js websites through a lightweight adapter that exposes editable content and operational events."

Do not claim universal automatic editing for non-integrated hardcoded websites.
