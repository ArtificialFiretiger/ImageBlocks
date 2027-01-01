import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { BlockLibrary } from './components/BlockLibrary';
import { PromptCanvas } from './components/PromptCanvas';
import { CharacterGenerator } from './components/CharacterGenerator';
import { SurrealGenerator } from './components/SurrealGenerator';
import { LandscapeGenerator } from './components/LandscapeGenerator';
import { NatureGenerator } from './components/NatureGenerator';
import { SciFiGenerator } from './components/SciFiGenerator';
import { DroneGenerator } from './components/DroneGenerator';
import { MarvelGenerator } from './components/MarvelGenerator';
import { SetsGenerator } from './components/SetsGenerator';
import { CostumesGenerator } from './components/CostumesGenerator';
import { CharacterSheetGenerator } from './components/CharacterSheetGenerator';
import { PropGenerator } from './components/PropGenerator';
import { LoopGenerator } from './components/LoopGenerator';
import { CloudflareStudio } from './components/CloudflareStudio';
import { FolderGallery } from './components/FolderGallery';
import { ImageGenGateModal } from './components/ImageGenGateModal';
import { type CloudflareGenerationSettings } from './components/CloudflareQuickBar';
import { BlockModal } from './components/BlockModal';
import { PromptBlock, BlockFormData, ViewMode, type GeneratedImage, type GalleryImage } from './types';
import { getBlocks, saveBlock, saveBlocksBatch, updateBlock, deleteBlock, exportData, importData } from './services/storage';
import { ALL_DEFAULT_BLOCKS, DEFAULT_CORE_PACK_BLOCKS } from './services/defaults';
import {
  ALL_IMAGE_MODELS,
  CLOUDFLARE_RESOLUTION_PRESETS,
  DEFAULT_CLOUDFLARE_MODEL_ID,
  type CloudflareImageModel,
  type ImageProviderId,
} from './data/cloudflareModels';
import {
  fetchCloudflareModels,
  generateCloudflareImage,
  fetchGalleryImages,
  deleteGalleryImage,
  updateGalleryImageTags,
  parseTagInput,
  fetchImageGenAuthStatus,
  setupImageGenPassword,
  unlockImageGen,
  clearImageGenSessionToken,
  type ProviderConfigStatus,
  type ReferenceImageItem,
} from './services/cloudflare';
import { formatPromptForCopy } from './services/textUtils';
import { Menu, Layout, UserCircle, Moon, Mountain, Rabbit, Rocket, Navigation, Shield, Copy, X, Cloud, FolderOpen, Lock, Clapperboard, Shirt, ScanFace, Wrench, Repeat } from 'lucide-react';

