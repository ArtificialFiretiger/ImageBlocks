
import { PromptBlock, GeneratedImage, SavedPrompt, SavedImage, CharacterSubBlock } from '../types';

const PREFIX = 'promptforge';

// Module-level state for the current user to ensure isolation in localStorage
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
 * Helper to get user-specific storage key
 */
const getStorageKey = (collection: string) => {
  const sanitizedUserId = (currentUserId || 'guest').replace(/[^a-zA-Z0-9]/g, '_');
  return `${PREFIX}_${sanitizedUserId}_${collection}`;
};

/**
 * Generic localStorage helpers
 */
const getLocal = <T>(collection: string): T[] => {
  const key = getStorageKey(collection);
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const setLocal = <T>(collection: string, data: T[]): void => {
  const key = getStorageKey(collection);
  localStorage.setItem(key, JSON.stringify(data));
};

// --- Upload Helper (Simulated for Local Storage using Base64) ---
export const uploadFile = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// --- Blocks ---
export const getBlocks = async (): Promise<PromptBlock[]> => {
  return getLocal<PromptBlock>('blocks').sort((a, b) => b.createdAt - a.createdAt);
};

export const saveBlock = async (data: Omit<PromptBlock, 'id' | 'createdAt'>): Promise<PromptBlock> => {
  const blocks = getLocal<PromptBlock>('blocks');
  const newBlock: PromptBlock = {
    ...data,
    id: `block_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: Date.now()
  };
  blocks.push(newBlock);
  setLocal('blocks', blocks);
  return newBlock;
};

export const updateBlock = async (id: string, data: Partial<PromptBlock>): Promise<PromptBlock> => {
  const blocks = getLocal<PromptBlock>('blocks');
  const index = blocks.findIndex(b => b.id === id);
  if (index === -1) throw new Error("Block not found");
  
  blocks[index] = { ...blocks[index], ...data };
  setLocal('blocks', blocks);
  return blocks[index];
};

export const deleteBlock = async (id: string): Promise<void> => {
  const blocks = getLocal<PromptBlock>('blocks');
  const filtered = blocks.filter(b => b.id !== id);
  setLocal('blocks', filtered);
};

// --- Character Snippets ---
export const getCharacterSnippets = async (): Promise<CharacterSubBlock[]> => {
  return getLocal<CharacterSubBlock>('character_snippets');
};

export const saveCharacterSnippet = async (snippet: Omit<CharacterSubBlock, 'id'>): Promise<CharacterSubBlock> => {
  const snippets = getLocal<CharacterSubBlock>('character_snippets');
  const newSnippet: CharacterSubBlock = {
    ...snippet,
    id: `cs_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  };
  snippets.push(newSnippet);
  setLocal('character_snippets', snippets);
  return newSnippet;
};

export const deleteCharacterSnippet = async (id: string): Promise<void> => {
  const snippets = getLocal<CharacterSubBlock>('character_snippets');
  const filtered = snippets.filter(s => s.id !== id);
  setLocal('character_snippets', filtered);
};

// --- History (Recents) ---
export const getHistory = async (): Promise<string[]> => {
  const items = getLocal<{content: string, timestamp: number}>('history');
  return items.sort((a, b) => b.timestamp - a.timestamp).map(h => h.content);
};

export const saveHistory = async (content: string): Promise<void> => {
  if (!content.trim()) return;
  const history = getLocal<{content: string, timestamp: number}>('history');
  history.push({ content, timestamp: Date.now() });
  // Keep last 50
  const limited = history.sort((a, b) => b.timestamp - a.timestamp).slice(0, 50);
  setLocal('history', limited);
};

export const clearHistory = async (): Promise<void> => {
  setLocal('history', []);
};

// --- Image History (Gallery) ---
export const getImageHistory = async (): Promise<GeneratedImage[]> => {
  return getLocal<GeneratedImage>('image_history').sort((a, b) => b.timestamp - a.timestamp);
};

export const saveImageToHistory = async (image: GeneratedImage): Promise<GeneratedImage> => {
  const history = getLocal<GeneratedImage>('image_history');
  history.push(image);
  const limited = history.sort((a, b) => b.timestamp - a.timestamp).slice(0, 30);
  setLocal('image_history', limited);
  return image;
};

export const clearImageHistory = async (): Promise<void> => {
  setLocal('image_history', []);
};

// --- Saved Prompts ---
export const getSavedPrompts = async (): Promise<SavedPrompt[]> => {
  return getLocal<SavedPrompt>('saved_prompts').sort((a, b) => b.timestamp - a.timestamp);
};

export const saveSavedPrompt = async (content: string): Promise<SavedPrompt> => {
  const saved = getLocal<SavedPrompt>('saved_prompts');
  const newItem: SavedPrompt = {
    id: `ps_${Date.now()}`,
    content,
    timestamp: Date.now()
  };
  saved.push(newItem);
  setLocal('saved_prompts', saved);
  return newItem;
};

export const deleteSavedPrompt = async (id: string): Promise<void> => {
  const saved = getLocal<SavedPrompt>('saved_prompts');
  setLocal('saved_prompts', saved.filter(p => p.id !== id));
};

export const clearSavedPrompts = async (): Promise<void> => {
  setLocal('saved_prompts', []);
};

// --- Saved Images ---
export const getSavedImages = async (): Promise<SavedImage[]> => {
  return getLocal<SavedImage>('saved_images').sort((a, b) => b.timestamp - a.timestamp);
};

export const saveSavedImage = async (image: GeneratedImage): Promise<SavedImage> => {
  const saved = getLocal<SavedImage>('saved_images');
  const newItem: SavedImage = {
    ...image,
    id: `is_${Date.now()}`,
    timestamp: Date.now()
  };
  saved.push(newItem);
  setLocal('saved_images', saved);
  return newItem;
};

export const deleteSavedImage = async (id: string): Promise<void> => {
  const saved = getLocal<SavedImage>('saved_images');
  setLocal('saved_images', saved.filter(i => i.id !== id));
};

export const clearSavedImages = async (): Promise<void> => {
  setLocal('saved_images', []);
};

// --- Token Usage ---
export const getTokenUsage = async (): Promise<TokenUsage> => {
  const key = getStorageKey('usage');
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : { input: 0, output: 0, total: 0 };
};

export const incrementTokenUsage = async (inputTokens: number, outputTokens: number) => {
  const current = await getTokenUsage();
  const next = {
    input: current.input + inputTokens,
    output: current.output + outputTokens,
    total: current.total + inputTokens + outputTokens
  };
  localStorage.setItem(getStorageKey('usage'), JSON.stringify(next));
  window.dispatchEvent(new CustomEvent('token-usage-updated'));
};

// --- Export/Import ---
export const exportData = async (): Promise<string> => {
  const data = {
    blocks: await getBlocks(),
    savedPrompts: await getSavedPrompts(),
    savedImages: await getSavedImages(),
    history: await getHistory(),
    timestamp: Date.now()
  };
  return JSON.stringify(data, null, 2);
};

export const importData = async (json: string): Promise<void> => {
  const data = JSON.parse(json);
  if (data.blocks) setLocal('blocks', data.blocks);
  if (data.savedPrompts) setLocal('saved_prompts', data.savedPrompts);
  if (data.savedImages) setLocal('saved_images', data.savedImages);
  if (data.history) setLocal('history', data.history.map((content: string) => ({ content, timestamp: Date.now() })));
};
