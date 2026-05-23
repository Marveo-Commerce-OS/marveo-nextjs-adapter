import { submitMarveoForm } from 'marveo-nextjs-adapter';
import { marveoConfig } from '../../../../marveo.config';

export async function POST(req: Request) {
  const body = (await req.json()) as {
    name?: string;
    email?: string;
    phone?: string;
    company?: string;
    message?: string;
  };

  const result = await submitMarveoForm(
    {
      formKey: 'contact_form',
      sourcePage: '/contact',
      name: body.name,
      email: body.email,
      phone: body.phone,
      company: body.company,
      message: body.message,
    },
    marveoConfig,
  );

  return new Response(JSON.stringify(result), {
    status: result.ok ? 200 : 502,
    headers: { 'Content-Type': 'application/json' },
  });
}
