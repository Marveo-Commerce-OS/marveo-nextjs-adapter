import type { NextApiRequest, NextApiResponse } from 'next';
import { createMarveoHealthHandler } from 'marveo-nextjs-adapter';
import { marveoConfig } from '../../marveo.config';

const handler = createMarveoHealthHandler(marveoConfig);

export default async function route(req: NextApiRequest, res: NextApiResponse) {
  const request = new Request(`http://local${req.url || '/'}`, {
    method: req.method,
    headers: req.headers as HeadersInit,
  });

  const response = await handler(request);
  const data = await response.text();

  res.status(response.status).setHeader('content-type', 'application/json').send(data);
}
