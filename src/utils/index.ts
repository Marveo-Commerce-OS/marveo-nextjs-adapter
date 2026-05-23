import type {
  ManifestCapabilities,
  MarveoContentManifest,
  MarveoFieldDefinition,
  MarveoFormDefinition,
  MarveoPageDefinition,
  MarveoSectionDefinition,
} from '../types';

export function defineField<T = unknown>(field: MarveoFieldDefinition<T>): MarveoFieldDefinition<T> {
  return {
    editable: true,
    required: false,
    ...field,
  };
}

export function defineSection(section: MarveoSectionDefinition): MarveoSectionDefinition {
  return section;
}

export function definePage(page: MarveoPageDefinition): MarveoPageDefinition {
  return page;
}

export function defineForm(form: MarveoFormDefinition): MarveoFormDefinition {
  return form;
}

function normalizeCapabilities(capabilities?: Partial<ManifestCapabilities>): ManifestCapabilities {
  return {
    content: true,
    forms: true,
    enquiries: true,
    operationalEvents: true,
    revalidation: true,
    mediaReferences: true,
    seo: true,
    ...capabilities,
  };
}

export function createContentManifest(input: {
  siteId: string;
  workspaceId: string;
  pages: MarveoPageDefinition[];
  forms?: MarveoFormDefinition[];
  capabilities?: Partial<ManifestCapabilities>;
}): MarveoContentManifest {
  const routes = input.pages.map((page) => page.route);

  return {
    siteId: input.siteId,
    workspaceId: input.workspaceId,
    pages: input.pages,
    forms: input.forms ?? [],
    routes,
    capabilities: normalizeCapabilities(input.capabilities),
    generatedAt: new Date().toISOString(),
  };
}

export function getManifestPage(manifest: MarveoContentManifest, pageKey: string): MarveoPageDefinition {
  const page = manifest.pages.find((item) => item.key === pageKey);
  if (!page) {
    throw new Error(`Page not found in manifest: ${pageKey}`);
  }

  return page;
}

export function buildDefaultPageContent(
  manifest: MarveoContentManifest,
  pageKey: string,
): Record<string, Record<string, unknown>> {
  const page = getManifestPage(manifest, pageKey);
  const sectionMap: Record<string, Record<string, unknown>> = {};

  for (const section of page.sections) {
    const fields: Record<string, unknown> = {};

    for (const field of section.fields) {
      fields[field.key] = field.defaultValue ?? null;
    }

    sectionMap[section.key] = fields;
  }

  return sectionMap;
}
