
import { PromptBlock, GeneratedImage, SavedPrompt, SavedImage, CharacterSubBlock, SavedMusicPlan, MusicVideoPlan } from '../types';
import { cleanSpaces, formatPromptForCopy } from './textUtils';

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

const getEffectiveUserId = (): string => {
  return currentUserId || 'default-user';
};

// --- Local Storage Helpers for Instant & Resilient Persistence ---
const getLocalKey = (type: string, userId?: string): string => {
  return `promptforge_${type}_${userId || getEffectiveUserId()}`;
};

const readLocal = <T>(type: string): T[] => {
  try {
    const primaryKey = getLocalKey(type);
    const raw = localStorage.getItem(primaryKey);
    if (raw) {
      return JSON.parse(raw) as T[];
    }

    // Backwards compatibility fallback to check prior keys (e.g. local-id, guest)
    const fallbackKeys = [
      getLocalKey(type, 'local-id'),
      getLocalKey(type, 'guest')
    ];
    for (const key of fallbackKeys) {
      const fallbackRaw = localStorage.getItem(key);
      if (fallbackRaw) {
        try {
          const parsed = JSON.parse(fallbackRaw) as T[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            // Migrate to primary key
            localStorage.setItem(primaryKey, fallbackRaw);
            return parsed;
          }
        } catch (err) {}
      }
    }

    return [];
  } catch (e) {
    console.warn(`Failed to read local storage for ${type}`, e);
    return [];
  }
};

const writeLocal = <T>(type: string, data: T[]): void => {
  try {
    localStorage.setItem(getLocalKey(type), JSON.stringify(data));
  } catch (e) {
    console.warn(`Failed to write local storage for ${type}`, e);
  }
};

/**
 * Core Database Interaction Helper with safe timeout & error catching
 */
async function callDb(action: string, collection: string = COLLECTION, body: any = null) {
  try {
    const url = `${API_URL}?action=${action}&collection=${collection}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(url, {
      method: body ? 'POST' : 'GET',
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : null,
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    
    const result = await response.json();
    if (!result.success) {
      console.warn(`DB error during ${action}:`, result.error);
      return null;
    }
    return result.data; 
  } catch (err) {
    console.warn(`Remote DB call failed for ${action}:`, err);
    return null;
  }
}

/**
 * Fetch items by type and current user using the 'find' action with local cache fallback
 */
async function getItemsByType<T extends { id?: string }>(type: string): Promise<T[]> {
  const userId = getEffectiveUserId();
  const localItems = readLocal<T>(type);

  try {
    const remoteItems = await callDb('find', COLLECTION, { type, userId });
    if (Array.isArray(remoteItems) && remoteItems.length > 0) {
      // Merge remote items with local items (preserving any locally saved that haven't synced yet)
      const mergedMap = new Map<string, T>();
      localItems.forEach(item => {
        if (item.id) mergedMap.set(item.id, item);
      });
      remoteItems.forEach((item: any) => {
        if (item.id) mergedMap.set(item.id, item);
      });
      const merged = Array.from(mergedMap.values());
      writeLocal(type, merged);
      return merged;
    }
  } catch (e) {
    console.warn(`Remote fetch failed for ${type}, using local cache`, e);
  }

  return localItems;
}

// --- Upload Helper ---
export const uploadFile = async (file: File): Promise<string> => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    const response = await fetch(`${API_URL}?action=upload`, {
      method: 'POST',
      body: formData
    });
    const result = await response.json();
    if (result.success && (result.url || result.data?.url)) {
      return result.url || result.data?.url;
    }
  } catch (e) {
    console.warn("Upload to remote failed, converting to data URL", e);
  }

  // Fallback to local Data URL
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// --- Blocks ---
export const getBlocks = async (): Promise<PromptBlock[]> => {
  const items = await getItemsByType<PromptBlock>('block');
  return items
    .map((b) => ({
      ...b,
      title: cleanSpaces(b.title),
      content: formatPromptForCopy(b.content),
      tag: cleanSpaces(b.tag) || 'General',
      subTag: b.subTag ? cleanSpaces(b.subTag) : undefined,
    }))
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
};

export const saveBlock = async (data: Omit<PromptBlock, 'id' | 'createdAt'>): Promise<PromptBlock> => {
  const userId = getEffectiveUserId();
  const newBlock: PromptBlock = {
    title: cleanSpaces(data.title),
    content: formatPromptForCopy(data.content),
    tag: cleanSpaces(data.tag) || 'General',
    subTag: data.subTag ? (cleanSpaces(data.subTag) || undefined) : undefined,
    isFavorite: !!data.isFavorite,
    userId,
    type: 'block',
    id: `block_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: Date.now()
  } as any;

  // 1. Immediately save to local storage cache
  const localBlocks = readLocal<PromptBlock>('block');
  const updatedLocal = [newBlock, ...localBlocks.filter(b => b.id !== newBlock.id)];
  writeLocal('block', updatedLocal);

  // 2. Synchronize with remote DB asynchronously
  callDb('insert', COLLECTION, newBlock).catch(e => {
    console.warn("Background sync of block insert failed", e);
  });

  return newBlock;
};

