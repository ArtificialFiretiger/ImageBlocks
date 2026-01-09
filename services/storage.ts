
import { PromptBlock, GeneratedImage, SavedPrompt, SavedImage } from '../types';

const API_URL = 'https://artificialfiretiger.com/db/api.php';
const PREFIX = 'forge';

// Module-level state for the current user to ensure isolation
let currentUserId: string | null = null;

export interface TokenUsage {
  input: number;
  output: number;
  total: number;
}

/**
 * Sets the current user context for all storage operations.
 * This should be called immediately after login.
 */
export const setStorageUser = (userId: string | null) => {
  currentUserId = userId;
};

/**
 * Core API caller following the user-provided example pattern.
 * Collection names are scoped to the user: forge_{userId}_{collection}
 */
async function callApi(collection: string, action: string, body: any = null) {
  if (!currentUserId) {
    throw new Error("Storage operation attempted without an active user session.");
  }

  try {
    // Sanitize user ID for collection name compatibility (remove non-alphanumeric)
    const sanitizedUserId = currentUserId.replace(/[^a-zA-Z0-9]/g, '_');
    const userScopedCollection = `${PREFIX}_${sanitizedUserId}_${collection}`;
    
    const url = `${API_URL}?action=${action}&collection=${userScopedCollection}`;
    const response = await fetch(url, {
      method: body ? 'POST' : 'GET',
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : null
    });
    
    const result = await response.json();
    if (!result.success) throw new Error(result.error || 'API Error');
    return result;
  } catch (error) {
    console.error(`API Call failed [${action} on ${collection}]:`, error);
    throw error;
  }
}

// --- Internal Helper to normalize IDs ---
const normalizeItem = (item: any) => {
  if (!item) return item;
  const id = item.id || item._id || (item.data && (item.data.id || item.data._id));
  return { ...item, id: id ? String(id) : undefined };
};

