import React, { useMemo, useRef, useState, useEffect } from 'react';
import {
  Repeat,
  Play,
  Square,
  Dices,
  Lock,
  Check,
  X,
  AlertCircle,
  Loader2,
  FolderOpen,
  Copy,
  ArrowUpRight,
  Trash2,
  Eye,
  Tag,
  SlidersHorizontal,
  Shuffle,
  ListOrdered,
  ChevronLeft,
  ChevronRight,
  Plus,
} from 'lucide-react';
import {
  CLOUDFLARE_RESOLUTION_PRESETS,
  type CloudflareImageModel,
  type ImageProviderId,
} from '../data/cloudflareModels';
import { type GeneratedImage } from '../types';
import { type ProviderConfigStatus, type ReferenceImageItem, parseTagInput } from '../services/cloudflare';
import { type CloudflareGenerationSettings } from './CloudflareQuickBar';
import { ImageViewerModal } from './ImageViewerModal';
import { safeCopyToClipboard } from '../services/textUtils';
import {
  LOOP_SECTIONS,
  LOOP_SECTION_MAP,
  generateRandomPromptForSection,
  type LoopSectionId,
  type RandomizedSectionResult,
} from '../services/sectionRandomizer';

type SequenceMode = 'cycle' | 'random';

interface LoopRunItem {
  id: string;
  index: number;
  sectionId: LoopSectionId;
  summary: string;
  prompt: string;
  tags: string[];
  status: 'generating' | 'done' | 'error';
  image?: GeneratedImage;
  error?: string;
}

interface LoopGeneratorProps {
  imageGenUnlocked: boolean;
  onRequestEnableImageGen: () => void;
  models: CloudflareImageModel[];
  providerStatuses?: Partial<Record<ImageProviderId, ProviderConfigStatus>>;
  settings: CloudflareGenerationSettings;
  onSelectModel: (modelId: string) => void;
  onUpdateSettings: (patch: Partial<CloudflareGenerationSettings>) => void;
  referenceImages?: ReferenceImageItem[];
  onGenerateWithPrompt: (args: {
    prompt: string;
    extraTags?: string[];
  }) => Promise<{ image: GeneratedImage | null; error?: string; locked?: boolean }>;
  onPromptChange?: (prompt: string) => void;
  onUsePromptInEditor: (prompt: string) => void;
  onOpenFolderGallery: () => void;
}

const QUICK_COUNTS = [3, 5, 10, 20];
const DELAY_OPTIONS = [
  { value: 0, label: '0s' },
  { value: 1000, label: '1s' },
  { value: 2000, label: '2s' },
  { value: 5000, label: '5s' },
];

