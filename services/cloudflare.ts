import JSZip from 'jszip';
import {
  ALL_IMAGE_MODELS,
  type CloudflareImageModel,
  type ImageProviderId,
} from '../data/cloudflareModels';
import { type GalleryImage } from '../types';

export interface ProviderConfigStatus {
  configured: boolean;
  configHint?: string;
}

export interface CloudflareModelsResponse {
  configured: boolean;
  models: CloudflareImageModel[];
  providers?: Partial<Record<ImageProviderId, ProviderConfigStatus>>;
  hasPassword?: boolean;
  configHint?: string;
}

export interface ImageGenAuthStatus {
  hasPassword: boolean;
  unlocked: boolean;
}

export interface ImageGenUnlockResponse {
  unlocked: boolean;
  hasPassword: boolean;
  token: string;
}

export interface ReferenceImageItem {
  id: string;
  name: string;
  mime: 'image/png' | 'image/jpeg' | 'image/webp';
  previewUrl: string;
  dataUrl?: string;
  galleryFilename?: string;
  width?: number;
  height?: number;
  sizeBytes?: number;
}

export interface ReferenceImagePayload {
  dataUrl?: string;
  galleryFilename?: string;
  name?: string;
}

export interface CloudflareGenerateRequest {
  model: string;
  prompt: string;
  negativePrompt?: string;
  width?: number;
  height?: number;
  aspectRatio?: string;
  steps?: number;
  guidance?: number;
  seed?: number;
  tags?: string[];
  referenceImages?: ReferenceImagePayload[];
}

export interface CloudflareGenerateResponse {
  imageUrl: string;
  model: string;
  modelName: string;
  width?: number;
  height?: number;
  seed?: number;
  durationMs: number;
  galleryItem?: GalleryImage;
}

export interface GalleryListResponse {
  items: GalleryImage[];
  total: number;
  folder: string;
}

type BackendMode = 'node' | 'php' | 'unknown';

let detectedBackend: BackendMode = 'unknown';
let sessionAuthToken: string | null = null;

export function setImageGenSessionToken(token: string | null): void {
  sessionAuthToken = token;
}

export function clearImageGenSessionToken(): void {
  sessionAuthToken = null;
}

function getAuthHeaders(): Record<string, string> {
  if (!sessionAuthToken) return {};
  return {
    Authorization: `Bearer ${sessionAuthToken}`,
    'X-ImageGen-Token': sessionAuthToken,
  };
}

