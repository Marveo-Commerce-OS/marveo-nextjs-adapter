import {
  createContentManifest,
  defineField,
  defineForm,
  definePage,
  defineSection,
} from 'marveo-nextjs-adapter';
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
          label: 'Hero Section',
          fields: [
            defineField({
              key: 'headline',
              type: 'text',
              label: 'Headline',
              defaultValue: 'Operate Smarter. Scale Faster.',
            }),
            defineField({
              key: 'subcopy',
              type: 'richText',
              label: 'Subcopy',
              defaultValue: 'Marveo-ready integration without redesigning your website.',
            }),
          ],
        }),
      ],
    }),
  ],
  forms: [
    defineForm({ key: 'contact_form', kind: 'contact', route: '/contact', label: 'Contact Form' }),
  ],
});
