import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';
import {
  ALL_IMAGE_MODELS,
  CLOUDFLARE_MODEL_MAP,
  type CloudflareImageModel,
} from './data/cloudflareModels.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lightweight .env loader (does not overwrite already-set process.env vars)
function loadLocalEnv(filename: string): void {
  const filePath = path.resolve(__dirname, filename);
  if (!fs.existsSync(filePath)) return;
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const eqIndex = line.indexOf('=');
      if (eqIndex <= 0) continue;
      const key = line.slice(0, eqIndex).trim();
      if (!/^[A-Z0-9_]+$/.test(key) || process.env[key] !== undefined) continue;
      let val = line.slice(eqIndex + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      process.env[key] = val;
    }
  } catch {
    // Ignore unreadable local env files
  }
}

loadLocalEnv('.env.local');
loadLocalEnv('.env');

import crypto from 'node:crypto';

const PORT = Number(process.env.PORT) || 3000;
const BASE_PATH = '/imageblocks';
const GALLERY_DIR = path.resolve(__dirname, 'gallery');
const AUTH_STORE_PATH = path.resolve(__dirname, '.imagegen-auth.json');
const MAX_PROMPT_LENGTH = 4000;
const MAX_NEGATIVE_PROMPT_LENGTH = 1000;
const MAX_RESPONSE_BYTES = 20 * 1024 * 1024;
const MAX_REF_IMAGE_BYTES = 4 * 1024 * 1024;
const MAX_GENERATE_BODY_LIMIT = '30mb';
const REQUEST_TIMEOUT_MS = 60_000;
const AUTH_TOKEN_TTL_MS = 12 * 60 * 60 * 1000;

const TOKEN_SIGNING_KEY = crypto
  .createHash('sha256')
  .update(process.env.SESSION_SECRET || crypto.randomBytes(32))
  .digest();

interface StoredPasswordRecord {
  salt: string;
  hash: string;
}

function readStoredPasswordRecord(): StoredPasswordRecord | null {
  if (!fs.existsSync(AUTH_STORE_PATH)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(AUTH_STORE_PATH, 'utf8')) as Partial<StoredPasswordRecord>;
    if (typeof parsed.salt === 'string' && typeof parsed.hash === 'string' && parsed.salt && parsed.hash) {
      return { salt: parsed.salt, hash: parsed.hash };
    }
  } catch {
    return null;
  }
  return null;
}

function isImageGenPasswordConfigured(): boolean {
  const envPw = (process.env.IMAGE_GEN_PASSWORD || '').trim();
  if (envPw.length > 0) return true;
  return readStoredPasswordRecord() !== null;
}

function verifyImageGenPassword(candidate: string): boolean {
  const envPw = (process.env.IMAGE_GEN_PASSWORD || '').trim();
  if (envPw.length > 0) {
    const a = Buffer.from(candidate, 'utf8');
    const b = Buffer.from(envPw, 'utf8');
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  }
  const record = readStoredPasswordRecord();
  if (!record) return false;
  try {
    const expected = Buffer.from(record.hash, 'hex');
    const derived = crypto.scryptSync(candidate, record.salt, 64);
    if (expected.length !== derived.length) return false;
    return crypto.timingSafeEqual(expected, derived);
  } catch {
    return false;
  }
}

