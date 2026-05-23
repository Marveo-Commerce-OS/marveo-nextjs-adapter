# Security

## Core Rules

- Adapter secret is required for write/revalidate operations.
- Adapter secret must never be exposed to client bundles.
- Manifest can be public or protected.
- Validate all incoming MarveoOS requests.

## Recommended Controls

- Store secrets in server environment variables only.
- Rotate adapter and revalidation secrets regularly.
- Add request logging for revalidation and form bridge operations.
- Apply rate limits on public form endpoints.
- Optionally enforce IP allowlists for MarveoOS callbacks.

## Secret Use

- `adapterSecret`: server-side operations and protected manifest access.
- `revalidationSecret`: publish/revalidation operations.

Do not embed either secret in browser-side code.
