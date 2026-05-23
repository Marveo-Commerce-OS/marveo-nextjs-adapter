export type MarveoEnvironment = 'development' | 'staging' | 'production';

export type FallbackMode = 'strict' | 'safe';

export type FieldType =
  | 'text'
  | 'richText'
  | 'image'
  | 'link'
  | 'button'
  | 'list'
  | 'object'
  | 'seo'
  | 'boolean'
  | 'number';

export type FormKind =
  | 'contact'
  | 'demoRequest'
  | 'consultationRequest'
  | 'pricingEnquiry'
  | 'newsletterSignup'
  | 'custom';

export interface MarveoAdapterConfig {
  siteId: string;
  workspaceId: string;
  marveoApiUrl: string;
  adapterSecret: string;
  environment: MarveoEnvironment;
  fallbackMode: FallbackMode;
  revalidationSecret: string;
  manifestAccess?: 'public' | 'protected';
  formEndpointPath?: string;
  contentEndpointPath?: string;
  healthEndpointPath?: string;
}

export interface FieldValidationRule {
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: string;
  url?: boolean;
}

export interface MediaMetadata {
  alt?: string;
  width?: number;
  height?: number;
  format?: string;
  focalPoint?: { x: number; y: number };
}

export interface MarveoFieldDefinition<T = unknown> {
  key: string;
  type: FieldType;
  label: string;
  defaultValue?: T;
  editable?: boolean;
  required?: boolean;
  group?: string;
  validation?: FieldValidationRule;
  media?: MediaMetadata;
}

export interface MarveoSectionDefinition {
  key: string;
  label: string;
  fields: MarveoFieldDefinition[];
}

export interface MarveoPageDefinition {
  key: string;
  route: string;
  label?: string;
  sections: MarveoSectionDefinition[];
}

export interface MarveoFormDefinition {
  key: string;
  kind: FormKind;
  route?: string;
  label?: string;
  submissionEventKey?: string;
}

export interface ManifestCapabilities {
  content: boolean;
  forms: boolean;
  enquiries: boolean;
  operationalEvents: boolean;
  revalidation: boolean;
  mediaReferences: boolean;
  seo: boolean;
}

export interface MarveoContentManifest {
  siteId: string;
  workspaceId: string;
  routes: string[];
  pages: MarveoPageDefinition[];
  forms: MarveoFormDefinition[];
  capabilities: ManifestCapabilities;
  generatedAt: string;
}

export interface MarveoPageContent {
  pageKey: string;
  sections: Record<string, Record<string, unknown>>;
  updatedAt?: string;
  publishedAt?: string;
}

export interface MarveoFormSubmissionPayload {
  formKey: string;
  sourcePage: string;
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  message?: string;
  metadata?: Record<string, unknown>;
  utm?: {
    source?: string;
    medium?: string;
    campaign?: string;
    term?: string;
    content?: string;
  };
}

export interface MarveoFormSubmissionResult {
  ok: boolean;
  status: number;
  submissionId?: string;
  error?: string;
}

export interface CreateRevalidateHandlerOptions {
  revalidatePath?: (path: string) => void | Promise<void>;
  revalidateTag?: (tag: string) => void | Promise<void>;
}

export interface RevalidateRequestBody {
  secret?: string;
  paths?: string[];
  tags?: string[];
}

export interface MarveoAdapter {
  config: MarveoAdapterConfig;
  manifest: MarveoContentManifest;
}
