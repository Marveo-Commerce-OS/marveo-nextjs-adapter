import type { NextApiRequest, NextApiResponse } from 'next';
import { createMarveoRevalidateHandler } from 'marveo-nextjs-adapter';
import { marveoConfig } from '../../marveo.config';

const handler = createMarveoRevalidateHandler(marveoConfig, {
  revalidatePath: async () => {
    // In Pages Router, wire this to res.revalidate in a custom wrapper if needed.
  },
});

export default async function route(req: NextApiRequest, res: NextApiResponse) {
  const request = new Request(`http://local${req.url || '/'}`, {
    method: req.method,
    headers: req.headers as HeadersInit,
    body: req.method === 'POST' ? JSON.stringify(req.body || {}) : undefined,
  });

  const response = await handler(request);
  const data = await response.text();

  res.status(response.status).setHeader('content-type', 'application/json').send(data);
}
