
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { BlockLibrary } from './components/BlockLibrary';
import { PromptCanvas } from './components/PromptCanvas';
import { CharacterGenerator } from './components/CharacterGenerator';
import { SurrealGenerator } from './components/SurrealGenerator';
import { LandscapeGenerator } from './components/LandscapeGenerator';
import { NatureGenerator } from './components/NatureGenerator';
import { SciFiGenerator } from './components/SciFiGenerator';
import { DroneGenerator } from './components/DroneGenerator';
import { MarvelGenerator } from './components/MarvelGenerator';
import { BlockModal } from './components/BlockModal';
import { AnalysisModal } from './components/AnalysisModal';
import { MusicPlanModal } from './components/MusicPlanModal';
import { LandingPage } from './components/LandingPage';
import { PromptBlock, BlockFormData, GoogleUser, ViewMode, ModelType, MusicVideoPlan, SavedMusicPlan } from './types';
import { getBlocks, saveBlock, updateBlock, deleteBlock, saveHistory, exportData, importData, setStorageUser } from './services/storage';
import { enhancePrompt, analyzePromptForBlocks, generateActionScript, generateMusicVideoPlan } from './services/gemini';
import { DEFAULT_CAMERA_BLOCKS } from './services/defaults';
import { Menu, Layout, UserCircle, Moon, Mountain, Rabbit, Rocket, Navigation, Shield } from 'lucide-react';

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
  const [selectedModel, setSelectedModel] = useState<ModelType>(ModelType.FLASH);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlock, setEditingBlock] = useState<PromptBlock | null>(null);
  const [modalInitialData, setModalInitialData] = useState<BlockFormData | null>(null);
  
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);
  const [analysisSuggestions, setAnalysisSuggestions] = useState<BlockFormData[]>([]);

  const [isMusicPlanOpen, setIsMusicPlanOpen] = useState(false);
  const [musicPlan, setMusicPlan] = useState<MusicVideoPlan | null>(null);
  const [refreshHistoryTrigger, setRefreshHistoryTrigger] = useState(0);

  const [isEnhancing, setIsEnhancing] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isActioning, setIsActioning] = useState(false);
  const [isMusicGenerating, setIsMusicGenerating] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);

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
                name: profile.name, email: profile.email, picture: profile.picture, sub: profile.sub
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
      if (window.google?.accounts?.id) { initializeGoogle(); clearInterval(interval); }
    }, 100);
    return () => clearInterval(interval);
  }, [user]);

  const handleLogout = () => { setStorageUser(null); setUser(null); };
  const handleMockLogin = () => {
    const newUser = {
      name: "Local User", email: "local@browser.storage", picture: "https://ui-avatars.com/api/?name=Local+User&background=6366f1&color=fff", sub: "local-id"
    };
    setStorageUser(newUser.sub);
    setUser(newUser);
  };

  const loadBlocks = useCallback(async () => {
    try {
      const data = await getBlocks();
      if (data.length === 0 && !isSeeding) {
        setIsSeeding(true);
        const seededBlocks: PromptBlock[] = [];
        for (const defaultBlock of DEFAULT_CAMERA_BLOCKS) {
          const saved = await saveBlock(defaultBlock);
          seededBlocks.push(saved);
        }
        setBlocks(seededBlocks);
        setIsSeeding(false);
      } else { setBlocks(data); }
    } catch (e) { console.error("Failed to load blocks", e); }
  }, [isSeeding]);

  useEffect(() => { if (user) loadBlocks(); }, [user, loadBlocks]);

  const availableTags = useMemo(() => Array.from(new Set(blocks.map(b => b.tag))).sort(), [blocks]);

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
    try { await updateBlock(block.id, { isFavorite: nextValue }); } catch (e) {
      setBlocks(prev => prev.map(b => b.id === block.id ? { ...b, isFavorite: !nextValue } : b));
    }
  };

  const handleToggleBlock = useCallback((content: string) => {
    if (viewMode !== ViewMode.EDITOR) setViewMode(ViewMode.EDITOR);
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
      const enhanced = await enhancePrompt(prompt, selectedModel, uploadedImage || undefined);
      setPrompt(enhanced);
      await saveHistory(enhanced);
    } finally { setIsEnhancing(false); }
  };

  const handleAction = async () => {
    setIsActioning(true);
    try {
      const scripted = await generateActionScript(prompt, selectedModel);
      setPrompt(scripted);
      await saveHistory(scripted);
    } finally { setIsActioning(false); }
  };

  const handleMusicCreate = async (keywords: string) => {
    setIsMusicGenerating(true);
    // Inject default camera movements for cinematic variety
    const cameraMovements = DEFAULT_CAMERA_BLOCKS.map(b => `${b.title}: ${b.content}`);
    try {
      const plan = await generateMusicVideoPlan(prompt, keywords, cameraMovements, selectedModel);
      setMusicPlan(plan);
      setIsMusicPlanOpen(true);
      await saveHistory(`Music Video Plan: ${plan.title}`);
    } finally { setIsMusicGenerating(false); }
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const results = await analyzePromptForBlocks(prompt, selectedModel);
      setAnalysisSuggestions(results);
      setIsAnalysisModalOpen(true);
    } finally { setIsAnalyzing(false); }
  };

  const handleLoadMusicPlan = (plan: SavedMusicPlan) => {
    setMusicPlan(plan);
    setIsMusicPlanOpen(true);
  };

  const handleRandomizePrompt = useCallback(() => {
    if (blocks.length === 0) return;
    const tags = Array.from(new Set(blocks.map(b => b.tag)));
    const newParts: string[] = [];
    tags.forEach(tag => {
      const sectionBlocks = blocks.filter(b => b.tag === tag);
      const targetCount = Math.floor(Math.random() * 3) + 3;
      const shuffled = [...sectionBlocks].sort(() => 0.5 - Math.random());
      newParts.push(...shuffled.slice(0, Math.min(sectionBlocks.length, targetCount)).map(b => b.content));
    });
    if (newParts.length > 0) setPrompt(prev => prev.trim() ? `${prev.trim()}, ${newParts.join(', ')}` : newParts.join(', '));
  }, [blocks]);

  const handleCloseModal = () => { setIsModalOpen(false); setEditingBlock(null); setModalInitialData(null); };

  if (!user) return <LandingPage onMockLogin={handleMockLogin} />;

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
           </div>
           <BlockLibrary blocks={blocks} currentPrompt={prompt} onSelect={handleToggleBlock} onEdit={(b) => { setEditingBlock(b); setIsModalOpen(true); }} onDelete={handleDeleteBlock} onToggleFavorite={handleToggleFavorite} onAddNew={() => setIsModalOpen(true)} onClose={() => setIsSidebarOpen(false)} onExport={exportData} onImport={async (file: File) => {
              try { const text = await file.text(); await importData(text); await loadBlocks(); } catch (e) { alert("Import failed."); }
            }} />
        </div>
      </div>
      
      <div className="flex-1 flex-col h-full overflow-hidden w-full relative">
        <div className="md:hidden p-4 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
            <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-300 hover:text-white"><Menu size={24} /></button>
            <span className="font-bold text-white flex items-center gap-2">PromptForge</span>
            <div className="w-8" />
        </div>
        
        {viewMode === ViewMode.EDITOR ? (
          <PromptCanvas 
            prompt={prompt} 
            setPrompt={setPrompt} 
            uploadedImage={uploadedImage} 
            setUploadedImage={setUploadedImage} 
            onEnhance={handleEnhance} 
            onAnalyze={handleAnalyze} 
            onAction={handleAction} 
            onMusic={handleMusicCreate} 
            onRandomize={handleRandomizePrompt} 
            isEnhancing={isEnhancing} 
            isAnalyzing={isAnalyzing} 
            isActioning={isActioning} 
            isMusicGenerating={isMusicGenerating} 
            user={user} 
            onLogout={handleLogout} 
            onMockLogin={handleMockLogin} 
            selectedModel={selectedModel} 
            onModelChange={setSelectedModel} 
            onLoadMusicPlan={handleLoadMusicPlan}
            refreshTrigger={refreshHistoryTrigger}
          />
        ) : viewMode === ViewMode.CHARACTER_GEN ? (
          <CharacterGenerator onSaveBlock={handleSaveBlock} />
        ) : viewMode === ViewMode.SURREAL_GEN ? (
          <SurrealGenerator onSaveBlock={handleSaveBlock} />
        ) : viewMode === ViewMode.LANDSCAPE_GEN ? (
          <LandscapeGenerator onSaveBlock={handleSaveBlock} />
        ) : viewMode === ViewMode.NATURE_GEN ? (
          <NatureGenerator onSaveBlock={handleSaveBlock} />
        ) : viewMode === ViewMode.SCIFI_GEN ? (
          <SciFiGenerator onSaveBlock={handleSaveBlock} />
        ) : viewMode === ViewMode.DRONE_GEN ? (
          <DroneGenerator onSaveBlock={handleSaveBlock} />
        ) : (
          <MarvelGenerator onSaveBlock={handleSaveBlock} />
        )}
      </div>

      <BlockModal isOpen={isModalOpen} onClose={handleCloseModal} onSave={handleSaveBlock} editingBlock={editingBlock} initialData={modalInitialData} availableTags={availableTags} blocks={blocks} />
      <AnalysisModal isOpen={isAnalysisModalOpen} onClose={() => setIsAnalysisModalOpen(false)} suggestions={analysisSuggestions} onSave={async (bs) => { for (const b of bs) await saveBlock(b); loadBlocks(); setIsAnalysisModalOpen(false); }} />
      <MusicPlanModal 
        isOpen={isMusicPlanOpen} 
        onClose={() => setIsMusicPlanOpen(false)} 
        plan={musicPlan} 
        onSaveSuccess={() => setRefreshHistoryTrigger(t => t + 1)}
      />
    </div>
  );
};

export default App;
