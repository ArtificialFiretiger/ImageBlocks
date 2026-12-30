import React, { useRef, useEffect, useState } from 'react';
import { Copy, RotateCcw, History, Trash2, X, Save, Check, Dices, BookmarkPlus, Lock } from 'lucide-react';
import { getHistory, clearHistory, getSavedPrompts, saveSavedPrompt, deleteSavedPrompt, clearSavedPrompts } from '../services/storage';
import { SavedPrompt, type GalleryImage, type GeneratedImage } from '../types';
import { formatPromptForCopy, safeCopyToClipboard } from '../services/textUtils';
import { type CloudflareImageModel, type ImageProviderId } from '../data/cloudflareModels';
import { type ProviderConfigStatus, type ReferenceImageItem } from '../services/cloudflare';
import { CloudflareQuickBar, type CloudflareGenerationSettings } from './CloudflareQuickBar';

interface PromptCanvasProps {
  prompt: string;
  setPrompt: (value: string) => void;
  onRandomize: () => void;
  onSaveAsBlock?: () => void;
  refreshTrigger?: number;
  imageGenUnlocked?: boolean;
  onRequestEnableImageGen?: () => void;
  onDisableImageGen?: () => void;
  cloudflareModels?: CloudflareImageModel[];
  cloudflareConfigured?: boolean | null;
  cloudflareConfigHint?: string;
  providerStatuses?: Partial<Record<ImageProviderId, ProviderConfigStatus>>;
  cloudflareSettings?: CloudflareGenerationSettings;
  availableGalleryTags?: string[];
  galleryItems?: GalleryImage[];
  referenceImages?: ReferenceImageItem[];
  onChangeReferenceImages?: (items: ReferenceImageItem[]) => void;
  onSelectCloudflareModel?: (modelId: string) => void;
  onUpdateCloudflareSettings?: (patch: Partial<CloudflareGenerationSettings>) => void;
  onGenerateImage?: () => void;
  isGeneratingImage?: boolean;
  generationError?: string | null;
  latestImage?: GeneratedImage | null;
  onOpenStudio?: () => void;
  onOpenFolderGallery?: () => void;
}