function getBasePath(): string {
  const viteEnv = (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env;
  const base = viteEnv?.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

export function resolveGalleryAssetUrl(relativeOrAbsoluteUrl: string): string {
  if (!relativeOrAbsoluteUrl) return '';
  if (
    relativeOrAbsoluteUrl.startsWith('data:') ||
    relativeOrAbsoluteUrl.startsWith('http://') ||
    relativeOrAbsoluteUrl.startsWith('https://') ||
    relativeOrAbsoluteUrl.startsWith('/')
  ) {
    return relativeOrAbsoluteUrl;
  }
  return `${getBasePath()}${relativeOrAbsoluteUrl.replace(/^\/+/, '')}`;
}

export function getFullGalleryImageUrl(filename: string): string {
  const safeFilename = encodeURIComponent(filename.trim());
  const relPath = `${getBasePath()}gallery/${safeFilename}`;
  if (typeof window === 'undefined') {
    return relPath;
  }
  return new URL(relPath, window.location.origin).href;
}

function normalizeGalleryItem(item: GalleryImage): GalleryImage {
  const tags = Array.isArray(item.tags)
    ? item.tags
        .filter((t): t is string => typeof t === 'string')
        .map((t) => t.trim())
        .filter(Boolean)
    : [];
  return {
    ...item,
    url: resolveGalleryAssetUrl(item.url),
    downloadUrl: resolveGalleryAssetUrl(item.downloadUrl),
    tags,
  };
}

export function parseTagInput(raw: string): string[] {
  if (!raw) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const part of raw.split(',')) {
    const cleaned = part
      .trim()
      .replace(/^#+/, '')
      .replace(/[\r\n\t]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 40);
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(cleaned);
    if (result.length >= 30) break;
  }
  return result;
}

async function fetchModelsFromEndpoint(url: string): Promise<CloudflareModelsResponse | null> {
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (!res.ok || !contentType.includes('application/json')) {
      return null;
    }
    const data = (await res.json()) as Partial<CloudflareModelsResponse>;
    if (!Array.isArray(data.models)) {
      return null;
    }
    return {
      configured: Boolean(data.configured),
      models: data.models.length > 0 ? data.models : ALL_IMAGE_MODELS,
      providers: data.providers,
      hasPassword: typeof data.hasPassword === 'boolean' ? data.hasPassword : undefined,
      configHint: typeof data.configHint === 'string' ? data.configHint : undefined,
    };
  } catch {
    return null;
  }
}

export async function fetchCloudflareModels(): Promise<CloudflareModelsResponse> {
  const base = getBasePath();

  const nodeModels = await fetchModelsFromEndpoint(`${base}api/cloudflare/models`);
  if (nodeModels) {
    detectedBackend = 'node';
    return nodeModels;
  }

  const phpModels = await fetchModelsFromEndpoint(`${base}imagegen.php?action=models`);
  if (phpModels) {
    detectedBackend = 'php';
    return phpModels;
  }

  detectedBackend = 'unknown';
  return {
    configured: false,
    models: ALL_IMAGE_MODELS,
  };
}

async function fetchAuthStatusFromEndpoint(url: string): Promise<ImageGenAuthStatus | null> {
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json', ...getAuthHeaders() },
    });
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (!res.ok || !contentType.includes('application/json')) return null;
    const data = (await res.json()) as Partial<ImageGenAuthStatus>;
    if (typeof data.hasPassword !== 'boolean') return null;
    return {
      hasPassword: data.hasPassword,
      unlocked: Boolean(data.unlocked),
    };
  } catch {
    return null;
  }
}

export async function fetchImageGenAuthStatus(): Promise<ImageGenAuthStatus> {
  const base = getBasePath();
  if (detectedBackend === 'php') {
    const res = await fetchAuthStatusFromEndpoint(`${base}imagegen.php?action=auth_status`);
    if (res) return res;
  } else if (detectedBackend === 'node') {
    const res = await fetchAuthStatusFromEndpoint(`${base}api/cloudflare/auth/status`);
    if (res) return res;
  } else {
    const nodeRes = await fetchAuthStatusFromEndpoint(`${base}api/cloudflare/auth/status`);
    if (nodeRes) {
      detectedBackend = 'node';
      return nodeRes;
    }
    const phpRes = await fetchAuthStatusFromEndpoint(`${base}imagegen.php?action=auth_status`);
    if (phpRes) {
      detectedBackend = 'php';
      return phpRes;
    }
  }
  return { hasPassword: true, unlocked: false };
}

async function postAuthAction(
  nodeUrl: string,
  phpUrl: string,
  password: string
): Promise<ImageGenUnlockResponse> {
  if (detectedBackend === 'unknown') {
    await fetchImageGenAuthStatus();
  }
  const primary = detectedBackend === 'php' ? phpUrl : nodeUrl;
  const fallback = detectedBackend === 'php' ? nodeUrl : phpUrl;

  const attempt = async (url: string) => {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ password }),
    });
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (!contentType.includes('application/json')) {
      return { isJson: false, ok: false, status: res.status, data: {} as Partial<ImageGenUnlockResponse> & { error?: string } };
    }
    const data = (await res.json().catch(() => ({}))) as Partial<ImageGenUnlockResponse> & { error?: string };
    return { isJson: true, ok: res.ok, status: res.status, data };
  };

  let res = await attempt(primary);
  if (!res.isJson) {
    const fb = await attempt(fallback);
    if (fb.isJson) {
      detectedBackend = fallback.includes('imagegen.php') ? 'php' : 'node';
      res = fb;
    }
  }

  if (!res.isJson) {
    throw new Error('Authentication endpoint is unavailable on this server.');
  }
  if (!res.ok || !res.data.token) {
    throw new Error(res.data.error || `Authentication failed (HTTP ${res.status}).`);
  }

  sessionAuthToken = res.data.token;
  return res.data as ImageGenUnlockResponse;
}

