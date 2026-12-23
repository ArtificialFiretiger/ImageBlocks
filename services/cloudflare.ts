import {
  CLOUDFLARE_IMAGE_MODELS,
  type CloudflareImageModel,
} from '../data/cloudflareModels';

export interface CloudflareModelsResponse {
  configured: boolean;
  models: CloudflareImageModel[];
}

export interface CloudflareGenerateRequest {
  model: string;
  prompt: string;
  negativePrompt?: string;
  width?: number;
  height?: number;
  steps?: number;
  guidance?: number;
  seed?: number;
}

export interface CloudflareGenerateResponse {
  imageUrl: string;
  model: string;
  modelName: string;
  width?: number;
  height?: number;
  seed?: number;
  durationMs: number;
}

function getApiBase(): string {
  const viteEnv = (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env;
  const base = viteEnv?.BASE_URL || '/';
  const normalized = base.endsWith('/') ? base : `${base}/`;
  return `${normalized}api/cloudflare`;
}

export async function fetchCloudflareModels(): Promise<CloudflareModelsResponse> {
  try {
    const res = await fetch(`${getApiBase()}/models`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const data = (await res.json()) as Partial<CloudflareModelsResponse>;
    return {
      configured: Boolean(data.configured),
      models: Array.isArray(data.models) && data.models.length > 0 ? data.models : CLOUDFLARE_IMAGE_MODELS,
    };
  } catch {
    return {
      configured: false,
      models: CLOUDFLARE_IMAGE_MODELS,
    };
  }
}

export async function generateCloudflareImage(
  payload: CloudflareGenerateRequest
): Promise<CloudflareGenerateResponse> {
  const res = await fetch(`${getApiBase()}/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => ({}))) as Partial<CloudflareGenerateResponse> & {
    error?: string;
  };

  if (!res.ok || !data.imageUrl) {
    throw new Error(data.error || `Generation failed (HTTP ${res.status}).`);
  }

  return data as CloudflareGenerateResponse;
}

export function downloadDataUrlImage(dataUrl: string, filenamePrefix: string): void {
  if (!/^data:image\/(?:png|jpeg|webp);base64,/i.test(dataUrl)) return;
  const extMatch = /^data:image\/(png|jpeg|webp);base64,/i.exec(dataUrl);
  const ext = extMatch?.[1] === 'jpeg' ? 'jpg' : extMatch?.[1] || 'png';
  const safePrefix = filenamePrefix.toLowerCase().replace(/[^a-z0-9-_]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'promptforge';
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `${safePrefix}-${Date.now()}.${ext}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