export const saveBlocksBatch = async (items: Omit<PromptBlock, 'id' | 'createdAt'>[]): Promise<PromptBlock[]> => {
  if (items.length === 0) return [];
  const userId = getEffectiveUserId();
  const localBlocks = readLocal<PromptBlock>('block');
  const existingKeys = new Set(
    localBlocks.map(b => `${cleanSpaces(b.tag).toLowerCase()}::${cleanSpaces(b.title).toLowerCase()}`)
  );

  const baseTime = Date.now();
  const newBlocks: PromptBlock[] = [];

  items.forEach((data, idx) => {
    const cleanTitle = cleanSpaces(data.title);
    const cleanTag = cleanSpaces(data.tag) || 'General';
    const key = `${cleanTag.toLowerCase()}::${cleanTitle.toLowerCase()}`;
    if (existingKeys.has(key)) return;
    existingKeys.add(key);

    newBlocks.push({
      title: cleanTitle,
      content: formatPromptForCopy(data.content),
      tag: cleanTag,
      subTag: data.subTag ? (cleanSpaces(data.subTag) || undefined) : undefined,
      isFavorite: !!data.isFavorite,
      userId,
      type: 'block',
      id: `block_${baseTime}_${idx}_${Math.random().toString(36).substr(2, 6)}`,
      createdAt: baseTime - idx
    } as any);
  });

  if (newBlocks.length > 0) {
    writeLocal('block', [...newBlocks, ...localBlocks]);
  }

  return newBlocks;
};

export const updateBlock = async (id: string, data: Partial<PromptBlock>): Promise<PromptBlock> => {
  const localBlocks = readLocal<PromptBlock>('block');
  const existing = localBlocks.find(b => b.id === id);

  const updatedBlock: PromptBlock = {
    id,
    title: data.title !== undefined ? cleanSpaces(data.title) : cleanSpaces(existing?.title || ''),
    content: data.content !== undefined ? formatPromptForCopy(data.content) : formatPromptForCopy(existing?.content || ''),
    tag: data.tag !== undefined ? (cleanSpaces(data.tag) || 'General') : (cleanSpaces(existing?.tag || '') || 'General'),
    subTag: data.subTag !== undefined ? (cleanSpaces(data.subTag) || undefined) : existing?.subTag,
    isFavorite: data.isFavorite !== undefined ? data.isFavorite : existing?.isFavorite,
    createdAt: existing?.createdAt || Date.now(),
  };

  // 1. Update local storage cache immediately
  const updatedLocal = localBlocks.map(b => b.id === id ? { ...b, ...updatedBlock } : b);
  writeLocal('block', updatedLocal);

  // 2. Sync to remote DB asynchronously
  callDb('update', COLLECTION, {
    query: { id },
    update: { "$set": data }
  }).catch(e => {
    console.warn("Background sync of block update failed", e);
  });

  return updatedBlock;
};

export const deleteBlock = async (id: string): Promise<void> => {
  // 1. Remove from local storage
  const localBlocks = readLocal<PromptBlock>('block');
  writeLocal('block', localBlocks.filter(b => b.id !== id));

  // 2. Sync to remote DB
  callDb('delete', COLLECTION, { id }).catch(e => {
    console.warn("Background sync of block delete failed", e);
  });
};

// --- Character Snippets ---
export const getCharacterSnippets = async (): Promise<CharacterSubBlock[]> => {
  const items = await getItemsByType<CharacterSubBlock>('character_snippet');
  return items.map((s) => ({
    ...s,
    label: cleanSpaces(s.label),
    text: cleanSpaces(s.text),
  }));
};

