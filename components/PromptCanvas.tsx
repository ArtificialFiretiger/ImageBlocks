
import React, { useRef, useEffect, useState } from 'react';
import { Wand2, Image as ImageIcon, Copy, RotateCcw, History, Trash2, X, Type, FileImage, Hash, ScanSearch, Save, Bookmark, LogOut, Check, Loader2, CloudUpload, Dices, Clapperboard, Paperclip, Music, Key, Settings2, Film } from 'lucide-react';
// Fix: Removed non-existent imports getImageHistory and clearImageHistory to resolve import errors
import { getHistory, clearHistory, getSavedPrompts, saveSavedPrompt, deleteSavedPrompt, clearSavedPrompts, getSavedImages, saveSavedImage, deleteSavedImage, clearSavedImages, uploadFile, getSavedMusicPlans, deleteMusicPlan } from '../services/storage';
import { GeneratedImage, SavedPrompt, GoogleUser, SavedImage, ModelType, SavedMusicPlan } from '../types';
import { TokenUsage } from './TokenUsage';

interface PromptCanvasProps {
  prompt: string;
  setPrompt: (value: string) => void;
  uploadedImage: string | null;
  setUploadedImage: (val: string | null) => void;
  onEnhance: () => void;
  onAnalyze: () => void;
  onAction: () => void;
  onMusic: (keywords: string) => void;
  onRandomize: () => void;
  isEnhancing: boolean;
  isAnalyzing: boolean;
  isActioning: boolean;
  isMusicGenerating: boolean;
  user: GoogleUser | null;
  onLogout: () => void;
  onMockLogin: () => void;
  selectedModel: ModelType;
  onModelChange: (model: ModelType) => void;
  onLoadMusicPlan?: (plan: SavedMusicPlan) => void;
  refreshTrigger?: number;
}

