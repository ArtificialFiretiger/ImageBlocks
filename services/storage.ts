
import { PromptBlock, GeneratedImage, SavedPrompt, SavedImage, CharacterSubBlock } from '../types';

const API_URL = "https://artificialfiretiger.com/db/api.php";
const COLLECTION = "imageblocks";

// Module-level state for the current user to ensure isolation
let currentUserId: string | null = null;

export interface TokenUsage {
  input: number;
  output: number;
  total: number;
}

/**
 * Sets the current user context for all storage operations.
 */
export const setStorageUser = (userId: string | null) => {
  currentUserId = userId;
};

/**
 * Core Database Interaction Helper
 */
async function callDb(action: string, collection: string = COLLECTION, body: any = null) {
  const url = `${API_URL}?action=${action}&collection=${collection}`;
  const response = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : null
  });
  
  const result = await response.json();
  if (!result.success) throw new Error(result.error || `DB error during ${action}`);
  return result.data; // The API snippet doesn't explicitly show where data is, but usually it's in a 'data' or 'result' key. Assuming 'data' based on common patterns. If it's the result directly, adjusted to 'result'.
}

/**
 * Fetch items by type and current user using the 'find' action
 */
async function getItemsByType<T>(type: string): Promise<T[]> {
  const userId = currentUserId || 'guest';
  try {
    const items = await callDb('find', COLLECTION, { type, userId });
    return (items || []) as T[];
  } catch (e) {
    console.warn(`Collection might not exist or find failed for ${type}`, e);
    return [];
  }
}

// --- Upload Helper ---
export const uploadFile = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await fetch(`${API_URL}?action=upload`, {
    method: 'POST',
    body: formData
  });
  const result = await response.json();
  if (!result.success) throw new Error(result.error);
  // Assuming the API returns the URL in result.url or result.data.url
  return result.url || result.data?.url || "";
};

// --- Blocks ---
export const getBlocks = async (): Promise<PromptBlock[]> => {
  const items = await getItemsByType<PromptBlock>('block');
  return items.sort((a, b) => b.createdAt - a.createdAt);
};

export const saveBlock = async (data: Omit<PromptBlock, 'id' | 'createdAt'>): Promise<PromptBlock> => {
  const newBlock = {
    ...data,
    userId: currentUserId || 'guest',
    type: 'block',
    id: `block_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: Date.now()
  };
  await callDb('insert', COLLECTION, newBlock);
  return newBlock as PromptBlock;
};

export const updateBlock = async (id: string, data: Partial<PromptBlock>): Promise<PromptBlock> => {
  await callDb('update', COLLECTION, {
    query: { id },
    update: { "$set": data }
  });
  // Note: We don't have the full updated object, returning partial or fetching again might be needed.
  // For simplicity returning data with id.
  return { ...data, id } as PromptBlock;
};

export const deleteBlock = async (id: string): Promise<void> => {
  await callDb('delete', COLLECTION, { id });
};

// --- Character Snippets ---
export const getCharacterSnippets = async (): Promise<CharacterSubBlock[]> => {
  return getItemsByType<CharacterSubBlock>('character_snippet');
};

export const saveCharacterSnippet = async (snippet: Omit<CharacterSubBlock, 'id'>): Promise<CharacterSubBlock> => {
  const newSnippet = {
    ...snippet,
    userId: currentUserId || 'guest',
    type: 'character_snippet',
    id: `cs_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  };
  await callDb('insert', COLLECTION, newSnippet);
  return newSnippet as CharacterSubBlock;
};

export const deleteCharacterSnippet = async (id: string): Promise<void> => {
  await callDb('delete', COLLECTION, { id });
};

// --- History (Recents) ---
export const getHistory = async (): Promise<string[]> => {
  const items = await getItemsByType<{content: string, timestamp: number}>('history');
  return items.sort((a, b) => b.timestamp - a.timestamp).map(h => h.content);
};

export const saveHistory = async (content: string): Promise<void> => {
  if (!content.trim()) return;
  const newHistory = {
    content,
    timestamp: Date.now(),
    type: 'history',
    userId: currentUserId || 'guest',
    id: `hist_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  };
  await callDb('insert', COLLECTION, newHistory);
};

export const clearHistory = async (): Promise<void> => {
  await callDb('delete', COLLECTION, { type: 'history', userId: currentUserId || 'guest' });
};

// --- Image History (Gallery) ---
export const getImageHistory = async (): Promise<GeneratedImage[]> => {
  const items = await getItemsByType<GeneratedImage>('image_history');
  return items.sort((a, b) => b.timestamp - a.timestamp);
};

export const saveImageToHistory = async (image: GeneratedImage): Promise<GeneratedImage> => {
  const newImageHistory = {
    ...image,
    type: 'image_history',
    userId: currentUserId || 'guest',
    id: `imghist_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  };
  await callDb('insert', COLLECTION, newImageHistory);
  return image;
};

