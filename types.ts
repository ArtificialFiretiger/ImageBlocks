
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
  type: 'genre' | 'role' | 'traits' | 'environment' | 'props';
  label: string;
  text: string;
  category?: string;
  isCustom?: boolean;
}

export interface GeneratedImage {
  url: string;
  prompt: string;
  timestamp: number;
  seed?: number;
}

export interface SavedImage extends GeneratedImage {
  id: string;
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
  CHARACTER_GEN = 'CHARACTER_GEN',
  SURREAL_GEN = 'SURREAL_GEN',
  LANDSCAPE_GEN = 'LANDSCAPE_GEN',
  NATURE_GEN = 'NATURE_GEN',
  SCIFI_GEN = 'SCIFI_GEN',
  DRONE_GEN = 'DRONE_GEN',
  MARVEL_GEN = 'MARVEL_GEN'
}

export enum ModelType {
  FLASH = 'gemini-3-flash-preview',
  PRO = 'gemini-3-pro-preview'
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