function createAuthToken(): string {
  const exp = Date.now() + AUTH_TOKEN_TTL_MS;
  const nonce = crypto.randomBytes(12).toString('hex');
  const payload = `${exp}.${nonce}`;
  const sig = crypto.createHmac('sha256', TOKEN_SIGNING_KEY).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function extractRequestToken(req: Request): string {
  const auth = req.headers.authorization;
  if (typeof auth === 'string' && auth.toLowerCase().startsWith('bearer ')) {
    return auth.slice(7).trim();
  }
  const alt = req.headers['x-imagegen-token'];
  if (typeof alt === 'string' && alt.trim()) {
    return alt.trim();
  }
  return '';
}

function verifyAuthToken(token: string): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [expStr, nonce, sig] = parts;
  if (!/^\d+$/.test(expStr) || !/^[a-f0-9]+$/.test(nonce) || !/^[a-f0-9]{64}$/.test(sig)) {
    return false;
  }
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const expectedSig = crypto
    .createHmac('sha256', TOKEN_SIGNING_KEY)
    .update(`${expStr}.${nonce}`)
    .digest('hex');
  const a = Buffer.from(sig, 'hex');
  const b = Buffer.from(expectedSig, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function requireImageGenAuth(req: Request, res: Response): boolean {
  const token = extractRequestToken(req);
  if (!verifyAuthToken(token)) {
    res.status(401).json({
      error: 'Image generation is locked. Enter the password to unlock.',
      code: 'AUTH_REQUIRED',
    });
    return false;
  }
  return true;
}

interface GallerySidecar {
  id: string;
  filename: string;
  mime: string;
  prompt: string;
  negativePrompt?: string;
  model?: string;
  modelName?: string;
  width?: number;
  height?: number;
  seed?: number;
  durationMs?: number;
  sizeBytes: number;
  createdAt: number;
  tags?: string[];
}

const IMAGE_FILE_REGEX = /^[a-zA-Z0-9_-]+\.(?:png|jpg|jpeg|webp)$/i;

function ensureGalleryDir(): void {
  fs.mkdirSync(GALLERY_DIR, { recursive: true });
}

function getMimeForFilename(filename: string): 'image/png' | 'image/jpeg' | 'image/webp' {
  const lower = filename.toLowerCase();
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.webp')) return 'image/webp';
  return 'image/png';
}

function getExtForMime(mime: 'image/png' | 'image/jpeg' | 'image/webp'): string {
  if (mime === 'image/jpeg') return 'jpg';
  if (mime === 'image/webp') return 'webp';
  return 'png';
}

function resolveSafeGalleryPath(filename: string): string | null {
  if (!filename || !IMAGE_FILE_REGEX.test(filename)) return null;
  const resolved = path.resolve(GALLERY_DIR, filename);
  if (!resolved.startsWith(GALLERY_DIR + path.sep)) return null;
  return resolved;
}

function saveImageToGallery(
  buffer: Buffer,
  mime: 'image/png' | 'image/jpeg' | 'image/webp',
  meta: {
    prompt: string;
    negativePrompt?: string;
    model: string;
    modelName: string;
    width?: number;
    height?: number;
    seed?: number;
    durationMs: number;
    tags?: string[];
  }
): GallerySidecar {
  ensureGalleryDir();
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}_${pad(
    now.getUTCHours()
  )}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}`;
  const rand = crypto.randomBytes(3).toString('hex');
  const id = `img_${stamp}_${rand}`;
  const ext = getExtForMime(mime);
  const filename = `${id}.${ext}`;
  const imagePath = path.resolve(GALLERY_DIR, filename);
  const sidecarPath = path.resolve(GALLERY_DIR, `${id}.json`);
  const safeTags = normalizeGalleryTags(meta.tags);

  fs.writeFileSync(imagePath, buffer);
  const sidecar: GallerySidecar = {
    id,
    filename,
    mime,
    prompt: meta.prompt,
    negativePrompt: meta.negativePrompt,
    model: meta.model,
    modelName: meta.modelName,
    width: meta.width,
    height: meta.height,
    seed: meta.seed,
    durationMs: meta.durationMs,
    sizeBytes: buffer.byteLength,
    createdAt: now.getTime(),
    ...(safeTags.length > 0 ? { tags: safeTags } : {}),
  };
  fs.writeFileSync(sidecarPath, JSON.stringify(sidecar, null, 2), 'utf8');
  return sidecar;
}

function normalizeGalleryTags(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const normalized: string[] = [];
  for (const entry of raw) {
    if (typeof entry !== 'string') continue;
    const cleaned = entry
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
    normalized.push(cleaned);
    if (normalized.length >= 30) break;
  }
  return normalized;
}

function listGalleryItems(): GallerySidecar[] {
  ensureGalleryDir();
  const entries = fs.readdirSync(GALLERY_DIR, { withFileTypes: true });
  const items: GallerySidecar[] = [];

  for (const entry of entries) {
    if (!entry.isFile() || !IMAGE_FILE_REGEX.test(entry.name)) continue;
    const imagePath = resolveSafeGalleryPath(entry.name);
    if (!imagePath) continue;
    const stat = fs.statSync(imagePath);
    const id = entry.name.replace(/\.(?:png|jpe?g|webp)$/i, '');
    const sidecarPath = path.resolve(GALLERY_DIR, `${id}.json`);

    let parsed: Partial<GallerySidecar> = {};
    if (sidecarPath.startsWith(GALLERY_DIR + path.sep) && fs.existsSync(sidecarPath)) {
      try {
        parsed = JSON.parse(fs.readFileSync(sidecarPath, 'utf8')) as Partial<GallerySidecar>;
      } catch {
        parsed = {};
      }
    }

    const tags = normalizeGalleryTags(parsed.tags);

    items.push({
      id: typeof parsed.id === 'string' && parsed.id ? parsed.id : id,
      filename: entry.name,
      mime: typeof parsed.mime === 'string' && parsed.mime ? parsed.mime : getMimeForFilename(entry.name),
      prompt: typeof parsed.prompt === 'string' ? parsed.prompt : entry.name,
      negativePrompt: typeof parsed.negativePrompt === 'string' ? parsed.negativePrompt : undefined,
      model: typeof parsed.model === 'string' ? parsed.model : undefined,
      modelName: typeof parsed.modelName === 'string' ? parsed.modelName : undefined,
      width: typeof parsed.width === 'number' ? parsed.width : undefined,
      height: typeof parsed.height === 'number' ? parsed.height : undefined,
      seed: typeof parsed.seed === 'number' ? parsed.seed : undefined,
      durationMs: typeof parsed.durationMs === 'number' ? parsed.durationMs : undefined,
      sizeBytes: typeof parsed.sizeBytes === 'number' ? parsed.sizeBytes : stat.size,
      createdAt: typeof parsed.createdAt === 'number' ? parsed.createdAt : Math.round(stat.mtimeMs),
      tags: tags.length > 0 ? tags : undefined,
    });
  }

  items.sort((a, b) => b.createdAt - a.createdAt);
  return items;
}

function updateGalleryImageTags(filename: string, rawTags: unknown): GallerySidecar | null {
  const safePath = resolveSafeGalleryPath(filename);
  if (!safePath || !fs.existsSync(safePath)) return null;

  const stat = fs.statSync(safePath);
  const id = filename.replace(/\.(?:png|jpe?g|webp)$/i, '');
  const sidecarPath = path.resolve(GALLERY_DIR, `${id}.json`);
  if (!sidecarPath.startsWith(GALLERY_DIR + path.sep)) return null;

  let existing: Partial<GallerySidecar> = {};
  if (fs.existsSync(sidecarPath)) {
    try {
      existing = JSON.parse(fs.readFileSync(sidecarPath, 'utf8')) as Partial<GallerySidecar>;
    } catch {
      existing = {};
    }
  }

  const tags = normalizeGalleryTags(rawTags);
  const dims = readImageDimensions(fs.readFileSync(safePath));

  const nextSidecar: GallerySidecar = {
    id: typeof existing.id === 'string' && existing.id ? existing.id : id,
    filename,
    mime: typeof existing.mime === 'string' && existing.mime ? existing.mime : getMimeForFilename(filename),
    prompt: typeof existing.prompt === 'string' && existing.prompt ? existing.prompt : filename,
    negativePrompt: typeof existing.negativePrompt === 'string' ? existing.negativePrompt : undefined,
    model: typeof existing.model === 'string' ? existing.model : undefined,
    modelName: typeof existing.modelName === 'string' ? existing.modelName : undefined,
    width: typeof existing.width === 'number' ? existing.width : dims?.width,
    height: typeof existing.height === 'number' ? existing.height : dims?.height,
    seed: typeof existing.seed === 'number' ? existing.seed : undefined,
    durationMs: typeof existing.durationMs === 'number' ? existing.durationMs : undefined,
    sizeBytes: typeof existing.sizeBytes === 'number' ? existing.sizeBytes : stat.size,
    createdAt: typeof existing.createdAt === 'number' ? existing.createdAt : Math.round(stat.mtimeMs),
    ...(tags.length > 0 ? { tags } : {}),
  };

  fs.writeFileSync(sidecarPath, JSON.stringify(nextSidecar, null, 2), 'utf8');
  return { ...nextSidecar, tags };
}

function getCloudflareCredentials(): { accountId: string; apiToken: string } | null {
  const accountId = (process.env.CLOUDFLARE_ACCOUNT_ID || '').trim();
  const apiToken = (process.env.CLOUDFLARE_API_TOKEN || '').trim();
  if (!accountId || !apiToken) return null;
  if (!/^[a-zA-Z0-9_-]{8,64}$/.test(accountId)) return null;
  return { accountId, apiToken };
}

function getPrunaApiKey(): string | null {
  const key = (process.env.PRUNA_API_KEY || '').trim();
  return key.length > 0 ? key : null;
}

const PRUNA_ALLOWED_HOST = 'api.pruna.ai';
const PRUNA_STANDARD_ASPECT_RATIOS = new Set(['1:1', '16:9', '9:16', '4:3', '3:4', '3:2', '2:3']);

function validatePrunaUrl(rawUrl: string, requiredPathPrefix: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;
    if (parsed.hostname.toLowerCase() !== PRUNA_ALLOWED_HOST) return null;
    if (parsed.username || parsed.password) return null;
    if (!parsed.pathname.startsWith(requiredPathPrefix)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function detectStrictImageMimeFromBuffer(buf: Buffer): 'image/png' | 'image/jpeg' | 'image/webp' | null {
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return 'image/jpeg';
  }
  if (buf.length >= 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return 'image/png';
  }
  if (
    buf.length >= 12 &&
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'image/webp';
  }
  return null;
}

function detectImageMimeFromBuffer(buf: Buffer): 'image/png' | 'image/jpeg' | 'image/webp' {
  return detectStrictImageMimeFromBuffer(buf) || 'image/png';
}

function readImageDimensions(buf: Buffer): { width: number; height: number } | null {
  try {
    // PNG IHDR chunk
    if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }
    // JPEG SOF markers
    if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let offset = 2;
      while (offset + 9 < buf.length) {
        if (buf[offset] !== 0xff) {
          offset += 1;
          continue;
        }
        const marker = buf[offset + 1];
        if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
          const height = buf.readUInt16BE(offset + 5);
          const width = buf.readUInt16BE(offset + 7);
          if (width > 0 && height > 0) return { width, height };
          return null;
        }
        if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
          offset += 2;
          continue;
        }
        const segmentLength = buf.readUInt16BE(offset + 2);
        if (segmentLength < 2) break;
        offset += 2 + segmentLength;
      }
    }
    // WebP VP8X / VP8L / VP8
    if (
      buf.length >= 30 &&
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP'
    ) {
      const chunk = buf.subarray(12, 16).toString('ascii');
      if (chunk === 'VP8X' && buf.length >= 30) {
        const w = 1 + buf.readUIntLE(24, 3);
        const h = 1 + buf.readUIntLE(27, 3);
        return { width: w, height: h };
      }
      if (chunk === 'VP8L' && buf.length >= 25) {
        const b1 = buf[21];
        const b2 = buf[22];
        const b3 = buf[23];
        const b4 = buf[24];
        const w = 1 + (((b2 & 0x3f) << 8) | b1);
        const h = 1 + (((b4 & 0x0f) << 10) | (b3 << 2) | ((b2 & 0xc0) >> 6));
        return { width: w, height: h };
      }
      if (chunk === 'VP8 ' && buf.length >= 30) {
        const w = buf.readUInt16LE(26) & 0x3fff;
        const h = buf.readUInt16LE(28) & 0x3fff;
        return { width: w, height: h };
      }
    }
  } catch {
    return null;
  }
  return null;
}

const PRUNA_RATIO_VALUES: Array<{ ratio: string; value: number }> = [
  { ratio: '1:1', value: 1 },
  { ratio: '16:9', value: 16 / 9 },
  { ratio: '9:16', value: 9 / 16 },
  { ratio: '4:3', value: 4 / 3 },
  { ratio: '3:4', value: 3 / 4 },
  { ratio: '3:2', value: 3 / 2 },
  { ratio: '2:3', value: 2 / 3 },
];

function inferStandardPrunaRatio(width: number, height: number): string {
  if (!width || !height) return '1:1';
  const target = width / height;
  let best = PRUNA_RATIO_VALUES[0];
  let bestDiff = Math.abs(target - best.value);
  for (const item of PRUNA_RATIO_VALUES) {
    const diff = Math.abs(target - item.value);
    if (diff < bestDiff) {
      best = item;
      bestDiff = diff;
    }
  }
  return best.ratio;
}

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.round(num)));
}

function clampFloat(value: unknown, min: number, max: number, fallback: number): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Number(num.toFixed(2))));
}

function detectImageMimeFromBase64(base64: string): 'image/png' | 'image/jpeg' | 'image/webp' {
  const prefix = base64.slice(0, 16);
  if (prefix.startsWith('/9j/')) return 'image/jpeg';
  if (prefix.startsWith('iVBORw0KGgo')) return 'image/png';
  if (prefix.startsWith('UklGR')) return 'image/webp';
  return 'image/png';
}

function sanitizeImageMime(contentType: string): 'image/png' | 'image/jpeg' | 'image/webp' | null {
  const normalized = contentType.split(';')[0].trim().toLowerCase();
  if (normalized === 'image/png' || normalized === 'image/jpeg' || normalized === 'image/webp') {
    return normalized;
  }
  return null;
}

interface ParsedReferenceImage {
  buffer: Buffer;
  mime: 'image/png' | 'image/jpeg' | 'image/webp';
  filename: string;
}

function sanitizeRefFilename(rawName: unknown, mime: 'image/png' | 'image/jpeg' | 'image/webp', index: number): string {
  const ext = getExtForMime(mime);
  if (typeof rawName === 'string' && rawName.trim()) {
    const stem = rawName
      .trim()
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-zA-Z0-9_-]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 48);
    if (stem) return `${stem}.${ext}`;
  }
  return `reference_${index + 1}.${ext}`;
}

function parseReferenceImages(
  raw: unknown,
  maxCount: number
): { ok: true; items: ParsedReferenceImage[] } | { ok: false; error: string } {
  if (raw === undefined || raw === null) {
    return { ok: true, items: [] };
  }
  if (!Array.isArray(raw)) {
    return { ok: false, error: 'Reference images must be provided as an array.' };
  }
  if (raw.length === 0) {
    return { ok: true, items: [] };
  }
  if (maxCount <= 0) {
    return { ok: false, error: 'Selected model does not support reference images.' };
  }
  if (raw.length > maxCount) {
    return { ok: false, error: `Selected model supports at most ${maxCount} reference images.` };
  }

  const items: ParsedReferenceImage[] = [];
  for (let i = 0; i < raw.length; i += 1) {
    const entry = raw[i];
    if (!entry || typeof entry !== 'object') {
      return { ok: false, error: `Reference image #${i + 1} is invalid.` };
    }
    const obj = entry as { dataUrl?: unknown; galleryFilename?: unknown; name?: unknown };
    if (typeof obj.galleryFilename === 'string' && obj.galleryFilename.trim()) {
      const safePath = resolveSafeGalleryPath(obj.galleryFilename.trim());
      if (!safePath || !fs.existsSync(safePath)) {
        return { ok: false, error: `Reference gallery image #${i + 1} was not found.` };
      }
      const buf = fs.readFileSync(safePath);
      if (buf.byteLength === 0 || buf.byteLength > MAX_REF_IMAGE_BYTES) {
        return { ok: false, error: `Reference image #${i + 1} exceeds the 4 MB size limit.` };
      }
      const detectedMime = detectStrictImageMimeFromBuffer(buf);
      if (!detectedMime) {
        return { ok: false, error: `Reference image #${i + 1} must be a valid PNG, JPEG, or WebP file.` };
      }
      items.push({
        buffer: buf,
        mime: detectedMime,
        filename: sanitizeRefFilename(obj.name || obj.galleryFilename, detectedMime, i),
      });
      continue;
    }

    if (typeof obj.dataUrl === 'string' && obj.dataUrl.trim()) {
      const match = /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=\r\n]+)$/i.exec(obj.dataUrl.trim());
      if (!match) {
        return { ok: false, error: `Reference image #${i + 1} must be a base64 PNG, JPEG, or WebP data URL.` };
      }
      const cleanedB64 = match[2].replace(/\s+/g, '');
      const estimatedBytes = Math.floor((cleanedB64.length * 3) / 4);
      if (estimatedBytes === 0 || estimatedBytes > MAX_REF_IMAGE_BYTES + 1024) {
        return { ok: false, error: `Reference image #${i + 1} exceeds the 4 MB size limit.` };
      }
      const buf = Buffer.from(cleanedB64, 'base64');
      if (buf.byteLength === 0 || buf.byteLength > MAX_REF_IMAGE_BYTES) {
        return { ok: false, error: `Reference image #${i + 1} exceeds the 4 MB size limit.` };
      }
      const detectedMime = detectStrictImageMimeFromBuffer(buf);
      if (!detectedMime) {
        return { ok: false, error: `Reference image #${i + 1} does not contain valid PNG, JPEG, or WebP image bytes.` };
      }
      items.push({
        buffer: buf,
        mime: detectedMime,
        filename: sanitizeRefFilename(obj.name, detectedMime, i),
      });
      continue;
    }

    return { ok: false, error: `Reference image #${i + 1} is missing image data.` };
  }

  return { ok: true, items };
}