export async function setupImageGenPassword(password: string): Promise<ImageGenUnlockResponse> {
  const base = getBasePath();
  return postAuthAction(
    `${base}api/cloudflare/auth/setup`,
    `${base}imagegen.php?action=auth_setup`,
    password
  );
}

export async function unlockImageGen(password: string): Promise<ImageGenUnlockResponse> {
  const base = getBasePath();
  return postAuthAction(
    `${base}api/cloudflare/auth/unlock`,
    `${base}imagegen.php?action=unlock`,
    password
  );
}

async function fetchGalleryFromEndpoint(url: string): Promise<GalleryListResponse | null> {
  const res = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json', ...getAuthHeaders() },
  });
  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    return null;
  }
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(err.error || `Unable to load gallery (HTTP ${res.status}).`);
  }
  const data = (await res.json()) as Partial<GalleryListResponse>;
  if (!Array.isArray(data.items)) {
    return null;
  }
  return {
    items: data.items.map(normalizeGalleryItem),
    total: typeof data.total === 'number' ? data.total : data.items.length,
    folder: typeof data.folder === 'string' ? data.folder : 'gallery',
  };
}

export async function fetchGalleryImages(): Promise<GalleryListResponse> {
  const base = getBasePath();

  if (detectedBackend === 'php') {
    const phpRes = await fetchGalleryFromEndpoint(`${base}imagegen.php?action=gallery`);
    if (phpRes) return phpRes;
  } else if (detectedBackend === 'node') {
    const nodeRes = await fetchGalleryFromEndpoint(`${base}api/cloudflare/gallery`);
    if (nodeRes) return nodeRes;
  } else {
    const nodeRes = await fetchGalleryFromEndpoint(`${base}api/cloudflare/gallery`);
    if (nodeRes) {
      detectedBackend = 'node';
      return nodeRes;
    }
    const phpRes = await fetchGalleryFromEndpoint(`${base}imagegen.php?action=gallery`);
    if (phpRes) {
      detectedBackend = 'php';
      return phpRes;
    }
  }

  return { items: [], total: 0, folder: 'gallery' };
}

