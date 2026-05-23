# Marveo Marketing Integration

This adapter enables the Marveo marketing website to become a managed client workspace without redesigning the frontend.

## Suggested Managed Pages

- home
- pricing
- features
- contact
- demo-request

## Suggested Editable Sections

- header navigation
- homepage hero
- feature blocks
- pricing cards
- FAQs
- testimonials
- CTA sections
- footer
- SEO metadata

## Suggested Forms

- contact form
- request demo form
- pricing enquiry form

## Integration Flow

1. Define and expose manifest.
2. MarveoOS reads manifest and displays editable fields.
3. Editors publish updates in MarveoOS.
4. Next.js site fetches published content with fallback safety.
5. MarveoOS triggers revalidation endpoint.

## Limitations

The adapter does not automatically discover all JSX content. Teams must register pages/sections/forms to make them Marveo-manageable.