export const PromptCanvas: React.FC<PromptCanvasProps> = ({
  prompt,
  setPrompt,
  uploadedImage,
  setUploadedImage,
  onEnhance,
  onAnalyze,
  onAction,
  onMusic,
  onRandomize,
  isEnhancing,
  isAnalyzing,
  isActioning,
  isMusicGenerating,
  user,
  onLogout,
  onMockLogin,
  selectedModel,
  onModelChange,
  onLoadMusicPlan,
  refreshTrigger = 0
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [activeTab, setActiveTab] = useState<'prompts' | 'saved' | 'music'>('saved');
  const [historyItems, setHistoryItems] = useState<string[]>([]);
  const [savedPrompts, setSavedPrompts] = useState<SavedPrompt[]>([]);
  const [savedMusicPlans, setSavedMusicPlans] = useState<SavedMusicPlan[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [hasOwnKey, setHasOwnKey] = useState(false);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [prompt]);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio) {
        const has = await window.aistudio.hasSelectedApiKey();
        setHasOwnKey(has);
      }
    };
    checkKey();
  }, []);

  const loadData = async () => {
    try {
        const [hData, sData, mData] = await Promise.all([
            getHistory(),
            getSavedPrompts(),
            getSavedMusicPlans()
        ]);
        setHistoryItems(hData);
        setSavedPrompts(sData);
        setSavedMusicPlans(mData);
    } catch (e) {
        console.error("Failed to load history data", e);
    }
  };

  useEffect(() => {
    if (showHistory || refreshTrigger > 0) {
        loadData();
    }
  }, [showHistory, refreshTrigger]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(prompt);
  };

  const handleRestorePrompt = (item: SavedPrompt | string) => {
    if (typeof item === 'string') {
        setPrompt(item);
    } else {
        setPrompt(item.content);
        if (item.imageUrl) {
            setUploadedImage(item.imageUrl);
        } else {
            setUploadedImage(null);
        }
    }
  };

  const handleSavePrompt = async () => {
      if (!prompt.trim() && !uploadedImage) return;
      try {
        const newPrompt = await saveSavedPrompt(prompt, uploadedImage || undefined);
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

  const handleDeleteMusicPlan = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm("Delete this saved music plan?")) return;
    try {
      await deleteMusicPlan(id);
      setSavedMusicPlans(prev => prev.filter(p => p.id !== id));
    } catch (e) {
        console.error("Failed to delete music plan", e);
    }
};

  const handleClearHistory = async () => {
    try {
        if (activeTab === 'prompts') {
            if (window.confirm('Clear all prompt history?')) {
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

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      try {
        const url = await uploadFile(file);
        setUploadedImage(url);
      } catch (err) {
        console.error("Upload error:", err);
        alert("Failed to upload image to server.");
      } finally {
        setIsUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    }
  };

  const handleRemoveImage = () => {
      setUploadedImage(null);
  };

  const formatDate = (ts: number) => {
      const date = new Date(ts);
      if (isNaN(date.getTime())) return '';
      return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  const triggerMusicPrompt = () => {
    if (!prompt.trim()) {
      alert("Please describe your artist or protagonist in the canvas first. This serves as the anchor for the video generation.");
      return;
    }
    const keywords = window.prompt("Act as Director: Enter keywords for the video's vibe (e.g., Neon, Rainy Night):");
    if (keywords !== null && keywords.trim()) {
      onMusic(keywords);
    }
  }

  const handleOpenKey = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setHasOwnKey(true);
    }
  };

  return (
    <div className="flex-1 h-full overflow-hidden flex flex-row relative">
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={handleImageUpload} 
      />

      <div className="flex-1 h-full overflow-y-auto bg-slate-950 p-6 md:p-8 flex flex-col gap-6">
        <div className="w-full max-w-4xl mx-auto space-y-4">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
              <div>
                   <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">Canvas</h1>
                   <p className="text-slate-400 text-sm">Describe the artist/protagonist here. Add blocks to build the vision.</p>
              </div>
            
            <div className="flex flex-wrap items-center gap-2">
               {/* Model Switcher */}
               <div className="flex bg-slate-900 border border-slate-800 rounded-full p-1 mr-1">
                  <button 
                    onClick={() => onModelChange(ModelType.FLASH)}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-tighter transition-all ${selectedModel === ModelType.FLASH ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                  >
                    FLASH
                  </button>
                  <button 
                    onClick={() => onModelChange(ModelType.PRO)}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-tighter transition-all ${selectedModel === ModelType.PRO ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                  >
                    PRO
                  </button>
               </div>

               {/* Personal API Key Button */}
               <button 
                onClick={handleOpenKey}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${hasOwnKey ? 'bg-emerald-900/20 border-emerald-500/30 text-emerald-400' : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'}`}
                title="Select your personal AI Studio key to avoid 'Overloaded' errors"
               >
                 <Key size={12} className={hasOwnKey ? "text-emerald-400" : ""} />
                 {hasOwnKey ? 'Personal API' : 'Use My Key'}
               </button>

              <TokenUsage />

              <div className="w-px h-6 bg-slate-800 mx-1 hidden md:block"></div>

              <div className="flex items-center gap-1">
                <button
                  onClick={onRandomize}
                  className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-slate-800 rounded-lg transition-all active:scale-95 group"
                  title="Shuffle: Add 3-5 random snippets from each folder"
                >
                  <Dices size={18} />
                </button>

                <button
                  onClick={handleSavePrompt}
                  disabled={!prompt && !uploadedImage}
                  className={`p-2 rounded-lg transition-colors ${(!prompt && !uploadedImage) ? 'text-slate-700 cursor-not-allowed' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                  title="Save Prompt to List"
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
                  onClick={() => { setPrompt(''); setUploadedImage(null); }}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                  title="Clear Canvas"
                >
                  <RotateCcw size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="relative group">
            {uploadedImage && (
                <div className="bg-slate-900/50 border-x border-t border-slate-700 rounded-t-xl p-4 flex items-start animate-in slide-in-from-bottom-2">
                    <div className="relative group/img">
                        <img 
                            src={uploadedImage} 
                            alt="Reference" 
                            className="h-32 w-auto rounded-lg border border-slate-600 object-cover"
                        />
                        <button
                            onClick={handleRemoveImage}
                            className="absolute -top-2 -right-2 bg-slate-800 text-slate-400 hover:text-red-400 border border-slate-600 rounded-full p-1 shadow-md transition-colors"
                            title="Remove attachment"
                        >
                            <X size={12} strokeWidth={3} />
                        </button>
                    </div>
                    <div className="ml-4 text-sm text-slate-500 mt-2">
                        <p className="font-bold text-slate-300">Image Attached</p>
                        <p className="text-xs opacity-70">Gemini will use this as visual context.</p>
                    </div>
                </div>
            )}

            <textarea
              ref={textareaRef}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your artist or protagonist here..."
              className={`w-full min-h-[200px] bg-slate-900/50 border border-slate-700 p-6 text-lg text-slate-200 font-mono focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all resize-none shadow-xl ${
                  uploadedImage ? 'rounded-b-xl border-t-0' : 'rounded-xl'
              }`}
            />
            <div className="absolute bottom-4 right-4 text-xs text-slate-500 font-mono bg-slate-900/80 px-2 py-1 rounded">
              {prompt.length} chars | Using {selectedModel.includes('flash') ? 'Flash' : 'Pro'}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-750 hover:text-white transition-all shadow-lg active:scale-95"
            >
              {isUploading ? <Loader2 size={18} className="animate-spin" /> : <Paperclip size={18} />}
              {isUploading ? 'Uploading...' : 'Attach Image'}
            </button>

            <button
              onClick={onAnalyze}
              disabled={isAnalyzing || !prompt}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all shadow-lg ${
                isAnalyzing
                  ? 'bg-blue-900/50 text-blue-300 cursor-wait'
                  : (!prompt)
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-slate-800 text-blue-400 border border-blue-500/30 hover:bg-blue-500/10 hover:border-blue-500'
              }`}
            >
               <ScanSearch size={18} className={isAnalyzing ? "animate-pulse" : ""} />
               {isAnalyzing ? 'Analyzing...' : 'Analyze Prompt'}
            </button>

            <button
              onClick={onAction}
              disabled={isActioning || !prompt}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all shadow-lg ${
                isActioning
                  ? 'bg-orange-900/50 text-orange-300 cursor-wait'
                  : (!prompt)
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-slate-800 text-orange-400 border border-orange-500/30 hover:bg-orange-500/10 hover:border-orange-500'
              }`}
            >
              <Clapperboard size={18} className={isActioning ? "animate-bounce" : ""} />
              {isActioning ? 'Scripting...' : 'Action'}
            </button>

            <button
              onClick={triggerMusicPrompt}
              disabled={isMusicGenerating}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all shadow-lg ${
                isMusicGenerating
                  ? 'bg-emerald-900/50 text-emerald-300 cursor-wait'
                  : 'bg-gradient-to-br from-emerald-600 to-teal-700 text-white hover:from-emerald-500 hover:to-teal-600 shadow-emerald-900/20'
              }`}
            >
              <Music size={18} className={isMusicGenerating ? "animate-pulse" : ""} />
              {isMusicGenerating ? 'Directing...' : 'Music Create'}
            </button>

            <button
              onClick={onEnhance}
              disabled={isEnhancing || (!prompt && !uploadedImage)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all shadow-lg ${
                isEnhancing
                  ? 'bg-purple-900/50 text-purple-300 cursor-wait'
                  : (!prompt && !uploadedImage)
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-500 hover:to-indigo-500 hover:shadow-purple-500/25'
              }`}
            >
              <Wand2 size={18} className={isEnhancing ? "animate-spin" : ""} />
              {isEnhancing ? 'Enhancing...' : 'Enhance with Gemini'}
            </button>
          </div>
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
                Prompts
            </button>
            <button 
                className={`flex-1 py-3 text-[10px] uppercase tracking-tighter font-bold transition-colors ${activeTab === 'music' ? 'text-emerald-400 border-b-2 border-emerald-500 bg-slate-800/50' : 'text-slate-400 hover:bg-slate-800/30'}`}
                onClick={() => setActiveTab('music')}
            >
                Directing
            </button>
            <button 
                className={`flex-1 py-3 text-[10px] uppercase tracking-tighter font-bold transition-colors ${activeTab === 'prompts' ? 'text-indigo-400 border-b-2 border-indigo-500 bg-slate-800/50' : 'text-slate-400 hover:bg-slate-800/30'}`}
                onClick={() => setActiveTab('prompts')}
            >
                Recent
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
                                {item.imageUrl && <img src={item.imageUrl} alt="att" className="w-full h-20 object-cover rounded mb-2" />}
                                <p className="text-[10px] text-slate-300 font-mono line-clamp-3 leading-tight">{item.content || "Image context only"}</p>
                                <div className="mt-2 flex justify-between items-center opacity-40 group-hover:opacity-100">
                                    <span className="text-[8px] text-slate-500 font-bold uppercase">{formatDate(item.timestamp)}</span>
                                </div>
                            </div>
                            <button 
                                onClick={(e) => handleDeleteSaved(item.id, e)}
                                className="absolute top-2 right-2 p-1 bg-slate-900/80 text-slate-500 hover:text-red-400 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 size={12} />
                            </button>
                        </div>
                    ))
                )
            ) : activeTab === 'music' ? (
                savedMusicPlans.length === 0 ? (
                    <div className="text-center py-10 text-slate-600 text-xs italic">No music plans in the vault.</div>
                ) : (
                    savedMusicPlans.map((plan) => (
                        <div key={plan.id} className="group relative">
                            <div 
                                onClick={() => onLoadMusicPlan?.(plan)}
                                className="p-4 border rounded-xl cursor-pointer bg-emerald-900/10 hover:bg-emerald-900/20 border-emerald-500/20 transition-all"
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    <Film size={14} className="text-emerald-500" />
                                    <h3 className="text-[11px] font-bold text-emerald-400 truncate pr-6">{plan.title}</h3>
                                </div>
                                <div className="flex justify-between items-center text-[8px] text-emerald-500/50 uppercase font-black">
                                    <span>{plan.shots?.length || 0} Shots</span>
                                    <span>{formatDate(plan.timestamp)}</span>
                                </div>
                            </div>
                            <button 
                                onClick={(e) => handleDeleteMusicPlan(plan.id, e)}
                                className="absolute top-3 right-3 p-1 bg-slate-900/80 text-emerald-600 hover:text-red-400 rounded opacity-0 group-hover:opacity-100 transition-opacity"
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
      </div>
    </div>
  );
};