export const saveCharacterSnippet = async (snippet: Omit<CharacterSubBlock, 'id'>): Promise<CharacterSubBlock> => {
  const userId = getEffectiveUserId();
  const newSnippet: CharacterSubBlock = {
    ...snippet,
    label: cleanSpaces(snippet.label),
    text: cleanSpaces(snippet.text),
    id: `cs_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  };

  const local = readLocal<CharacterSubBlock>('character_snippet');
  writeLocal('character_snippet', [newSnippet, ...local]);

  callDb('insert', COLLECTION, { ...newSnippet, userId, type: 'character_snippet' }).catch(e => {
    console.warn("Background sync of character snippet failed", e);
  });

  return newSnippet;
};

export const deleteCharacterSnippet = async (id: string): Promise<void> => {
  const local = readLocal<CharacterSubBlock>('character_snippet');
  writeLocal('character_snippet', local.filter(s => s.id !== id));
  callDb('delete', COLLECTION, { id }).catch(e => console.warn(e));
};

// --- History (Recents) ---
export const getHistory = async (): Promise<string[]> => {
  const items = await getItemsByType<{ content: string, timestamp: number, id?: string }>('history');
  return items
    .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
    .map(h => formatPromptForCopy(h.content))
    .filter(Boolean);
};

export const saveHistory = async (content: string): Promise<void> => {
  const cleanContent = formatPromptForCopy(content);
  if (!cleanContent) return;
  const userId = getEffectiveUserId();
  const newHistory = {
    content: cleanContent,
    timestamp: Date.now(),
    type: 'history',
    userId,
    id: `hist_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  };

  const local = readLocal<{ content: string, timestamp: number, id: string }>('history');
  writeLocal('history', [newHistory, ...local.slice(0, 49)]);

  callDb('insert', COLLECTION, newHistory).catch(e => console.warn(e));
};

export const clearHistory = async (): Promise<void> => {
  writeLocal('history', []);
  callDb('delete', COLLECTION, { type: 'history', userId: getEffectiveUserId() }).catch(e => console.warn(e));
};

// --- Saved Music Plans ---
export const getSavedMusicPlans = async (): Promise<SavedMusicPlan[]> => {
  const items = await getItemsByType<SavedMusicPlan>('music_plan');
  return items.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
};

export const saveMusicPlan = async (plan: MusicVideoPlan): Promise<SavedMusicPlan> => {
  const userId = getEffectiveUserId();
  const newItem: SavedMusicPlan = {
    ...plan,
    id: `mp_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    timestamp: Date.now(),
    userId
  };

  const local = readLocal<SavedMusicPlan>('music_plan');
  writeLocal('music_plan', [newItem, ...local]);

  callDb('insert', COLLECTION, { ...newItem, type: 'music_plan' }).catch(e => console.warn(e));
  return newItem;
};

export const deleteMusicPlan = async (id: string): Promise<void> => {
  const local = readLocal<SavedMusicPlan>('music_plan');
  writeLocal('music_plan', local.filter(p => p.id !== id));
  callDb('delete', COLLECTION, { id }).catch(e => console.warn(e));
};

// --- Saved Prompts ---
export const getSavedPrompts = async (): Promise<SavedPrompt[]> => {
  const items = await getItemsByType<SavedPrompt>('saved_prompt');
  return items
    .map((p) => ({
      ...p,
      content: formatPromptForCopy(p.content),
    }))
    .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
};

export const saveSavedPrompt = async (content: string, imageUrl?: string): Promise<SavedPrompt> => {
  const userId = getEffectiveUserId();
  const newItem: SavedPrompt = {
    id: `ps_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    content: formatPromptForCopy(content),
    timestamp: Date.now(),
    imageUrl
  };

  const local = readLocal<SavedPrompt>('saved_prompt');
  writeLocal('saved_prompt', [newItem, ...local]);

  callDb('insert', COLLECTION, { ...newItem, type: 'saved_prompt', userId }).catch(e => console.warn(e));
  return newItem;
};

export const deleteSavedPrompt = async (id: string): Promise<void> => {
  const local = readLocal<SavedPrompt>('saved_prompt');
  writeLocal('saved_prompt', local.filter(p => p.id !== id));
  callDb('delete', COLLECTION, { id }).catch(e => console.warn(e));
};

export const clearSavedPrompts = async (): Promise<void> => {
  writeLocal('saved_prompt', []);
  callDb('delete', COLLECTION, { type: 'saved_prompt', userId: getEffectiveUserId() }).catch(e => console.warn(e));
};