async function uploadPrunaReferenceFile(
  prunaApiKey: string,
  ref: ParsedReferenceImage,
  signal: AbortSignal
): Promise<string> {
  const form = new FormData();
  form.append('content', new Blob([new Uint8Array(ref.buffer)], { type: ref.mime }), ref.filename);
  const uploadResp = await fetch('https://api.pruna.ai/v1/files', {
    method: 'POST',
    headers: {
      apikey: prunaApiKey,
    },
    body: form,
    redirect: 'manual',
    signal,
  });

  const json = (await uploadResp.json().catch(() => ({}))) as {
    id?: string;
    urls?: { get?: string };
    error?: string;
    message?: string;
  };

  if (!uploadResp.ok) {
    const msg =
      (typeof json.error === 'string' && json.error.trim()) ||
      (typeof json.message === 'string' && json.message.trim()) ||
      `Pruna AI file upload failed (HTTP ${uploadResp.status}).`;
    throw new Error(msg.slice(0, 300));
  }

  const candidateUrl =
    typeof json.urls?.get === 'string' && json.urls.get
      ? json.urls.get
      : typeof json.id === 'string' && /^[a-zA-Z0-9_-]{4,80}$/.test(json.id)
        ? `https://api.pruna.ai/v1/files/${encodeURIComponent(json.id)}`
        : '';
  const safeUrl = validatePrunaUrl(candidateUrl, '/v1/files/');
  if (!safeUrl) {
    throw new Error('Pruna AI did not return a valid uploaded file URL.');
  }
  return safeUrl.toString();
}

