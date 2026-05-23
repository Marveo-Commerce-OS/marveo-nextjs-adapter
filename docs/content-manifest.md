# Content Manifest

The content manifest is the discovery contract MarveoOS reads from your website.

## Discovery Scope

- routes and pages
- sections
- editable fields
- SEO fields
- forms
- capabilities

## Field Types

- text
- richText
- image
- link
- button
- list
- object
- seo
- boolean
- number

## Example

```ts
import {
  createContentManifest,
  defineField,
  definePage,
  defineSection,
} from 'marveo-nextjs-adapter';

export const manifest = createContentManifest({
  siteId: 'site_marketing_001',
  workspaceId: 'ws_abc123',
  pages: [
    definePage({
      key: 'home',
      route: '/',
      sections: [
        defineSection({
          key: 'hero',
          label: 'Hero Section',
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
```

## Recommendation

Start with critical business content only, then expand manifest coverage in iterations.
