import React, { useState } from 'react';
import {
  Cloud,
  Sparkles,
  Loader2,
  Download,
  Copy,
  Check,
  Trash2,
  ArrowUpRight,
  AlertCircle,
  Info,
  CheckCircle2,
  Image as ImageIcon,
  FolderOpen,
  Eye,
} from 'lucide-react';
import {
  CLOUDFLARE_RESOLUTION_PRESETS,
  type CloudflareImageModel,
  type ImageProviderId,
} from '../data/cloudflareModels';
import { type GalleryImage, type GeneratedImage } from '../types';
import {
  downloadDataUrlImage,
  type ProviderConfigStatus,
  type ReferenceImageItem,
} from '../services/cloudflare';
import { safeCopyToClipboard } from '../services/textUtils';
import {
  GenerationTagsField,
  ReferenceImagesField,
  type CloudflareGenerationSettings,
} from './CloudflareQuickBar';
import { ImageViewerModal } from './ImageViewerModal';

interface CloudflareStudioProps {
  prompt: string;
  setPrompt: (value: string) => void;
  models: CloudflareImageModel[];
  configured: boolean | null;
  configHint?: string;
  providerStatuses?: Partial<Record<ImageProviderId, ProviderConfigStatus>>;
  settings: CloudflareGenerationSettings;
  availableTags?: string[];
  galleryItems?: GalleryImage[];
  referenceImages?: ReferenceImageItem[];
  onChangeReferenceImages?: (items: ReferenceImageItem[]) => void;
  onSelectModel: (modelId: string) => void;
  onUpdateSettings: (patch: Partial<CloudflareGenerationSettings>) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  error: string | null;
  images: GeneratedImage[];
  onDeleteImage: (timestamp: number) => void;
  onUsePromptInEditor: (promptText: string) => void;
  onOpenFolderGallery?: () => void;
}

