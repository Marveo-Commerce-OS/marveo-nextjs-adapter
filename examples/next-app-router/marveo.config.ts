import type { MarveoAdapterConfig } from 'marveo-nextjs-adapter';

export const marveoConfig: MarveoAdapterConfig = {
  siteId: process.env.MARVEO_SITE_ID || 'site_demo_next',
  workspaceId: process.env.MARVEO_WORKSPACE_ID || 'ws_demo_next',
  marveoApiUrl: process.env.MARVEO_API_URL || 'https://api.getmarveo.com',
  adapterSecret: process.env.MARVEO_ADAPTER_SECRET || '',
  environment: (process.env.MARVEO_ENVIRONMENT as 'development' | 'staging' | 'production') || 'development',
  fallbackMode: 'safe',
  revalidationSecret: process.env.MARVEO_REVALIDATION_SECRET || '',
  manifestAccess: 'protected',
};
