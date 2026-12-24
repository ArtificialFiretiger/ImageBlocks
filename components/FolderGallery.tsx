import React, { useEffect, useMemo, useState } from 'react';
import {
  FolderOpen,
  Search,
  RefreshCw,
  Download,
  Eye,
  Trash2,
  Copy,
  Check,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  AlertCircle,
  Loader2,
  RotateCcw,
  Archive,
  CheckSquare,
  Square,
  Link2,
  Tag,
  Plus,
} from 'lucide-react';
import { type GalleryImage } from '../types';
import {
  downloadGalleryAsZip,
  fetchAuthorizedImageBlobUrl,
  getFullGalleryImageUrl,
  triggerFileDownload,
  type ZipDownloadProgress,
} from '../services/cloudflare';
import { safeCopyToClipboard } from '../services/textUtils';

interface FolderGalleryProps {
  items: GalleryImage[];
  isLoading: boolean;
  error: string | null;
  canDelete: boolean;
  canEditTags: boolean;
  canGenerate: boolean;
  onRefresh: () => void;
  onDelete: (filename: string) => Promise<void>;
  onUpdateTags: (filename: string, tags: string[]) => Promise<void>;
  onUsePromptInEditor: (promptText: string) => void;
  onOpenModelsStudio: () => void;
}

type DateFilter = 'all' | 'today' | 'week';
type SortOption = 'newest' | 'oldest' | 'model' | 'largest';

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDateLabel(ms: number): string {
  if (!Number.isFinite(ms) || ms <= 0) return 'Unknown date';
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ms));
  } catch {
    return new Date(ms).toLocaleDateString();
  }
}

interface AuthGalleryImgProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  onError?: () => void;
}

