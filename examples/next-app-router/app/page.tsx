import { getMarveoContent } from 'marveo-nextjs-adapter';
import { manifest } from '../manifest';
import { marveoConfig } from '../marveo.config';

export default async function HomePage() {
  const content = await getMarveoContent('home', manifest, marveoConfig);
  const headline =
    (content.sections.hero?.headline as string | undefined) ||
    'Operate Smarter. Scale Faster.';

  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: '4rem 1rem' }}>
      <h1>{headline}</h1>
      <p>This page stays visually the same while content is managed through MarveoOS.</p>
    </main>
  );
}
