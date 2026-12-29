import React, { useState } from 'react';
import {
  Cloud,
  Sparkles,
  Loader2,
  SlidersHorizontal,
  Download,
  AlertCircle,
  ExternalLink,
  Copy,
  Check,
  Info,
  Image as ImageIcon,
  FolderOpen,
  Lock,
  Tag,
  X,
} from 'lucide-react';
import {
  CLOUDFLARE_RESOLUTION_PRESETS,
  type CloudflareImageModel,
  type ImageProviderId,
} from '../data/cloudflareModels';
import { type GeneratedImage } from '../types';
import {
  downloadDataUrlImage,
  parseTagInput,
  type ProviderConfigStatus,
} from '../services/cloudflare';
import { safeCopyToClipboard } from '../services/textUtils';

export interface CloudflareGenerationSettings {
  selectedModelId: string;
  width: number;
  height: number;
  steps: number;
  guidance: number;
  negativePrompt: string;
  seed: string;
  tags: string;
}

interface GenerationTagsFieldProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  availableTags?: string[];
  compact?: boolean;
}

export const GenerationTagsField: React.FC<GenerationTagsFieldProps> = ({
  id,
  value,
  onChange,
  availableTags = [],
  compact = false,
}) => {
  const activeTags = parseTagInput(value);
  const activeKeys = new Set(activeTags.map((t) => t.toLowerCase()));
  const suggestions = availableTags
    .filter((tag) => !activeKeys.has(tag.toLowerCase()))
    .slice(0, compact ? 10 : 8);

  const handleRemoveTag = (tagToRemove: string) => {
    const key = tagToRemove.toLowerCase();
    const next = activeTags.filter((t) => t.toLowerCase() !== key);
    onChange(next.join(', '));
  };

  const handleAddTag = (tagToAdd: string) => {
    if (activeKeys.has(tagToAdd.toLowerCase()) || activeTags.length >= 30) return;
    onChange([...activeTags, tagToAdd].join(', '));
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={id}
          className={`flex items-center gap-1.5 ${
            compact
              ? 'text-[10px] font-bold uppercase tracking-wider text-slate-400'
              : 'text-xs font-semibold text-slate-300'
          }`}
        >
          <Tag size={11} className="text-sky-400" />
          Tags (optional)
        </label>
        <div className="flex items-center gap-2 text-[11px]">
          {activeTags.length > 0 && (
            <>
              <span className="font-mono text-slate-400 tabular-nums">
                {activeTags.length} {activeTags.length === 1 ? 'tag' : 'tags'}
              </span>
              <button
                type="button"
                onClick={() => onChange('')}
                className="text-slate-400 hover:text-white transition-colors"
              >
                Clear
              </button>
            </>
          )}
        </div>
      </div>

      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. hero, sunset, v2 (comma-separated)"
        className="w-full bg-slate-950 border border-slate-700 hover:border-slate-600 focus:border-sky-500 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none transition-colors"
      />

      {activeTags.length > 0 && (
        <div className="flex flex-wrap gap-1.5" aria-label="Selected tags for new image">
          {activeTags.map((tag) => (
            <span
              key={tag.toLowerCase()}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/35 text-[11px] font-medium text-sky-200"
            >
              <span>#{tag}</span>
              <button
                type="button"
                onClick={() => handleRemoveTag(tag)}
                aria-label={`Remove tag ${tag}`}
                className="text-sky-300/80 hover:text-white transition-colors"
              >
                <X size={11} />
              </button>
            </span>
          ))}
        </div>
      )}

      {suggestions.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="text-[10px] font-medium text-slate-500">Quick add:</span>
          {suggestions.map((tag) => (
            <button
              key={tag.toLowerCase()}
              type="button"
              onClick={() => handleAddTag(tag)}
              className="px-2 py-0.5 rounded bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-slate-600 text-[10px] text-slate-400 hover:text-slate-100 transition-colors"
            >
              + {tag}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

interface CloudflareQuickBarProps {
  prompt: string;
  models: CloudflareImageModel[];
  configured: boolean | null;
  configHint?: string;
  providerStatuses?: Partial<Record<ImageProviderId, ProviderConfigStatus>>;
  settings: CloudflareGenerationSettings;
  availableTags?: string[];
  onSelectModel: (modelId: string) => void;
  onUpdateSettings: (patch: Partial<CloudflareGenerationSettings>) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  error: string | null;
  latestImage: GeneratedImage | null;
  onOpenStudio: () => void;
  onOpenFolderGallery?: () => void;
  onDisableImageGen?: () => void;
}

export const CloudflareQuickBar: React.FC<CloudflareQuickBarProps> = ({
  prompt,
  models,
  configured,
  configHint,
  providerStatuses,
  settings,
  availableTags = [],
  onSelectModel,
  onUpdateSettings,
  onGenerate,
  isGenerating,
  error,
  latestImage,
  onOpenStudio,
  onOpenFolderGallery,
  onDisableImageGen,
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const selectedModel = models.find((m) => m.id === settings.selectedModelId) || models[0];
  const selectedProviderId: ImageProviderId =
    selectedModel?.apiProvider === 'pruna' ? 'pruna' : 'cloudflare';
  const activeProviderStatus = providerStatuses?.[selectedProviderId];
  const activeProviderConfigured =
    activeProviderStatus !== undefined ? activeProviderStatus.configured : configured;
  const activeProviderHint = activeProviderStatus?.configHint || (selectedProviderId === 'cloudflare' ? configHint : undefined);
  const cloudflareModels = models.filter((m) => m.apiProvider !== 'pruna');
  const prunaModels = models.filter((m) => m.apiProvider === 'pruna');

  const canGenerate = Boolean(prompt.trim()) && !isGenerating;
  const activePreset =
    CLOUDFLARE_RESOLUTION_PRESETS.find(
      (p) => p.width === settings.width && p.height === settings.height
    ) || CLOUDFLARE_RESOLUTION_PRESETS[0];

  const handleCopyImagePrompt = async () => {
    if (!latestImage?.prompt) return;
    const ok = await safeCopyToClipboard(latestImage.prompt);
    if (ok) {
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 1800);
    }
  };

  const supportsDimensions = Boolean(selectedModel?.supportsDimensions);

  return (
    <div className="mt-4 bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-sky-500/15 border border-sky-500/30 text-sky-400">
            <Cloud size={16} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white leading-tight">
              AI Image Generation · {selectedModel?.provider || 'Cloudflare Workers AI'}
            </h2>
            <p className="text-[11px] text-slate-400">
              Choose a Cloudflare Workers AI or Pruna AI model and generate directly from your prompt.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          {onOpenFolderGallery && (
            <button
              type="button"
              onClick={onOpenFolderGallery}
              className="px-3 py-1.5 rounded-lg text-[11px] font-semibold text-slate-200 bg-slate-950 hover:bg-slate-800 border border-slate-700 transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <FolderOpen size={12} />
              Folder Gallery
            </button>
          )}
          <button
            type="button"
            onClick={onOpenStudio}
            className="px-3 py-1.5 rounded-lg text-[11px] font-semibold text-sky-300 bg-sky-950/50 hover:bg-sky-900/60 border border-sky-500/30 transition-colors flex items-center gap-1.5 whitespace-nowrap"
          >
            <ExternalLink size={12} />
            Open Model Studio
          </button>
          {onDisableImageGen && (
            <button
              type="button"
              onClick={onDisableImageGen}
              className="px-3 py-1.5 rounded-lg text-[11px] font-semibold text-slate-300 bg-slate-950 hover:bg-slate-800 border border-slate-700 transition-colors flex items-center gap-1.5 whitespace-nowrap"
              title="Lock and hide image generation controls"
            >
              <Lock size={12} />
              Disable
            </button>
          )}
        </div>
      </div>

      {activeProviderConfigured === false && (
        <div className="flex items-start gap-2.5 p-3 rounded-lg bg-amber-950/30 border border-amber-500/30 text-amber-200 text-xs">
          <Info size={15} className="shrink-0 mt-0.5 text-amber-400" />
          <p className="leading-relaxed">
            {activeProviderHint ||
              (selectedProviderId === 'pruna' ? (
                <>
                  Pruna AI key isn&apos;t set yet. Configure <span className="font-mono text-amber-100">PRUNA_API_KEY</span> in server environment variables (or{' '}
                  <span className="font-mono text-amber-100">pruna_api_key</span> in <span className="font-mono text-amber-100">cloudconfig.php</span> / <span className="font-mono text-amber-100">pruna-config.php</span>).
                </>
              ) : (
                <>
                  Server credentials aren&apos;t set yet. Configure <span className="font-mono text-amber-100">CLOUDFLARE_ACCOUNT_ID</span> and{' '}
                  <span className="font-mono text-amber-100">CLOUDFLARE_API_TOKEN</span> in server environment variables (or{' '}
                  <span className="font-mono text-amber-100">cloudconfig.php</span> / <span className="font-mono text-amber-100">cloudflare-config.php</span>).
                </>
              ))}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
        <div className="md:col-span-9 space-y-1">
          <label htmlFor="cf-editor-model" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Image Model
          </label>
          <select
            id="cf-editor-model"
            value={selectedModel?.id || ''}
            onChange={(e) => onSelectModel(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 hover:border-slate-600 focus:border-sky-500 rounded-lg px-3 py-2.5 text-sm text-slate-100 focus:outline-none transition-colors"
          >
            <optgroup label="Cloudflare Workers AI">
              {cloudflareModels.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} — {m.provider} ({m.badge})
                </option>
              ))}
            </optgroup>
            {prunaModels.length > 0 && (
              <optgroup label="Pruna AI">
                {prunaModels.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} — {m.provider} ({m.badge})
                  </option>
                ))}
              </optgroup>
            )}
          </select>
        </div>

        <div className="md:col-span-3 flex gap-2">
          <button
            type="button"
            onClick={() => setShowAdvanced((v) => !v)}
            className={`px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors flex items-center justify-center ${
              showAdvanced
                ? 'bg-slate-800 border-sky-500/50 text-sky-300'
                : 'bg-slate-950 border-slate-700 text-slate-400 hover:text-white hover:border-slate-600'
            }`}
            title="Model parameters"
            aria-label="Toggle advanced model parameters"
          >
            <SlidersHorizontal size={16} />
          </button>

          <button
            type="button"
            onClick={onGenerate}
            disabled={!canGenerate}
            className={`flex-1 px-4 py-2.5 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-lg ${
              !canGenerate
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-sky-600 hover:bg-sky-500 text-white shadow-sky-600/20 active:scale-95'
            }`}
          >
            {isGenerating ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            {isGenerating ? 'Generating...' : 'Generate'}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Aspect Ratio
          </span>
          <span className="text-[11px] font-mono text-slate-400 tabular-nums">
            {supportsDimensions
              ? `${activePreset.ratio} · ${settings.width}×${settings.height}px`
              : `1:1 default on ${selectedModel?.name || 'this model'} (choose FLUX.2, Leonardo, or SDXL for custom ratios)`}
          </span>
        </div>

        <div
          id="cf-editor-ratios"
          role="group"
          aria-label="Image aspect ratio options"
          className="flex flex-wrap gap-1.5"
        >
          {CLOUDFLARE_RESOLUTION_PRESETS.map((preset) => {
            const isSelected =
              settings.width === preset.width && settings.height === preset.height;
            const supportedByModel =
              supportsDimensions &&
              (!selectedModel?.supportedAspectRatios ||
                selectedModel.supportsCustomDimensions ||
                selectedModel.supportedAspectRatios.includes(preset.ratio));
            return (
              <button
                key={preset.id}
                type="button"
                disabled={!supportedByModel}
                onClick={() => onUpdateSettings({ width: preset.width, height: preset.height })}
                aria-pressed={isSelected}
                title={preset.label}
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap tabular-nums ${
                  !supportedByModel
                    ? isSelected
                      ? 'bg-slate-900 border-slate-700 text-slate-500 cursor-not-allowed'
                      : 'bg-slate-950/60 border-slate-800/80 text-slate-600 cursor-not-allowed'
                    : isSelected
                      ? 'bg-sky-600/20 border-sky-500 text-sky-200'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600 hover:text-white'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block rounded-[2px] border ${preset.boxClass} ${
                    isSelected && supportsDimensions
                      ? 'border-sky-300 bg-sky-400/20'
                      : 'border-current opacity-60'
                  }`}
                />
                <span>{preset.ratio}</span>
              </button>
            );
          })}
        </div>
      </div>

      <GenerationTagsField
        id="cf-editor-tags"
        value={settings.tags}
        onChange={(tags) => onUpdateSettings({ tags })}
        availableTags={availableTags}
        compact
      />

      {selectedModel && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
          <span>{selectedModel.description}</span>
          <span className="font-mono text-[10px] text-slate-500">{selectedModel.id}</span>
        </div>
      )}

      {showAdvanced && selectedModel && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-800">
          {selectedModel.supportsSteps && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="cf-editor-steps" className="text-slate-400 font-medium">
                  Steps
                </label>
                <span className="font-mono text-slate-200">{settings.steps}</span>
              </div>
              <input
                id="cf-editor-steps"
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
                <label htmlFor="cf-editor-guidance" className="text-slate-400 font-medium">
                  Guidance Scale
                </label>
                <span className="font-mono text-slate-200">{settings.guidance.toFixed(1)}</span>
              </div>
              <input
                id="cf-editor-guidance"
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
            <div className="space-y-1 sm:col-span-2">
              <label htmlFor="cf-editor-neg" className="block text-xs text-slate-400 font-medium">
                Negative Prompt
              </label>
              <input
                id="cf-editor-neg"
                type="text"
                value={settings.negativePrompt}
                onChange={(e) => onUpdateSettings({ negativePrompt: e.target.value })}
                placeholder="blurry, low quality, distorted anatomy..."
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
              />
            </div>
          )}

          {selectedModel.supportsSeed && (
            <div className="space-y-1">
              <label htmlFor="cf-editor-seed" className="block text-xs text-slate-400 font-medium">
                Seed (optional)
              </label>
              <input
                id="cf-editor-seed"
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

          {!selectedModel.supportsSteps &&
            !selectedModel.supportsGuidance &&
            !selectedModel.supportsNegativePrompt &&
            !selectedModel.supportsSeed && (
              <p className="text-xs text-slate-500 sm:col-span-2">
                {selectedModel.name} uses optimized fixed inference settings—adjust resolution above or pick another model for custom controls.
              </p>
            )}
        </div>
      )}

      {error && (
        <div className="flex items-start gap-2.5 p-3 rounded-lg bg-red-950/40 border border-red-500/40 text-red-200 text-xs">
          <AlertCircle size={15} className="shrink-0 mt-0.5 text-red-400" />
          <span className="leading-relaxed">{error}</span>
        </div>
      )}

      {latestImage && (
        <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row gap-4 items-start">
          <div className="w-full sm:w-44 aspect-square rounded-lg overflow-hidden border border-slate-700 bg-slate-950 shrink-0 flex items-center justify-center">
            <img
              src={latestImage.url}
              alt={latestImage.prompt}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex-1 min-w-0 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-white flex items-center gap-1.5">
                <ImageIcon size={13} className="text-sky-400" />
                {latestImage.modelName || latestImage.model || 'Cloudflare Workers AI'}
              </span>
              {latestImage.durationMs !== undefined && (
                <span className="text-[11px] font-mono text-slate-400">
                  {(latestImage.durationMs / 1000).toFixed(1)}s
                </span>
              )}
              {latestImage.width && latestImage.height && (
                <span className="text-[11px] font-mono text-slate-500">
                  {latestImage.width}×{latestImage.height}
                </span>
              )}
            </div>
            <p className="text-xs font-mono text-slate-300 line-clamp-3 leading-relaxed">
              {latestImage.prompt}
            </p>
            {latestImage.tags && latestImage.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {latestImage.tags.map((tag) => (
                  <span
                    key={tag.toLowerCase()}
                    className="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-[10px] font-medium text-sky-200"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => downloadDataUrlImage(latestImage.url, latestImage.modelName || 'cloudflare-image')}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors"
              >
                <Download size={13} />
                Download
              </button>
              <button
                type="button"
                onClick={handleCopyImagePrompt}
                className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 flex items-center gap-1.5 transition-colors"
              >
                {copiedPrompt ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                {copiedPrompt ? 'Copied' : 'Copy Prompt'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
