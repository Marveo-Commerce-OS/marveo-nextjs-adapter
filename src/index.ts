import type { MarveoAdapter, MarveoAdapterConfig, MarveoContentManifest } from './types';
import {
  createMarveoHealthHandler,
  createMarveoManifestHandler,
  createMarveoRevalidateHandler,
  getMarveoContent,
  getMarveoField,
  getMarveoImage,
} from './server';
import { submitMarveoForm } from './client';
import type { MarveoPageContent } from './types';

export * from './types';
export * from './utils';
export * from './server';
export * from './client';

export function createMarveoAdapter(
  config: MarveoAdapterConfig,
  manifest: MarveoContentManifest,
): MarveoAdapter & {
  getMarveoContent: (pageKey: string) => Promise<MarveoPageContent>;
  getMarveoField: <T = unknown>(pageKey: string, sectionKey: string, fieldKey: string) => Promise<T | null>;
  getMarveoImage: (pageKey: string, sectionKey: string, fieldKey: string) => Promise<{ src: string; alt?: string } | null>;
  submitMarveoForm: typeof submitMarveoForm;
  createMarveoManifestHandler: () => ReturnType<typeof createMarveoManifestHandler>;
  createMarveoRevalidateHandler: typeof createMarveoRevalidateHandler;
  createMarveoHealthHandler: () => ReturnType<typeof createMarveoHealthHandler>;
} {
  return {
    config,
    manifest,
    getMarveoContent: async (pageKey: string) => getMarveoContent(pageKey, manifest, config),
    getMarveoField: async <T = unknown>(pageKey: string, sectionKey: string, fieldKey: string) =>
      getMarveoField<T>(pageKey, sectionKey, fieldKey, manifest, config),
    getMarveoImage: async (pageKey: string, sectionKey: string, fieldKey: string) =>
      getMarveoImage(pageKey, sectionKey, fieldKey, manifest, config),
    submitMarveoForm,
    createMarveoManifestHandler: () => createMarveoManifestHandler(manifest, config),
    createMarveoRevalidateHandler,
    createMarveoHealthHandler: () => createMarveoHealthHandler(config),
  };
}