function buildCloudflareRequest(
  modelDef: CloudflareImageModel,
  params: {
    prompt: string;
    negativePrompt?: string;
    width: number;
    height: number;
    steps: number;
    guidance: number;
    seed?: number;
    referenceImages?: ParsedReferenceImage[];
  }
): { body: string | FormData; headers: Record<string, string> } {
  if (modelDef.inputFormat === 'multipart') {
    const form = new FormData();
    form.append('prompt', params.prompt);
    if (modelDef.supportsDimensions) {
      form.append('width', String(params.width));
      form.append('height', String(params.height));
    }
    if (modelDef.supportsSteps) {
      form.append(modelDef.stepsParamName, String(params.steps));
    }
    if (modelDef.supportsReferenceImages && params.referenceImages && params.referenceImages.length > 0) {
      params.referenceImages.forEach((ref, index) => {
        form.append(
          `input_image_${index}`,
          new Blob([new Uint8Array(ref.buffer)], { type: ref.mime }),
          ref.filename
        );
      });
    }
    return { body: form, headers: {} };
  }

  const payload: Record<string, unknown> = { prompt: params.prompt };

  if (modelDef.supportsDimensions) {
    payload.width = params.width;
    payload.height = params.height;
  }
  if (modelDef.supportsSteps) {
    payload[modelDef.stepsParamName] = params.steps;
  }
  if (modelDef.supportsGuidance) {
    payload.guidance = params.guidance;
  }
  if (modelDef.supportsNegativePrompt && params.negativePrompt) {
    payload.negative_prompt = params.negativePrompt;
  }
  if (modelDef.supportsSeed && params.seed !== undefined) {
    payload.seed = params.seed;
  }

  return {
    body: JSON.stringify(payload),
    headers: { 'Content-Type': 'application/json' },
  };
}

