# Revalidation

MarveoOS can request route or tag revalidation after content publish.

## Endpoint

`POST /api/marveo/revalidate`

## Security

Provide revalidation secret using:

- header: `x-marveo-secret`
- or body: `secret`

## Body

```json
{
  "secret": "...",
  "paths": ["/", "/pricing"],
  "tags": ["home", "pricing"]
}
```

## App Router Example

```ts
import { revalidatePath, revalidateTag } from 'next/cache';
import { createMarveoRevalidateHandler } from 'marveo-nextjs-adapter';

const handler = createMarveoRevalidateHandler(config, { revalidatePath, revalidateTag });

export async function POST(req: Request) {
  return handler(req);
}
```