export async function deleteGalleryImage(filename: string): Promise<void> {
  const base = getBasePath();

  if (detectedBackend === 'unknown') {
    await fetchCloudflareModels();
  }

  if (detectedBackend === 'php') {
    const res = await fetch(`${base}imagegen.php?action=delete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify({ filename }),
    });
    if (!res.ok) {
      const err = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(err.error || `Delete failed (HTTP ${res.status}).`);
    }
    return;
  }

  const res = await fetch(`${base}api/cloudflare/gallery/${encodeURIComponent(filename)}`, {
    method: 'DELETE',
    headers: { Accept: 'application/json', ...getAuthHeaders() },
  });
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(err.error || `Delete failed (HTTP ${res.status}).`);
  }
}

export async function updateGalleryImageTags(
  filename: string,
  tags: string[]
): Promise<GalleryImage | null> {
  const base = getBasePath();

  if (detectedBackend === 'unknown') {
    await fetchCloudflareModels();
  }

  const endpoint =
    detectedBackend === 'php'
      ? `${base}imagegen.php?action=tags`
      : `${base}api/cloudflare/gallery/${encodeURIComponent(filename)}/tags`;
  const method = detectedBackend === 'php' ? 'POST' : 'PATCH';
  const payload = detectedBackend === 'php' ? { filename, tags } : { tags };

  const res = await fetch(endpoint, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(err.error || `Unable to update tags (HTTP ${res.status}).`);
  }

  const data = (await res.json().catch(() => ({}))) as { galleryItem?: GalleryImage };
  return data.galleryItem ? normalizeGalleryItem(data.galleryItem) : null;
}

async function postGenerate(url: string, payload: CloudflareGenerateRequest): Promise<{
  isJsonResponse: boolean;
  ok: boolean;
  status: number;
  data: Partial<CloudflareGenerateResponse> & { error?: string };
}> {
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify(payload),
  });

  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    return {
      isJsonResponse: false,
      ok: false,
      status: res.status,
      data: {},
    };
  }

  const data = (await res.json().catch(() => ({}))) as Partial<CloudflareGenerateResponse> & {
    error?: string;
  };

  if (data.galleryItem) {
    data.galleryItem = normalizeGalleryItem(data.galleryItem);
  }

  return {
    isJsonResponse: true,
    ok: res.ok,
    status: res.status,
    data,
  };
}

export async function generateCloudflareImage(
  payload: CloudflareGenerateRequest
): Promise<CloudflareGenerateResponse> {
  const base = getBasePath();

  if (detectedBackend === 'unknown') {
    await fetchCloudflareModels();
  }

  const primaryUrl =
    detectedBackend === 'php' ? `${base}imagegen.php` : `${base}api/cloudflare/generate`;
  const fallbackUrl =
    detectedBackend === 'php' ? `${base}api/cloudflare/generate` : `${base}imagegen.php`;

  let attempt = await postGenerate(primaryUrl, payload);

  if (!attempt.isJsonResponse) {
    const fallbackAttempt = await postGenerate(fallbackUrl, payload);
    if (fallbackAttempt.isJsonResponse) {
      detectedBackend = fallbackUrl.endsWith('imagegen.php') ? 'php' : 'node';
      attempt = fallbackAttempt;
    }
  }

  if (!attempt.isJsonResponse) {
    throw new Error(
      'Cloudflare image proxy is unavailable on this host. Run the Node server or deploy dist/imagegen.php to a PHP-enabled server.'
    );
  }

  if (!attempt.ok || !attempt.data.imageUrl) {
    throw new Error(attempt.data.error || `Generation failed (HTTP ${attempt.status}).`);
  }

  return attempt.data as CloudflareGenerateResponse;
}

export async function fetchAuthorizedImageBlobUrl(url: string, signal?: AbortSignal): Promise<string> {
  const res = await fetch(url, {
    method: 'GET',
    headers: { ...getAuthHeaders() },
    signal,
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const blob = await res.blob();
  return URL.createObjectURL(blob);
}

export async function downloadAuthorizedFile(url: string, filename: string): Promise<void> {
  if (!url) return;
  const res = await fetch(url, {
    method: 'GET',
    headers: { ...getAuthHeaders() },
  });
  if (!res.ok) {
    throw new Error(`Download failed (HTTP ${res.status}).`);
  }
  const blob = await res.blob();
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

export function triggerFileDownload(url: string, filename: string): void {
  void downloadAuthorizedFile(url, filename);
}

export interface ZipDownloadProgress {
  done: number;
  total: number;
  stage: 'fetching' | 'zipping';
}

export interface ZipDownloadResult {
  addedCount: number;
  failedCount: number;
  zipFilename: string;
}

function sanitizeZipEntryName(raw: string): string {
  const cleaned = raw
    .replace(/[\\/]+/g, '_')
    .replace(/[^a-zA-Z0-9._-]+/g, '_')
    .replace(/^_+/, '')
    .slice(0, 120);
  return cleaned || 'image.png';
}

function makeUniqueZipEntryName(name: string, used: Set<string>): string {
  if (!used.has(name)) {
    used.add(name);
    return name;
  }
  const dot = name.lastIndexOf('.');
  const stem = dot > 0 ? name.slice(0, dot) : name;
  const ext = dot > 0 ? name.slice(dot) : '';
  let counter = 2;
  while (used.has(`${stem}_${counter}${ext}`)) {
    counter += 1;
  }
  const unique = `${stem}_${counter}${ext}`;
  used.add(unique);
  return unique;
}

export async function downloadGalleryAsZip(
  items: GalleryImage[],
  zipLabel: string,
  onProgress?: (progress: ZipDownloadProgress) => void
): Promise<ZipDownloadResult> {
  if (!items.length) {
    throw new Error('No images selected to download.');
  }

  const zip = new JSZip();
  const usedNames = new Set<string>();
  const total = items.length;
  let done = 0;
  let addedCount = 0;
  let failedCount = 0;

  onProgress?.({ done: 0, total, stage: 'fetching' });

  const concurrency = Math.min(4, total);
  let nextIndex = 0;

  const worker = async () => {
    while (nextIndex < total) {
      const idx = nextIndex;
      nextIndex += 1;
      const item = items[idx];
      const sourceUrl = item.downloadUrl || item.url;
      try {
        const res = await fetch(sourceUrl, {
          method: 'GET',
          headers: { ...getAuthHeaders() },
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const blob = await res.blob();
        const safeName = makeUniqueZipEntryName(sanitizeZipEntryName(item.filename), usedNames);
        zip.file(safeName, blob);
        addedCount += 1;
      } catch {
        failedCount += 1;
      } finally {
        done += 1;
        onProgress?.({ done, total, stage: 'fetching' });
      }
    }
  };

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  if (addedCount === 0) {
    throw new Error('Failed to fetch images for the ZIP archive.');
  }

  onProgress?.({ done: total, total, stage: 'zipping' });

  const zipBlob = await zip.generateAsync({
    type: 'blob',
    compression: 'STORE',
  });

  const dateStamp = new Date().toISOString().slice(0, 10);
  const safeLabel =
    zipLabel
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 32) || 'gallery';
  const zipFilename = `${safeLabel}-${dateStamp}.zip`;

  const objectUrl = URL.createObjectURL(zipBlob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = zipFilename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);

  return { addedCount, failedCount, zipFilename };
}

const SUPPORTED_REF_MIMES = new Set(['image/png', 'image/jpeg', 'image/webp']);
const MAX_UPLOAD_FILE_BYTES = 15 * 1024 * 1024;
const MAX_ENCODED_REF_BYTES = 4 * 1024 * 1024;

function estimateDataUrlBytes(dataUrl: string): number {
  const comma = dataUrl.indexOf(',');
  if (comma === -1) return 0;
  const b64Len = dataUrl.length - comma - 1;
  return Math.floor((b64Len * 3) / 4);
}

export async function fileToReferenceImage(
  file: File,
  maxDimension = 1024
): Promise<ReferenceImageItem> {
  if (!SUPPORTED_REF_MIMES.has(file.type)) {
    throw new Error(`"${file.name}" must be a PNG, JPEG, or WebP image.`);
  }
  if (file.size === 0 || file.size > MAX_UPLOAD_FILE_BYTES) {
    throw new Error(`"${file.name}" must be smaller than 15 MB.`);
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error(`Unable to read "${file.name}".`));
      el.src = objectUrl;
    });

    const natW = img.naturalWidth || img.width;
    const natH = img.naturalHeight || img.height;
    if (natW <= 0 || natH <= 0) {
      throw new Error(`"${file.name}" has invalid image dimensions.`);
    }

    const scale = Math.min(1, maxDimension / Math.max(natW, natH));
    const outW = Math.max(1, Math.round(natW * scale));
    const outH = Math.max(1, Math.round(natH * scale));

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Browser canvas is unavailable to prepare the reference image.');
    }
    ctx.drawImage(img, 0, 0, outW, outH);

    let mime: 'image/png' | 'image/jpeg' | 'image/webp' =
      file.type === 'image/jpeg'
        ? 'image/jpeg'
        : file.type === 'image/webp'
          ? 'image/webp'
          : 'image/png';
    let dataUrl =
      mime === 'image/png'
        ? canvas.toDataURL('image/png')
        : canvas.toDataURL(mime, 0.9);

    if (estimateDataUrlBytes(dataUrl) > MAX_ENCODED_REF_BYTES - 256 * 1024) {
      mime = 'image/jpeg';
      dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    }
    const approxBytes = estimateDataUrlBytes(dataUrl);
    if (approxBytes === 0 || approxBytes > MAX_ENCODED_REF_BYTES) {
      throw new Error(`"${file.name}" is still too large after resizing (max 4 MB).`);
    }

    const id = `ref_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    return {
      id,
      name: file.name,
      mime,
      previewUrl: dataUrl,
      dataUrl,
      width: outW,
      height: outH,
      sizeBytes: approxBytes,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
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