// --- Upload Helper ---
export const uploadFile = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_URL}?action=upload`, {
    method: 'POST',
    body: formData,
  });
  
  const result = await response.json();
  if (!result.success) throw new Error(result.error || 'Upload failed');
  return result.url;
};

/**
 * Helper to ensure an image is stored as a URL.
 */
const maybeUploadImage = async (url: string, filenamePrefix: string = 'image'): Promise<string> => {
  if (url && url.startsWith('data:')) {
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      const extension = blob.type.split('/')[1] || 'png';
      const file = new File([blob], `${filenamePrefix}-${Date.now()}.${extension}`, { type: blob.type });
      return await uploadFile(file);
    } catch (e) {
      console.error("Auto-upload failed", e);
      return url;
    }
  }
  return url;
};

// --- Blocks ---
export const getBlocks = async (): Promise<PromptBlock[]> => {
  const res = await callApi('blocks', 'find', {});
  return (res.data || [])
    .map(normalizeItem)
    .sort((a: any, b: any) => b.createdAt - a.createdAt);
};

export const saveBlock = async (data: Omit<PromptBlock, 'id' | 'createdAt'>): Promise<PromptBlock> => {
  const newBlock = {
    ...data,
    createdAt: Date.now(),
  };
  const res = await callApi('blocks', 'insert', newBlock);
  const id = res.id || (res.data && (res.data.id || res.data._id)) || `local_${Date.now()}`;
  return { ...newBlock, id: String(id) };
};

export const updateBlock = async (id: string, data: Partial<PromptBlock>): Promise<PromptBlock> => {
  await callApi('blocks', 'update', {
    query: { id: id },
    update: { "$set": data }
  });
  const res = await callApi('blocks', 'find', { id: id });
  return normalizeItem(res.data[0]);
};

export const deleteBlock = async (id: string): Promise<void> => {
  await callApi('blocks', 'delete', { id: id });
};

// --- History (Recents) ---
export const getHistory = async (): Promise<string[]> => {
  const res = await callApi('history', 'find', {});
  return (res.data || [])
    .sort((a: any, b: any) => b.timestamp - a.timestamp)
    .map((h: any) => h.content);
};

export const saveHistory = async (content: string): Promise<void> => {
  if (!content.trim()) return;
  await callApi('history', 'insert', { content, timestamp: Date.now() });
};

export const clearHistory = async (): Promise<void> => {
  await callApi('history', 'drop');
  await callApi('history', 'create');
};

// --- Image History (Gallery) ---
export const getImageHistory = async (): Promise<GeneratedImage[]> => {
  const res = await callApi('image_history', 'find', {});
  return (res.data || [])
    .map(normalizeItem)
    .sort((a: any, b: any) => b.timestamp - a.timestamp);
};

export const saveImageToHistory = async (image: GeneratedImage): Promise<GeneratedImage> => {
  const remoteUrl = await maybeUploadImage(image.url, 'preview');
  const finalImage = { ...image, url: remoteUrl };
  await callApi('image_history', 'insert', finalImage);
  return finalImage;
};

export const clearImageHistory = async (): Promise<void> => {
  await callApi('image_history', 'drop');
  await callApi('image_history', 'create');
};

// --- Saved Prompts (Text Vault) ---
export const getSavedPrompts = async (): Promise<SavedPrompt[]> => {
  const res = await callApi('saved_prompts', 'find', {});
  return (res.data || [])
    .map(normalizeItem)
    .sort((a: any, b: any) => b.timestamp - a.timestamp);
};

export const saveSavedPrompt = async (content: string): Promise<SavedPrompt> => {
  const item = { content, timestamp: Date.now() };
  const res = await callApi('saved_prompts', 'insert', item);
  const id = res.id || (res.data && (res.data.id || res.data._id)) || `ps_${Date.now()}`;
  return { ...item, id: String(id) };
};

export const deleteSavedPrompt = async (id: string): Promise<void> => {
  await callApi('saved_prompts', 'delete', { id: id });
};

export const clearSavedPrompts = async (): Promise<void> => {
  await callApi('saved_prompts', 'drop');
  await callApi('saved_prompts', 'create');
};

// --- Saved Images (Image Vault) ---
export const getSavedImages = async (): Promise<SavedImage[]> => {
  const res = await callApi('saved_images', 'find', {});
  return (res.data || [])
    .map(normalizeItem)
    .sort((a: any, b: any) => b.timestamp - a.timestamp);
};

export const saveSavedImage = async (image: GeneratedImage): Promise<SavedImage> => {
  const remoteUrl = await maybeUploadImage(image.url, 'vault');
  const finalImage = { ...image, url: remoteUrl, timestamp: Date.now() };
  const res = await callApi('saved_images', 'insert', finalImage);
  const id = res.id || (res.data && (res.data.id || res.data._id)) || `is_${Date.now()}`;
  return { ...finalImage, id: String(id) };
};

export const deleteSavedImage = async (id: string): Promise<void> => {
  await callApi('saved_images', 'delete', { id: id });
};

export const clearSavedImages = async (): Promise<void> => {
  await callApi('saved_images', 'drop');
  await callApi('saved_images', 'create');
};

// --- Token Usage ---
export const getTokenUsage = async (): Promise<TokenUsage> => {
  const res = await callApi('usage', 'find', { type: 'tokens' });
  if (res.data && res.data.length > 0) return res.data[0];
  return { input: 0, output: 0, total: 0 };
};

export const incrementTokenUsage = async (inputTokens: number, outputTokens: number) => {
  const current = await getTokenUsage();
  const next = {
    type: 'tokens',
    input: current.input + inputTokens,
    output: current.output + outputTokens,
    total: current.total + inputTokens + outputTokens
  };
  
  const existingRes = await callApi('usage', 'find', { type: 'tokens' });
  if (existingRes.data && existingRes.data.length > 0) {
    await callApi('usage', 'update', { 
        query: { type: 'tokens' }, 
        update: { "$set": next } 
    });
  } else {
    await callApi('usage', 'insert', next);
  }
  window.dispatchEvent(new CustomEvent('token-usage-updated'));
};

// --- Export/Import ---
export const exportData = async (): Promise<string> => {
  const [blocks, savedPrompts, savedImages, history] = await Promise.all([
    getBlocks(),
    getSavedPrompts(),
    getSavedImages(),
    getHistory()
  ]);
  return JSON.stringify({ blocks, savedPrompts, savedImages, history, timestamp: Date.now() }, null, 2);
};

export const importData = async (json: string): Promise<void> => {
  const data = JSON.parse(json);
  if (data.blocks) {
    await callApi('blocks', 'drop');
    await callApi('blocks', 'create');
    for (const b of data.blocks) await callApi('blocks', 'insert', b);
  }
};
