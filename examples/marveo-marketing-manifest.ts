import {
  createContentManifest,
  defineField,
  defineForm,
  definePage,
  defineSection,
} from 'marveo-nextjs-adapter';

export const marveoMarketingManifest = createContentManifest({
  siteId: 'site_marveo_marketing',
  workspaceId: 'ws_marveo_marketing',
  pages: [
    definePage({
      key: 'home',
      route: '/',
      sections: [
        defineSection({
          key: 'header_navigation',
          label: 'Header Navigation',
          fields: [
            defineField({ key: 'items', type: 'list', label: 'Nav Items', defaultValue: [] }),
          ],
        }),
        defineSection({
          key: 'hero',
          label: 'Homepage Hero',
          fields: [
            defineField({ key: 'headline', type: 'text', label: 'Headline', defaultValue: 'Operate Smarter. Scale Faster.' }),
            defineField({ key: 'subheadline', type: 'richText', label: 'Subheadline', defaultValue: 'Connected infrastructure for modern commerce operations.' }),
            defineField({ key: 'primaryCta', type: 'button', label: 'Primary CTA' }),
          ],
        }),
        defineSection({
          key: 'testimonials',
          label: 'Testimonials',
          fields: [defineField({ key: 'cards', type: 'list', label: 'Testimonial Cards', defaultValue: [] })],
        }),
        defineSection({
          key: 'seo',
          label: 'SEO Metadata',
          fields: [defineField({ key: 'meta', type: 'seo', label: 'SEO Metadata' })],
        }),
      ],
    }),
    definePage({
      key: 'pricing',
      route: '/pricing',
      sections: [
        defineSection({
          key: 'pricing_cards',
          label: 'Pricing Cards',
          fields: [defineField({ key: 'plans', type: 'list', label: 'Plans', defaultValue: [] })],
        }),
        defineSection({
          key: 'pricing_faq',
          label: 'Pricing FAQs',
          fields: [defineField({ key: 'items', type: 'list', label: 'FAQ Items', defaultValue: [] })],
        }),
      ],
    }),
    definePage({
      key: 'features',
      route: '/features',
      sections: [
        defineSection({
          key: 'feature_blocks',
          label: 'Feature Blocks',
          fields: [defineField({ key: 'items', type: 'list', label: 'Feature Items', defaultValue: [] })],
        }),
      ],
    }),
    definePage({
      key: 'contact',
      route: '/contact',
      sections: [
        defineSection({
          key: 'contact_cta',
          label: 'Contact CTA',
          fields: [defineField({ key: 'headline', type: 'text', label: 'Headline', defaultValue: 'Talk to our team' })],
        }),
      ],
    }),
    definePage({
      key: 'demo_request',
      route: '/demo-request',
      sections: [
        defineSection({
          key: 'demo_form_intro',
          label: 'Demo Form Intro',
          fields: [defineField({ key: 'copy', type: 'richText', label: 'Copy' })],
        }),
      ],
    }),
  ],
  forms: [
    defineForm({ key: 'contact_form', kind: 'contact', route: '/contact', label: 'Contact Form' }),
    defineForm({ key: 'request_demo_form', kind: 'demoRequest', route: '/demo-request', label: 'Request Demo Form' }),
    defineForm({ key: 'pricing_enquiry_form', kind: 'pricingEnquiry', route: '/pricing', label: 'Pricing Enquiry Form' }),
  ],
});