// --- Saved Images ---
export const getSavedImages = async (): Promise<SavedImage[]> => {
  const items = await getItemsByType<SavedImage>('saved_image');
  return items.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
};

export const saveSavedImage = async (image: GeneratedImage): Promise<SavedImage> => {
  const userId = getEffectiveUserId();
  const newItem: SavedImage = {
    ...image,
    id: `is_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    timestamp: Date.now()
  };

  const local = readLocal<SavedImage>('saved_image');
  writeLocal('saved_image', [newItem, ...local]);

  callDb('insert', COLLECTION, { ...newItem, type: 'saved_image', userId }).catch(e => console.warn(e));
  return newItem;
};

export const deleteSavedImage = async (id: string): Promise<void> => {
  const local = readLocal<SavedImage>('saved_image');
  writeLocal('saved_image', local.filter(img => img.id !== id));
  callDb('delete', COLLECTION, { id }).catch(e => console.warn(e));
};

export const clearSavedImages = async (): Promise<void> => {
  writeLocal('saved_image', []);
  callDb('delete', COLLECTION, { type: 'saved_image', userId: getEffectiveUserId() }).catch(e => console.warn(e));
};

// --- Token Usage ---
export const getTokenUsage = async (): Promise<TokenUsage> => {
  const localUsage = readLocal<any>('usage');
  if (localUsage.length > 0 && localUsage[0].payload) {
    return {
      input: Number(localUsage[0].payload.input) || 0,
      output: Number(localUsage[0].payload.output) || 0,
      total: Number(localUsage[0].payload.total) || 0
    };
  }

  const defaultUsage = { input: 0, output: 0, total: 0 };
  try {
    const usageItems = await getItemsByType<any>('usage');
    const userUsage = usageItems.find(item => item.userId === getEffectiveUserId());
    if (userUsage && userUsage.payload) {
      return {
        input: Number(userUsage.payload.input) || 0,
        output: Number(userUsage.payload.output) || 0,
        total: Number(userUsage.payload.total) || 0
      };
    }
  } catch (e) {
    // Fallback to default
  }
  return defaultUsage;
};

export const incrementTokenUsage = async (inputTokens: number, outputTokens: number) => {
  const userId = getEffectiveUserId();
  const current = await getTokenUsage();
  const next = {
    input: current.input + inputTokens,
    output: current.output + outputTokens,
    total: current.total + inputTokens + outputTokens
  };

  writeLocal('usage', [{ id: `usage_${userId}`, userId, payload: next }]);

  const usageItems = await getItemsByType<any>('usage');
  const userUsage = usageItems.find(item => item.userId === userId);

  if (userUsage) {
    callDb('update', COLLECTION, {
      query: { id: userUsage.id },
      update: { "$set": { payload: next } }
    }).catch(e => console.warn(e));
  } else {
    callDb('insert', COLLECTION, { 
      id: `usage_${userId}`, 
      type: 'usage', 
      userId, 
      payload: next 
    }).catch(e => console.warn(e));
  }
  
  window.dispatchEvent(new CustomEvent('token-usage-updated'));
};

// --- Export/Import ---
export const exportData = async (): Promise<string> => {
  const blocks = await getBlocks();
  const savedPrompts = await getSavedPrompts();
  const savedImages = await getSavedImages();
  const musicPlans = await getSavedMusicPlans();
  const history = await getHistory();

  const formatted = {
    blocks,
    savedPrompts,
    savedImages,
    musicPlans,
    history,
    timestamp: Date.now()
  };
  return JSON.stringify(formatted, null, 2);
};

export const importData = async (json: string): Promise<void> => {
  const data = JSON.parse(json);
  if (data.blocks && Array.isArray(data.blocks)) {
    for (const b of data.blocks) {
      await saveBlock(b);
    }
  }
  if (data.savedPrompts && Array.isArray(data.savedPrompts)) {
    for (const p of data.savedPrompts) {
      await saveSavedPrompt(p.content, p.imageUrl);
    }
  }
  if (data.savedImages && Array.isArray(data.savedImages)) {
    for (const i of data.savedImages) {
      await saveSavedImage(i);
    }
  }
  if (data.musicPlans && Array.isArray(data.musicPlans)) {
    for (const m of data.musicPlans) {
      await saveMusicPlan(m);
    }
  }
  if (data.history && Array.isArray(data.history)) {
    for (const content of data.history) {
      await saveHistory(content);
    }
  }
};

