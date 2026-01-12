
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

export interface CharacterSubBlock {
  id: string;
  type: 'genre' | 'role' | 'traits' | 'environment' | 'props';
  label: string;
  text: string;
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
  CHARACTER_GEN = 'CHARACTER_GEN'
}

declare global {
  interface Window {
    google?: any;
  }
}
