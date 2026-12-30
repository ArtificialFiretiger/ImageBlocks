import React, { useMemo, useRef, useState } from 'react';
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
  Upload,
  ImagePlus,
  ChevronLeft,
  ChevronRight,
  Search,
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
  fileToReferenceImage,
  parseTagInput,
  type ProviderConfigStatus,
  type ReferenceImageItem,
} from '../services/cloudflare';
import { safeCopyToClipboard } from '../services/textUtils';
import { ImageViewerModal } from './ImageViewerModal';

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

interface ReferenceImagesFieldProps {
  model: CloudflareImageModel;
  items: ReferenceImageItem[];
  onChange: (items: ReferenceImageItem[]) => void;
  galleryItems?: GalleryImage[];
  compact?: boolean;
}

export const ReferenceImagesField: React.FC<ReferenceImagesFieldProps> = ({
  model,
  items,
  onChange,
  galleryItems = [],
  compact = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [showGalleryPicker, setShowGalleryPicker] = useState(false);
  const [gallerySearch, setGallerySearch] = useState('');
  const [selectedGalleryTag, setSelectedGalleryTag] = useState<string>('all');
  const [previewRef, setPreviewRef] = useState<ReferenceImageItem | null>(null);

  if (!model.supportsReferenceImages) {
    return null;
  }

  const maxCount = model.maxReferenceImages ?? 4;
  const isPruna = model.apiProvider === 'pruna';
  const maxDimension = isPruna ? 1024 : 512;
  const overLimitCount = Math.max(0, items.length - maxCount);
  const isRequiredMissing = Boolean(model.requiresReferenceImages) && items.length === 0;

  const processFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;

    const remaining = maxCount - items.length;
    if (remaining <= 0) {
      setLocalError(`${model.name} accepts at most ${maxCount} reference images.`);
      return;
    }

    setIsProcessing(true);
    setLocalError(null);
    const added: ReferenceImageItem[] = [];
    const errors: string[] = [];

    for (const file of files.slice(0, remaining)) {
      try {
        const refItem = await fileToReferenceImage(file, maxDimension);
        added.push(refItem);
      } catch (err) {
        errors.push(err instanceof Error ? err.message : `Failed to load "${file.name}".`);
      }
    }

    if (files.length > remaining) {
      errors.push(`Only ${remaining} more ${remaining === 1 ? 'image' : 'images'} allowed (max ${maxCount}).`);
    }

    if (added.length > 0) {
      onChange([...items, ...added]);
    }
    if (errors.length > 0) {
      setLocalError(errors.join(' '));
    }
    setIsProcessing(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      void processFiles(e.target.files);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      void processFiles(e.dataTransfer.files);
    }
  };

  const handleRemove = (id: string) => {
    setLocalError(null);
    onChange(items.filter((item) => item.id !== id));
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    onChange(next);
  };

  const handleToggleGalleryItem = (gItem: GalleryImage) => {
    setLocalError(null);
    const existingIndex = items.findIndex((i) => i.galleryFilename === gItem.filename);
    if (existingIndex >= 0) {
      onChange(items.filter((_, idx) => idx !== existingIndex));
      return;
    }
    if (items.length >= maxCount) {
      setLocalError(`${model.name} accepts at most ${maxCount} reference images.`);
      return;
    }
    const mime =
      gItem.mime === 'image/jpeg'
        ? 'image/jpeg'
        : gItem.mime === 'image/webp'
          ? 'image/webp'
          : 'image/png';
    onChange([
      ...items,
      {
        id: `gal_${gItem.filename}_${Date.now()}`,
        name: gItem.filename,
        mime,
        previewUrl: gItem.url,
        galleryFilename: gItem.filename,
        width: gItem.width,
        height: gItem.height,
        sizeBytes: gItem.sizeBytes,
      },
    ]);
  };

  const galleryTagOptions = useMemo(() => {
    const map = new Map<string, { label: string; key: string; count: number }>();
    galleryItems.forEach((item) => {
      const seenInItem = new Set<string>();
      (item.tags || []).forEach((rawTag) => {
        const cleaned = rawTag.trim();
        if (!cleaned) return;
        const key = cleaned.toLowerCase();
        if (seenInItem.has(key)) return;
        seenInItem.add(key);
        const existing = map.get(key);
        if (existing) {
          existing.count += 1;
        } else {
          map.set(key, { label: cleaned, key, count: 1 });
        }
      });
    });
    return Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label));
  }, [galleryItems]);

  const rawQuery = gallerySearch.trim().toLowerCase();
  const normalizedQuery = rawQuery.startsWith('#') ? rawQuery.slice(1).trim() : rawQuery;
  const filteredGallery = galleryItems.filter((g) => {
    if (selectedGalleryTag !== 'all') {
      const itemTagKeys = (g.tags || []).map((t) => t.trim().toLowerCase());
      if (!itemTagKeys.includes(selectedGalleryTag)) return false;
    }
    if (normalizedQuery) {
      const hay = `${g.filename} ${g.prompt || ''} ${(g.tags || []).join(' ')}`.toLowerCase();
      if (!hay.includes(normalizedQuery)) return false;
    }
    return true;
  });

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <ImagePlus size={12} className="text-sky-400" />
          <span
            className={
              compact
                ? 'text-[10px] font-bold uppercase tracking-wider text-slate-400'
                : 'text-xs font-semibold text-slate-300'
            }
          >
            Reference Images ({model.requiresReferenceImages ? 'required' : 'optional'})
          </span>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          <span
            className={`font-mono tabular-nums ${
              overLimitCount > 0
                ? 'text-amber-300'
                : isRequiredMissing
                  ? 'text-amber-300'
                  : 'text-slate-400'
            }`}
          >
            {items.length} / {maxCount}
          </span>
          {items.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setLocalError(null);
                onChange([]);
              }}
              className="text-slate-400 hover:text-white transition-colors"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!isDragging) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`rounded-lg border border-dashed p-2.5 transition-colors flex flex-wrap items-center justify-between gap-2 ${
          isDragging
            ? 'border-sky-400 bg-sky-500/10'
            : 'border-slate-700 bg-slate-950/70 hover:border-slate-600'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple
          onChange={handleFileInputChange}
          className="hidden"
        />
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isProcessing || items.length >= maxCount}
            onClick={() => fileInputRef.current?.click()}
            className={`px-2.5 py-1.5 rounded-md border text-[11px] font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              isProcessing || items.length >= maxCount
                ? 'bg-slate-900 border-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-slate-100'
            }`}
          >
            {isProcessing ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />}
            Upload PNG/JPG/WebP
          </button>
          <button
            type="button"
            disabled={galleryItems.length === 0}
            onClick={() => setShowGalleryPicker(true)}
            className={`px-2.5 py-1.5 rounded-md border text-[11px] font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              galleryItems.length === 0
                ? 'bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed'
                : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-sky-300'
            }`}
          >
            <FolderOpen size={12} />
            From Gallery ({galleryItems.length})
          </button>
        </div>
        <span className="text-[10px] text-slate-500">
          {isPruna
            ? 'Use @image1, @image2… in your prompt'
            : 'Auto-resized to ≤512px (input_image_0..3)'}
        </span>
      </div>

      {items.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {items.map((ref, idx) => {
            const label = isPruna ? `@image${idx + 1}` : `input ${idx}`;
            return (
              <div
                key={ref.id}
                className="group relative rounded-lg overflow-hidden border border-slate-700 bg-slate-950 flex flex-col"
              >
                <div className="relative aspect-square bg-slate-900 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setPreviewRef(ref)}
                    className="w-full h-full block focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500 cursor-pointer"
                    aria-label={`View reference image ${ref.name}`}
                  >
                    <img
                      src={ref.previewUrl}
                      alt={ref.name}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
                      <span className="p-1.5 rounded-full bg-slate-950/85 border border-slate-700 text-white">
                        <Eye size={13} />
                      </span>
                    </span>
                  </button>
                  <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-slate-950/85 border border-slate-700 text-[9px] font-mono font-bold text-sky-300 pointer-events-none">
                    {label}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemove(ref.id);
                    }}
                    aria-label={`Remove reference image ${ref.name}`}
                    className="absolute top-1 right-1 p-1 rounded bg-slate-950/85 hover:bg-red-900/90 border border-slate-700 text-slate-300 hover:text-white transition-colors"
                  >
                    <X size={11} />
                  </button>
                </div>
                <div className="px-1.5 py-1 flex items-center justify-between gap-1 text-[10px] text-slate-400">
                  <span className="truncate font-mono" title={ref.name}>
                    {ref.name}
                  </span>
                  {items.length > 1 && (
                    <div className="flex items-center shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMove(idx, -1)}
                        aria-label="Move reference left"
                        className="p-0.5 text-slate-500 hover:text-white disabled:opacity-25"
                      >
                        <ChevronLeft size={11} />
                      </button>
                      <button
                        type="button"
                        disabled={idx === items.length - 1}
                        onClick={() => handleMove(idx, 1)}
                        aria-label="Move reference right"
                        className="p-0.5 text-slate-500 hover:text-white disabled:opacity-25"
                      >
                        <ChevronRight size={11} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {isPruna && model.apiModel === 'p-image' && items.length > 0 && (
        <p className="text-[11px] text-sky-300/90">
          With reference images attached, P-Image automatically routes to <span className="font-mono">p-image-edit</span>.
        </p>
      )}

      {overLimitCount > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-lg bg-amber-950/30 border border-amber-500/35 text-[11px] text-amber-200">
          <span>
            {model.name} supports up to {maxCount} reference images. Remove {overLimitCount} to generate.
          </span>
          <button
            type="button"
            onClick={() => onChange(items.slice(0, maxCount))}
            className="px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-100 font-semibold whitespace-nowrap"
          >
            Trim to {maxCount}
          </button>
        </div>
      )}

      {localError && (
        <p className="text-[11px] text-red-300 flex items-start gap-1.5">
          <AlertCircle size={12} className="shrink-0 mt-0.5" />
          <span>{localError}</span>
        </p>
      )}

      {showGalleryPicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-3xl max-h-[82vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <FolderOpen size={15} className="text-sky-400" />
                  Pick Reference Images from Gallery
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Selected: <span className="font-mono text-sky-300">{items.length} / {maxCount}</span> · Click any image to toggle.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGalleryPicker(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                aria-label="Close gallery picker"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-3 border-b border-slate-800 bg-slate-950/50 space-y-2.5">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                <input
                  type="text"
                  value={gallerySearch}
                  onChange={(e) => setGallerySearch(e.target.value)}
                  placeholder="Search by prompt, tag, or filename..."
                  className="w-full bg-slate-950 border border-slate-700 focus:border-sky-500 rounded-lg pl-9 pr-8 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none"
                />
                {gallerySearch && (
                  <button
                    type="button"
                    onClick={() => setGallerySearch('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>

              {galleryTagOptions.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter reference images by tag">
                  <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1 mr-0.5">
                    <Tag size={12} className="text-sky-400" />
                    Tags:
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedGalleryTag('all')}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-medium border transition-colors ${
                      selectedGalleryTag === 'all'
                        ? 'bg-sky-600 border-sky-500 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    All
                  </button>
                  {galleryTagOptions.map((opt) => {
                    const active = selectedGalleryTag === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setSelectedGalleryTag(active ? 'all' : opt.key)}
                        className={`px-2 py-0.5 rounded-md text-[11px] font-medium border transition-colors tabular-nums ${
                          active
                            ? 'bg-sky-600 border-sky-500 text-white'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white hover:border-sky-500/50'
                        }`}
                      >
                        #{opt.label} <span className="opacity-70">({opt.count})</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
              {filteredGallery.length === 0 ? (
                <div className="text-xs text-slate-500 text-center py-10 space-y-2">
                  <p>No matching images found in gallery/.</p>
                  {(selectedGalleryTag !== 'all' || gallerySearch) && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedGalleryTag('all');
                        setGallerySearch('');
                      }}
                      className="px-3 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-sky-300 text-[11px] font-semibold transition-colors"
                    >
                      Clear Filters
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {filteredGallery.map((gItem) => {
                    const selectedIdx = items.findIndex((i) => i.galleryFilename === gItem.filename);
                    const isSelected = selectedIdx >= 0;
                    const badgeLabel = isPruna ? `@image${selectedIdx + 1}` : `input ${selectedIdx}`;
                    const itemTags = (gItem.tags || []).map((t) => t.trim()).filter(Boolean);
                    return (
                      <div
                        key={gItem.filename}
                        className={`rounded-lg overflow-hidden border transition-all flex flex-col ${
                          isSelected
                            ? 'border-sky-400 bg-sky-950/40 ring-1 ring-sky-400/60'
                            : 'border-slate-800 bg-slate-950 hover:border-slate-600'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleToggleGalleryItem(gItem)}
                          className="text-left flex flex-col w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500"
                        >
                          <div className="relative aspect-square bg-slate-900 overflow-hidden w-full">
                            <img
                              src={gItem.url}
                              alt={gItem.prompt || gItem.filename}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                            {isSelected && (
                              <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-sky-600 text-white text-[10px] font-mono font-bold shadow">
                                {badgeLabel}
                              </span>
                            )}
                          </div>
                          <div className="px-2 pt-2 pb-1 text-[10px] text-slate-400 truncate font-mono w-full">
                            {gItem.filename}
                          </div>
                        </button>
                        {itemTags.length > 0 && (
                          <div className="px-2 pb-2 flex flex-wrap gap-1">
                            {itemTags.map((tag) => {
                              const tagKey = tag.toLowerCase();
                              const isFilterActive = selectedGalleryTag === tagKey;
                              return (
                                <button
                                  key={`${gItem.filename}-${tagKey}`}
                                  type="button"
                                  onClick={() => setSelectedGalleryTag(isFilterActive ? 'all' : tagKey)}
                                  title={isFilterActive ? `Clear #${tag} filter` : `Filter by #${tag}`}
                                  className={`px-1.5 py-0.5 rounded text-[9px] font-medium border transition-colors ${
                                    isFilterActive
                                      ? 'bg-sky-600 border-sky-500 text-white'
                                      : 'bg-slate-900 border-slate-800 text-sky-300/90 hover:border-sky-500/50 hover:text-white'
                                  }`}
                                >
                                  #{tag}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="p-3 border-t border-slate-800 flex items-center justify-between gap-2 bg-slate-950/60">
              <span className="text-[11px] text-slate-500 tabular-nums">
                Showing {filteredGallery.length} of {galleryItems.length}
              </span>
              <button
                type="button"
                onClick={() => setShowGalleryPicker(false)}
                className="px-4 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      <ImageViewerModal
        image={
          previewRef
            ? {
                url: previewRef.previewUrl,
                title: previewRef.name,
                filename: previewRef.name,
                width: previewRef.width,
                height: previewRef.height,
              }
            : null
        }
        onClose={() => setPreviewRef(null)}
      />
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
  galleryItems?: GalleryImage[];
  referenceImages?: ReferenceImageItem[];
  onChangeReferenceImages?: (items: ReferenceImageItem[]) => void;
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
  galleryItems = [],
  referenceImages = [],
  onChangeReferenceImages,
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
  const [viewingLatest, setViewingLatest] = useState(false);

  const selectedModel = models.find((m) => m.id === settings.selectedModelId) || models[0];
  const selectedProviderId: ImageProviderId =
    selectedModel?.apiProvider === 'pruna' ? 'pruna' : 'cloudflare';
  const activeProviderStatus = providerStatuses?.[selectedProviderId];
  const activeProviderConfigured =
    activeProviderStatus !== undefined ? activeProviderStatus.configured : configured;
  const activeProviderHint = activeProviderStatus?.configHint || (selectedProviderId === 'cloudflare' ? configHint : undefined);
  const cloudflareModels = models.filter((m) => m.apiProvider !== 'pruna');
  const prunaModels = models.filter((m) => m.apiProvider === 'pruna');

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

      {selectedModel?.supportsReferenceImages && onChangeReferenceImages && (
        <ReferenceImagesField
          model={selectedModel}
          items={referenceImages}
          onChange={onChangeReferenceImages}
          galleryItems={galleryItems}
          compact
        />
      )}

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
          <button
            type="button"
            onClick={() => setViewingLatest(true)}
            aria-label="View generated image full size"
            className="group relative w-full sm:w-44 aspect-square rounded-lg overflow-hidden border border-slate-700 hover:border-sky-500/70 bg-slate-950 shrink-0 flex items-center justify-center cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <img
              src={latestImage.url}
              alt={latestImage.prompt}
              className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
              <span className="px-2.5 py-1 rounded-md bg-slate-950/90 border border-slate-700 text-[11px] font-semibold text-white flex items-center gap-1.5 shadow">
                <Eye size={13} className="text-sky-400" />
                View
              </span>
            </span>
          </button>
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
                onClick={() => setViewingLatest(true)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors"
              >
                <Eye size={13} />
                View
              </button>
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

      <ImageViewerModal
        image={viewingLatest && latestImage ? latestImage : null}
        onClose={() => setViewingLatest(false)}
        onOpenFolderGallery={onOpenFolderGallery}
      />
    </div>
  );
};