export const LoopGenerator: React.FC<LoopGeneratorProps> = ({
  imageGenUnlocked,
  onRequestEnableImageGen,
  models,
  providerStatuses,
  settings,
  onSelectModel,
  onUpdateSettings,
  referenceImages = [],
  onGenerateWithPrompt,
  onPromptChange,
  onUsePromptInEditor,
  onOpenFolderGallery,
}) => {
  const [itemCount, setItemCount] = useState<number>(5);
  const [selectedSections, setSelectedSections] = useState<LoopSectionId[]>(['persona']);
  const [sequenceMode, setSequenceMode] = useState<SequenceMode>('cycle');
  const [autoTagSection, setAutoTagSection] = useState<boolean>(true);
  const [delayMs, setDelayMs] = useState<number>(1000);
  const [stopOnError, setStopOnError] = useState<boolean>(false);

  const [isRunning, setIsRunning] = useState(false);
  const [isStopping, setIsStopping] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [totalSteps, setTotalSteps] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<LoopSectionId | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const [previewSample, setPreviewSample] = useState<RandomizedSectionResult | null>(null);
  const [results, setResults] = useState<LoopRunItem[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const stopRequestedRef = useRef(false);
  const runningRef = useRef(false);

  useEffect(() => {
    return () => {
      stopRequestedRef.current = true;
    };
  }, []);

  const selectedModel = useMemo(
    () => models.find((m) => m.id === settings.selectedModelId) || models[0],
    [models, settings.selectedModelId]
  );

  const missingRequiredRef = Boolean(
    selectedModel?.supportsReferenceImages &&
      selectedModel.requiresReferenceImages &&
      referenceImages.length === 0
  );

  const overRefLimit = Boolean(
    selectedModel?.supportsReferenceImages &&
      referenceImages.length > (selectedModel.maxReferenceImages ?? 0)
  );

  const activePresetValue = `${settings.width}x${settings.height}`;
  const isCustomPreset = !CLOUDFLARE_RESOLUTION_PRESETS.some(
    (p) => `${p.width}x${p.height}` === activePresetValue
  );

  const toggleSection = (id: LoopSectionId) => {
    if (isRunning) return;
    setSelectedSections((prev) => {
      if (prev.includes(id)) {
        return prev.length === 1 ? prev : prev.filter((s) => s !== id);
      }
      return [...prev, id];
    });
  };

  const addSectionStep = (id: LoopSectionId) => {
    if (isRunning) return;
    setSelectedSections((prev) => [...prev, id]);
  };

  const removeSequenceIndex = (idx: number) => {
    if (isRunning) return;
    setSelectedSections((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((_, i) => i !== idx);
    });
  };

  const moveSequenceIndex = (idx: number, dir: -1 | 1) => {
    if (isRunning) return;
    setSelectedSections((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return next;
    });
  };

  const pickSectionForIteration = (iterationIndex: number, pool: LoopSectionId[]): LoopSectionId => {
    if (pool.length === 0) return 'persona';
    if (sequenceMode === 'random') {
      return pool[Math.floor(Math.random() * pool.length)];
    }
    return pool[iterationIndex % pool.length];
  };

  const handlePreviewNext = () => {
    if (selectedSections.length === 0) return;
    const sectionId = pickSectionForIteration(0, selectedSections);
    const sample = generateRandomPromptForSection(sectionId);
    setPreviewSample(sample);
    onPromptChange?.(sample.prompt);
  };

  const handleStopLoop = () => {
    stopRequestedRef.current = true;
    setIsStopping(true);
    setStatusNotice('Stopping after the current image finishes…');
  };

  const sleepWithCancel = (ms: number) =>
    new Promise<void>((resolve) => {
      if (ms <= 0 || stopRequestedRef.current) {
        resolve();
        return;
      }
      const start = Date.now();
      const timer = window.setInterval(() => {
        if (stopRequestedRef.current || Date.now() - start >= ms) {
          window.clearInterval(timer);
          resolve();
        }
      }, 100);
    });

  const handleStartLoop = async () => {
    if (runningRef.current) return;
    if (!imageGenUnlocked) {
      onRequestEnableImageGen();
      return;
    }
    if (selectedSections.length === 0) return;
    if (missingRequiredRef) {
      setStatusNotice(`${selectedModel.name} requires at least 1 reference image (attach in Editor or AI Image Models).`);
      return;
    }
    if (overRefLimit) {
      setStatusNotice(`${selectedModel.name} supports at most ${selectedModel.maxReferenceImages ?? 0} reference images.`);
      return;
    }

    const clampedCount = Math.max(1, Math.min(50, Math.floor(itemCount) || 1));
    const sectionPool = [...selectedSections];

    runningRef.current = true;
    stopRequestedRef.current = false;
    setIsRunning(true);
    setIsStopping(false);
    setCurrentStep(0);
    setTotalSteps(clampedCount);
    setStatusNotice(null);

    let completedOk = 0;
    let failedCount = 0;

    for (let i = 0; i < clampedCount; i++) {
      if (stopRequestedRef.current) break;

      const sectionId = pickSectionForIteration(i, sectionPool);
      const sectionDef = LOOP_SECTION_MAP[sectionId];
      const generated = generateRandomPromptForSection(sectionId);
      const itemId = `loop_${Date.now()}_${i}`;

      setCurrentStep(i + 1);
      setActiveSectionId(sectionId);
      setPreviewSample(generated);
      onPromptChange?.(generated.prompt);

      const mergedTags = autoTagSection
        ? Array.from(new Set([...parseTagInput(settings.tags), ...generated.tags]))
        : parseTagInput(settings.tags);

      const pendingItem: LoopRunItem = {
        id: itemId,
        index: i + 1,
        sectionId,
        summary: generated.summary,
        prompt: generated.prompt,
        tags: mergedTags,
        status: 'generating',
      };

      setResults((prev) => [pendingItem, ...prev]);

      const outcome = await onGenerateWithPrompt({
        prompt: generated.prompt,
        extraTags: autoTagSection ? generated.tags : undefined,
      });

      if (outcome.locked) {
        setResults((prev) =>
          prev.map((row) =>
            row.id === itemId
              ? { ...row, status: 'error', error: outcome.error || 'Image generation locked.' }
              : row
          )
        );
        setStatusNotice('Session locked — loop stopped. Unlock image generation to continue.');
        break;
      }

      if (outcome.image) {
        completedOk += 1;
        setResults((prev) =>
          prev.map((row) =>
            row.id === itemId ? { ...row, status: 'done', image: outcome.image || undefined } : row
          )
        );
      } else {
        failedCount += 1;
        setResults((prev) =>
          prev.map((row) =>
            row.id === itemId
              ? { ...row, status: 'error', error: outcome.error || 'Image generation failed.' }
              : row
          )
        );
        if (stopOnError) {
          setStatusNotice(`Stopped on item ${i + 1} (${sectionDef.label}) due to error.`);
          break;
        }
      }

      if (i < clampedCount - 1 && !stopRequestedRef.current && delayMs > 0) {
        await sleepWithCancel(delayMs);
      }
    }

    const wasStopped = stopRequestedRef.current;
    runningRef.current = false;
    stopRequestedRef.current = false;
    setIsRunning(false);
    setIsStopping(false);
    setActiveSectionId(null);

    if (wasStopped) {
      setStatusNotice(`Loop stopped — ${completedOk} generated${failedCount > 0 ? `, ${failedCount} failed` : ''}.`);
    } else if (completedOk > 0 || failedCount > 0) {
      setStatusNotice(`Loop complete — ${completedOk} generated${failedCount > 0 ? `, ${failedCount} failed` : ''}.`);
    }
  };

  const completedImages = useMemo(
    () => results.filter((r): r is LoopRunItem & { image: GeneratedImage } => Boolean(r.image)),
    [results]
  );

  const activeViewerRow = viewerIndex !== null ? completedImages[viewerIndex] : null;
  const progressPct = totalSteps > 0 ? Math.min(100, Math.round((currentStep / totalSteps) * 100)) : 0;
  const doneCount = results.filter((r) => r.status === 'done').length;
  const errCount = results.filter((r) => r.status === 'error').length;

  const handleCopyPrompt = async (id: string, text: string) => {
    const ok = await safeCopyToClipboard(text);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  };

  return (
    <div className="flex-1 h-full overflow-y-auto bg-slate-950 p-6 md:p-8 custom-scrollbar">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800/80">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-3">
              <Repeat className="text-violet-400" size={26} />
              Loop Generator
            </h1>
            <p className="text-slate-400 text-sm">
              Choose how many images to create, pick one or more sections, randomize a prompt from each section, generate, and automatically move to the next.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenFolderGallery}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <FolderOpen size={14} className="text-sky-400" />
              Folder Gallery
            </button>
            {isRunning ? (
              <button
                type="button"
                onClick={handleStopLoop}
                disabled={isStopping}
                className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-red-600 hover:bg-red-500 disabled:opacity-60 text-white shadow-lg shadow-red-600/20 flex items-center gap-2 whitespace-nowrap"
              >
                <Square size={13} className="fill-current" />
                {isStopping ? 'Stopping…' : 'Stop Loop'}
              </button>
            ) : imageGenUnlocked ? (
              <button
                type="button"
                onClick={handleStartLoop}
                disabled={selectedSections.length === 0}
                className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white shadow-lg shadow-violet-600/25 flex items-center gap-2 whitespace-nowrap"
              >
                <Play size={14} className="fill-current" />
                Start Loop ({itemCount})
              </button>
            ) : (
              <button
                type="button"
                onClick={onRequestEnableImageGen}
                className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-800 hover:bg-slate-700 border border-sky-500/40 text-sky-300 flex items-center gap-2 whitespace-nowrap"
              >
                <Lock size={14} />
                Enable Image Generation
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Loop Configuration */}
          <div className="lg:col-span-5 space-y-5">
            {/* 1. Number of Items */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-3 shadow-xl">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="loop-item-count"
                  className="text-xs font-bold uppercase tracking-wider text-slate-400"
                >
                  1. Number of Items
                </label>
                <span className="text-[11px] font-mono text-violet-300 tabular-nums">
                  {itemCount} {itemCount === 1 ? 'image' : 'images'}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  id="loop-item-count"
                  type="number"
                  min={1}
                  max={50}
                  disabled={isRunning}
                  value={itemCount}
                  onChange={(e) => {
                    const next = parseInt(e.target.value, 10);
                    if (Number.isNaN(next)) setItemCount(1);
                    else setItemCount(Math.max(1, Math.min(50, next)));
                  }}
                  className="w-24 bg-slate-950 border border-slate-700 focus:border-violet-500 rounded-lg px-3 py-2 text-sm font-mono font-bold text-white focus:outline-none tabular-nums"
                />
                {QUICK_COUNTS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    disabled={isRunning}
                    onClick={() => setItemCount(n)}
                    className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all tabular-nums ${
                      itemCount === n
                        ? 'bg-violet-600 border-violet-400 text-white shadow'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-slate-600'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Choose Sections */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  2. Choose Section(s)
                </span>
                <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-lg p-0.5">
                  <button
                    type="button"
                    disabled={isRunning}
                    onClick={() => setSequenceMode('cycle')}
                    className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-all ${
                      sequenceMode === 'cycle'
                        ? 'bg-violet-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                    title="Cycle through chosen sections in order"
                  >
                    <ListOrdered size={11} />
                    In Order
                  </button>
                  <button
                    type="button"
                    disabled={isRunning}
                    onClick={() => setSequenceMode('random')}
                    className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-all ${
                      sequenceMode === 'random'
                        ? 'bg-violet-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                    title="Pick randomly from your chosen sections each iteration"
                  >
                    <Shuffle size={11} />
                    Random
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {LOOP_SECTIONS.map((sec) => {
                  const isActive = selectedSections.includes(sec.id);
                  return (
                    <div key={sec.id} className="relative group">
                      <button
                        type="button"
                        disabled={isRunning}
                        onClick={() => toggleSection(sec.id)}
                        title={sec.description}
                        className={`w-full px-2.5 py-2.5 rounded-lg border text-left transition-all ${
                          isActive
                            ? sec.activeBgClass
                            : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600 hover:text-white'
                        }`}
                      >
                        <div className="text-[11px] font-bold truncate pr-4">{sec.label}</div>
                        <div
                          className={`text-[9px] truncate mt-0.5 ${
                            isActive ? 'text-white/80' : 'text-slate-500'
                          }`}
                        >
                          {sec.description}
                        </div>
                      </button>
                      {isActive && !isRunning && (
                        <button
                          type="button"
                          onClick={() => addSectionStep(sec.id)}
                          title={`Add another ${sec.label} step to the sequence`}
                          aria-label={`Add another ${sec.label} step`}
                          className="absolute top-1 right-1 p-0.5 rounded bg-black/35 hover:bg-black/60 text-white/90 transition-colors"
                        >
                          <Plus size={11} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Quick selection strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
                <span className="text-slate-500">
                  Click to toggle sections, or <span className="text-slate-300">+</span> to repeat a section in sequence.
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isRunning}
                    onClick={() => setSelectedSections(LOOP_SECTIONS.map((s) => s.id))}
                    className="text-violet-400 hover:text-violet-300 font-bold"
                  >
                    All 11
                  </button>
                  <button
                    type="button"
                    disabled={isRunning}
                    onClick={() => setSelectedSections(['persona'])}
                    className="text-slate-400 hover:text-white font-bold"
                  >
                    Reset
                  </button>
                </div>
              </div>

              {/* Active Sequence Order */}
              <div className="pt-3 border-t border-slate-800/80 space-y-2">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {sequenceMode === 'cycle'
                    ? `Active Loop Order (${selectedSections.length} ${selectedSections.length === 1 ? 'section' : 'sections'})`
                    : `Random Pool (${selectedSections.length} ${selectedSections.length === 1 ? 'section' : 'sections'})`}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedSections.map((secId, idx) => {
                    const sec = LOOP_SECTION_MAP[secId];
                    return (
                      <div
                        key={`${secId}-${idx}`}
                        className={`flex items-center gap-1 px-2 py-1 rounded-md border text-[10px] font-bold ${sec.badgeClass}`}
                      >
                        <span className="opacity-70 font-mono">{idx + 1}.</span>
                        <span>{sec.label}</span>
                        {sequenceMode === 'cycle' && selectedSections.length > 1 && !isRunning && (
                          <span className="flex items-center ml-0.5">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => moveSequenceIndex(idx, -1)}
                              aria-label="Move earlier"
                              className="p-0.5 hover:text-white disabled:opacity-25"
                            >
                              <ChevronLeft size={10} />
                            </button>
                            <button
                              type="button"
                              disabled={idx === selectedSections.length - 1}
                              onClick={() => moveSequenceIndex(idx, 1)}
                              aria-label="Move later"
                              className="p-0.5 hover:text-white disabled:opacity-25"
                            >
                              <ChevronRight size={10} />
                            </button>
                          </span>
                        )}
                        {selectedSections.length > 1 && !isRunning && (
                          <button
                            type="button"
                            onClick={() => removeSequenceIndex(idx)}
                            aria-label={`Remove step ${idx + 1}`}
                            className="p-0.5 hover:text-red-300"
                          >
                            <X size={10} />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3. Generation Settings */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <SlidersHorizontal size={14} className="text-sky-400" />
                3. Image Settings
              </div>

              <div className="space-y-3">
                <div>
                  <label htmlFor="loop-model" className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Model
                  </label>
                  <select
                    id="loop-model"
                    disabled={isRunning}
                    value={settings.selectedModelId}
                    onChange={(e) => onSelectModel(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-violet-500 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none"
                  >
                    {models.map((m) => {
                      const pStatus = providerStatuses?.[m.apiProvider];
                      const suffix = pStatus && !pStatus.configured ? ' (not configured)' : '';
                      return (
                        <option key={m.id} value={m.id}>
                          {m.name} · {m.provider}{suffix}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="loop-ratio" className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Aspect Ratio
                    </label>
                    <select
                      id="loop-ratio"
                      disabled={isRunning}
                      value={activePresetValue}
                      onChange={(e) => {
                        const [w, h] = e.target.value.split('x').map(Number);
                        if (w && h) onUpdateSettings({ width: w, height: h });
                      }}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-violet-500 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none"
                    >
                      {isCustomPreset && (
                        <option value={activePresetValue}>
                          Custom ({settings.width}×{settings.height})
                        </option>
                      )}
                      {CLOUDFLARE_RESOLUTION_PRESETS.map((p) => (
                        <option key={`${p.width}x${p.height}`} value={`${p.width}x${p.height}`}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Pause Between
                    </label>
                    <div className="grid grid-cols-4 gap-1">
                      {DELAY_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          disabled={isRunning}
                          onClick={() => setDelayMs(opt.value)}
                          className={`py-2 rounded-lg text-[10px] font-bold border transition-all ${
                            delayMs === opt.value
                              ? 'bg-violet-600 border-violet-400 text-white'
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="loop-tags" className="text-[11px] font-semibold text-slate-400 mb-1 flex items-center gap-1">
                    <Tag size={11} className="text-sky-400" />
                    Extra Tags (comma-separated)
                  </label>
                  <input
                    id="loop-tags"
                    type="text"
                    disabled={isRunning}
                    value={settings.tags}
                    onChange={(e) => onUpdateSettings({ tags: e.target.value })}
                    placeholder="e.g. batch, test-run"
                    className="w-full bg-slate-950 border border-slate-700 focus:border-violet-500 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                  <label className="flex items-center gap-2 text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      disabled={isRunning}
                      checked={autoTagSection}
                      onChange={(e) => setAutoTagSection(e.target.checked)}
                      className="rounded border-slate-700 bg-slate-950 text-violet-600 focus:ring-violet-500"
                    />
                    Auto-tag with section & genre
                  </label>
                  <label className="flex items-center gap-2 text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      disabled={isRunning}
                      checked={stopOnError}
                      onChange={(e) => setStopOnError(e.target.checked)}
                      className="rounded border-slate-700 bg-slate-950 text-violet-600 focus:ring-violet-500"
                    />
                    Stop on first error
                  </label>
                </div>

                {selectedModel?.supportsReferenceImages && referenceImages.length > 0 && (
                  <p className="text-[11px] text-sky-300/90 bg-sky-950/30 border border-sky-500/25 rounded-lg px-3 py-2">
                    Reusing <span className="font-mono font-bold">{referenceImages.length}</span> attached reference {referenceImages.length === 1 ? 'image' : 'images'} on every loop item.
                  </p>
                )}

                {missingRequiredRef && (
                  <p className="text-[11px] text-amber-300 bg-amber-950/30 border border-amber-500/30 rounded-lg px-3 py-2 flex items-start gap-2">
                    <AlertCircle size={14} className="shrink-0 mt-0.5" />
                    <span>
                      {selectedModel.name} requires at least 1 reference image. Attach one in the Editor or AI Image Models studio first.
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Live Runner & Results */}
          <div className="lg:col-span-7 space-y-5">
            {/* Run Status / Controls Card */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isRunning}
                    onClick={handlePreviewNext}
                    className="px-3.5 py-2 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 disabled:opacity-50 border border-slate-700 text-slate-200 flex items-center gap-2 transition-colors"
                  >
                    <Dices size={14} className="text-violet-400" />
                    Preview Random Prompt
                  </button>
                  {results.length > 0 && !isRunning && (
                    <button
                      type="button"
                      onClick={() => {
                        setResults([]);
                        setStatusNotice(null);
                        setCurrentStep(0);
                        setTotalSteps(0);
                      }}
                      className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-400 hover:text-white bg-slate-950 border border-slate-800 hover:border-slate-700 flex items-center gap-1.5 transition-colors"
                    >
                      <Trash2 size={13} />
                      Clear Log
                    </button>
                  )}
                </div>

                {(doneCount > 0 || errCount > 0) && (
                  <div className="flex items-center gap-3 text-[11px] font-mono tabular-nums">
                    <span className="text-emerald-400">{doneCount} saved</span>
                    {errCount > 0 && <span className="text-red-400">{errCount} failed</span>}
                  </div>
                )}
              </div>

              {(isRunning || totalSteps > 0) && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-200 font-semibold flex items-center gap-2">
                      {isRunning ? (
                        <Loader2 size={14} className="animate-spin text-violet-400" />
                      ) : (
                        <Check size={14} className="text-emerald-400" />
                      )}
                      {isRunning
                        ? `Generating ${currentStep} of ${totalSteps}${
                            activeSectionId ? ` · ${LOOP_SECTION_MAP[activeSectionId].label}` : ''
                          }`
                        : `Finished ${currentStep} of ${totalSteps}`}
                    </span>
                    <span className="font-mono text-slate-400 tabular-nums">{progressPct}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-violet-500 transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              )}

              {statusNotice && (
                <div className="text-xs text-slate-200 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 flex items-center gap-2">
                  <AlertCircle size={14} className="text-violet-400 shrink-0" />
                  <span>{statusNotice}</span>
                </div>
              )}

              {previewSample && (
                <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded border text-[10px] font-bold uppercase ${
                          LOOP_SECTION_MAP[previewSample.sectionId].badgeClass
                        }`}
                      >
                        {LOOP_SECTION_MAP[previewSample.sectionId].label}
                      </span>
                      <span className="text-xs text-slate-300 font-medium truncate max-w-[300px]">
                        {previewSample.summary}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onUsePromptInEditor(previewSample.prompt)}
                      className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                    >
                      Editor <ArrowUpRight size={11} />
                    </button>
                  </div>
                  <p className="text-[11px] font-mono text-slate-400 leading-relaxed max-h-24 overflow-y-auto custom-scrollbar whitespace-pre-wrap">
                    {previewSample.prompt}
                  </p>
                </div>
              )}
            </div>

            {/* Live Results Grid */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Loop Output ({results.length})
                </h2>
              </div>

              {results.length === 0 ? (
                <div className="border border-dashed border-slate-800 rounded-2xl bg-slate-900/30 p-10 text-center space-y-2">
                  <Repeat size={28} className="text-slate-700 mx-auto" />
                  <p className="text-xs font-semibold text-slate-400">Ready to run a batch loop</p>
                  <p className="text-[11px] text-slate-500 max-w-sm mx-auto">
                    Set the number of items and pick one or more sections on the left. Each step randomizes a fresh prompt, generates the image into <span className="font-mono text-slate-400">gallery/</span>, and moves on to the next.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {results.map((row) => {
                    const sec = LOOP_SECTION_MAP[row.sectionId];
                    const imgIdx = row.image
                      ? completedImages.findIndex((c) => c.id === row.id)
                      : -1;
                    return (
                      <div
                        key={row.id}
                        className="rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden flex flex-col shadow-lg"
                      >
                        <div className="relative aspect-video bg-slate-950 flex items-center justify-center overflow-hidden">
                          {row.image ? (
                            <button
                              type="button"
                              onClick={() => setViewerIndex(imgIdx >= 0 ? imgIdx : 0)}
                              className="w-full h-full block group focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-500 cursor-pointer"
                              aria-label={`View image ${row.index}`}
                            >
                              <img
                                src={row.image.url}
                                alt={row.summary}
                                className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                              />
                              <span className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
                                <span className="px-2.5 py-1 rounded-full bg-slate-950/85 border border-slate-700 text-white text-[11px] font-semibold flex items-center gap-1.5">
                                  <Eye size={13} /> View
                                </span>
                              </span>
                            </button>
                          ) : row.status === 'generating' ? (
                            <div className="flex flex-col items-center gap-2 text-violet-300">
                              <Loader2 size={24} className="animate-spin" />
                              <span className="text-[11px] font-semibold">Generating…</span>
                            </div>
                          ) : (
                            <div className="p-4 text-center text-red-300 space-y-1">
                              <AlertCircle size={20} className="mx-auto" />
                              <p className="text-[11px] line-clamp-3">{row.error || 'Failed'}</p>
                            </div>
                          )}

                          <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-slate-950/85 border border-slate-700 text-[10px] font-mono font-bold text-white pointer-events-none">
                            #{row.index}
                          </span>
                          <span
                            className={`absolute top-2 right-2 px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase backdrop-blur-sm pointer-events-none ${sec.badgeClass}`}
                          >
                            {sec.label}
                          </span>
                        </div>

                        <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                          <div className="space-y-1">
                            <div className="text-xs font-semibold text-slate-200 truncate" title={row.summary}>
                              {row.summary}
                            </div>
                            <p className="text-[10px] font-mono text-slate-500 line-clamp-2 leading-snug">
                              {row.prompt}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                            <div className="flex flex-wrap gap-1 min-w-0">
                              {row.tags.slice(0, 3).map((t) => (
                                <span
                                  key={`${row.id}-${t}`}
                                  className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-[9px] text-slate-400"
                                >
                                  #{t}
                                </span>
                              ))}
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleCopyPrompt(row.id, row.prompt)}
                                className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                                title="Copy prompt"
                              >
                                {copiedId === row.id ? (
                                  <Check size={12} className="text-emerald-400" />
                                ) : (
                                  <Copy size={12} />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => onUsePromptInEditor(row.prompt)}
                                className="p-1.5 rounded-md text-slate-400 hover:text-indigo-300 hover:bg-slate-800 transition-colors"
                                title="Open prompt in Editor"
                              >
                                <ArrowUpRight size={12} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <ImageViewerModal
        image={
          activeViewerRow?.image
            ? {
                url: activeViewerRow.image.url,
                title: `#${activeViewerRow.index} · ${LOOP_SECTION_MAP[activeViewerRow.sectionId].label} — ${activeViewerRow.summary}`,
                prompt: activeViewerRow.image.prompt,
                modelName: activeViewerRow.image.modelName,
                width: activeViewerRow.image.width,
                height: activeViewerRow.image.height,
                seed: activeViewerRow.image.seed,
                durationMs: activeViewerRow.image.durationMs,
                tags: activeViewerRow.image.tags,
              }
            : null
        }
        onClose={() => setViewerIndex(null)}
        onPrev={viewerIndex !== null && viewerIndex > 0 ? () => setViewerIndex(viewerIndex - 1) : undefined}
        onNext={
          viewerIndex !== null && viewerIndex < completedImages.length - 1
            ? () => setViewerIndex(viewerIndex + 1)
            : undefined
        }
        hasPrev={viewerIndex !== null && viewerIndex > 0}
        hasNext={viewerIndex !== null && viewerIndex < completedImages.length - 1}
        onUsePromptInEditor={(text) => {
          setViewerIndex(null);
          onUsePromptInEditor(text);
        }}
        onOpenFolderGallery={() => {
          setViewerIndex(null);
          onOpenFolderGallery();
        }}
      />
    </div>
  );
};
