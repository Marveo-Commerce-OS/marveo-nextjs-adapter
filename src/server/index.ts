import type {
  CreateRevalidateHandlerOptions,
  MarveoAdapterConfig,
  MarveoContentManifest,
  MarveoPageContent,
  RevalidateRequestBody,
} from '../types';
import { buildDefaultPageContent } from '../utils';

function normalizeUrl(value: string): string {
  return value.replace(/\/$/, '');
}

function readSecretFromRequest(req: Request): string {
  const headerSecret = req.headers.get('x-marveo-secret');
  return (headerSecret ?? '').trim();
}

function json(status: number, payload: unknown): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

function getContentEndpoint(config: MarveoAdapterConfig): string {
  const base = normalizeUrl(config.marveoApiUrl);
  const path = config.contentEndpointPath ?? '/api/adapter/content';
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

function getHealthEndpoint(config: MarveoAdapterConfig): string {
  const base = normalizeUrl(config.marveoApiUrl);
  const path = config.healthEndpointPath ?? '/api/adapter/health';
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export async function getMarveoContent(
  pageKey: string,
  manifest: MarveoContentManifest,
  config: MarveoAdapterConfig,
): Promise<MarveoPageContent> {
  const defaultSections = buildDefaultPageContent(manifest, pageKey);

  try {
    const endpoint = new URL(getContentEndpoint(config));
    endpoint.searchParams.set('siteId', config.siteId);
    endpoint.searchParams.set('workspaceId', config.workspaceId);
    endpoint.searchParams.set('pageKey', pageKey);

    const response = await fetch(endpoint.toString(), {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      if (config.fallbackMode === 'strict') {
        throw new Error(`MarveoOS content fetch failed with status ${response.status}`);
      }

      return {
        pageKey,
        sections: defaultSections,
      };
    }

    const data = (await response.json()) as Partial<MarveoPageContent>;

    return {
      pageKey,
      sections: data.sections ?? defaultSections,
      updatedAt: data.updatedAt,
      publishedAt: data.publishedAt,
    };
  } catch {
    if (config.fallbackMode === 'strict') {
      throw new Error(`Unable to fetch Marveo content for page ${pageKey}`);
    }

    return {
      pageKey,
      sections: defaultSections,
    };
  }
}

export async function getMarveoField<T = unknown>(
  pageKey: string,
  sectionKey: string,
  fieldKey: string,
  manifest: MarveoContentManifest,
  config: MarveoAdapterConfig,
): Promise<T | null> {
  const content = await getMarveoContent(pageKey, manifest, config);
  const value = content.sections[sectionKey]?.[fieldKey] as T | undefined;
  return value ?? null;
}

export async function getMarveoImage(
  pageKey: string,
  sectionKey: string,
  fieldKey: string,
  manifest: MarveoContentManifest,
  config: MarveoAdapterConfig,
): Promise<{ src: string; alt?: string } | null> {
  const value = await getMarveoField<unknown>(pageKey, sectionKey, fieldKey, manifest, config);

  if (!value) return null;

  if (typeof value === 'string') {
    return { src: value };
  }

  if (typeof value === 'object' && value !== null) {
    const record = value as Record<string, unknown>;
    const src = typeof record.src === 'string' ? record.src : '';
    if (!src) return null;
    const alt = typeof record.alt === 'string' ? record.alt : undefined;
    return { src, alt };
  }

  return null;
}

export function createMarveoManifestHandler(
  manifest: MarveoContentManifest,
  config: MarveoAdapterConfig,
): (req: Request) => Promise<Response> {
  return async (req: Request) => {
    if (req.method !== 'GET') {
      return json(405, { error: 'Method not allowed' });
    }

    const protectedManifest = (config.manifestAccess ?? 'public') === 'protected';

    if (protectedManifest) {
      const secret = readSecretFromRequest(req);
      if (!secret || secret !== config.adapterSecret) {
        return json(401, { error: 'Unauthorized' });
      }
    }

    return json(200, {
      siteId: manifest.siteId,
      workspaceId: manifest.workspaceId,
      routes: manifest.routes,
      pages: manifest.pages,
      sections: manifest.pages.flatMap((page) => page.sections),
      fields: manifest.pages.flatMap((page) => page.sections.flatMap((section) => section.fields)),
      forms: manifest.forms,
      capabilities: manifest.capabilities,
      generatedAt: manifest.generatedAt,
    });
  };
}

export function createMarveoRevalidateHandler(
  config: MarveoAdapterConfig,
  options: CreateRevalidateHandlerOptions,
): (req: Request) => Promise<Response> {
  return async (req: Request) => {
    if (req.method !== 'POST') {
      return json(405, { error: 'Method not allowed' });
    }

    const requestSecret = readSecretFromRequest(req);
    let body: RevalidateRequestBody = {};

    try {
      body = (await req.json()) as RevalidateRequestBody;
    } catch {
      body = {};
    }

    const effectiveSecret = requestSecret || (body.secret ?? '');
    if (!effectiveSecret || effectiveSecret !== config.revalidationSecret) {
      return json(401, { error: 'Invalid revalidation secret' });
    }

    const paths = Array.isArray(body.paths) ? body.paths.filter(Boolean) : [];
    const tags = Array.isArray(body.tags) ? body.tags.filter(Boolean) : [];

    for (const path of paths) {
      if (options.revalidatePath) {
        await options.revalidatePath(path);
      }
    }

    for (const tag of tags) {
      if (options.revalidateTag) {
        await options.revalidateTag(tag);
      }
    }

    return json(200, {
      ok: true,
      revalidated: {
        paths,
        tags,
      },
    });
  };
}

export function createMarveoHealthHandler(
  config: MarveoAdapterConfig,
): (_req: Request) => Promise<Response> {
  return async (_req: Request) => {
    let connected = false;

    try {
      const healthUrl = new URL(getHealthEndpoint(config));
      healthUrl.searchParams.set('siteId', config.siteId);
      healthUrl.searchParams.set('workspaceId', config.workspaceId);

      const response = await fetch(healthUrl.toString(), {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'x-marveo-secret': config.adapterSecret,
        },
        cache: 'no-store',
      });

      connected = response.ok;
    } catch {
      connected = false;
    }

    return json(200, {
      connected,
      siteId: config.siteId,
      workspaceId: config.workspaceId,
      environment: config.environment,
      adapterVersion: '0.1.0',
    });
  };
}