const App: React.FC = () => {
  const [blocks, setBlocks] = useState<PromptBlock[]>([]);
  const [prompt, setPrompt] = useState<string>('');
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.EDITOR);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlock, setEditingBlock] = useState<PromptBlock | null>(null);
  const [modalInitialData, setModalInitialData] = useState<BlockFormData | null>(null);
  const [refreshHistoryTrigger, setRefreshHistoryTrigger] = useState(0);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const seedingRef = useRef(false);
  const [manualCopyText, setManualCopyText] = useState<string | null>(null);

  // Software switch & password gate for Cloudflare image generation
  const [imageGenUnlocked, setImageGenUnlocked] = useState(false);
  const [hasImageGenPassword, setHasImageGenPassword] = useState(true);
  const [isGateModalOpen, setIsGateModalOpen] = useState(false);

  // Image generation providers shared state (Cloudflare Workers AI + Pruna AI)
  const [cfModels, setCfModels] = useState<CloudflareImageModel[]>(ALL_IMAGE_MODELS);
  const [cfConfigured, setCfConfigured] = useState<boolean | null>(null);
  const [cfConfigHint, setCfConfigHint] = useState<string | undefined>(undefined);
  const [providerStatuses, setProviderStatuses] = useState<
    Partial<Record<ImageProviderId, ProviderConfigStatus>> | undefined
  >(undefined);
  const [cfSettings, setCfSettings] = useState<CloudflareGenerationSettings>(() => {
    const firstModel = ALL_IMAGE_MODELS[0];
    return {
      selectedModelId: DEFAULT_CLOUDFLARE_MODEL_ID,
      width: 1280,
      height: 720,
      steps: firstModel.defaultSteps,
      guidance: firstModel.defaultGuidance,
      negativePrompt: '',
      seed: '',
      tags: '',
    };
  });
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [referenceImages, setReferenceImages] = useState<ReferenceImageItem[]>([]);

  // Folder Gallery state persisted in gallery/
  const [galleryItems, setGalleryItems] = useState<GalleryImage[]>([]);
  const [isLoadingGallery, setIsLoadingGallery] = useState(false);
  const [galleryError, setGalleryError] = useState<string | null>(null);

  const handleDisableImageGen = useCallback(() => {
    clearImageGenSessionToken();
    setImageGenUnlocked(false);
    setGenerationError(null);
    setGeneratedImages([]);
    setReferenceImages([]);
    setViewMode((prev) => (prev === ViewMode.GALLERY ? ViewMode.EDITOR : prev));
  }, []);

  const loadFolderGallery = useCallback(async () => {
    setIsLoadingGallery(true);
    setGalleryError(null);
    try {
      const data = await fetchGalleryImages();
      setGalleryItems(data.items);
    } catch (err) {
      setGalleryError(err instanceof Error ? err.message : 'Unable to load gallery folder.');
    } finally {
      setIsLoadingGallery(false);
    }
  }, []);

  const handleOpenEnableImageGen = useCallback(() => {
    fetchImageGenAuthStatus()
      .then((status) => {
        setHasImageGenPassword(status.hasPassword);
      })
      .catch(() => {});
    setIsGateModalOpen(true);
  }, []);

  const handleSubmitImageGenPassword = useCallback(
    async (password: string, isSetup: boolean) => {
      if (isSetup) {
        await setupImageGenPassword(password);
      } else {
        await unlockImageGen(password);
      }
      setHasImageGenPassword(true);
      setImageGenUnlocked(true);
      const data = await fetchCloudflareModels();
      setCfModels(data.models);
      setCfConfigured(data.configured);
      setCfConfigHint(data.configHint);
      setProviderStatuses(data.providers);
      await loadFolderGallery();
    },
    [loadFolderGallery]
  );

  useEffect(() => {
    let active = true;
    fetchImageGenAuthStatus().then((status) => {
      if (!active) return;
      setHasImageGenPassword(status.hasPassword);
    });
    loadFolderGallery();
    return () => {
      active = false;
    };
  }, [loadFolderGallery]);

  const handleSelectCloudflareModel = useCallback(
    (modelId: string) => {
      const target = cfModels.find((m) => m.id === modelId);
      setGenerationError(null);
      setCfSettings((prev) => ({
        ...prev,
        selectedModelId: modelId,
        steps: target ? target.defaultSteps : prev.steps,
        guidance: target ? target.defaultGuidance : prev.guidance,
      }));
    },
    [cfModels]
  );

  const handleUpdateCloudflareSettings = useCallback((patch: Partial<CloudflareGenerationSettings>) => {
    setCfSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleGenerateWithPrompt = useCallback(
    async ({
      prompt: rawPrompt,
      extraTags,
    }: {
      prompt: string;
      extraTags?: string[];
    }): Promise<{ image: GeneratedImage | null; error?: string; locked?: boolean }> => {
      if (!imageGenUnlocked) {
        handleOpenEnableImageGen();
        return { image: null, error: 'Image generation is locked.', locked: true };
      }
      const cleanPrompt = formatPromptForCopy(rawPrompt);
      if (!cleanPrompt) {
        return { image: null, error: 'Prompt is empty.' };
      }
      setIsGeneratingImage(true);
      setGenerationError(null);
      try {
        const parsedSeed = cfSettings.seed.trim() !== '' ? Number(cfSettings.seed) : undefined;
        const baseTags = parseTagInput(cfSettings.tags);
        const mergedTagSet = new Map<string, string>();
        for (const t of [...baseTags, ...(extraTags || [])]) {
          const clean = t.trim();
          if (!clean) continue;
          const key = clean.toLowerCase();
          if (!mergedTagSet.has(key)) mergedTagSet.set(key, clean);
        }
        const parsedTags = Array.from(mergedTagSet.values());
        const matchedPreset = CLOUDFLARE_RESOLUTION_PRESETS.find(
          (p) => p.width === cfSettings.width && p.height === cfSettings.height
        );
        const selectedModelDef = cfModels.find((m) => m.id === cfSettings.selectedModelId);
        const supportsRefs = Boolean(selectedModelDef?.supportsReferenceImages);
        const maxRefs = selectedModelDef?.maxReferenceImages ?? 0;

        if (supportsRefs && selectedModelDef?.requiresReferenceImages && referenceImages.length === 0) {
          const msg = `${selectedModelDef.name} requires at least 1 reference image.`;
          setGenerationError(msg);
          return { image: null, error: msg };
        }
        if (supportsRefs && referenceImages.length > maxRefs) {
          const msg = `${selectedModelDef?.name || 'Selected model'} supports at most ${maxRefs} reference images.`;
          setGenerationError(msg);
          return { image: null, error: msg };
        }

        const refPayloads =
          supportsRefs && referenceImages.length > 0
            ? referenceImages.map((ref) =>
                ref.galleryFilename
                  ? { galleryFilename: ref.galleryFilename, name: ref.name }
                  : { dataUrl: ref.dataUrl, name: ref.name }
              )
            : undefined;

        const result = await generateCloudflareImage({
          model: cfSettings.selectedModelId,
          prompt: cleanPrompt,
          negativePrompt: cfSettings.negativePrompt.trim() || undefined,
          width: cfSettings.width,
          height: cfSettings.height,
          aspectRatio: matchedPreset?.ratio,
          steps: cfSettings.steps,
          guidance: cfSettings.guidance,
          seed: parsedSeed !== undefined && Number.isInteger(parsedSeed) ? parsedSeed : undefined,
          tags: parsedTags.length > 0 ? parsedTags : undefined,
          referenceImages: refPayloads,
        });
        const resolvedTags =
          result.galleryItem?.tags && result.galleryItem.tags.length > 0
            ? result.galleryItem.tags
            : parsedTags.length > 0
              ? parsedTags
              : undefined;
        const item: GeneratedImage = {
          url: result.imageUrl,
          prompt: cleanPrompt,
          timestamp: Date.now(),
          model: result.model,
          modelName: result.modelName,
          width: result.width,
          height: result.height,
          seed: result.seed,
          durationMs: result.durationMs,
          tags: resolvedTags,
        };
        setGeneratedImages((prev) => [item, ...prev].slice(0, 24));
        if (result.galleryItem) {
          const savedItem = result.galleryItem;
          setGalleryItems((prev) => [savedItem, ...prev.filter((g) => g.filename !== savedItem.filename)]);
        } else {
          loadFolderGallery();
        }
        return { image: item };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Image generation failed.';
        if (msg.toLowerCase().includes('locked') || msg.toLowerCase().includes('unlock')) {
          handleDisableImageGen();
          setIsGateModalOpen(true);
          return { image: null, error: msg, locked: true };
        }
        setGenerationError(msg);
        return { image: null, error: msg };
      } finally {
        setIsGeneratingImage(false);
      }
    },
    [imageGenUnlocked, handleOpenEnableImageGen, cfModels, cfSettings, referenceImages, loadFolderGallery, handleDisableImageGen]
  );

  const handleGenerateImage = useCallback(async () => {
    if (isGeneratingImage) return;
    await handleGenerateWithPrompt({ prompt });
  }, [isGeneratingImage, handleGenerateWithPrompt, prompt]);

  useEffect(() => {
    setGalleryError(null);
  }, [viewMode]);

  const handleDeleteGalleryItem = useCallback(
    async (filename: string) => {
      try {
        await deleteGalleryImage(filename);
        setGalleryItems((prev) => prev.filter((item) => item.filename !== filename));
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to delete image.';
        if (msg.toLowerCase().includes('locked') || msg.toLowerCase().includes('unlock')) {
          handleDisableImageGen();
          setIsGateModalOpen(true);
        }
        throw err;
      }
    },
    [handleDisableImageGen]
  );

  const handleUpdateGalleryTags = useCallback(
    async (filename: string, tags: string[]) => {
      try {
        const updated = await updateGalleryImageTags(filename, tags);
        setGalleryItems((prev) =>
          prev.map((item) => {
            if (item.filename !== filename) return item;
            return updated ? updated : { ...item, tags };
          })
        );
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to update tags.';
        if (msg.toLowerCase().includes('locked') || msg.toLowerCase().includes('unlock')) {
          handleDisableImageGen();
          setIsGateModalOpen(true);
        }
        throw err;
      }
    },
    [handleDisableImageGen]
  );

  useEffect(() => {
    const handleFallback = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) setManualCopyText(detail);
    };
    window.addEventListener('promptforge-copy-fallback', handleFallback);
    return () => window.removeEventListener('promptforge-copy-fallback', handleFallback);
  }, []);

  const loadBlocks = useCallback(async () => {
    if (seedingRef.current) return;
    seedingRef.current = true;
    try {
      const data = await getBlocks();
      if (data.length === 0) {
        const seededBlocks = await saveBlocksBatch(ALL_DEFAULT_BLOCKS);
        try { localStorage.setItem('promptforge_seed_cps_v1', 'true'); } catch {}
        setBlocks(seededBlocks);
      } else {
        let hasSeededCps = false;
        try { hasSeededCps = localStorage.getItem('promptforge_seed_cps_v1') === 'true'; } catch {}
        if (!hasSeededCps) {
          const existingKeys = new Set(
            data.map(b => `${b.tag.toLowerCase()}::${b.title.toLowerCase()}`)
          );
          const missingDefaults = DEFAULT_CORE_PACK_BLOCKS.filter(
            b => !existingKeys.has(`${b.tag.toLowerCase()}::${b.title.toLowerCase()}`)
          );
          const added = await saveBlocksBatch(missingDefaults);
          try { localStorage.setItem('promptforge_seed_cps_v1', 'true'); } catch {}
          setBlocks(added.length > 0 ? [...added, ...data] : data);
        } else {
          setBlocks(data);
        }
      }
    } catch (e) { 
      console.error("Failed to load blocks", e); 
    } finally {
      seedingRef.current = false;
    }
  }, []);

  useEffect(() => {
    loadBlocks();
  }, [loadBlocks]);

  const availableTags = useMemo(() => Array.from(new Set(blocks.map(b => b.tag))).sort(), [blocks]);

  const availableGalleryTags = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of galleryItems) {
      for (const rawTag of item.tags || []) {
        const clean = rawTag.trim();
        if (!clean) continue;
        const key = clean.toLowerCase();
        if (!map.has(key)) map.set(key, clean);
      }
    }
    return Array.from(map.values()).sort((a, b) => a.localeCompare(b));
  }, [galleryItems]);

  const handleSaveBlock = async (data: BlockFormData) => {
    try {
      if (editingBlock) {
        const updated = await updateBlock(editingBlock.id, data);
        setBlocks(prev => prev.map(b => b.id === updated.id ? { ...b, ...updated } : b));
      } else {
        const newBlock = await saveBlock(data);
        setBlocks(prev => [newBlock, ...prev.filter(b => b.id !== newBlock.id)]);
      }
    } catch (err) {
      console.error("Error saving block:", err);
    } finally {
      handleCloseModal();
    }
  };

  const handleCanvasSaveAsBlock = () => {
    const formatted = formatPromptForCopy(prompt);
    if (!formatted) return;
    setEditingBlock(null);
    setModalInitialData({
      title: formatted.split(/[,.\n]/)[0].slice(0, 32) || 'Custom Snippet',
      content: formatted,
      tag: 'Custom',
      subTag: 'Canvas'
    });
    setIsModalOpen(true);
  };

  const handleDeleteBlock = async (id: string) => {
    if (window.confirm('Delete this block permanently?')) {
      await deleteBlock(id);
      setBlocks(prev => prev.filter(b => b.id !== id));
    }
  };

  const handleToggleFavorite = async (block: PromptBlock) => {
    if (!block.id) return;
    const nextValue = !block.isFavorite;
    setBlocks(prev => prev.map(b => b.id === block.id ? { ...b, isFavorite: nextValue } : b));
    try { await updateBlock(block.id, { isFavorite: nextValue }); } catch (e) {
      setBlocks(prev => prev.map(b => b.id === block.id ? { ...b, isFavorite: !nextValue } : b));
    }
  };

  const isStructuredBlock = (text: string) => /[:.;\n]|\s-\s/.test(text);

  const handleToggleBlock = useCallback((content: string) => {
    if (viewMode !== ViewMode.EDITOR) setViewMode(ViewMode.EDITOR);
    const cleanContent = formatPromptForCopy(content);
    if (!cleanContent) return;
    setPrompt((prev) => {
      const escaped = cleanContent.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(^|(?:,|\\n)\\s*)${escaped}((?:,|\\n)\\s*|$)`, 'i');
      if (regex.test(prev)) {
        const next = prev.replace(regex, (m, p1, p2) => {
          if (p1?.includes('\n') && p2?.includes('\n')) return '\n';
          if (p1?.includes(',') && p2?.includes(',')) return ', ';
          if (p1?.includes('\n') && p2) return '\n';
          if (p2?.includes('\n') && p1) return '\n';
          return '';
        });
        return formatPromptForCopy(next);
      } else {
        const cleanPrev = formatPromptForCopy(prev);
        if (!cleanPrev) return cleanContent;
        const separator = isStructuredBlock(cleanPrev) || isStructuredBlock(cleanContent) ? '\n' : ', ';
        return `${cleanPrev}${separator}${cleanContent}`;
      }
    });
  }, [viewMode]);

  const handleRandomizePrompt = useCallback(() => {
    if (blocks.length === 0) return;
    const tags = Array.from(new Set(blocks.map(b => b.tag)));
    const sectionOutputs: string[] = [];
    tags.forEach(tag => {
      const validContents = blocks
        .filter(b => b.tag === tag)
        .map(b => formatPromptForCopy(b.content))
        .filter(Boolean);
      if (validContents.length > 0) {
        const picked = validContents[Math.floor(Math.random() * validContents.length)];
        sectionOutputs.push(picked);
      }
    });
    if (sectionOutputs.length > 0) {
      setPrompt(formatPromptForCopy(sectionOutputs.join('\n\n')));
    } else {
      setPrompt('');
    }
  }, [blocks]);

  const handleExternalPromptGenerated = useCallback((generatedPrompt: string) => {
    setPrompt(generatedPrompt);
  }, []);

  const handleCloseModal = () => { setIsModalOpen(false); setEditingBlock(null); setModalInitialData(null); };

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-200 overflow-hidden font-sans">
      {isSidebarOpen && <div className="fixed inset-0 bg-black/60 z-20 md:hidden backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />}
      <div className={`fixed md:relative z-30 h-full transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="h-full flex flex-col bg-slate-900 border-r border-slate-800">
           <div className="flex flex-col p-2 gap-1 bg-slate-950/50">
              <div className="flex gap-1">
                <button onClick={() => setViewMode(ViewMode.EDITOR)} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${viewMode === ViewMode.EDITOR ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}>
                  <Layout size={14} /> Editor
                </button>
                <button onClick={() => setViewMode(ViewMode.CHARACTER_GEN)} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${viewMode === ViewMode.CHARACTER_GEN ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}>
                  <UserCircle size={14} /> Persona
                </button>
              </div>
              <div className="flex gap-1">
                <button onClick={() => setViewMode(ViewMode.SURREAL_GEN)} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${viewMode === ViewMode.SURREAL_GEN ? 'bg-purple-600 text-white' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}>
                  <Moon size={14} /> Surrealism
                </button>
                <button onClick={() => setViewMode(ViewMode.LANDSCAPE_GEN)} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${viewMode === ViewMode.LANDSCAPE_GEN ? 'bg-emerald-600 text-white' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}>
                  <Mountain size={14} /> Landscape
                </button>
              </div>
              <div className="flex gap-1">
                <button onClick={() => setViewMode(ViewMode.NATURE_GEN)} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${viewMode === ViewMode.NATURE_GEN ? 'bg-lime-600 text-white' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}>
                  <Rabbit size={14} /> Nature
                </button>
                <button onClick={() => setViewMode(ViewMode.SCIFI_GEN)} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${viewMode === ViewMode.SCIFI_GEN ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}>
                  <Rocket size={14} /> Sci-Fi
                </button>
              </div>
              <div className="flex gap-1">
                <button onClick={() => setViewMode(ViewMode.DRONE_GEN)} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${viewMode === ViewMode.DRONE_GEN ? 'bg-cyan-600 text-white' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}>
                  <Navigation size={14} /> Drone
                </button>
                <button onClick={() => setViewMode(ViewMode.MARVEL_GEN)} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${viewMode === ViewMode.MARVEL_GEN ? 'bg-red-600 text-white' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}>
                  <Shield size={14} /> Marvel
                </button>
              </div>
              <div className="flex gap-1">
                <button onClick={() => setViewMode(ViewMode.SETS_GEN)} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${viewMode === ViewMode.SETS_GEN ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/20' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}>
                  <Clapperboard size={14} /> Sets
                </button>
                <button onClick={() => setViewMode(ViewMode.COSTUMES_GEN)} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${viewMode === ViewMode.COSTUMES_GEN ? 'bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-600/20' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}>
                  <Shirt size={14} /> Costumes
                </button>
              </div>
              <div className="flex gap-1">
                <button onClick={() => setViewMode(ViewMode.CHAR_SHEET_GEN)} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${viewMode === ViewMode.CHAR_SHEET_GEN ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/20' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}>
                  <ScanFace size={14} /> Char Sheet
                </button>
                <button onClick={() => setViewMode(ViewMode.PROPS_GEN)} className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${viewMode === ViewMode.PROPS_GEN ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}>
                  <Wrench size={14} /> Props
                </button>
              </div>
              <button
                onClick={() => setViewMode(ViewMode.LOOP_GEN)}
                className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${
                  viewMode === ViewMode.LOOP_GEN
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/20'
                    : 'text-violet-300/90 hover:text-white bg-violet-950/30 hover:bg-violet-900/40 border border-violet-500/20'
                }`}
              >
                <Repeat size={14} /> Loop Batch
              </button>
              <button
                onClick={() => {
                  setViewMode(ViewMode.FOLDER_GALLERY);
                  loadFolderGallery();
                }}
                className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all tabular-nums ${
                  viewMode === ViewMode.FOLDER_GALLERY
                    ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/20'
                    : 'text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/70'
                }`}
              >
                <FolderOpen size={14} /> Folder Gallery ({galleryItems.length})
              </button>
              {imageGenUnlocked ? (
                <>
                  <button
                    onClick={() => setViewMode(ViewMode.GALLERY)}
                    className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${
                      viewMode === ViewMode.GALLERY
                        ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/20'
                        : 'text-sky-400/90 hover:text-white bg-sky-950/30 hover:bg-sky-900/40 border border-sky-500/20'
                    }`}
                  >
                    <Cloud size={14} /> AI Image Models
                  </button>
                  <button
                    onClick={handleDisableImageGen}
                    className="w-full flex items-center justify-center gap-2 py-1.5 rounded-lg text-[10px] uppercase font-bold tracking-widest text-slate-400 hover:text-white bg-slate-950 hover:bg-slate-800 border border-slate-800 transition-all"
                  >
                    <Lock size={12} /> Disable Image Generation
                  </button>
                </>
              ) : (
                <button
                  onClick={handleOpenEnableImageGen}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-all"
                >
                  <Lock size={13} className="text-sky-400" /> Enable Image Generation
                </button>
              )}
           </div>
           <BlockLibrary 
             blocks={blocks} 
             currentPrompt={prompt} 
             onSelect={handleToggleBlock} 
             onEdit={(b) => { setEditingBlock(b); setIsModalOpen(true); }} 
             onDelete={handleDeleteBlock} 
             onToggleFavorite={handleToggleFavorite} 
             onAddNew={() => setIsModalOpen(true)} 
             onClose={() => setIsSidebarOpen(false)} 
             onExport={exportData} 
             onImport={async (file: File) => {
               try { const text = await file.text(); await importData(text); await loadBlocks(); } catch (e) { alert("Import failed."); }
             }} 
           />
        </div>
      </div>
      
      <div className="flex-1 flex-col h-full overflow-hidden w-full relative">
        <div className="md:hidden p-4 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
            <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-300 hover:text-white"><Menu size={24} /></button>
            <span className="font-bold text-white flex items-center gap-2">PromptForge</span>
            <div className="w-8" />
        </div>
        
        {viewMode === ViewMode.EDITOR || (!imageGenUnlocked && viewMode === ViewMode.GALLERY) ? (
          <PromptCanvas 
            prompt={prompt} 
            setPrompt={setPrompt} 
            onRandomize={handleRandomizePrompt} 
            onSaveAsBlock={handleCanvasSaveAsBlock}
            refreshTrigger={refreshHistoryTrigger}
            imageGenUnlocked={imageGenUnlocked}
            onRequestEnableImageGen={handleOpenEnableImageGen}
            onDisableImageGen={handleDisableImageGen}
            cloudflareModels={cfModels}
            cloudflareConfigured={cfConfigured}
            cloudflareConfigHint={cfConfigHint}
            providerStatuses={providerStatuses}
            cloudflareSettings={cfSettings}
            availableGalleryTags={availableGalleryTags}
            galleryItems={galleryItems}
            referenceImages={referenceImages}
            onChangeReferenceImages={setReferenceImages}
            onSelectCloudflareModel={handleSelectCloudflareModel}
            onUpdateCloudflareSettings={handleUpdateCloudflareSettings}
            onGenerateImage={handleGenerateImage}
            isGeneratingImage={isGeneratingImage}
            generationError={generationError}
            latestImage={generatedImages[0] || null}
            onOpenStudio={() => setViewMode(ViewMode.GALLERY)}
            onOpenFolderGallery={() => {
              setViewMode(ViewMode.FOLDER_GALLERY);
              loadFolderGallery();
            }}
          />
        ) : viewMode === ViewMode.GALLERY && imageGenUnlocked ? (
          <CloudflareStudio
            prompt={prompt}
            setPrompt={setPrompt}
            models={cfModels}
            configured={cfConfigured}
            configHint={cfConfigHint}
            providerStatuses={providerStatuses}
            settings={cfSettings}
            availableTags={availableGalleryTags}
            galleryItems={galleryItems}
            referenceImages={referenceImages}
            onChangeReferenceImages={setReferenceImages}
            onSelectModel={handleSelectCloudflareModel}
            onUpdateSettings={handleUpdateCloudflareSettings}
            onGenerate={handleGenerateImage}
            isGenerating={isGeneratingImage}
            error={generationError}
            images={generatedImages}
            onDeleteImage={(ts) => setGeneratedImages((prev) => prev.filter((img) => img.timestamp !== ts))}
            onUsePromptInEditor={(text) => {
              setPrompt(formatPromptForCopy(text));
              setViewMode(ViewMode.EDITOR);
            }}
            onOpenFolderGallery={() => {
              setViewMode(ViewMode.FOLDER_GALLERY);
              loadFolderGallery();
            }}
          />
        ) : viewMode === ViewMode.FOLDER_GALLERY ? (
          <FolderGallery
            items={galleryItems}
            isLoading={isLoadingGallery}
            error={galleryError}
            canDelete={imageGenUnlocked}
            canEditTags={imageGenUnlocked}
            canGenerate={imageGenUnlocked}
            onRefresh={loadFolderGallery}
            onDelete={handleDeleteGalleryItem}
            onUpdateTags={handleUpdateGalleryTags}
            onUsePromptInEditor={(text) => {
              setPrompt(formatPromptForCopy(text));
              setViewMode(ViewMode.EDITOR);
            }}
            onOpenModelsStudio={() => setViewMode(ViewMode.GALLERY)}
          />
        ) : viewMode === ViewMode.CHARACTER_GEN ? (
          <CharacterGenerator onSaveBlock={handleSaveBlock} onPromptChange={handleExternalPromptGenerated} />
        ) : viewMode === ViewMode.SURREAL_GEN ? (
          <SurrealGenerator onSaveBlock={handleSaveBlock} onPromptChange={handleExternalPromptGenerated} />
        ) : viewMode === ViewMode.LANDSCAPE_GEN ? (
          <LandscapeGenerator onSaveBlock={handleSaveBlock} onPromptChange={handleExternalPromptGenerated} />
        ) : viewMode === ViewMode.NATURE_GEN ? (
          <NatureGenerator onSaveBlock={handleSaveBlock} onPromptChange={handleExternalPromptGenerated} />
        ) : viewMode === ViewMode.SCIFI_GEN ? (
          <SciFiGenerator onSaveBlock={handleSaveBlock} onPromptChange={handleExternalPromptGenerated} />
        ) : viewMode === ViewMode.DRONE_GEN ? (
          <DroneGenerator onSaveBlock={handleSaveBlock} onPromptChange={handleExternalPromptGenerated} />
        ) : viewMode === ViewMode.SETS_GEN ? (
          <SetsGenerator onSaveBlock={handleSaveBlock} onPromptChange={handleExternalPromptGenerated} />
        ) : viewMode === ViewMode.COSTUMES_GEN ? (
          <CostumesGenerator
            onSaveBlock={handleSaveBlock}
            onPromptChange={handleExternalPromptGenerated}
            onOpenInEditor={(text) => {
              setPrompt(formatPromptForCopy(text));
              setViewMode(ViewMode.EDITOR);
            }}
          />
        ) : viewMode === ViewMode.CHAR_SHEET_GEN ? (
          <CharacterSheetGenerator
            onSaveBlock={handleSaveBlock}
            onPromptChange={handleExternalPromptGenerated}
            onOpenInEditor={(text) => {
              setPrompt(formatPromptForCopy(text));
              setViewMode(ViewMode.EDITOR);
            }}
          />
        ) : viewMode === ViewMode.PROPS_GEN ? (
          <PropGenerator
            onSaveBlock={handleSaveBlock}
            onPromptChange={handleExternalPromptGenerated}
            onOpenInEditor={(text) => {
              setPrompt(formatPromptForCopy(text));
              setViewMode(ViewMode.EDITOR);
            }}
          />
        ) : viewMode === ViewMode.LOOP_GEN ? (
          <LoopGenerator
            imageGenUnlocked={imageGenUnlocked}
            onRequestEnableImageGen={handleOpenEnableImageGen}
            models={cfModels}
            providerStatuses={providerStatuses}
            settings={cfSettings}
            onSelectModel={handleSelectCloudflareModel}
            onUpdateSettings={handleUpdateCloudflareSettings}
            referenceImages={referenceImages}
            onGenerateWithPrompt={handleGenerateWithPrompt}
            onPromptChange={handleExternalPromptGenerated}
            onUsePromptInEditor={(text) => {
              setPrompt(formatPromptForCopy(text));
              setViewMode(ViewMode.EDITOR);
            }}
            onOpenFolderGallery={() => {
              setViewMode(ViewMode.FOLDER_GALLERY);
              loadFolderGallery();
            }}
          />
        ) : (
          <MarvelGenerator onSaveBlock={handleSaveBlock} onPromptChange={handleExternalPromptGenerated} />
        )}
      </div>

      <BlockModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        onSave={handleSaveBlock} 
        editingBlock={editingBlock} 
        initialData={modalInitialData} 
        availableTags={availableTags} 
        blocks={blocks} 
      />

      <ImageGenGateModal
        isOpen={isGateModalOpen}
        hasPassword={hasImageGenPassword}
        onClose={() => setIsGateModalOpen(false)}
        onSubmitPassword={handleSubmitImageGenPassword}
      />

      {manualCopyText !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-xl shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Copy size={16} className="text-indigo-400" />
                Press Ctrl+C / Cmd+C to Copy
              </h3>
              <button
                onClick={() => setManualCopyText(null)}
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Close copy dialog"
              >
                <X size={18} />
              </button>
            </div>
            <textarea
              readOnly
              autoFocus
              onFocus={(e) => e.currentTarget.select()}
              value={manualCopyText}
              className="w-full h-44 bg-slate-950 border border-slate-700 rounded-lg p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500 resize-none"
            />
            <div className="flex justify-end">
              <button
                onClick={() => setManualCopyText(null)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