const AuthGalleryImg: React.FC<AuthGalleryImgProps> = ({
  src,
  alt,
  className,
  loading,
  onError,
}) => {
  const [blobUrl, setBlobUrl] = useState<string | null>(() =>
    src.startsWith('data:') || src.startsWith('blob:') ? src : null
  );
  const onErrorRef = React.useRef(onError);
  onErrorRef.current = onError;

  useEffect(() => {
    if (src.startsWith('data:') || src.startsWith('blob:')) {
      setBlobUrl(src);
      return;
    }
    let active = true;
    let createdUrl: string | null = null;
    const controller = new AbortController();

    fetchAuthorizedImageBlobUrl(src, controller.signal)
      .then((url) => {
        if (!active) {
          URL.revokeObjectURL(url);
          return;
        }
        createdUrl = url;
        setBlobUrl(url);
      })
      .catch(() => {
        if (active && !controller.signal.aborted && onErrorRef.current) {
          onErrorRef.current();
        }
      });

    return () => {
      active = false;
      controller.abort();
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, [src]);

  if (!blobUrl) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-900/80 text-slate-600">
        <Loader2 size={20} className="animate-spin" />
      </div>
    );
  }

  return (
    <img
      src={blobUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      onError={onError}
      className={className}
    />
  );
};

export const FolderGallery: React.FC<FolderGalleryProps> = ({
  items,
  isLoading,
  error,
  canDelete,
  canEditTags,
  canGenerate,
  onRefresh,
  onDelete,
  onUpdateTags,
  onUsePromptInEditor,
  onOpenModelsStudio,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModel, setSelectedModel] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<DateFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const [lightboxFilename, setLightboxFilename] = useState<string | null>(null);
  const [brokenFiles, setBrokenFiles] = useState<Record<string, boolean>>({});
  const [deletingFilename, setDeletingFilename] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedUrlId, setCopiedUrlId] = useState<string | null>(null);
  const [selectedFilenames, setSelectedFilenames] = useState<Set<string>>(() => new Set());
  const [zipProgress, setZipProgress] = useState<ZipDownloadProgress | null>(null);
  const [zipMode, setZipMode] = useState<'selected' | 'all' | null>(null);
  const [zipNotice, setZipNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [editingTagsFilename, setEditingTagsFilename] = useState<string | null>(null);
  const [cardTagDraft, setCardTagDraft] = useState('');
  const [lightboxTagDraft, setLightboxTagDraft] = useState('');
  const [savingTagsFilename, setSavingTagsFilename] = useState<string | null>(null);
  const [tagError, setTagError] = useState<string | null>(null);

  const modelOptions = useMemo(() => {
    const map = new Map<string, string>();
    items.forEach((item) => {
      const key = item.model || item.modelName || 'Unknown';
      const label = item.modelName || item.model || 'Unknown Model';
      if (!map.has(key)) map.set(key, label);
    });
    return Array.from(map.entries()).sort((a, b) => a[1].localeCompare(b[1]));
  }, [items]);

  const sizeOptions = useMemo(() => {
    const set = new Set<string>();
    items.forEach((item) => {
      if (item.width && item.height) {
        set.add(`${item.width}x${item.height}`);
      }
    });
    return Array.from(set).sort();
  }, [items]);

  const tagOptions = useMemo(() => {
    const map = new Map<string, { label: string; key: string; count: number }>();
    items.forEach((item) => {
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
  }, [items]);

  const totalBytes = useMemo(
    () => items.reduce((sum, item) => sum + (item.sizeBytes || 0), 0),
    [items]
  );

  const filteredItems = useMemo(() => {
    const rawQuery = searchQuery.trim().toLowerCase();
    const query = rawQuery.startsWith('#') ? rawQuery.slice(1).trim() : rawQuery;
    const now = Date.now();
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const todayCutoff = startOfToday.getTime();
    const weekCutoff = now - 7 * 24 * 60 * 60 * 1000;

    const result = items.filter((item) => {
      if (selectedModel !== 'all') {
        const key = item.model || item.modelName || 'Unknown';
        if (key !== selectedModel) return false;
      }

      if (selectedTag !== 'all') {
        const itemTagKeys = (item.tags || []).map((t) => t.trim().toLowerCase());
        if (!itemTagKeys.includes(selectedTag)) return false;
      }

      if (selectedSize !== 'all') {
        const dim = item.width && item.height ? `${item.width}x${item.height}` : '';
        if (dim !== selectedSize) return false;
      }

      if (dateFilter === 'today' && item.createdAt < todayCutoff) {
        return false;
      }
      if (dateFilter === 'week' && item.createdAt < weekCutoff) {
        return false;
      }

      if (query) {
        const haystack = [
          item.prompt,
          item.negativePrompt || '',
          item.modelName || '',
          item.model || '',
          item.filename,
          item.seed !== undefined ? String(item.seed) : '',
          ...(item.tags || []),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    const sorted = [...result];
    sorted.sort((a, b) => {
      if (sortBy === 'oldest') return a.createdAt - b.createdAt;
      if (sortBy === 'model') {
        return (a.modelName || a.model || a.filename).localeCompare(
          b.modelName || b.model || b.filename
        );
      }
      if (sortBy === 'largest') return (b.sizeBytes || 0) - (a.sizeBytes || 0);
      return b.createdAt - a.createdAt;
    });

    return sorted;
  }, [items, searchQuery, selectedModel, selectedTag, selectedSize, dateFilter, sortBy]);

  const lightboxIndex = useMemo(
    () => (lightboxFilename ? filteredItems.findIndex((i) => i.filename === lightboxFilename) : -1),
    [filteredItems, lightboxFilename]
  );

  const activeLightboxItem = lightboxIndex >= 0 ? filteredItems[lightboxIndex] : null;

  useEffect(() => {
    if (!activeLightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxFilename(null);
      } else if (e.key === 'ArrowRight' && lightboxIndex < filteredItems.length - 1) {
        setLightboxFilename(filteredItems[lightboxIndex + 1].filename);
      } else if (e.key === 'ArrowLeft' && lightboxIndex > 0) {
        setLightboxFilename(filteredItems[lightboxIndex - 1].filename);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLightboxItem, lightboxIndex, filteredItems]);

  useEffect(() => {
    if (!canEditTags) {
      setEditingTagsFilename(null);
      setCardTagDraft('');
      setLightboxTagDraft('');
    }
  }, [canEditTags]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedModel !== 'all' ||
    selectedTag !== 'all' ||
    selectedSize !== 'all' ||
    dateFilter !== 'all' ||
    sortBy !== 'newest';

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedModel('all');
    setSelectedTag('all');
    setSelectedSize('all');
    setDateFilter('all');
    setSortBy('newest');
  };

  const commitTagsUpdate = async (filename: string, nextTags: string[]) => {
    setSavingTagsFilename(filename);
    setTagError(null);
    try {
      await onUpdateTags(filename, nextTags);
    } catch (err) {
      setTagError(err instanceof Error ? err.message : 'Unable to save image tags.');
      throw err;
    } finally {
      setSavingTagsFilename(null);
    }
  };

  const mergeAndSaveTags = async (item: GalleryImage, rawInput: string): Promise<boolean> => {
    const candidates = rawInput
      .split(',')
      .map((part) => part.replace(/^#+/, '').trim().slice(0, 40))
      .filter(Boolean);
    if (candidates.length === 0) return false;

    const existing = item.tags || [];
    const seen = new Set(existing.map((t) => t.toLowerCase()));
    const merged = [...existing];
    let addedAny = false;
    for (const c of candidates) {
      const key = c.toLowerCase();
      if (!seen.has(key) && merged.length < 30) {
        seen.add(key);
        merged.push(c);
        addedAny = true;
      }
    }
    if (!addedAny) return true;
    await commitTagsUpdate(item.filename, merged);
    return true;
  };

  const handleRemoveTag = async (item: GalleryImage, tagToRemove: string) => {
    const targetKey = tagToRemove.toLowerCase();
    const nextTags = (item.tags || []).filter((t) => t.toLowerCase() !== targetKey);
    await commitTagsUpdate(item.filename, nextTags);
  };

  const handleCopyPrompt = async (text: string, id: string) => {
    const ok = await safeCopyToClipboard(text);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const handleCopyUrl = async (filename: string) => {
    const fullUrl = getFullGalleryImageUrl(filename);
    const ok = await safeCopyToClipboard(fullUrl);
    if (ok) {
      setCopiedUrlId(filename);
      setTimeout(() => setCopiedUrlId(null), 1800);
    }
  };

  const handleDeleteItem = async (filename: string) => {
    setDeletingFilename(filename);
    setDeleteError(null);
    try {
      await onDelete(filename);
      setSelectedFilenames((prev) => {
        if (!prev.has(filename)) return prev;
        const next = new Set(prev);
        next.delete(filename);
        return next;
      });
      if (lightboxFilename === filename) {
        setLightboxFilename(null);
      }
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Unable to delete image.');
    } finally {
      setDeletingFilename(null);
    }
  };

  useEffect(() => {
    setSelectedFilenames((prev) => {
      if (prev.size === 0) return prev;
      const valid = new Set(items.map((item) => item.filename));
      let changed = false;
      const next = new Set<string>();
      prev.forEach((name) => {
        if (valid.has(name)) {
          next.add(name);
        } else {
          changed = true;
        }
      });
      return changed ? next : prev;
    });
  }, [items]);

  const selectedVisibleCount = useMemo(
    () => filteredItems.reduce((count, item) => count + (selectedFilenames.has(item.filename) ? 1 : 0), 0),
    [filteredItems, selectedFilenames]
  );

  const selectedItems = useMemo(
    () => items.filter((item) => selectedFilenames.has(item.filename)),
    [items, selectedFilenames]
  );

  const allFilteredSelected =
    filteredItems.length > 0 && selectedVisibleCount === filteredItems.length;

  const isZipping = zipProgress !== null;

  const handleToggleSelect = (filename: string) => {
    setSelectedFilenames((prev) => {
      const next = new Set(prev);
      if (next.has(filename)) {
        next.delete(filename);
      } else {
        next.add(filename);
      }
      return next;
    });
  };

  const handleToggleSelectAllFiltered = () => {
    setZipNotice(null);
    setSelectedFilenames((prev) => {
      const next = new Set(prev);
      if (allFilteredSelected) {
        filteredItems.forEach((item) => next.delete(item.filename));
      } else {
        filteredItems.forEach((item) => next.add(item.filename));
      }
      return next;
    });
  };

  const handleClearSelection = () => {
    setSelectedFilenames(new Set());
  };

  const handleDownloadZip = async (
    targetItems: GalleryImage[],
    label: string,
    mode: 'selected' | 'all'
  ) => {
    if (!targetItems.length || isZipping) return;
    setZipNotice(null);
    setZipMode(mode);
    setZipProgress({ done: 0, total: targetItems.length, stage: 'fetching' });
    try {
      const result = await downloadGalleryAsZip(targetItems, label, (progress) => {
        setZipProgress(progress);
      });
      const summary =
        result.failedCount > 0
          ? `Downloaded ${result.addedCount} ${result.addedCount === 1 ? 'image' : 'images'} in ${result.zipFilename} (${result.failedCount} failed to fetch).`
          : `Downloaded ${result.addedCount} ${result.addedCount === 1 ? 'image' : 'images'} as ${result.zipFilename}.`;
      setZipNotice({
        type: result.failedCount > 0 ? 'error' : 'success',
        text: summary,
      });
    } catch (err) {
      setZipNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to create ZIP archive.',
      });
    } finally {
      setZipProgress(null);
      setZipMode(null);
    }
  };

  return (
    <div className="flex-1 h-full overflow-y-auto bg-slate-950 p-6 md:p-8 custom-scrollbar">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-800/80">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
              <FolderOpen className="text-sky-400 shrink-0" size={26} />
              Folder Gallery
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 tabular-nums">
              <span className="font-mono text-slate-300">gallery/</span>
              <span aria-hidden="true">·</span>
              <span>
                {filteredItems.length} of {items.length} {items.length === 1 ? 'image' : 'images'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{formatBytes(totalBytes)} total</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {canGenerate && (
              <button
                type="button"
                onClick={onOpenModelsStudio}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-colors whitespace-nowrap shrink-0"
              >
                Generate Images
              </button>
            )}
            <button
              type="button"
              onClick={onRefresh}
              disabled={isLoading}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 disabled:opacity-50 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
              Refresh
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-4 relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by prompt, tag, model, seed, or filename..."
                aria-label="Search gallery images"
                className="w-full bg-slate-950 border border-slate-700 focus:border-sky-500 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none transition-colors"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                aria-label="Filter by model"
                className="w-full bg-slate-950 border border-slate-700 focus:border-sky-500 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none"
              >
                <option value="all">All Models</option>
                {modelOptions.map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}
                aria-label="Filter by tag"
                className="w-full bg-slate-950 border border-slate-700 focus:border-sky-500 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none"
              >
                <option value="all">All Tags</option>
                {tagOptions.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    #{opt.label} ({opt.count})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                aria-label="Filter by resolution"
                className="w-full bg-slate-950 border border-slate-700 focus:border-sky-500 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none"
              >
                <option value="all">All Sizes</option>
                {sizeOptions.map((size) => (
                  <option key={size} value={size}>
                    {size.replace('x', '×')}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort images"
                className="w-full bg-slate-950 border border-slate-700 focus:border-sky-500 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="model">Model A–Z</option>
                <option value="largest">Largest File</option>
              </select>
            </div>
          </div>

          {tagOptions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1" role="group" aria-label="Filter by tag pills">
              <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1 mr-1">
                <Tag size={12} className="text-sky-400" />
                Tags:
              </span>
              <button
                type="button"
                onClick={() => setSelectedTag('all')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors ${
                  selectedTag === 'all'
                    ? 'bg-sky-600 border-sky-500 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                All
              </button>
              {tagOptions.map((opt) => {
                const active = selectedTag === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setSelectedTag(active ? 'all' : opt.key)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors tabular-nums ${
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

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div
              className="flex items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-lg"
              role="group"
              aria-label="Filter by date"
            >
              {(
                [
                  ['all', 'All Time'],
                  ['today', 'Today'],
                  ['week', 'Last 7 Days'],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setDateFilter(value)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    dateFilter === value
                      ? 'bg-slate-800 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-sky-300 hover:text-white bg-slate-950 hover:bg-slate-800 border border-slate-700 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <RotateCcw size={13} />
                Clear Filters
              </button>
            )}
          </div>

          {filteredItems.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleSelectAllFiltered}
                  disabled={isZipping}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-100 bg-slate-950 hover:bg-slate-800 border border-slate-700 disabled:opacity-50 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  {allFilteredSelected ? (
                    <CheckSquare size={14} className="text-sky-400" />
                  ) : (
                    <Square size={14} className="text-slate-400" />
                  )}
                  {allFilteredSelected
                    ? `Deselect All (${filteredItems.length})`
                    : `Select All (${filteredItems.length})`}
                </button>

                {selectedFilenames.size > 0 && (
                  <div className="flex items-center gap-2 text-xs text-slate-300 tabular-nums">
                    <span className="font-medium text-sky-300">
                      {selectedFilenames.size} selected
                    </span>
                    {selectedFilenames.size > selectedVisibleCount && (
                      <span className="text-slate-500">
                        ({selectedFilenames.size - selectedVisibleCount} filtered out)
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={handleClearSelection}
                      disabled={isZipping}
                      className="text-slate-400 hover:text-white underline underline-offset-2 disabled:opacity-50"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {selectedItems.length > 0 && (
                  <button
                    type="button"
                    disabled={isZipping}
                    onClick={() => handleDownloadZip(selectedItems, 'gallery-selected', 'selected')}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 disabled:opacity-60 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    {zipMode === 'selected' ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Download size={14} />
                    )}
                    {zipMode === 'selected' && zipProgress
                      ? zipProgress.stage === 'zipping'
                        ? 'Building ZIP...'
                        : `Zipping ${zipProgress.done}/${zipProgress.total}...`
                      : `Download Selected (${selectedItems.length})`}
                  </button>
                )}

                <button
                  type="button"
                  disabled={isZipping}
                  onClick={() =>
                    handleDownloadZip(
                      filteredItems,
                      hasActiveFilters ? 'gallery-filtered' : 'gallery-all',
                      'all'
                    )
                  }
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-100 bg-slate-800 hover:bg-slate-700 border border-slate-700 disabled:opacity-60 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  {zipMode === 'all' ? (
                    <Loader2 size={14} className="animate-spin text-sky-400" />
                  ) : (
                    <Archive size={14} className="text-sky-400" />
                  )}
                  {zipMode === 'all' && zipProgress
                    ? zipProgress.stage === 'zipping'
                      ? 'Building ZIP...'
                      : `Zipping ${zipProgress.done}/${zipProgress.total}...`
                    : hasActiveFilters
                      ? `Download Filtered ZIP (${filteredItems.length})`
                      : `Download All as ZIP (${filteredItems.length})`}
                </button>
              </div>
            </div>
          )}
        </div>

        {(error || deleteError || tagError) && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-950/40 border border-red-500/40 text-red-200 text-xs">
            <AlertCircle size={16} className="shrink-0 mt-0.5 text-red-400" />
            <span>{tagError || deleteError || error}</span>
          </div>
        )}

        {zipNotice && (
          <div
            className={`flex items-center justify-between gap-2.5 p-3 rounded-xl border text-xs ${
              zipNotice.type === 'success'
                ? 'bg-emerald-950/35 border-emerald-500/35 text-emerald-200'
                : 'bg-amber-950/35 border-amber-500/35 text-amber-200'
            }`}
          >
            <div className="flex items-center gap-2">
              {zipNotice.type === 'success' ? (
                <Check size={15} className="shrink-0 text-emerald-400" />
              ) : (
                <AlertCircle size={15} className="shrink-0 text-amber-400" />
              )}
              <span>{zipNotice.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setZipNotice(null)}
              aria-label="Dismiss ZIP notice"
              className="text-slate-400 hover:text-white p-0.5"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* Gallery Grid */}
        {isLoading && items.length === 0 ? (
          <div className="border border-slate-800 rounded-2xl p-16 text-center text-slate-400 flex flex-col items-center gap-3">
            <Loader2 size={28} className="animate-spin text-sky-400" />
            <p className="text-sm font-medium">Loading images from gallery/ folder...</p>
          </div>
        ) : items.length === 0 ? (
          <div className="border border-dashed border-slate-800 rounded-2xl p-14 text-center space-y-3">
            <ImageIcon size={34} className="mx-auto text-slate-600" />
            <h2 className="text-base font-semibold text-slate-200">No saved images in gallery/ yet</h2>
            <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
              Every image you generate in the Editor or Cloudflare Studio is automatically saved into the server&apos;s{' '}
              <span className="font-mono text-slate-300">gallery/</span> folder and appears here for browsing, filtering, and download.
            </p>
            {canGenerate && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenModelsStudio}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 transition-colors"
                >
                  Open Image Studio
                </button>
              </div>
            )}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="border border-slate-800 rounded-2xl p-12 text-center space-y-3">
            <Search size={28} className="mx-auto text-slate-600" />
            <h2 className="text-sm font-semibold text-slate-200">No matching images</h2>
            <p className="text-xs text-slate-400">
              Try clearing your search query or adjusting the model, size, or date filters.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-sky-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map((item) => {
              const isBroken = Boolean(brokenFiles[item.filename]);
              const isDeleting = deletingFilename === item.filename;
              const isSelected = selectedFilenames.has(item.filename);
              return (
                <article
                  key={item.filename}
                  className={`bg-slate-900/50 border rounded-xl overflow-hidden flex flex-col transition-all ${
                    isSelected
                      ? 'border-sky-500 ring-2 ring-sky-500/40'
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="group relative aspect-square w-full bg-slate-950 overflow-hidden">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleSelect(item.filename);
                      }}
                      aria-label={isSelected ? `Deselect ${item.filename}` : `Select ${item.filename}`}
                      aria-pressed={isSelected}
                      className={`absolute top-2.5 left-2.5 z-10 w-7 h-7 rounded-lg border flex items-center justify-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                        isSelected
                          ? 'bg-sky-500 border-sky-400 text-white shadow-md'
                          : 'bg-slate-950/80 border-slate-600/80 text-transparent hover:border-sky-400 hover:bg-slate-900/90'
                      }`}
                    >
                      <Check size={15} strokeWidth={3} />
                    </button>

                    <button
                      type="button"
                      onClick={() => setLightboxFilename(item.filename)}
                      className="w-full h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500"
                      aria-label={`View ${item.filename}`}
                    >
                      {isBroken ? (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 bg-gradient-to-br from-slate-900 to-slate-950 text-slate-500">
                          <ImageIcon size={28} className="opacity-50" />
                          <span className="text-xs font-mono truncate max-w-full">{item.filename}</span>
                        </div>
                      ) : (
                        <AuthGalleryImg
                          src={item.url}
                          alt={item.prompt || item.filename}
                          loading="lazy"
                          onError={() =>
                            setBrokenFiles((prev) => ({ ...prev, [item.filename]: true }))
                          }
                          className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                      )}
                      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors pointer-events-none" />
                    </button>
                  </div>

                  <div className="p-4 flex-1 flex flex-col gap-3">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-slate-100 line-clamp-2 leading-relaxed">
                        {item.prompt}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400 tabular-nums">
                        <span className="truncate max-w-[140px]">
                          {item.modelName || item.model || 'Generated Image'}
                        </span>
                        {item.width && item.height && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>
                              {item.width}×{item.height}
                            </span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>{formatBytes(item.sizeBytes)}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 tabular-nums">
                        {formatDateLabel(item.createdAt)}
                      </div>
                    </div>

                    {/* Image Tags & Inline Editor (editing gated behind software switch) */}
                    {((item.tags || []).length > 0 || canEditTags) && (
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {(item.tags || []).map((tag) => {
                            const isFiltered = selectedTag === tag.toLowerCase();
                            const isEditingThis = canEditTags && editingTagsFilename === item.filename;
                            return (
                              <span
                                key={tag}
                                className={`inline-flex items-center gap-1 rounded-md border text-[11px] font-medium ${
                                  isFiltered
                                    ? 'bg-sky-600/30 border-sky-500 text-sky-200'
                                    : 'bg-slate-950 border-slate-800 text-slate-300'
                                }`}
                              >
                                <button
                                  type="button"
                                  onClick={() => setSelectedTag(isFiltered ? 'all' : tag.toLowerCase())}
                                  className="px-2 py-0.5 hover:text-white transition-colors"
                                  title={isFiltered ? `Clear tag filter #${tag}` : `Filter gallery by #${tag}`}
                                >
                                  #{tag}
                                </button>
                                {isEditingThis && (
                                  <button
                                    type="button"
                                    disabled={savingTagsFilename === item.filename}
                                    onClick={() => handleRemoveTag(item, tag)}
                                    aria-label={`Remove tag ${tag} from ${item.filename}`}
                                    className="pr-1.5 text-slate-400 hover:text-red-400 disabled:opacity-40"
                                  >
                                    <X size={11} />
                                  </button>
                                )}
                              </span>
                            );
                          })}

                          {canEditTags && (
                            <button
                              type="button"
                              onClick={() => {
                                if (editingTagsFilename === item.filename) {
                                  setEditingTagsFilename(null);
                                  setCardTagDraft('');
                                } else {
                                  setEditingTagsFilename(item.filename);
                                  setCardTagDraft('');
                                  setTagError(null);
                                }
                              }}
                              aria-label={
                                editingTagsFilename === item.filename
                                  ? `Finish editing tags for ${item.filename}`
                                  : `Edit tags for ${item.filename}`
                              }
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] font-medium transition-colors ${
                                editingTagsFilename === item.filename
                                  ? 'bg-sky-600 border-sky-500 text-white'
                                  : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-sky-300 hover:border-sky-500/40'
                              }`}
                            >
                              <Tag size={11} />
                              {editingTagsFilename === item.filename
                                ? 'Done'
                                : (item.tags || []).length > 0
                                  ? 'Edit Tags'
                                  : '+ Tag'}
                            </button>
                          )}
                        </div>

                        {canEditTags && editingTagsFilename === item.filename && (
                          <div className="bg-slate-950/90 border border-slate-800 rounded-lg p-2 space-y-2">
                            <form
                              onSubmit={async (e) => {
                                e.preventDefault();
                                if (!cardTagDraft.trim()) return;
                                await mergeAndSaveTags(item, cardTagDraft);
                                setCardTagDraft('');
                              }}
                              className="flex items-center gap-1.5"
                            >
                              <input
                                type="text"
                                value={cardTagDraft}
                                onChange={(e) => setCardTagDraft(e.target.value)}
                                placeholder="Add tags (comma-separated)..."
                                aria-label={`New tag for ${item.filename}`}
                                disabled={savingTagsFilename === item.filename}
                                className="flex-1 min-w-0 bg-slate-900 border border-slate-700 focus:border-sky-500 rounded-md px-2 py-1 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none"
                              />
                              <button
                                type="submit"
                                disabled={!cardTagDraft.trim() || savingTagsFilename === item.filename}
                                className="px-2 py-1 rounded-md bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1 shrink-0"
                              >
                                {savingTagsFilename === item.filename ? (
                                  <Loader2 size={12} className="animate-spin" />
                                ) : (
                                  <Plus size={12} />
                                )}
                                Add
                              </button>
                            </form>
                            {tagOptions.some(
                              (opt) => !(item.tags || []).some((t) => t.toLowerCase() === opt.key)
                            ) && (
                              <div className="flex flex-wrap items-center gap-1">
                                <span className="text-[10px] text-slate-500 mr-0.5">Quick add:</span>
                                {tagOptions
                                  .filter((opt) => !(item.tags || []).some((t) => t.toLowerCase() === opt.key))
                                  .slice(0, 6)
                                  .map((opt) => (
                                    <button
                                      key={opt.key}
                                      type="button"
                                      disabled={savingTagsFilename === item.filename}
                                      onClick={() => mergeAndSaveTags(item, opt.label)}
                                      className="px-1.5 py-0.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10px] text-slate-400 hover:text-sky-300"
                                    >
                                      +{opt.label}
                                    </button>
                                  ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="mt-auto pt-2.5 border-t border-slate-800/80 space-y-1.5">
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => setLightboxFilename(item.filename)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-100 flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                        >
                          <Eye size={13} />
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => triggerFileDownload(item.downloadUrl, item.filename)}
                          className="px-2.5 py-1.5 rounded-lg bg-sky-600/90 hover:bg-sky-500 text-xs font-medium text-white flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                        >
                          <Download size={13} />
                          Download
                        </button>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleCopyUrl(item.filename)}
                          className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                          title={`Copy full URL: ${getFullGalleryImageUrl(item.filename)}`}
                          aria-label={`Copy URL for ${item.filename}`}
                        >
                          {copiedUrlId === item.filename ? (
                            <Check size={13} className="text-emerald-400 shrink-0" />
                          ) : (
                            <Link2 size={13} className="shrink-0" />
                          )}
                          <span>{copiedUrlId === item.filename ? 'URL Copied' : 'Copy URL'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onUsePromptInEditor(item.prompt)}
                          className="p-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-sky-300 transition-colors shrink-0"
                          title="Load prompt in Editor"
                          aria-label={`Load prompt for ${item.filename} in Editor`}
                        >
                          <ArrowUpRight size={14} />
                        </button>
                        {canDelete && (
                          <button
                            type="button"
                            disabled={isDeleting}
                            onClick={() => handleDeleteItem(item.filename)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-950/30 disabled:opacity-40 transition-colors shrink-0"
                            title="Delete from gallery folder"
                            aria-label={`Delete ${item.filename}`}
                          >
                            {isDeleting ? (
                              <Loader2 size={14} className="animate-spin" />
                            ) : (
                              <Trash2 size={14} />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${activeLightboxItem.filename}`}
        >
          <button
            type="button"
            onClick={() => setLightboxFilename(null)}
            className="absolute top-4 right-4 z-10 p-2.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white transition-colors"
            aria-label="Close lightbox"
          >
            <X size={20} />
          </button>

          {lightboxIndex > 0 && (
            <button
              type="button"
              onClick={() => setLightboxFilename(filteredItems[lightboxIndex - 1].filename)}
              className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          {lightboxIndex < filteredItems.length - 1 && (
            <button
              type="button"
              onClick={() => setLightboxFilename(filteredItems[lightboxIndex + 1].filename)}
              className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white transition-colors"
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>
          )}

          <div className="w-full max-w-6xl max-h-full bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl">
            <div className="lg:col-span-8 bg-[#050505] flex items-center justify-center min-h-[300px] max-h-[75vh] p-4">
              <AuthGalleryImg
                src={activeLightboxItem.url}
                alt={activeLightboxItem.prompt || activeLightboxItem.filename}
                className="max-w-full max-h-[70vh] object-contain rounded"
              />
            </div>

            <div className="lg:col-span-4 p-6 flex flex-col gap-5 border-t lg:border-t-0 lg:border-l border-slate-800 overflow-y-auto max-h-[75vh]">
              <div className="space-y-2">
                <div className="text-xs font-mono text-slate-400 break-all">
                  gallery/{activeLightboxItem.filename}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 tabular-nums">
                  <span>{activeLightboxItem.modelName || activeLightboxItem.model || 'Cloudflare AI'}</span>
                  {activeLightboxItem.width && activeLightboxItem.height && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        {activeLightboxItem.width}×{activeLightboxItem.height}
                      </span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span>{formatBytes(activeLightboxItem.sizeBytes)}</span>
                </div>
                <div className="text-xs text-slate-500 tabular-nums">
                  {formatDateLabel(activeLightboxItem.createdAt)}
                  {activeLightboxItem.durationMs !== undefined &&
                    ` · ${(activeLightboxItem.durationMs / 1000).toFixed(1)}s`}
                  {activeLightboxItem.seed !== undefined && ` · Seed ${activeLightboxItem.seed}`}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-slate-300">Prompt</div>
                <p className="text-xs font-mono text-slate-200 leading-relaxed whitespace-pre-wrap bg-slate-900 border border-slate-800 rounded-lg p-3">
                  {activeLightboxItem.prompt}
                </p>
              </div>

              {activeLightboxItem.negativePrompt && (
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-slate-400">Negative Prompt</div>
                  <p className="text-xs font-mono text-slate-400 leading-relaxed bg-slate-900/60 border border-slate-800 rounded-lg p-3">
                    {activeLightboxItem.negativePrompt}
                  </p>
                </div>
              )}

              {((activeLightboxItem.tags || []).length > 0 || canEditTags) && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <Tag size={13} className="text-sky-400" />
                    Tags
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(activeLightboxItem.tags || []).length === 0 ? (
                      <span className="text-xs text-slate-500">No tags added yet.</span>
                    ) : (
                      (activeLightboxItem.tags || []).map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-900 border border-slate-700 text-xs text-slate-200"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedTag(tag.toLowerCase());
                              setLightboxFilename(null);
                            }}
                            className="hover:text-sky-300"
                            title={`Filter gallery by #${tag}`}
                          >
                            #{tag}
                          </button>
                          {canEditTags && (
                            <button
                              type="button"
                              disabled={savingTagsFilename === activeLightboxItem.filename}
                              onClick={() => handleRemoveTag(activeLightboxItem, tag)}
                              aria-label={`Remove tag ${tag} in lightbox`}
                              className="text-slate-400 hover:text-red-400 disabled:opacity-40"
                            >
                              <X size={12} />
                            </button>
                          )}
                        </span>
                      ))
                    )}
                  </div>
                  {canEditTags && (
                    <>
                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();
                          if (!lightboxTagDraft.trim()) return;
                          await mergeAndSaveTags(activeLightboxItem, lightboxTagDraft);
                          setLightboxTagDraft('');
                        }}
                        className="flex items-center gap-2"
                      >
                        <input
                          type="text"
                          value={lightboxTagDraft}
                          onChange={(e) => setLightboxTagDraft(e.target.value)}
                          placeholder="Add tags (comma-separated)..."
                          aria-label="Add tag in lightbox"
                          disabled={savingTagsFilename === activeLightboxItem.filename}
                          className="flex-1 min-w-0 bg-slate-900 border border-slate-700 focus:border-sky-500 rounded-lg px-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none"
                        />
                        <button
                          type="submit"
                          disabled={!lightboxTagDraft.trim() || savingTagsFilename === activeLightboxItem.filename}
                          className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1 shrink-0"
                        >
                          {savingTagsFilename === activeLightboxItem.filename ? (
                            <Loader2 size={13} className="animate-spin" />
                          ) : (
                            <Plus size={13} />
                          )}
                          Add
                        </button>
                      </form>
                      {tagOptions.some(
                        (opt) => !(activeLightboxItem.tags || []).some((t) => t.toLowerCase() === opt.key)
                      ) && (
                        <div className="flex flex-wrap items-center gap-1 pt-0.5">
                          <span className="text-[11px] text-slate-500 mr-1">Existing tags:</span>
                          {tagOptions
                            .filter(
                              (opt) => !(activeLightboxItem.tags || []).some((t) => t.toLowerCase() === opt.key)
                            )
                            .slice(0, 8)
                            .map((opt) => (
                              <button
                                key={opt.key}
                                type="button"
                                disabled={savingTagsFilename === activeLightboxItem.filename}
                                onClick={() => mergeAndSaveTags(activeLightboxItem, opt.label)}
                                className="px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 hover:text-sky-300"
                              >
                                +{opt.label}
                              </button>
                            ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}

              <div className="mt-auto space-y-2.5 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() =>
                    triggerFileDownload(activeLightboxItem.downloadUrl, activeLightboxItem.filename)
                  }
                  className="w-full py-2.5 px-4 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Download size={15} />
                  Download Original Image
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyUrl(activeLightboxItem.filename)}
                  className="w-full py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  {copiedUrlId === activeLightboxItem.filename ? (
                    <Check size={14} className="text-emerald-400" />
                  ) : (
                    <Link2 size={14} />
                  )}
                  {copiedUrlId === activeLightboxItem.filename ? 'URL Copied' : 'Copy URL'}
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyPrompt(activeLightboxItem.prompt, activeLightboxItem.filename)
                    }
                    className="py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    {copiedId === activeLightboxItem.filename ? (
                      <Check size={14} className="text-emerald-400" />
                    ) : (
                      <Copy size={14} />
                    )}
                    {copiedId === activeLightboxItem.filename ? 'Copied' : 'Copy Prompt'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onUsePromptInEditor(activeLightboxItem.prompt);
                      setLightboxFilename(null);
                    }}
                    className="py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-sky-300 flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <ArrowUpRight size={14} />
                    Use in Editor
                  </button>
                </div>

                {canDelete && (
                  <button
                    type="button"
                    disabled={deletingFilename === activeLightboxItem.filename}
                    onClick={() => handleDeleteItem(activeLightboxItem.filename)}
                    className="w-full py-2 px-3 rounded-lg bg-red-950/30 hover:bg-red-950/60 border border-red-500/30 text-xs font-medium text-red-300 flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <Trash2 size={14} />
                    Delete from gallery/
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
