# Forms And Enquiries

Use `submitMarveoForm` to forward website form submissions into MarveoOS.

## Supported Use Cases

- contact form
- demo request
- consultation request
- pricing enquiry
- newsletter signup

## Payload

- formKey
- sourcePage
- name
- email
- phone
- company
- message
- metadata
- utm fields

## Example

```ts
import { submitMarveoForm } from 'marveo-nextjs-adapter';

await submitMarveoForm(
  {
    formKey: 'contact_form',
    sourcePage: '/contact',
    name: 'Alex Doe',
    email: 'alex@example.com',
    message: 'Need pricing details',
    utm: { source: 'google', campaign: 'q3-launch' },
  },
  marveoConfig,
);
```

## Operational Note

For sensitive websites, submit forms through your own backend route and add spam/rate controls before forwarding to MarveoOS.
