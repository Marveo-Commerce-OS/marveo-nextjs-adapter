import { createMarveoHealthHandler } from 'marveo-nextjs-adapter';
import { marveoConfig } from '../../../../marveo.config';

const handler = createMarveoHealthHandler(marveoConfig);

export async function GET(req: Request) {
  return handler(req);
}
