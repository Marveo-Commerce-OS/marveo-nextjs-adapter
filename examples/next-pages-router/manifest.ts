import { createContentManifest, defineField, definePage, defineSection } from 'marveo-nextjs-adapter';
import { marveoConfig } from './marveo.config';

export const manifest = createContentManifest({
  siteId: marveoConfig.siteId,
  workspaceId: marveoConfig.workspaceId,
  pages: [
    definePage({
      key: 'home',
      route: '/',
      sections: [
        defineSection({
          key: 'hero',
          label: 'Hero',
          fields: [defineField({ key: 'headline', type: 'text', label: 'Headline', defaultValue: 'Hello from Pages Router' })],
        }),
      ],
    }),
  ],
});