export const PromptCanvas: React.FC<PromptCanvasProps> = ({
  prompt,
  setPrompt,
  onRandomize,
  onSaveAsBlock,
  refreshTrigger = 0,
  imageGenUnlocked = false,
  onRequestEnableImageGen,
  onDisableImageGen,
  cloudflareModels,
  cloudflareConfigured = null,
  cloudflareConfigHint,
  providerStatuses,
  cloudflareSettings,
  availableGalleryTags,
  galleryItems,
  referenceImages,
  onChangeReferenceImages,
  onSelectCloudflareModel,
  onUpdateCloudflareSettings,
  onGenerateImage,
  isGeneratingImage = false,
  generationError = null,
  latestImage = null,
  onOpenStudio,
  onOpenFolderGallery,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [activeTab, setActiveTab] = useState<'saved' | 'recent'>('saved');
  const [historyItems, setHistoryItems] = useState<string[]>([]);
  const [savedPrompts, setSavedPrompts] = useState<SavedPrompt[]>([]);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [prompt]);

  const loadData = async () => {
    try {
      const [hData, sData] = await Promise.all([
        getHistory(),
        getSavedPrompts()
      ]);
      setHistoryItems(hData);
      setSavedPrompts(sData);
    } catch (e) {
      console.error("Failed to load history data", e);
    }
  };

  useEffect(() => {
    if (showHistory || refreshTrigger > 0) {
      loadData();
    }
  }, [showHistory, refreshTrigger]);

  const handleCopy = async () => {
    const formatted = formatPromptForCopy(prompt);
    if (!formatted) return;
    if (formatted !== prompt) {
      setPrompt(formatted);
    }
    const ok = await safeCopyToClipboard(formatted, textareaRef.current);
    if (ok) {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleRestorePrompt = (item: SavedPrompt | string) => {
    const raw = typeof item === 'string' ? item : item.content;
    setPrompt(formatPromptForCopy(raw));
  };

  const handleSavePrompt = async () => {
    const formatted = formatPromptForCopy(prompt);
    if (!formatted) return;
    try {
      const newPrompt = await saveSavedPrompt(formatted);
      setSavedPrompts(prev => [newPrompt, ...prev]);
      setActiveTab('saved');
      setShowHistory(true);
    } catch (e) {
      console.error("Failed to save prompt", e);
    }
  };

  const handleDeleteSaved = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await deleteSavedPrompt(id);
      setSavedPrompts(prev => prev.filter(p => p.id !== id));
    } catch (e) {
      console.error("Failed to delete saved prompt", e);
    }
  };

  const handleClearHistory = async () => {
    try {
      if (activeTab === 'recent') {
        if (window.confirm('Clear all recent prompt history?')) {
          await clearHistory();
          setHistoryItems([]);
        }
      } else if (activeTab === 'saved') {
        if (window.confirm('Clear all saved prompts?')) {
          await clearSavedPrompts();
          setSavedPrompts([]);
        }
      }
    } catch (e) {
      console.error("Failed to clear history", e);
    }
  };

  const formatDate = (ts: number) => {
    const date = new Date(ts);
    if (isNaN(date.getTime())) return '';
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const wordCount = prompt.trim() ? prompt.trim().split(/\s+/).length : 0;

  return (
    <div className="flex-1 h-full overflow-hidden flex flex-row relative">
      <div className="flex-1 h-full overflow-y-auto bg-slate-950 p-6 md:p-8 flex flex-col gap-6">
        <div className="w-full max-w-4xl mx-auto space-y-4">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">Canvas</h1>
              <p className="text-slate-400 text-sm">Compose prompts here. Click blocks in the library to inject camera, lighting, and style attributes.</p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={onRandomize}
                className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-slate-800 rounded-lg transition-all active:scale-95 group"
                title="Shuffle: Replace prompt with 1 random snippet from each folder"
              >
                <Dices size={18} />
              </button>

              <button
                onClick={handleCopy}
                disabled={!prompt.trim()}
                className={`p-2 rounded-lg transition-all active:scale-95 ${
                  !prompt.trim() 
                    ? 'text-slate-700 cursor-not-allowed' 
                    : isCopied 
                      ? 'text-emerald-400 bg-emerald-950/40' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
                title="Copy Prompt to Clipboard"
              >
                {isCopied ? <Check size={18} /> : <Copy size={18} />}
              </button>

              {onSaveAsBlock && (
                <button
                  onClick={onSaveAsBlock}
                  disabled={!prompt.trim()}
                  className={`p-2 rounded-lg transition-colors ${!prompt.trim() ? 'text-slate-700 cursor-not-allowed' : 'text-indigo-400 hover:text-indigo-200 hover:bg-indigo-900/30'}`}
                  title="Save Prompt as Block into Library"
                >
                  <BookmarkPlus size={18} />
                </button>
              )}

              <button
                onClick={handleSavePrompt}
                disabled={!prompt.trim()}
                className={`p-2 rounded-lg transition-colors ${!prompt.trim() ? 'text-slate-700 cursor-not-allowed' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                title="Save Prompt to Vault History"
              >
                <Save size={18} />
              </button>

              <button
                onClick={() => setShowHistory(!showHistory)}
                className={`p-2 rounded-lg transition-colors ${showHistory ? 'text-indigo-400 bg-indigo-900/30' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                title="Activity & Vault"
              >
                <History size={18} />
              </button>

              <button
                onClick={() => setPrompt('')}
                disabled={!prompt}
                className={`p-2 rounded-lg transition-colors ${!prompt ? 'text-slate-700 cursor-not-allowed' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                title="Clear Canvas"
              >
                <RotateCcw size={18} />
              </button>
            </div>
          </div>

          <div className="relative group">
            <textarea
              ref={textareaRef}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your scene, protagonist, or visual concept here... Select blocks from the left library to add camera angles, lighting styles, and render settings."
              className="w-full min-h-[220px] bg-slate-900/50 border border-slate-700 p-6 text-lg text-slate-200 font-mono focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all resize-none shadow-xl rounded-xl"
            />
            <div className="absolute bottom-4 right-4 text-xs text-slate-500 font-mono bg-slate-900/80 px-2.5 py-1 rounded border border-slate-800">
              {prompt.length} chars • {wordCount} words
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={handleCopy}
              disabled={!prompt.trim()}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all shadow-lg active:scale-95 ${
                !prompt.trim()
                  ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                  : isCopied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20'
              }`}
            >
              {isCopied ? <Check size={18} /> : <Copy size={18} />}
              {isCopied ? 'Copied to Clipboard' : 'Copy Prompt'}
            </button>

            {onSaveAsBlock && (
              <button
                onClick={onSaveAsBlock}
                disabled={!prompt.trim()}
                className={`flex items-center gap-2 px-5 py-3 rounded-lg font-semibold transition-all border ${
                  !prompt.trim()
                    ? 'bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed'
                    : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-750 hover:text-white'
                }`}
              >
                <BookmarkPlus size={18} />
                Save as Block
              </button>
            )}

            <button
              onClick={handleSavePrompt}
              disabled={!prompt.trim()}
              className={`flex items-center gap-2 px-5 py-3 rounded-lg font-semibold transition-all border ${
                !prompt.trim()
                  ? 'bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed'
                  : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-750 hover:text-white'
              }`}
            >
              <Save size={18} />
              Save to Vault
            </button>
          </div>

          {imageGenUnlocked ? (
            cloudflareModels &&
            cloudflareSettings &&
            onSelectCloudflareModel &&
            onUpdateCloudflareSettings &&
            onGenerateImage &&
            onOpenStudio && (
              <CloudflareQuickBar
                prompt={prompt}
                models={cloudflareModels}
                configured={cloudflareConfigured}
                configHint={cloudflareConfigHint}
                providerStatuses={providerStatuses}
                settings={cloudflareSettings}
                availableTags={availableGalleryTags}
                galleryItems={galleryItems}
                referenceImages={referenceImages}
                onChangeReferenceImages={onChangeReferenceImages}
                onSelectModel={onSelectCloudflareModel}
                onUpdateSettings={onUpdateCloudflareSettings}
                onGenerate={onGenerateImage}
                isGenerating={isGeneratingImage}
                error={generationError}
                latestImage={latestImage}
                onOpenStudio={onOpenStudio}
                onOpenFolderGallery={onOpenFolderGallery}
                onDisableImageGen={onDisableImageGen}
              />
            )
          ) : (
            onRequestEnableImageGen && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onRequestEnableImageGen}
                  className="px-4 py-2.5 rounded-lg text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-sky-500/50 transition-colors flex items-center gap-2 whitespace-nowrap"
                >
                  <Lock size={14} className="text-sky-400" />
                  Enable Image Generation
                </button>
              </div>
            )
          )}
        </div>
      </div>

      <div 
        className={`absolute right-0 top-0 h-full w-80 bg-slate-900 border-l border-slate-800 shadow-2xl transform transition-transform duration-300 ease-in-out z-10 flex flex-col ${
          showHistory ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900 shrink-0">
          <h2 className="font-bold text-white flex items-center gap-2 text-sm">
            <History size={16} className="text-indigo-500" />
            Vault & Activity
          </h2>
          <button 
            onClick={() => setShowHistory(false)}
            className="p-2 text-slate-400 hover:text-white rounded transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex border-b border-slate-800 shrink-0">
          <button 
            className={`flex-1 py-3 text-[10px] uppercase tracking-tighter font-bold transition-colors ${activeTab === 'saved' ? 'text-indigo-400 border-b-2 border-indigo-500 bg-slate-800/50' : 'text-slate-400 hover:bg-slate-800/30'}`}
            onClick={() => setActiveTab('saved')}
          >
            Saved Prompts ({savedPrompts.length})
          </button>
          <button 
            className={`flex-1 py-3 text-[10px] uppercase tracking-tighter font-bold transition-colors ${activeTab === 'recent' ? 'text-indigo-400 border-b-2 border-indigo-500 bg-slate-800/50' : 'text-slate-400 hover:bg-slate-800/30'}`}
            onClick={() => setActiveTab('recent')}
          >
            Recent ({historyItems.length})
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {activeTab === 'saved' ? (
            savedPrompts.length === 0 ? (
              <div className="text-center py-10 text-slate-600 text-xs italic">No saved prompts yet.</div>
            ) : (
              savedPrompts.map((item) => (
                <div key={item.id} className="group relative">
                  <div onClick={() => handleRestorePrompt(item)} className="p-3 border rounded-lg cursor-pointer bg-slate-800/50 hover:bg-slate-800 border-slate-700 transition-all">
                    <p className="text-[10px] text-slate-300 font-mono line-clamp-3 leading-tight">{item.content}</p>
                    <div className="mt-2 flex justify-between items-center opacity-40 group-hover:opacity-100">
                      <span className="text-[8px] text-slate-500 font-bold uppercase">{formatDate(item.timestamp)}</span>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => handleDeleteSaved(item.id, e)}
                    className="absolute top-2 right-2 p-1 bg-slate-900/80 text-slate-500 hover:text-red-400 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Delete prompt"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))
            )
          ) : (
            historyItems.length === 0 ? (
              <div className="text-center py-10 text-slate-600 text-xs italic">Recent activity will appear here.</div>
            ) : (
              historyItems.map((item, index) => (
                <div key={index} onClick={() => handleRestorePrompt(item)} className="p-3 border rounded-lg cursor-pointer bg-slate-800/50 hover:bg-slate-800 border-slate-700">
                  <p className="text-[10px] text-slate-300 font-mono line-clamp-3 leading-tight">{item}</p>
                </div>
              ))
            )
          )}
        </div>

        {((activeTab === 'saved' && savedPrompts.length > 0) || (activeTab === 'recent' && historyItems.length > 0)) && (
          <div className="p-3 border-t border-slate-800 bg-slate-900/90">
            <button
              onClick={handleClearHistory}
              className="w-full py-2 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 hover:text-red-400 hover:bg-red-950/20 rounded border border-slate-800 hover:border-red-800/40 transition-all flex items-center justify-center gap-1.5"
            >
              <Trash2 size={12} />
              Clear {activeTab === 'saved' ? 'Saved Prompts' : 'Recent History'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