const cloudflareRouter = express.Router();

cloudflareRouter.get('/auth/status', (req: Request, res: Response) => {
  res.json({
    hasPassword: isImageGenPasswordConfigured(),
    unlocked: verifyAuthToken(extractRequestToken(req)),
  });
});

cloudflareRouter.post('/auth/setup', (req: Request, res: Response) => {
  if (isImageGenPasswordConfigured()) {
    res.status(409).json({ error: 'Password is already configured. Please unlock instead.' });
    return;
  }
  const raw = (req.body as { password?: unknown } | undefined)?.password;
  if (typeof raw !== 'string' || raw.trim().length < 4 || raw.length > 128) {
    res.status(400).json({ error: 'Password must be between 4 and 128 characters.' });
    return;
  }
  const password = raw.trim();
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  fs.writeFileSync(AUTH_STORE_PATH, JSON.stringify({ salt, hash }, null, 2), 'utf8');
  res.json({
    unlocked: true,
    hasPassword: true,
    token: createAuthToken(),
  });
});

cloudflareRouter.post('/auth/unlock', (req: Request, res: Response) => {
  if (!isImageGenPasswordConfigured()) {
    res.status(409).json({ error: 'No password configured yet. Please set a password first.' });
    return;
  }
  const raw = (req.body as { password?: unknown } | undefined)?.password;
  if (typeof raw !== 'string' || !raw.trim()) {
    res.status(400).json({ error: 'Password is required.' });
    return;
  }
  if (!verifyImageGenPassword(raw.trim())) {
    res.status(401).json({ error: 'Incorrect password.' });
    return;
  }
  res.json({
    unlocked: true,
    hasPassword: true,
    token: createAuthToken(),
  });
});

cloudflareRouter.get('/models', (_req: Request, res: Response) => {
  const cfConfigured = Boolean(getCloudflareCredentials());
  const prunaConfigured = Boolean(getPrunaApiKey());
  res.json({
    configured: cfConfigured || prunaConfigured,
    providers: {
      cloudflare: {
        configured: cfConfigured,
        configHint: cfConfigured
          ? undefined
          : 'Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN in server environment variables (Settings → Secrets).',
      },
      pruna: {
        configured: prunaConfigured,
        configHint: prunaConfigured
          ? undefined
          : 'Set PRUNA_API_KEY in server environment variables (Settings → Secrets).',
      },
    },
    models: ALL_IMAGE_MODELS,
    hasPassword: isImageGenPasswordConfigured(),
  });
});

cloudflareRouter.get('/gallery', (_req: Request, res: Response) => {
  try {
    const items = listGalleryItems().map((item) => ({
      ...item,
      url: `api/cloudflare/gallery/${encodeURIComponent(item.filename)}`,
      downloadUrl: `api/cloudflare/gallery/${encodeURIComponent(item.filename)}?download=1`,
    }));
    res.json({
      items,
      total: items.length,
      folder: 'gallery',
    });
  } catch (err) {
    console.error('Gallery list error:', err instanceof Error ? err.message : 'Unknown error');
    res.status(500).json({ error: 'Unable to read gallery folder.' });
  }
});

cloudflareRouter.get('/gallery/:filename', (req: Request, res: Response) => {
  const filename = String(req.params.filename || '');
  const safePath = resolveSafeGalleryPath(filename);
  if (!safePath || !fs.existsSync(safePath)) {
    res.status(404).json({ error: 'Image not found.' });
    return;
  }

  const mime = getMimeForFilename(filename);
  res.setHeader('Content-Type', mime);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  if (req.query.download === '1') {
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  }
  res.sendFile(safePath);
});

const handleUpdateGalleryTags = (req: Request, res: Response) => {
  if (!requireImageGenAuth(req, res)) return;
  const filename = String(req.params.filename || '');
  const rawBody = req.body;
  if (!rawBody || typeof rawBody !== 'object' || !Array.isArray((rawBody as { tags?: unknown }).tags)) {
    res.status(400).json({ error: 'Tags must be provided as an array of strings.' });
    return;
  }

  try {
    const updated = updateGalleryImageTags(filename, (rawBody as { tags: unknown[] }).tags);
    if (!updated) {
      res.status(404).json({ error: 'Image not found.' });
      return;
    }
    res.json({
      filename: updated.filename,
      tags: updated.tags || [],
      galleryItem: {
        ...updated,
        url: `api/cloudflare/gallery/${encodeURIComponent(updated.filename)}`,
        downloadUrl: `api/cloudflare/gallery/${encodeURIComponent(updated.filename)}?download=1`,
      },
    });
  } catch (err) {
    console.error('Gallery tag update error:', err instanceof Error ? err.message : 'Unknown error');
    res.status(500).json({ error: 'Failed to update image tags.' });
  }
};

cloudflareRouter.patch('/gallery/:filename/tags', handleUpdateGalleryTags);
cloudflareRouter.put('/gallery/:filename/tags', handleUpdateGalleryTags);
cloudflareRouter.post('/gallery/:filename/tags', handleUpdateGalleryTags);

cloudflareRouter.delete('/gallery/:filename', (req: Request, res: Response) => {
  if (!requireImageGenAuth(req, res)) return;
  const filename = String(req.params.filename || '');
  const safePath = resolveSafeGalleryPath(filename);
  if (!safePath || !fs.existsSync(safePath)) {
    res.status(404).json({ error: 'Image not found.' });
    return;
  }

  try {
    fs.unlinkSync(safePath);
    const id = filename.replace(/\.(?:png|jpe?g|webp)$/i, '');
    const sidecarPath = path.resolve(GALLERY_DIR, `${id}.json`);
    if (sidecarPath.startsWith(GALLERY_DIR + path.sep) && fs.existsSync(sidecarPath)) {
      fs.unlinkSync(sidecarPath);
    }
    res.json({ deleted: true, filename });
  } catch (err) {
    console.error('Gallery delete error:', err instanceof Error ? err.message : 'Unknown error');
    res.status(500).json({ error: 'Failed to delete image from gallery folder.' });
  }
});

