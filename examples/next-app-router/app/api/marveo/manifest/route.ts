import { createMarveoManifestHandler } from 'marveo-nextjs-adapter';
import { manifest } from '../../../../manifest';
import { marveoConfig } from '../../../../marveo.config';

const handler = createMarveoManifestHandler(manifest, marveoConfig);

export async function GET(req: Request) {
  return handler(req);
}
