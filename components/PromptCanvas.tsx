
import React, { useRef, useEffect, useState } from 'react';
import { Wand2, Image as ImageIcon, Copy, RotateCcw, History, Trash2, X, Type, FileImage, Hash, ScanSearch, Save, Bookmark, LogOut, Check, Loader2, CloudUpload, Dices, Clapperboard, Paperclip } from 'lucide-react';
import { getHistory, clearHistory, getImageHistory, clearImageHistory, getSavedPrompts, saveSavedPrompt, deleteSavedPrompt, clearSavedPrompts, getSavedImages, saveSavedImage, deleteSavedImage, clearSavedImages, uploadFile } from '../services/storage';
import { GeneratedImage, SavedPrompt, GoogleUser, SavedImage } from '../types';
import { TokenUsage } from './TokenUsage';

interface PromptCanvasProps {
  prompt: string;
  setPrompt: (value: string) => void;
  uploadedImage: string | null;
  setUploadedImage: (val: string | null) => void;
  onEnhance: () => void;
  onAnalyze: () => void;
  onAction: () => void;
  onRandomize: () => void;
  isEnhancing: boolean;
  isAnalyzing: boolean;
  isActioning: boolean;
  user: GoogleUser | null;
  onLogout: () => void;
  onMockLogin: () => void;
}