cloudflareRouter.post('/generate', async (req: Request, res: Response) => {
  if (!requireImageGenAuth(req, res)) return;

  const rawBody = req.body;
  if (!rawBody || typeof rawBody !== 'object') {
    res.status(400).json({ error: 'Invalid request body.' });
    return;
  }

  const {
    model,
    prompt,
    negativePrompt,
    width,
    height,
    aspectRatio,
    steps,
    guidance,
    seed,
    tags,
    referenceImages,
  } = rawBody as Record<string, unknown>;
  const safeTags = normalizeGalleryTags(tags);

  if (typeof model !== 'string' || !Object.prototype.hasOwnProperty.call(CLOUDFLARE_MODEL_MAP, model)) {
    res.status(400).json({ error: 'Selected model is not in the supported image model catalog.' });
    return;
  }

  const modelDef = CLOUDFLARE_MODEL_MAP[model];
  const isPruna = modelDef.apiProvider === 'pruna';

  if (typeof prompt !== 'string') {
    res.status(400).json({ error: 'Prompt must be a text string.' });
    return;
  }

  const cleanPrompt = prompt.trim();
  if (!cleanPrompt) {
    res.status(400).json({ error: 'Prompt cannot be empty.' });
    return;
  }
  if (cleanPrompt.length > MAX_PROMPT_LENGTH) {
    res.status(400).json({ error: `Prompt must be ${MAX_PROMPT_LENGTH} characters or fewer.` });
    return;
  }

  const cleanNegativePrompt =
    typeof negativePrompt === 'string'
      ? negativePrompt.trim().slice(0, MAX_NEGATIVE_PROMPT_LENGTH)
      : undefined;

  // Snap dimensions to multiples of 16 within safe range
  const safeWidth = Math.round(clampInt(width, 256, 1536, 1024) / 16) * 16;
  const safeHeight = Math.round(clampInt(height, 256, 1536, 1024) / 16) * 16;
  const safeSteps = clampInt(steps, modelDef.minSteps, modelDef.maxSteps, modelDef.defaultSteps);
  const safeGuidance = clampFloat(guidance, 1, 20, modelDef.defaultGuidance);

  let safeSeed: number | undefined;
  if (seed !== undefined && seed !== null && seed !== '') {
    const parsedSeed = Number(seed);
    if (!Number.isInteger(parsedSeed) || parsedSeed < 0 || parsedSeed > 4_294_967_295) {
      res.status(400).json({ error: 'Seed must be an integer between 0 and 4294967295.' });
      return;
    }
    safeSeed = parsedSeed;
  }

  const maxRefImages = modelDef.supportsReferenceImages ? (modelDef.maxReferenceImages ?? 0) : 0;
  const parsedRefsResult = parseReferenceImages(referenceImages, maxRefImages);
  if (parsedRefsResult.ok === false) {
    res.status(400).json({ error: parsedRefsResult.error });
    return;
  }
  const parsedRefs = parsedRefsResult.items;
  if (modelDef.requiresReferenceImages && parsedRefs.length === 0) {
    res.status(400).json({ error: `${modelDef.name} requires at least 1 reference image.` });
    return;
  }

  if (isPruna) {
    const prunaApiKey = getPrunaApiKey();
    if (!prunaApiKey) {
      res.status(503).json({
        error: 'Pruna AI is not configured. Set PRUNA_API_KEY in server environment variables (Settings → Secrets).',
        code: 'NOT_CONFIGURED',
      });
      return;
    }
    if (!modelDef.apiModel || !/^[a-z0-9-]+$/.test(modelDef.apiModel)) {
      res.status(400).json({ error: 'Invalid Pruna AI model identifier.' });
      return;
    }

    const effectivePrunaModel =
      parsedRefs.length > 0 && modelDef.apiModel === 'p-image' ? 'p-image-edit' : modelDef.apiModel;

    const inputPayload: Record<string, unknown> = { prompt: cleanPrompt };
    const normalizedRatio = typeof aspectRatio === 'string' ? aspectRatio.trim() : '';
    const prunaWidth = Math.max(256, Math.min(1440, Math.round(safeWidth / 16) * 16));
    const prunaHeight = Math.max(256, Math.min(1440, Math.round(safeHeight / 16) * 16));

    if (modelDef.supportsCustomDimensions) {
      inputPayload.aspect_ratio = 'custom';
      inputPayload.width = prunaWidth;
      inputPayload.height = prunaHeight;
    } else if (PRUNA_STANDARD_ASPECT_RATIOS.has(normalizedRatio)) {
      inputPayload.aspect_ratio = normalizedRatio;
    } else {
      inputPayload.aspect_ratio = inferStandardPrunaRatio(prunaWidth, prunaHeight);
    }
    if (modelDef.supportsSeed && safeSeed !== undefined) {
      inputPayload.seed = safeSeed;
    }

    const controller = new AbortController();
    const deadline = Date.now() + REQUEST_TIMEOUT_MS;
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    const startedAt = Date.now();

    try {
      if (parsedRefs.length > 0) {
        const uploadedUrls: string[] = [];
        for (const ref of parsedRefs) {
          const uploadedUrl = await uploadPrunaReferenceFile(prunaApiKey, ref, controller.signal);
          uploadedUrls.push(uploadedUrl);
        }
        inputPayload.images = uploadedUrls;
      }

      const prunaResp = await fetch('https://api.pruna.ai/v1/predictions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: prunaApiKey,
          Model: effectivePrunaModel,
          'Try-Sync': 'true',
        },
        body: JSON.stringify({ input: inputPayload }),
        redirect: 'manual',
        signal: controller.signal,
      });

      const prunaJson = (await prunaResp.json().catch(() => ({}))) as {
        id?: string;
        status?: string;
        generation_url?: string;
        get_url?: string;
        error?: string;
        message?: string;
      };

      if (!prunaResp.ok) {
        const msg =
          (typeof prunaJson.error === 'string' && prunaJson.error.trim()) ||
          (typeof prunaJson.message === 'string' && prunaJson.message.trim()) ||
          `Pruna AI returned HTTP ${prunaResp.status}.`;
        res.status(prunaResp.status >= 400 && prunaResp.status < 600 ? prunaResp.status : 502).json({
          error: msg.slice(0, 300),
        });
        return;
      }

      let current = prunaJson;
      while (!current.generation_url && current.status !== 'failed' && current.status !== 'canceled') {
        const pollCandidate =
          typeof current.get_url === 'string' && current.get_url
            ? current.get_url
            : typeof current.id === 'string' && /^[a-zA-Z0-9_-]{4,80}$/.test(current.id)
              ? `https://api.pruna.ai/v1/predictions/status/${encodeURIComponent(current.id)}`
              : '';
        const safePollUrl = validatePrunaUrl(pollCandidate, '/v1/predictions/status/');
        if (!safePollUrl) break;
        if (Date.now() + 1200 >= deadline) {
          res.status(504).json({ error: 'Image generation timed out waiting for Pruna AI.' });
          return;
        }
        await new Promise((resolve) => setTimeout(resolve, 1200));
        const pollResp = await fetch(safePollUrl.toString(), {
          method: 'GET',
          headers: { apikey: prunaApiKey },
          redirect: 'manual',
          signal: controller.signal,
        });
        if (!pollResp.ok) {
          res.status(502).json({ error: `Pruna AI status check failed (HTTP ${pollResp.status}).` });
          return;
        }
        current = (await pollResp.json().catch(() => ({}))) as typeof current;
        if (current.status === 'succeeded' && current.generation_url) break;
      }

      if (current.status === 'failed' || current.status === 'canceled') {
        const errMsg =
          typeof current.error === 'string' && current.error.trim()
            ? current.error.trim().slice(0, 300)
            : `Pruna AI generation ${current.status}.`;
        res.status(502).json({ error: errMsg });
        return;
      }

      const rawDelivery = typeof current.generation_url === 'string' ? current.generation_url : '';
      const safeDeliveryUrl = validatePrunaUrl(rawDelivery, '/v1/predictions/delivery/');
      if (!safeDeliveryUrl) {
        res.status(502).json({ error: 'Pruna AI did not return a valid image delivery URL.' });
        return;
      }

      const imgResp = await fetch(safeDeliveryUrl.toString(), {
        method: 'GET',
        headers: { apikey: prunaApiKey },
        redirect: 'manual',
        signal: controller.signal,
      });
      if (!imgResp.ok) {
        res.status(502).json({ error: `Failed to download image from Pruna AI (HTTP ${imgResp.status}).` });
        return;
      }

      const arrayBuf = await imgResp.arrayBuffer();
      if (arrayBuf.byteLength === 0 || arrayBuf.byteLength > MAX_RESPONSE_BYTES) {
        res.status(502).json({ error: 'Received invalid or oversized image from Pruna AI.' });
        return;
      }

      const imgBuffer = Buffer.from(arrayBuf);
      const mime = sanitizeImageMime(imgResp.headers.get('content-type') || '') || detectImageMimeFromBuffer(imgBuffer);
      const actualDims = readImageDimensions(imgBuffer);
      const outWidth = actualDims?.width || prunaWidth;
      const outHeight = actualDims?.height || prunaHeight;
      const durationMs = Date.now() - startedAt;
      const saved = saveImageToGallery(imgBuffer, mime, {
        prompt: cleanPrompt,
        negativePrompt: cleanNegativePrompt || undefined,
        model: modelDef.id,
        modelName: modelDef.name,
        width: outWidth,
        height: outHeight,
        seed: safeSeed,
        durationMs,
        tags: safeTags,
      });
      res.json({
        imageUrl: `data:${mime};base64,${imgBuffer.toString('base64')}`,
        model: modelDef.id,
        modelName: modelDef.name,
        width: outWidth,
        height: outHeight,
        seed: safeSeed,
        durationMs,
        galleryItem: {
          ...saved,
          url: `api/cloudflare/gallery/${encodeURIComponent(saved.filename)}`,
          downloadUrl: `api/cloudflare/gallery/${encodeURIComponent(saved.filename)}?download=1`,
        },
      });
      return;
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        res.status(504).json({ error: 'Image generation timed out waiting for Pruna AI.' });
        return;
      }
      console.error('Pruna AI proxy error:', err instanceof Error ? err.message : 'Unknown error');
      res.status(502).json({ error: 'Failed to connect to Pruna AI.' });
      return;
    } finally {
      clearTimeout(timeout);
    }
  }

  const creds = getCloudflareCredentials();
  if (!creds) {
    res.status(503).json({
      error:
        'Cloudflare Workers AI is not configured. Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN in server environment variables (Settings → Secrets).',
      code: 'NOT_CONFIGURED',
    });
    return;
  }

  const { body, headers } = buildCloudflareRequest(modelDef, {
    prompt: cleanPrompt,
    negativePrompt: cleanNegativePrompt,
    width: safeWidth,
    height: safeHeight,
    steps: safeSteps,
    guidance: safeGuidance,
    seed: safeSeed,
    referenceImages: parsedRefs,
  });

  const endpoint = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(
    creds.accountId
  )}/ai/run/${modelDef.id}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const startedAt = Date.now();

  try {
    const cfResponse = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${creds.apiToken}`,
        ...headers,
      },
      body,
      signal: controller.signal,
    });

    const contentType = cfResponse.headers.get('content-type') || '';

    if (!cfResponse.ok) {
      let friendlyMessage = `Cloudflare Workers AI returned HTTP ${cfResponse.status}.`;
      try {
        if (contentType.includes('application/json')) {
          const errJson = (await cfResponse.json()) as { errors?: Array<{ message?: string }> };
          const apiMsg = errJson?.errors?.[0]?.message;
          if (typeof apiMsg === 'string' && apiMsg.trim()) {
            friendlyMessage = apiMsg.trim().slice(0, 300);
          }
        }
      } catch {
        // Keep generic HTTP message
      }
      res.status(cfResponse.status >= 400 && cfResponse.status < 600 ? cfResponse.status : 502).json({
        error: friendlyMessage,
      });
      return;
    }

    const durationMs = Date.now() - startedAt;
    const directMime = sanitizeImageMime(contentType);

    if (directMime) {
      const arrayBuf = await cfResponse.arrayBuffer();
      if (arrayBuf.byteLength === 0 || arrayBuf.byteLength > MAX_RESPONSE_BYTES) {
        res.status(502).json({ error: 'Received invalid or oversized image from Cloudflare Workers AI.' });
        return;
      }
      const imgBuffer = Buffer.from(arrayBuf);
      const base64 = imgBuffer.toString('base64');
      const saved = saveImageToGallery(imgBuffer, directMime, {
        prompt: cleanPrompt,
        negativePrompt: cleanNegativePrompt || undefined,
        model: modelDef.id,
        modelName: modelDef.name,
        width: modelDef.supportsDimensions ? safeWidth : undefined,
        height: modelDef.supportsDimensions ? safeHeight : undefined,
        seed: modelDef.supportsSeed ? safeSeed : undefined,
        durationMs,
        tags: safeTags,
      });
      res.json({
        imageUrl: `data:${directMime};base64,${base64}`,
        model: modelDef.id,
        modelName: modelDef.name,
        width: modelDef.supportsDimensions ? safeWidth : undefined,
        height: modelDef.supportsDimensions ? safeHeight : undefined,
        seed: modelDef.supportsSeed ? safeSeed : undefined,
        durationMs,
        galleryItem: {
          ...saved,
          url: `api/cloudflare/gallery/${encodeURIComponent(saved.filename)}`,
          downloadUrl: `api/cloudflare/gallery/${encodeURIComponent(saved.filename)}?download=1`,
        },
      });
      return;
    }

    const json = (await cfResponse.json()) as {
      success?: boolean;
      result?: { image?: string };
      errors?: Array<{ message?: string }>;
    };

    const rawImage = json?.result?.image;
    if (typeof rawImage !== 'string' || !rawImage.trim()) {
      const apiMsg = json?.errors?.[0]?.message;
      res.status(502).json({
        error:
          typeof apiMsg === 'string' && apiMsg.trim()
            ? apiMsg.trim().slice(0, 300)
            : 'Cloudflare Workers AI did not return an image payload.',
      });
      return;
    }

    const cleanedBase64 = rawImage.replace(/^data:image\/(?:png|jpeg|webp);base64,/i, '').trim();
    if (!/^[A-Za-z0-9+/=\r\n]+$/.test(cleanedBase64) || cleanedBase64.length > MAX_RESPONSE_BYTES * 1.4) {
      res.status(502).json({ error: 'Received invalid image encoding from Cloudflare Workers AI.' });
      return;
    }

    const detectedMime = detectImageMimeFromBase64(cleanedBase64);
    const imgBuffer = Buffer.from(cleanedBase64, 'base64');
    const saved = saveImageToGallery(imgBuffer, detectedMime, {
      prompt: cleanPrompt,
      negativePrompt: cleanNegativePrompt || undefined,
      model: modelDef.id,
      modelName: modelDef.name,
      width: modelDef.supportsDimensions ? safeWidth : undefined,
      height: modelDef.supportsDimensions ? safeHeight : undefined,
      seed: modelDef.supportsSeed ? safeSeed : undefined,
      durationMs,
      tags: safeTags,
    });
    res.json({
      imageUrl: `data:${detectedMime};base64,${cleanedBase64}`,
      model: modelDef.id,
      modelName: modelDef.name,
      width: modelDef.supportsDimensions ? safeWidth : undefined,
      height: modelDef.supportsDimensions ? safeHeight : undefined,
      seed: modelDef.supportsSeed ? safeSeed : undefined,
      durationMs,
      galleryItem: {
        ...saved,
        url: `api/cloudflare/gallery/${encodeURIComponent(saved.filename)}`,
        downloadUrl: `api/cloudflare/gallery/${encodeURIComponent(saved.filename)}?download=1`,
      },
    });
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      res.status(504).json({ error: 'Image generation timed out waiting for Cloudflare Workers AI.' });
      return;
    }
    console.error('Cloudflare Workers AI proxy error:', err instanceof Error ? err.message : 'Unknown error');
    res.status(502).json({ error: 'Failed to connect to Cloudflare Workers AI.' });
  } finally {
    clearTimeout(timeout);
  }
});

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  const defaultJsonParser = express.json({ limit: '1mb' });
  const generateJsonParser = express.json({ limit: MAX_GENERATE_BODY_LIMIT });
  app.use((req, res, next) => {
    if (
      req.method === 'POST' &&
      (req.path === '/api/cloudflare/generate' || req.path === `${BASE_PATH}/api/cloudflare/generate`)
    ) {
      generateJsonParser(req, res, next);
      return;
    }
    defaultJsonParser(req, res, next);
  });

  // Mount proxy under both root /api and Vite base path /imageblocks/api
  app.use('/api/cloudflare', cloudflareRouter);
  app.use(`${BASE_PATH}/api/cloudflare`, cloudflareRouter);

  // Serve saved gallery images directly at /gallery/:filename and /imageblocks/gallery/:filename
  const serveDirectGalleryImage = (req: Request, res: Response) => {
    const filename = String(req.params.filename || '');
    const safePath = resolveSafeGalleryPath(filename);
    if (!safePath || !fs.existsSync(safePath)) {
      res.status(404).json({ error: 'Image not found.' });
      return;
    }
    res.setHeader('Content-Type', getMimeForFilename(filename));
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.sendFile(safePath);
  };
  app.get('/gallery/:filename', serveDirectGalleryImage);
  app.get(`${BASE_PATH}/gallery/:filename`, serveDirectGalleryImage);

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.get('/', (_req: Request, res: Response) => {
      res.redirect(302, `${BASE_PATH}/`);
    });
    app.use(BASE_PATH, express.static(distDir));
    app.use((req: Request, res: Response, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      if (req.path.startsWith('/api/') || req.path.startsWith(`${BASE_PATH}/api/`)) {
        res.status(404).json({ error: 'Not found' });
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PromptForge server running at http://localhost:${PORT}${BASE_PATH}/`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