export const CloudflareStudio: React.FC<CloudflareStudioProps> = ({
  prompt,
  setPrompt,
  models,
  configured,
  configHint,
  providerStatuses,
  settings,
  availableTags = [],
  galleryItems = [],
  referenceImages = [],
  onChangeReferenceImages,
  onSelectModel,
  onUpdateSettings,
  onGenerate,
  isGenerating,
  error,
  images,
  onDeleteImage,
  onUsePromptInEditor,
  onOpenFolderGallery,
}) => {
  const [copiedKey, setCopiedKey] = useState<number | null>(null);
  const [providerFilter, setProviderFilter] = useState<'all' | ImageProviderId>('all');
  const [viewingIndex, setViewingIndex] = useState<number | null>(null);

  const selectedModel = models.find((m) => m.id === settings.selectedModelId) || models[0];
  const selectedProviderId: ImageProviderId =
    selectedModel?.apiProvider === 'pruna' ? 'pruna' : 'cloudflare';
  const activeProviderStatus = providerStatuses?.[selectedProviderId];
  const activeProviderConfigured =
    activeProviderStatus !== undefined ? activeProviderStatus.configured : configured;
  const activeProviderHint =
    activeProviderStatus?.configHint || (selectedProviderId === 'cloudflare' ? configHint : undefined);

  const visibleModels =
    providerFilter === 'all'
      ? models
      : models.filter((m) => (m.apiProvider === 'pruna' ? 'pruna' : 'cloudflare') === providerFilter);

  const maxRefCount = selectedModel?.supportsReferenceImages ? (selectedModel.maxReferenceImages ?? 0) : 0;
  const refCountInvalid =
    Boolean(selectedModel?.supportsReferenceImages) &&
    ((Boolean(selectedModel?.requiresReferenceImages) && referenceImages.length === 0) ||
      referenceImages.length > maxRefCount);

  const canGenerate = Boolean(prompt.trim()) && !isGenerating && !refCountInvalid;
  const activePreset =
    CLOUDFLARE_RESOLUTION_PRESETS.find(
      (p) => p.width === settings.width && p.height === settings.height
    ) || CLOUDFLARE_RESOLUTION_PRESETS[0];

  const handleCopyPrompt = async (text: string, ts: number) => {
    const ok = await safeCopyToClipboard(text);
    if (ok) {
      setCopiedKey(ts);
      setTimeout(() => setCopiedKey(null), 1800);
    }
  };

  return (
    <div className="flex-1 h-full overflow-y-auto bg-slate-950 p-6 md:p-8 custom-scrollbar">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-3">
              <Cloud className="text-sky-400" size={28} />
              AI Image Model Studio
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Choose between Cloudflare Workers AI and Pruna AI text-to-image models, pick an aspect ratio, and render directly from your prompt.
            </p>
          </div>
          {onOpenFolderGallery && (
            <button
              type="button"
              onClick={onOpenFolderGallery}
              className="self-start sm:self-auto px-4 py-2 rounded-lg text-xs font-semibold text-slate-100 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <FolderOpen size={15} className="text-sky-400" />
              Browse Folder Gallery
            </button>
          )}
        </div>

        {activeProviderConfigured === false && (
          <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-950/30 border border-amber-500/30 text-amber-200 text-sm">
            <Info size={18} className="shrink-0 mt-0.5 text-amber-400" />
            <div className="space-y-1">
              <p className="font-semibold text-amber-100">
                {selectedProviderId === 'pruna'
                  ? 'Pruna AI API key needed on the server'
                  : 'Cloudflare credentials needed on the server'}
              </p>
              <p className="text-xs leading-relaxed text-amber-200/90">
                {activeProviderHint ||
                  (selectedProviderId === 'pruna' ? (
                    <>
                      Set <span className="font-mono text-amber-100">PRUNA_API_KEY</span> in server environment variables (Settings → Secrets), or add{' '}
                      <span className="font-mono text-amber-100">pruna_api_key</span> to <span className="font-mono text-amber-100">cloudconfig.php</span> / <span className="font-mono text-amber-100">pruna-config.php</span>.
                    </>
                  ) : (
                    <>
                      Set <span className="font-mono text-amber-100">CLOUDFLARE_ACCOUNT_ID</span> and{' '}
                      <span className="font-mono text-amber-100">CLOUDFLARE_API_TOKEN</span> in server environment variables (Settings → Secrets), or place{' '}
                      <span className="font-mono text-amber-100">cloudconfig.php</span> / <span className="font-mono text-amber-100">cloudflare-config.php</span> above <span className="font-mono text-amber-100">public_html</span> (or inside the app folder if parent access is restricted).
                    </>
                  ))}
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Model Selection Grid */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Choose Image Model ({visibleModels.length})
              </h2>
              <div
                className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg"
                role="group"
                aria-label="Filter models by provider"
              >
                {(
                  [
                    ['all', 'All Providers'],
                    ['cloudflare', 'Cloudflare'],
                    ['pruna', 'Pruna AI'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setProviderFilter(id)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap ${
                      providerFilter === id
                        ? 'bg-sky-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {visibleModels.map((model) => {
                const isSelected = model.id === selectedModel?.id;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => onSelectModel(model.id)}
                    className={`text-left p-4 rounded-xl border transition-all flex flex-col gap-2 ${
                      isSelected
                        ? 'bg-sky-950/40 border-sky-500 shadow-lg shadow-sky-500/10'
                        : 'bg-slate-900/50 border-slate-800 hover:border-slate-600 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 w-full">
                      <div>
                        <div className="text-sm font-bold text-white flex items-center gap-1.5">
                          {model.name}
                          {isSelected && <CheckCircle2 size={14} className="text-sky-400 shrink-0" />}
                        </div>
                        <div className="text-[11px] text-slate-400">{model.provider}</div>
                      </div>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border shrink-0 ${
                          isSelected
                            ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                            : 'bg-slate-800 text-slate-400 border-slate-700'
                        }`}
                      >
                        {model.badge}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">{model.description}</p>

                    <div className="mt-auto pt-1 flex flex-wrap gap-1.5 text-[10px] font-mono text-slate-500">
                      <span>{model.inputFormat}</span>
                      {model.supportsDimensions && <span>• size</span>}
                      {model.supportsSteps && <span>• steps</span>}
                      {model.supportsNegativePrompt && <span>• neg</span>}
                      {model.supportsSeed && <span>• seed</span>}
                      {model.supportsReferenceImages && (
                        <span className="text-sky-400">• refs ({model.maxReferenceImages ?? 1})</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prompt & Generation Controls */}
          <div className="lg:col-span-5 bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-4 sticky top-6 shadow-xl">
            <div className="space-y-1.5">
              <label htmlFor="cf-studio-prompt" className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                Prompt
              </label>
              <textarea
                id="cf-studio-prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the image you want to generate, or click blocks in the sidebar library..."
                className="w-full h-36 bg-slate-950 border border-slate-700 rounded-xl p-3.5 text-sm font-mono text-slate-200 focus:outline-none focus:border-sky-500 resize-none"
              />
            </div>

            {selectedModel && (
              <div className="space-y-4 pt-2 border-t border-slate-800">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-300">Aspect Ratio</span>
                    <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                      {selectedModel.supportsDimensions
                        ? `${activePreset.ratio} · ${settings.width}×${settings.height}`
                        : '1024×1024 fixed'}
                    </span>
                  </div>
                  <div
                    id="cf-studio-ratios"
                    role="group"
                    aria-label="Studio image aspect ratio options"
                    className="grid grid-cols-2 sm:grid-cols-3 gap-1.5"
                  >
                    {CLOUDFLARE_RESOLUTION_PRESETS.map((preset) => {
                      const isSelected =
                        settings.width === preset.width && settings.height === preset.height;
                      const supportedByModel =
                        selectedModel.supportsDimensions &&
                        (!selectedModel.supportedAspectRatios ||
                          selectedModel.supportsCustomDimensions ||
                          selectedModel.supportedAspectRatios.includes(preset.ratio));
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          disabled={!supportedByModel}
                          onClick={() =>
                            onUpdateSettings({ width: preset.width, height: preset.height })
                          }
                          aria-pressed={isSelected}
                          className={`px-2.5 py-2 rounded-lg border text-left transition-colors flex items-center gap-2 ${
                            !supportedByModel
                              ? isSelected
                                ? 'bg-slate-900 border-slate-700 text-slate-500 cursor-not-allowed'
                                : 'bg-slate-950/60 border-slate-800/80 text-slate-600 cursor-not-allowed'
                              : isSelected
                                ? 'bg-sky-600/20 border-sky-500 text-white'
                                : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600 hover:text-white'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`inline-block shrink-0 rounded-[2px] border ${preset.boxClass} ${
                              isSelected && supportedByModel
                                ? 'border-sky-300 bg-sky-400/20'
                                : 'border-current opacity-60'
                            }`}
                          />
                          <div className="min-w-0 leading-tight">
                            <div className="text-xs font-semibold truncate">{preset.ratio}</div>
                            <div className="text-[10px] font-mono text-slate-400 tabular-nums">
                              {preset.width}×{preset.height}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  {!selectedModel.supportsDimensions && (
                    <p className="text-[11px] text-slate-500">
                      {selectedModel.name} outputs at default 1:1. Switch to FLUX.2, Leonardo, or SDXL for custom ratios.
                    </p>
                  )}
                </div>

                {selectedModel.supportsSteps && (
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <label htmlFor="cf-studio-steps" className="text-slate-300 font-semibold">
                        Inference Steps
                      </label>
                      <span className="font-mono text-slate-200">{settings.steps}</span>
                    </div>
                    <input
                      id="cf-studio-steps"
                      type="range"
                      min={selectedModel.minSteps}
                      max={selectedModel.maxSteps}
                      value={settings.steps}
                      onChange={(e) => onUpdateSettings({ steps: Number(e.target.value) })}
                      className="w-full accent-sky-500"
                    />
                  </div>
                )}

                {selectedModel.supportsGuidance && (
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <label htmlFor="cf-studio-guidance" className="text-slate-300 font-semibold">
                        Guidance Scale
                      </label>
                      <span className="font-mono text-slate-200">{settings.guidance.toFixed(1)}</span>
                    </div>
                    <input
                      id="cf-studio-guidance"
                      type="range"
                      min={1}
                      max={20}
                      step={0.5}
                      value={settings.guidance}
                      onChange={(e) => onUpdateSettings({ guidance: Number(e.target.value) })}
                      className="w-full accent-sky-500"
                    />
                  </div>
                )}

                {selectedModel.supportsNegativePrompt && (
                  <div className="space-y-1">
                    <label htmlFor="cf-studio-neg" className="block text-xs font-semibold text-slate-300">
                      Negative Prompt
                    </label>
                    <input
                      id="cf-studio-neg"
                      type="text"
                      value={settings.negativePrompt}
                      onChange={(e) => onUpdateSettings({ negativePrompt: e.target.value })}
                      placeholder="blurry, watermark, low contrast..."
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                )}

                {selectedModel.supportsSeed && (
                  <div className="space-y-1">
                    <label htmlFor="cf-studio-seed" className="block text-xs font-semibold text-slate-300">
                      Seed (optional)
                    </label>
                    <input
                      id="cf-studio-seed"
                      type="number"
                      min={0}
                      max={4294967295}
                      value={settings.seed}
                      onChange={(e) => onUpdateSettings({ seed: e.target.value })}
                      placeholder="Random"
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                )}
              </div>
            )}

            {selectedModel?.supportsReferenceImages && onChangeReferenceImages && (
              <div className="pt-2 border-t border-slate-800">
                <ReferenceImagesField
                  model={selectedModel}
                  items={referenceImages}
                  onChange={onChangeReferenceImages}
                  galleryItems={galleryItems}
                />
              </div>
            )}

            <div className="pt-2 border-t border-slate-800">
              <GenerationTagsField
                id="cf-studio-tags"
                value={settings.tags}
                onChange={(tags) => onUpdateSettings({ tags })}
                availableTags={availableTags}
              />
            </div>

            {error && (
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-red-950/40 border border-red-500/40 text-red-200 text-xs">
                <AlertCircle size={15} className="shrink-0 mt-0.5 text-red-400" />
                <span className="leading-relaxed">{error}</span>
              </div>
            )}

            <button
              type="button"
              onClick={onGenerate}
              disabled={!canGenerate}
              className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg ${
                !canGenerate
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-sky-600 hover:bg-sky-500 text-white shadow-sky-600/20 active:scale-[0.99]'
              }`}
            >
              {isGenerating ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
              {isGenerating
                ? `Generating with ${selectedModel?.name || 'Workers AI'}...`
                : `Generate with ${selectedModel?.name || 'Workers AI'}`}
            </button>
          </div>
        </div>

        {/* Session Gallery */}
        <div className="space-y-3 pt-4 border-t border-slate-800">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <ImageIcon size={14} className="text-sky-400" />
            Generated Images ({images.length})
          </h2>

          {images.length === 0 ? (
            <div className="border border-dashed border-slate-800 rounded-2xl p-10 text-center text-slate-500">
              <ImageIcon size={28} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm font-medium text-slate-400">No generated images yet</p>
              <p className="text-xs mt-1">Select a Cloudflare Workers AI model above and click Generate.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {images.map((img, idx) => (
                <div
                  key={img.timestamp}
                  className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden flex flex-col shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => setViewingIndex(idx)}
                    aria-label={`View generated image ${idx + 1} full size`}
                    className="group relative aspect-square bg-slate-950 overflow-hidden flex items-center justify-center w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500"
                  >
                    <img
                      src={img.url}
                      alt={img.prompt}
                      className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
                      <span className="px-3 py-1.5 rounded-lg bg-slate-950/90 border border-slate-700 text-xs font-semibold text-white flex items-center gap-1.5 shadow">
                        <Eye size={14} className="text-sky-400" />
                        View Image
                      </span>
                    </span>
                  </button>
                  <div className="p-3.5 space-y-2.5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-slate-100 truncate">
                        {img.modelName || img.model || 'Workers AI'}
                      </span>
                      {img.durationMs !== undefined && (
                        <span className="font-mono text-[10px] text-slate-500 shrink-0">
                          {(img.durationMs / 1000).toFixed(1)}s
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] font-mono text-slate-400 line-clamp-3 leading-relaxed">
                      {img.prompt}
                    </p>
                    {img.tags && img.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {img.tags.map((tag) => (
                          <span
                            key={tag.toLowerCase()}
                            className="px-1.5 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-[10px] font-medium text-sky-200"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-auto pt-2 flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => downloadDataUrlImage(img.url, img.modelName || 'cloudflare-image')}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white flex items-center gap-1 transition-colors"
                      >
                        <Download size={12} />
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyPrompt(img.prompt, img.timestamp)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 flex items-center gap-1 transition-colors"
                      >
                        {copiedKey === img.timestamp ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                        {copiedKey === img.timestamp ? 'Copied' : 'Copy'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onUsePromptInEditor(img.prompt)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs text-sky-300 flex items-center gap-1 transition-colors"
                        title="Open prompt in Editor"
                      >
                        <ArrowUpRight size={12} />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (viewingIndex === idx) {
                            setViewingIndex(null);
                          } else if (viewingIndex !== null && viewingIndex > idx) {
                            setViewingIndex(viewingIndex - 1);
                          }
                          onDeleteImage(img.timestamp);
                        }}
                        className="ml-auto p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-950/30 transition-colors"
                        title="Remove image"
                        aria-label="Remove generated image"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ImageViewerModal
        image={viewingIndex !== null && images[viewingIndex] ? images[viewingIndex] : null}
        onClose={() => setViewingIndex(null)}
        hasPrev={viewingIndex !== null && viewingIndex > 0}
        hasNext={viewingIndex !== null && viewingIndex < images.length - 1}
        onPrev={() => setViewingIndex((i) => (i !== null && i > 0 ? i - 1 : i))}
        onNext={() => setViewingIndex((i) => (i !== null && i < images.length - 1 ? i + 1 : i))}
        onUsePromptInEditor={onUsePromptInEditor}
        onOpenFolderGallery={onOpenFolderGallery}
      />
    </div>
  );
};
