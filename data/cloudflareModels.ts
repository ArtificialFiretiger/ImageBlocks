export type CloudflareInputFormat = 'json' | 'multipart';

export interface CloudflareImageModel {
  id: string;
  name: string;
  provider: string;
  description: string;
  badge: string;
  inputFormat: CloudflareInputFormat;
  supportsSteps: boolean;
  defaultSteps: number;
  minSteps: number;
  maxSteps: number;
  supportsGuidance: boolean;
  defaultGuidance: number;
  supportsNegativePrompt: boolean;
  supportsSeed: boolean;
  supportsDimensions: boolean;
  stepsParamName: 'steps' | 'num_steps';
}

export interface CloudflareResolutionPreset {
  label: string;
  width: number;
  height: number;
}

export const CLOUDFLARE_RESOLUTION_PRESETS: CloudflareResolutionPreset[] = [
  { label: '1:1 (1024×1024)', width: 1024, height: 1024 },
  { label: '4:3 (1024×768)', width: 1024, height: 768 },
  { label: '3:4 (768×1024)', width: 768, height: 1024 },
  { label: '16:9 (1280×720)', width: 1280, height: 720 },
  { label: '9:16 (720×1280)', width: 720, height: 1280 },
  { label: 'Fast 1:1 (512×512)', width: 512, height: 512 },
];

export const CLOUDFLARE_IMAGE_MODELS: CloudflareImageModel[] = [
  {
    id: '@cf/black-forest-labs/flux-1-schnell',
    name: 'FLUX.1 [schnell]',
    provider: 'Black Forest Labs',
    description: 'Fast 12B rectified flow model with strong prompt adherence.',
    badge: 'Fast',
    inputFormat: 'json',
    supportsSteps: true,
    defaultSteps: 4,
    minSteps: 1,
    maxSteps: 8,
    supportsGuidance: false,
    defaultGuidance: 3.5,
    supportsNegativePrompt: false,
    supportsSeed: false,
    supportsDimensions: false,
    stepsParamName: 'steps',
  },
  {
    id: '@cf/black-forest-labs/flux-2-dev',
    name: 'FLUX.2 [dev]',
    provider: 'Black Forest Labs',
    description: 'High-detail flagship generator with realistic lighting and textures.',
    badge: 'Quality',
    inputFormat: 'multipart',
    supportsSteps: true,
    defaultSteps: 25,
    minSteps: 1,
    maxSteps: 50,
    supportsGuidance: false,
    defaultGuidance: 3.5,
    supportsNegativePrompt: false,
    supportsSeed: false,
    supportsDimensions: true,
    stepsParamName: 'steps',
  },
  {
    id: '@cf/black-forest-labs/flux-2-klein-4b',
    name: 'FLUX.2 [klein] 4B',
    provider: 'Black Forest Labs',
    description: 'Distilled ultra-fast model tuned for rapid previews (fixed 4 steps).',
    badge: 'Turbo',
    inputFormat: 'multipart',
    supportsSteps: false,
    defaultSteps: 4,
    minSteps: 4,
    maxSteps: 4,
    supportsGuidance: false,
    defaultGuidance: 3.5,
    supportsNegativePrompt: false,
    supportsSeed: false,
    supportsDimensions: true,
    stepsParamName: 'steps',
  },
  {
    id: '@cf/black-forest-labs/flux-2-klein-9b',
    name: 'FLUX.2 [klein] 9B',
    provider: 'Black Forest Labs',
    description: 'Larger distilled FLUX.2 balancing crisp quality and low latency.',
    badge: 'Balanced',
    inputFormat: 'multipart',
    supportsSteps: false,
    defaultSteps: 4,
    minSteps: 4,
    maxSteps: 4,
    supportsGuidance: false,
    defaultGuidance: 3.5,
    supportsNegativePrompt: false,
    supportsSeed: false,
    supportsDimensions: true,
    stepsParamName: 'steps',
  },
  {
    id: '@cf/leonardo/phoenix-1.0',
    name: 'Leonardo Phoenix 1.0',
    provider: 'Leonardo.Ai',
    description: 'Strong prompt fidelity, creative styling, and accurate text rendering.',
    badge: 'Creative',
    inputFormat: 'json',
    supportsSteps: true,
    defaultSteps: 25,
    minSteps: 1,
    maxSteps: 50,
    supportsGuidance: true,
    defaultGuidance: 2,
    supportsNegativePrompt: true,
    supportsSeed: true,
    supportsDimensions: true,
    stepsParamName: 'num_steps',
  },
  {
    id: '@cf/leonardo/lucid-origin',
    name: 'Leonardo Lucid Origin',
    provider: 'Leonardo.Ai',
    description: 'Clean photorealism and sharp graphic aesthetics with flexible sizing.',
    badge: 'Photoreal',
    inputFormat: 'json',
    supportsSteps: true,
    defaultSteps: 25,
    minSteps: 1,
    maxSteps: 40,
    supportsGuidance: true,
    defaultGuidance: 4.5,
    supportsNegativePrompt: false,
    supportsSeed: true,
    supportsDimensions: true,
    stepsParamName: 'num_steps',
  },
  {
    id: '@cf/stabilityai/stable-diffusion-xl-base-1.0',
    name: 'SDXL Base 1.0',
    provider: 'Stability AI',
    description: 'Versatile open-weights model with negative prompts and guidance control.',
    badge: 'Classic',
    inputFormat: 'json',
    supportsSteps: true,
    defaultSteps: 20,
    minSteps: 1,
    maxSteps: 20,
    supportsGuidance: true,
    defaultGuidance: 7.5,
    supportsNegativePrompt: true,
    supportsSeed: true,
    supportsDimensions: true,
    stepsParamName: 'num_steps',
  },
  {
    id: '@cf/bytedance/stable-diffusion-xl-lightning',
    name: 'SDXL Lightning',
    provider: 'ByteDance',
    description: 'Distilled SDXL producing high-res renders in very few steps.',
    badge: 'Fast',
    inputFormat: 'json',
    supportsSteps: true,
    defaultSteps: 8,
    minSteps: 1,
    maxSteps: 20,
    supportsGuidance: true,
    defaultGuidance: 2,
    supportsNegativePrompt: true,
    supportsSeed: true,
    supportsDimensions: true,
    stepsParamName: 'num_steps',
  },
  {
    id: '@cf/lykon/dreamshaper-8-lcm',
    name: 'DreamShaper 8 LCM',
    provider: 'Lykon',
    description: 'Fast stylized model suited for illustrative and fantasy scenes.',
    badge: 'Artistic',
    inputFormat: 'json',
    supportsSteps: true,
    defaultSteps: 8,
    minSteps: 1,
    maxSteps: 20,
    supportsGuidance: true,
    defaultGuidance: 7.5,
    supportsNegativePrompt: true,
    supportsSeed: true,
    supportsDimensions: true,
    stepsParamName: 'num_steps',
  },
];

export const DEFAULT_CLOUDFLARE_MODEL_ID = CLOUDFLARE_IMAGE_MODELS[0].id;

export const CLOUDFLARE_MODEL_MAP: Record<string, CloudflareImageModel> = Object.fromEntries(
  CLOUDFLARE_IMAGE_MODELS.map((model) => [model.id, model])
);
