import type {
  MarveoAdapterConfig,
  MarveoFormSubmissionPayload,
  MarveoFormSubmissionResult,
} from '../types';

function buildFormEndpoint(config: MarveoAdapterConfig): string {
  const base = config.marveoApiUrl.replace(/\/$/, '');
  const path = config.formEndpointPath ?? '/api/adapter/forms/submit';
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export async function submitMarveoForm(
  payload: MarveoFormSubmissionPayload,
  config: MarveoAdapterConfig,
): Promise<MarveoFormSubmissionResult> {
  const endpoint = buildFormEndpoint(config);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        siteId: config.siteId,
        workspaceId: config.workspaceId,
        ...payload,
      }),
    });

    const body = (await response.json().catch(() => ({}))) as {
      submissionId?: string;
      error?: string;
    };

    return {
      ok: response.ok,
      status: response.status,
      submissionId: body.submissionId,
      error: body.error,
    };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      error: error instanceof Error ? error.message : 'Failed to submit form',
    };
  }
}
