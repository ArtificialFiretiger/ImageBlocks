
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { BlockLibrary } from './components/BlockLibrary';
import { PromptCanvas } from './components/PromptCanvas';
import { CharacterGenerator } from './components/CharacterGenerator';
import { BlockModal } from './components/BlockModal';
import { AnalysisModal } from './components/AnalysisModal';
import { LandingPage } from './components/LandingPage';
import { PromptBlock, BlockFormData, GeneratedImage, GoogleUser, ViewMode } from './types';
import { getBlocks, saveBlock, updateBlock, deleteBlock, saveHistory, saveImageToHistory, exportData, importData, uploadFile, setStorageUser } from './services/storage';
import { enhancePrompt, generateImagePreview, analyzePromptForBlocks } from './services/gemini';
import { DEFAULT_CAMERA_BLOCKS } from './services/defaults';
import { Menu, Layout, UserCircle } from 'lucide-react';

const parseJwt = (token: string) => {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch (e) {
    return null;
  }
};

const App: React.FC = () => {
  const [blocks, setBlocks] = useState<PromptBlock[]>([]);
  const [prompt, setPrompt] = useState<string>('');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [user, setUser] = useState<GoogleUser | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.EDITOR);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlock, setEditingBlock] = useState<PromptBlock | null>(null);
  const [modalInitialData, setModalInitialData] = useState<BlockFormData | null>(null);
  
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);
  const [analysisSuggestions, setAnalysisSuggestions] = useState<BlockFormData[]>([]);

  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<GeneratedImage | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);

  // Initialize Google Auth (Optional for Demo mode)
  useEffect(() => {
    const initializeGoogle = () => {
      if (window.google?.accounts?.id) {
        window.google.accounts.id.initialize({
          client_id: '842569507096-dsljncbsrlvs9vinj73ls1173hf07h9l.apps.googleusercontent.com', 
          auto_select: false,
          callback: (response: any) => {
            const profile = parseJwt(response.credential);
            if (profile) {
              const newUser = {
                name: profile.name,
                email: profile.email,
                picture: profile.picture,
                sub: profile.sub
              };
              setStorageUser(newUser.sub);
              setUser(newUser);
            }
          }
        });
        
        const btnContainer = document.getElementById('google-btn-landing');
        if (btnContainer && !user) {
            window.google.accounts.id.renderButton(btnContainer, { theme: 'filled_black', size: 'large', shape: 'pill' });
        }
      }
    };

    const interval = setInterval(() => {
      if (window.google?.accounts?.id) {
        initializeGoogle();
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [user]);

  const handleLogout = () => {
    setStorageUser(null);
    setUser(null);
  };

  const handleMockLogin = () => {
    const newUser = {
      name: "Local User",
      email: "local@browser.storage",
      picture: "https://ui-avatars.com/api/?name=Local+User&background=6366f1&color=fff",
      sub: "local-id"
    };
    setStorageUser(newUser.sub);
    setUser(newUser);
  };

  const loadBlocks = useCallback(async () => {
    try {
      const data = await getBlocks();
      if (data.length === 0 && !isSeeding) {
        setIsSeeding(true);
        // Seed default camera blocks if library is empty
        const seededBlocks: PromptBlock[] = [];
        for (const defaultBlock of DEFAULT_CAMERA_BLOCKS) {
          const saved = await saveBlock(defaultBlock);
          seededBlocks.push(saved);
        }
        setBlocks(seededBlocks);
        setIsSeeding(false);
      } else {
        setBlocks(data);
      }
    } catch (e) {
      console.error("Failed to load blocks", e);
    }
  }, [isSeeding]);

  useEffect(() => {
    if (user) {
      loadBlocks();
    }
  }, [user, loadBlocks]);

  const availableTags = useMemo(() => {
    return Array.from(new Set(blocks.map(b => b.tag))).sort();
  }, [blocks]);

  const handleExport = async () => {
    const json = await exportData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `promptforge-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const handleImport = async (file: File) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        await importData(e.target?.result as string);
        await loadBlocks();
        alert("Data successfully imported!");
      } catch (e) {
        alert("Import failed. Please check the file format.");
      }
    };
    reader.readAsText(file);
  };

  const handleSaveBlock = async (data: BlockFormData) => {
    if (editingBlock) {
      const updated = await updateBlock(editingBlock.id, data);
      setBlocks(prev => prev.map(b => b.id === updated.id ? updated : b));
    } else {
      const newBlock = await saveBlock(data);
      setBlocks(prev => [newBlock, ...prev]);
    }
    handleCloseModal();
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
    try {
      await updateBlock(block.id, { isFavorite: nextValue });
    } catch (e) {
      console.error("Failed to toggle favorite", e);
      setBlocks(prev => prev.map(b => b.id === block.id ? { ...b, isFavorite: !nextValue } : b));
    }
  };

  const handleToggleBlock = useCallback((content: string) => {
    // If user is in CharacterGen mode, switch back to Editor when selecting a block
    if (viewMode !== ViewMode.EDITOR) {
      setViewMode(ViewMode.EDITOR);
    }

    setPrompt((prev) => {
      const escaped = content.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(^|,\\s*)${escaped}(,\\s*|$)`, 'i');
      if (regex.test(prev)) {
        let next = prev.replace(regex, (m, p1, p2) => (p1?.includes(',') && p2?.includes(',') ? ', ' : ''));
        return next.replace(/^,\s*/, '').replace(/,\s*$/, '').trim();
      } else {
        const clean = prev.trim();
        return clean ? (clean.endsWith(',') ? `${clean} ${content}` : `${clean}, ${content}`) : content;
      }
    });
  }, [viewMode]);

  const handleEnhance = async () => {
    setIsEnhancing(true);
    try {
      const enhanced = await enhancePrompt(prompt, uploadedImage || undefined);
      setPrompt(enhanced);
      await saveHistory(enhanced);
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const results = await analyzePromptForBlocks(prompt);
      setAnalysisSuggestions(results);
      setIsAnalysisModalOpen(true);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRandomizePrompt = useCallback(() => {
    if (blocks.length === 0) return;
    
    const tags = Array.from(new Set(blocks.map(b => b.tag)));
    const newParts: string[] = [];
    
    tags.forEach(tag => {
      const sectionBlocks = blocks.filter(b => b.tag === tag);
      // Pick 3 to 5 blocks randomly
      const targetCount = Math.floor(Math.random() * 3) + 3;
      const actualCount = Math.min(sectionBlocks.length, targetCount);
      
      const shuffled = [...sectionBlocks].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, actualCount).map(b => b.content);
      newParts.push(...selected);
    });

    if (newParts.length > 0) {
      const additions = newParts.join(', ');
      setPrompt(prev => {
        const clean = prev.trim();
        if (!clean) return additions;
        return clean.endsWith(',') ? `${clean} ${additions}` : `${clean}, ${additions}`;
      });
    }
  }, [blocks]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const rawUrl = await generateImagePreview(prompt, uploadedImage || undefined);
      const img = { url: rawUrl, prompt, timestamp: Date.now() };
      const savedImg = await saveImageToHistory(img);
      setGeneratedImage(savedImg);
    } catch (err) {
      console.error("Generation failed:", err);
      alert("Failed to generate preview.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingBlock(null);
    setModalInitialData(null);
  };

  if (!user) return <LandingPage onMockLogin={handleMockLogin} />;

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-200 overflow-hidden font-sans">
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-20 md:hidden backdrop-blur-sm transition-opacity" onClick={() => setIsSidebarOpen(false)} />
      )}
      <div className={`fixed md:relative z-30 h-full transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="h-full flex flex-col bg-slate-900 border-r border-slate-800">
           {/* View Switcher Tabs */}
           <div className="flex p-2 gap-1 bg-slate-950/50">
              <button 
                onClick={() => setViewMode(ViewMode.EDITOR)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${
                  viewMode === ViewMode.EDITOR ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Layout size={14} />
                Editor
              </button>
              <button 
                onClick={() => setViewMode(ViewMode.CHARACTER_GEN)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-[10px] uppercase font-bold tracking-widest transition-all ${
                  viewMode === ViewMode.CHARACTER_GEN ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
                }`}
              >
                <UserCircle size={14} />
                Characters
              </button>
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
            onExport={handleExport} 
            onImport={handleImport}
            />
        </div>
      </div>
      
      <div className="flex-1 flex flex-col h-full overflow-hidden w-full relative">
        <div className="md:hidden p-4 bg-slate-900 border-b border-slate-800 flex justify-between items-center shadow-lg">
            <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-300 hover:text-white transition-colors">
              <Menu size={24} />
            </button>
            <span className="font-bold text-white flex items-center gap-2">
              <span className="bg-indigo-600 w-2.5 h-6 rounded-sm shadow-[0_0_10px_rgba(79,70,229,0.5)]" />
              PromptForge
            </span>
            <div className="w-8" />
        </div>
        
        {viewMode === ViewMode.EDITOR ? (
          <PromptCanvas 
            prompt={prompt} 
            setPrompt={setPrompt} 
            uploadedImage={uploadedImage} 
            setUploadedImage={setUploadedImage}
            onEnhance={handleEnhance} 
            onGenerate={handleGenerate} 
            onAnalyze={handleAnalyze}
            onRandomize={handleRandomizePrompt}
            isEnhancing={isEnhancing} 
            isGenerating={isGenerating} 
            isAnalyzing={isAnalyzing}
            generatedImage={generatedImage} 
            setGeneratedImage={setGeneratedImage}
            user={user} 
            onLogout={handleLogout} 
            onMockLogin={handleMockLogin}
          />
        ) : (
          <CharacterGenerator 
            onSaveBlock={handleSaveBlock}
          />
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
      <AnalysisModal 
        isOpen={isAnalysisModalOpen} 
        onClose={() => setIsAnalysisModalOpen(false)}
        suggestions={analysisSuggestions} 
        onSave={async (bs) => {
          for (const b of bs) await saveBlock(b);
          loadBlocks();
          setIsAnalysisModalOpen(false);
        }}
      />
    </div>
  );
};

export default App;
