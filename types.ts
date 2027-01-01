
export interface PromptBlock {
  id: string;
  title: string;
  content: string;
  tag: string;
  subTag?: string;
  isFavorite?: boolean;
  createdAt: number;
}

export type BlockFormData = Omit<PromptBlock, 'id' | 'createdAt'>;

export interface MusicShot {
  timing: string;
  duration: string;
  visualDescription: string;
  aiPrompt: string;
}

export interface MusicVideoPlan {
  title: string;
  shots: MusicShot[];
}

export interface SavedMusicPlan extends MusicVideoPlan {
  id: string;
  timestamp: number;
  userId?: string;
}

export interface CharacterSubBlock {
  id: string;
  type: 'genre' | 'role' | 'traits' | 'environment' | 'props' | 'attire';
  label: string;
  text: string;
  category?: string;
  isCustom?: boolean;
}

export interface GeneratedImage {
  id?: string;
  url: string;
  prompt: string;
  timestamp: number;
  seed?: number;
  model?: string;
  modelName?: string;
  width?: number;
  height?: number;
  durationMs?: number;
  tags?: string[];
}

export interface SavedImage extends GeneratedImage {
  id: string;
}

export interface GalleryImage {
  id: string;
  filename: string;
  url: string;
  downloadUrl: string;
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

export interface SavedPrompt {
  id: string;
  content: string;
  timestamp: number;
  imageUrl?: string;
}

export interface GoogleUser {
  name: string;
  email: string;
  picture: string;
  sub: string;
}

export enum ViewMode {
  EDITOR = 'EDITOR',
  GALLERY = 'GALLERY',
  FOLDER_GALLERY = 'FOLDER_GALLERY',
  CHARACTER_GEN = 'CHARACTER_GEN',
  SURREAL_GEN = 'SURREAL_GEN',
  LANDSCAPE_GEN = 'LANDSCAPE_GEN',
  NATURE_GEN = 'NATURE_GEN',
  SCIFI_GEN = 'SCIFI_GEN',
  DRONE_GEN = 'DRONE_GEN',
  MARVEL_GEN = 'MARVEL_GEN',
  SETS_GEN = 'SETS_GEN',
  COSTUMES_GEN = 'COSTUMES_GEN',
  CHAR_SHEET_GEN = 'CHAR_SHEET_GEN',
  PROPS_GEN = 'PROPS_GEN',
  LOOP_GEN = 'LOOP_GEN'
}

// Define the AIStudio interface to satisfy global type requirements and resolve property type mismatch
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    google?: any;
    aistudio?: AIStudio;
  }
}
