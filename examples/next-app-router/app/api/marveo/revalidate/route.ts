import { revalidatePath, revalidateTag } from 'next/cache';
import { createMarveoRevalidateHandler } from 'marveo-nextjs-adapter';
import { marveoConfig } from '../../../../marveo.config';

const handler = createMarveoRevalidateHandler(marveoConfig, {
  revalidatePath,
  revalidateTag,
});

export async function POST(req: Request) {
  return handler(req);
}
