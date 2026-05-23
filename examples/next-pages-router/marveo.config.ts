import type { MarveoAdapterConfig } from 'marveo-nextjs-adapter';

export const marveoConfig: MarveoAdapterConfig = {
  siteId: process.env.MARVEO_SITE_ID || 'site_pages_router',
  workspaceId: process.env.MARVEO_WORKSPACE_ID || 'ws_pages_router',
  marveoApiUrl: process.env.MARVEO_API_URL || 'https://api.getmarveo.com',
  adapterSecret: process.env.MARVEO_ADAPTER_SECRET || '',
  environment: 'development',
  fallbackMode: 'safe',
  revalidationSecret: process.env.MARVEO_REVALIDATION_SECRET || '',
};