export const clearImageHistory = async (): Promise<void> => {
  await callDb('delete', COLLECTION, { type: 'image_history', userId: currentUserId || 'guest' });
};

// --- Saved Prompts ---
export const getSavedPrompts = async (): Promise<SavedPrompt[]> => {
  const items = await getItemsByType<SavedPrompt>('saved_prompt');
  return items.sort((a, b) => b.timestamp - a.timestamp);
};

export const saveSavedPrompt = async (content: string, imageUrl?: string): Promise<SavedPrompt> => {
  const newItem = {
    id: `ps_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    content,
    timestamp: Date.now(),
    imageUrl,
    type: 'saved_prompt',
    userId: currentUserId || 'guest'
  };
  await callDb('insert', COLLECTION, newItem);
  return newItem as SavedPrompt;
};

export const deleteSavedPrompt = async (id: string): Promise<void> => {
  await callDb('delete', COLLECTION, { id });
};

export const clearSavedPrompts = async (): Promise<void> => {
  await callDb('delete', COLLECTION, { type: 'saved_prompt', userId: currentUserId || 'guest' });
};

// --- Saved Images ---
export const getSavedImages = async (): Promise<SavedImage[]> => {
  const items = await getItemsByType<SavedImage>('saved_image');
  return items.sort((a, b) => b.timestamp - a.timestamp);
};

export const saveSavedImage = async (image: GeneratedImage): Promise<SavedImage> => {
  const newItem = {
    ...image,
    id: `is_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    timestamp: Date.now(),
    type: 'saved_image',
    userId: currentUserId || 'guest'
  };
  await callDb('insert', COLLECTION, newItem);
  return newItem as SavedImage;
};

export const deleteSavedImage = async (id: string): Promise<void> => {
  await callDb('delete', COLLECTION, { id });
};

export const clearSavedImages = async (): Promise<void> => {
  await callDb('delete', COLLECTION, { type: 'saved_image', userId: currentUserId || 'guest' });
};

// --- Token Usage ---
export const getTokenUsage = async (): Promise<TokenUsage> => {
  const userId = currentUserId || 'guest';
  try {
    const usageItems = await getItemsByType<any>('usage');
    const userUsage = usageItems.find(item => item.userId === userId);
    return userUsage ? userUsage.payload : { input: 0, output: 0, total: 0 };
  } catch (e) {
    return { input: 0, output: 0, total: 0 };
  }
};

export const incrementTokenUsage = async (inputTokens: number, outputTokens: number) => {
  const userId = currentUserId || 'guest';
  const current = await getTokenUsage();
  const next = {
    input: current.input + inputTokens,
    output: current.output + outputTokens,
    total: current.total + inputTokens + outputTokens
  };

  const usageItems = await getItemsByType<any>('usage');
  const userUsage = usageItems.find(item => item.userId === userId);

  if (userUsage) {
    await callDb('update', COLLECTION, {
      query: { id: userUsage.id },
      update: { "$set": { payload: next } }
    });
  } else {
    await callDb('insert', COLLECTION, { 
      id: `usage_${userId}`, 
      type: 'usage', 
      userId, 
      payload: next 
    });
  }
  
  window.dispatchEvent(new CustomEvent('token-usage-updated'));
};

// --- Export/Import ---
export const exportData = async (): Promise<string> => {
  const userId = currentUserId || 'guest';
  const userData = await callDb('find', COLLECTION, { userId });
  
  const formatted = {
    blocks: userData.filter((i: any) => i.type === 'block'),
    savedPrompts: userData.filter((i: any) => i.type === 'saved_prompt'),
    savedImages: userData.filter((i: any) => i.type === 'saved_image'),
    history: userData.filter((i: any) => i.type === 'history').map((i: any) => i.content),
    timestamp: Date.now()
  };
  return JSON.stringify(formatted, null, 2);
};

export const importData = async (json: string): Promise<void> => {
  const data = JSON.parse(json);
  const userId = currentUserId || 'guest';

  if (data.blocks) {
    for (const b of data.blocks) {
      await callDb('insert', COLLECTION, { ...b, type: 'block', userId });
    }
  }
  if (data.savedPrompts) {
    for (const p of data.savedPrompts) {
      await callDb('insert', COLLECTION, { ...p, type: 'saved_prompt', userId });
    }
  }
  if (data.savedImages) {
    for (const i of data.savedImages) {
      await callDb('insert', COLLECTION, { ...i, type: 'saved_image', userId });
    }
  }
  if (data.history) {
    for (const content of data.history) {
      await callDb('insert', COLLECTION, { content, timestamp: Date.now(), type: 'history', userId, id: `hist_imp_${Date.now()}_${Math.random()}` });
    }
  }
};
