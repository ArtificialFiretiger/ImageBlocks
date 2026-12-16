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
import { PromptBlock, BlockFormData, ViewMode } from './types';
import { getBlocks, saveBlock, updateBlock, deleteBlock, exportData, importData } from './services/storage';
import { DEFAULT_CAMERA_BLOCKS } from './services/defaults';
import { Menu, Layout, UserCircle, Moon, Mountain, Rabbit, Rocket, Navigation, Shield } from 'lucide-react';

const App: React.FC = () => {
  const [blocks, setBlocks] = useState<PromptBlock[]>([]);
  const [prompt, setPrompt] = useState<string>('');
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.EDITOR);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlock, setEditingBlock] = useState<PromptBlock | null>(null);
  const [modalInitialData, setModalInitialData] = useState<BlockFormData | null>(null);
  const [refreshHistoryTrigger, setRefreshHistoryTrigger] = useState(0);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);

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
      } else { 
        setBlocks(data); 
      }
    } catch (e) { 
      console.error("Failed to load blocks", e); 
    }
  }, [isSeeding]);

  useEffect(() => {
    loadBlocks();
  }, [loadBlocks]);

  const availableTags = useMemo(() => Array.from(new Set(blocks.map(b => b.tag))).sort(), [blocks]);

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
    if (!prompt.trim()) return;
    setEditingBlock(null);
    setModalInitialData({
      title: prompt.trim().split(/[,.\n]/)[0].slice(0, 32) || 'Custom Snippet',
      content: prompt.trim(),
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
        
        {viewMode === ViewMode.EDITOR ? (
          <PromptCanvas 
            prompt={prompt} 
            setPrompt={setPrompt} 
            onRandomize={handleRandomizePrompt} 
            onSaveAsBlock={handleCanvasSaveAsBlock}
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

      <BlockModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        onSave={handleSaveBlock} 
        editingBlock={editingBlock} 
        initialData={modalInitialData} 
        availableTags={availableTags} 
        blocks={blocks} 
      />
    </div>
  );
};

export default App;