export const PromptCanvas: React.FC<PromptCanvasProps> = ({
  prompt,
  setPrompt,
  uploadedImage,
  setUploadedImage,
  onEnhance,
  onAnalyze,
  onAction,
  onRandomize,
  isEnhancing,
  isAnalyzing,
  isActioning,
  user,
  onLogout,
  onMockLogin
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [activeTab, setActiveTab] = useState<'prompts' | 'images' | 'saved' | 'saved_images'>('saved');
  const [historyItems, setHistoryItems] = useState<string[]>([]);
  const [imageHistory, setImageHistory] = useState<GeneratedImage[]>([]);
  const [savedPrompts, setSavedPrompts] = useState<SavedPrompt[]>([]);
  const [savedImages, setSavedImages] = useState<SavedImage[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [prompt]);

  useEffect(() => {
    if (showHistory) {
        const loadData = async () => {
            try {
                const [hData, iData, sData, siData] = await Promise.all([
                    getHistory(),
                    getImageHistory(),
                    getSavedPrompts(),
                    getSavedImages()
                ]);
                setHistoryItems(hData);
                setImageHistory(iData);
                setSavedPrompts(sData);
                setSavedImages(siData);
            } catch (e) {
                console.error("Failed to load history data", e);
            }
        };
        loadData();
    }
  }, [showHistory]);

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

  const handleRestoreImageHistory = (item: GeneratedImage) => {
      setPrompt(item.prompt);
      setShowHistory(false);
  }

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

  const handleDeleteSavedImage = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
        await deleteSavedImage(id);
        setSavedImages(prev => prev.filter(p => p.id !== id));
    } catch (e) {
        console.error("Failed to delete saved image", e);
    }
  };

  const handleClearHistory = async () => {
    try {
        if (activeTab === 'prompts') {
            if (window.confirm('Clear all prompt history?')) {
                await clearHistory();
                setHistoryItems([]);
            }
        } else if (activeTab === 'images') {
            if (window.confirm('Clear all image history?')) {
                await clearImageHistory();
                setImageHistory([]);
            }
        } else if (activeTab === 'saved') {
            if (window.confirm('Clear all saved prompts?')) {
                await clearSavedPrompts();
                setSavedPrompts([]);
            }
        } else if (activeTab === 'saved_images') {
            if (window.confirm('Clear all saved images?')) {
                await clearSavedImages();
                setSavedImages([]);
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
          <div className="flex justify-between items-end">
              <div>
                   <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">Canvas</h1>
                   <p className="text-slate-400 text-sm">Assemble your masterpiece. Attach images to clarify vision.</p>
              </div>
            
            <div className="flex items-center gap-3">
               {user && (
                   <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full pl-1 pr-3 py-1">
                       <img src={user.picture} alt={user.name} className="w-6 h-6 rounded-full" />
                       <span className="text-xs text-slate-300 font-medium max-w-[80px] truncate hidden md:block">{user.name}</span>
                       <button onClick={onLogout} className="ml-1 text-slate-500 hover:text-red-400 transition-colors" title="Logout">
                           <LogOut size={14} />
                       </button>
                   </div>
               )}

              <div className="w-px h-6 bg-slate-800 mx-1"></div>
              
              <TokenUsage />
              <div className="w-px h-6 bg-slate-800 mx-1"></div>

              <button
                onClick={onRandomize}
                className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-slate-800 rounded-lg transition-all active:scale-95 group"
                title="Shuffle: Add 3-5 random snippets from each folder"
              >
                <Dices size={18} className="group-hover:rotate-12 transition-transform" />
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
              <button
                onClick={copyToClipboard}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                title="Copy to Clipboard"
              >
                <Copy size={18} />
              </button>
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
                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-[10px] text-white px-2 py-0.5 rounded-b-lg text-center truncate backdrop-blur-sm">
                            Attached
                        </div>
                    </div>
                    <div className="ml-4 text-sm text-slate-500 mt-2">
                        <p className="font-bold text-slate-300">Image Attached</p>
                        <p className="text-xs opacity-70">Gemini will use this as visual context during enhancement.</p>
                    </div>
                </div>
            )}

            <textarea
              ref={textareaRef}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Start typing or select blocks from the library..."
              className={`w-full min-h-[200px] bg-slate-900/50 border border-slate-700 p-6 text-lg text-slate-200 font-mono focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all resize-none shadow-xl ${
                  uploadedImage ? 'rounded-b-xl border-t-0' : 'rounded-xl'
              }`}
            />
            <div className="absolute bottom-4 right-4 text-xs text-slate-500 font-mono bg-slate-900/80 px-2 py-1 rounded">
              {prompt.length} chars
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
            <h2 className="font-bold text-white flex items-center gap-2">
              <History size={18} className="text-indigo-500" />
              Vault & Activity
            </h2>
            <div className="flex items-center gap-1">
              {(
                 (activeTab === 'prompts' && historyItems.length > 0) || 
                 (activeTab === 'images' && imageHistory.length > 0) ||
                 (activeTab === 'saved' && savedPrompts.length > 0) ||
                 (activeTab === 'saved_images' && savedImages.length > 0)
                ) && (
                <button 
                  onClick={handleClearHistory}
                  className="p-2 text-slate-500 hover:text-red-400 hover:bg-slate-800 rounded transition-colors"
                  title={`Clear ${activeTab}`}
                >
                  <Trash2 size={16} />
                </button>
              )}
              <button 
                onClick={() => setShowHistory(false)}
                className="p-2 text-slate-400 hover:text-white rounded transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div className="flex border-b border-slate-800 shrink-0 overflow-x-auto scrollbar-none">
            <button 
                className={`flex-1 min-w-[70px] py-3 text-[10px] uppercase tracking-tighter font-bold transition-colors flex flex-col items-center justify-center gap-1 ${
                    activeTab === 'saved' 
                    ? 'text-indigo-400 border-b-2 border-indigo-500 bg-slate-800/50' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
                }`}
                onClick={() => setActiveTab('saved')}
            >
                <Type size={12} />
                Saved
            </button>
            <button 
                className={`flex-1 min-w-[70px] py-3 text-[10px] uppercase tracking-tighter font-bold transition-colors flex flex-col items-center justify-center gap-1 ${
                    activeTab === 'prompts' 
                    ? 'text-indigo-400 border-b-2 border-indigo-500 bg-slate-800/50' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
                }`}
                onClick={() => setActiveTab('prompts')}
            >
                <RotateCcw size={12} />
                Recents
            </button>
            <button 
                className={`flex-1 min-w-[70px] py-3 text-[10px] uppercase tracking-tighter font-bold transition-colors flex flex-col items-center justify-center gap-1 ${
                    activeTab === 'saved_images' 
                    ? 'text-indigo-400 border-b-2 border-indigo-500 bg-slate-800/50' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
                }`}
                onClick={() => setActiveTab('saved_images')}
            >
                <Bookmark size={12} />
                Vault
            </button>
            <button 
                className={`flex-1 min-w-[70px] py-3 text-[10px] uppercase tracking-tighter font-bold transition-colors flex flex-col items-center justify-center gap-1 ${
                    activeTab === 'images' 
                    ? 'text-indigo-400 border-b-2 border-indigo-500 bg-slate-800/50' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
                }`}
                onClick={() => setActiveTab('images')}
            >
                <ImageIcon size={12} />
                Gallery
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
             {activeTab === 'saved' && (
                savedPrompts.length === 0 ? (
                    <div className="text-center text-slate-500 mt-8 text-sm">
                        No saved prompts yet.
                    </div>
                ) : (
                    savedPrompts.map((item) => (
                        <div 
                        key={item.id}
                        onClick={() => handleRestorePrompt(item)}
                        className="p-3 border rounded-lg cursor-pointer group transition-all bg-slate-800/50 hover:bg-slate-800 border-slate-700 hover:border-indigo-500/50"
                        >
                        {item.imageUrl && (
                            <img src={item.imageUrl} alt="attached" className="w-full h-20 object-cover rounded mb-2 border border-slate-700" />
                        )}
                        <p className="text-xs text-slate-300 font-mono line-clamp-3 group-hover:text-white mb-2">
                            {item.content || "Image only attachment"}
                        </p>
                        <div className="flex justify-between items-center">
                             <span className="text-[10px] text-slate-500">
                                {formatDate(item.timestamp)}
                             </span>
                             <button
                                onClick={(e) => handleDeleteSaved(item.id, e)}
                                className="p-1 text-slate-500 hover:text-red-400 hover:bg-slate-700 rounded transition-colors"
                             >
                                <Trash2 size={12} />
                             </button>
                        </div>
                        </div>
                    ))
                )
            )}

            {activeTab === 'saved_images' && (
                savedImages.length === 0 ? (
                    <div className="text-center text-slate-500 mt-8 text-sm">
                        No images in vault yet.
                    </div>
                ) : (
                    savedImages.map((item) => (
                        <div key={item.id} className="relative group">
                             <div
                                onClick={() => handleRestoreImageHistory(item)}
                                className="bg-slate-800/50 hover:bg-slate-800 border rounded-lg cursor-pointer transition-all overflow-hidden border-indigo-500/40"
                            >
                                <div className="aspect-square w-full overflow-hidden bg-black relative">
                                    <img src={item.url} alt="saved" className="w-full h-full object-cover" />
                                </div>
                                <div className="p-3">
                                    <p className="text-xs text-slate-300 font-mono line-clamp-2 mb-2">{item.prompt}</p>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] text-slate-500">{formatDate(item.timestamp)}</span>
                                        <button
                                            onClick={(e) => handleDeleteSavedImage(item.id, e)}
                                            className="p-1 text-slate-500 hover:text-red-400 hover:bg-slate-700 rounded transition-colors"
                                        >
                                            <Trash2 size={12} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )
            )}

            {activeTab === 'prompts' && (
                historyItems.length === 0 ? (
                    <div className="text-center text-slate-500 mt-8 text-sm">
                        No recent activity.
                    </div>
                ) : (
                    historyItems.map((item, index) => (
                        <div 
                        key={index}
                        onClick={() => handleRestorePrompt(item)}
                        className={`p-3 border rounded-lg cursor-pointer group transition-all ${
                            index === 0 
                                ? 'bg-indigo-900/10 border-indigo-500/30 hover:border-indigo-400/60' 
                                : 'bg-slate-800/50 hover:bg-slate-800 border-slate-700 hover:border-indigo-500/50'
                        }`}
                        >
                        <p className="text-xs text-slate-300 font-mono line-clamp-3 group-hover:text-white">
                            {item}
                        </p>
                        <div className="mt-2 flex justify-between items-center">
                            <span className={`text-[10px] uppercase tracking-wider font-bold flex items-center gap-1 ${index === 0 ? 'text-indigo-400' : 'text-slate-500'}`}>
                                {index === 0 && <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />}
                                {index === 0 ? 'Latest' : 'Previous'}
                            </span>
                        </div>
                        </div>
                    ))
                )
            )}
            
            {activeTab === 'images' && (
                imageHistory.length === 0 ? (
                    <div className="text-center text-slate-500 mt-8 text-sm">
                        No generated images yet.
                    </div>
                ) : (
                    imageHistory.map((item, index) => (
                        <div 
                            key={index}
                            className="relative group"
                        >
                            <div
                                onClick={() => handleRestoreImageHistory(item)}
                                className={`bg-slate-800/50 hover:bg-slate-800 border rounded-lg cursor-pointer group transition-all overflow-hidden ${
                                    index === 0 
                                    ? 'border-indigo-500/40' 
                                    : 'border-slate-700 hover:border-indigo-500/50'
                                }`}
                            >
                                <div className="aspect-square w-full overflow-hidden bg-black relative">
                                    <img src={item.url} alt="history" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all" />
                                </div>
                                <div className="p-3">
                                    <p className="text-xs text-slate-300 font-mono line-clamp-2 mb-1">{item.prompt}</p>
                                    <div className="flex justify-between items-center text-[10px] text-slate-500">
                                        <span>{formatDate(item.timestamp)}</span>
                                        {item.seed !== undefined && <span>Seed: {item.seed.toString().slice(0,4)}...</span>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )
            )}
          </div>
      </div>
    </div>
  );
};
