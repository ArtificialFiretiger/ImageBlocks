
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { PromptBlock } from '../types';
import { cleanSpaces, safeCopyToClipboard } from '../services/textUtils';
import { Plus, Search, Trash2, Edit2, Check, X, Folder, FolderOpen, ChevronRight, ChevronDown, SlidersHorizontal, Download, Upload, Copy, Heart } from 'lucide-react';

interface BlockLibraryProps {
  blocks: PromptBlock[];
  currentPrompt: string;
  onSelect: (content: string) => void;
  onEdit: (block: PromptBlock) => void;
  onDelete: (id: string) => void;
  onToggleFavorite: (block: PromptBlock) => void;
  onAddNew: () => void;
  onClose?: () => void;
  onExport?: () => void;
  onImport?: (file: File) => void;
}

export const BlockLibrary: React.FC<BlockLibraryProps> = ({
  blocks,
  currentPrompt,
  onSelect,
  onEdit,
  onDelete,
  onToggleFavorite,
  onAddNew,
  onClose,
  onExport,
  onImport
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter and Group blocks while maintaining folder structure
  const groupedBlocks = useMemo(() => {
    const groups: Record<string, PromptBlock[]> = {};
    const term = searchTerm.toLowerCase();

    blocks.forEach((block) => {
      // Apply filters additive-ly
      if (showOnlyFavorites && !block.isFavorite) return;
      if (selectedTag && block.tag !== selectedTag) return;
      if (searchTerm && !(
          block.title.toLowerCase().includes(term) ||
          block.content.toLowerCase().includes(term) ||
          block.subTag?.toLowerCase().includes(term) ||
          block.tag.toLowerCase().includes(term)
      )) return;
      
      const tag = block.tag || 'Uncategorized';
      if (!groups[tag]) groups[tag] = [];
      groups[tag].push(block);
    });
    return groups;
  }, [blocks, showOnlyFavorites, selectedTag, searchTerm]);

  const sortedTags = useMemo(() => Object.keys(groupedBlocks).sort(), [groupedBlocks]);

  const allTags = useMemo(() => {
      const tags = new Set(blocks.map(b => b.tag));
      return Array.from(tags).sort();
  }, [blocks]);

  // Auto-expand folders when searching or filtering
  useEffect(() => {
    if (searchTerm || showOnlyFavorites || selectedTag) {
      setExpandedFolders(new Set(sortedTags));
    }
  }, [searchTerm, showOnlyFavorites, selectedTag, sortedTags.length]);

  const toggleFolder = (tag: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) next.delete(tag);
      else next.add(tag);
      return next;
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onImport) {
        onImport(file);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const checkIsActive = (prompt: string, content: string) => {
    if (!content.trim()) return false;
    const escapedContent = content.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(^|(?:,|\\n)\\s*)${escapedContent}((?:,|\\n)\\s*|$)`, 'i');
    return regex.test(prompt);
  };

  const handleCopyToClipboard = async (e: React.MouseEvent, text: string, id: string) => {
    e.stopPropagation();
    const ok = await safeCopyToClipboard(text);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    }
  };

  const renderBlockItem = (block: PromptBlock) => {
    const isActive = checkIsActive(currentPrompt, block.content);
    const isCopied = copiedId === block.id;
    
    return (
      <div
        key={block.id}
        className={`group relative border rounded-xl p-4 transition-all cursor-pointer select-none ${
          isActive
            ? 'bg-indigo-900/20 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.2)]'
            : 'bg-slate-800 hover:bg-slate-750 border-slate-700 hover:border-indigo-500/30'
        }`}
        onClick={() => onSelect(block.content)}
      >
        <div className="flex justify-between items-start mb-2">
          <h3 className={`font-semibold text-sm truncate pr-24 ${isActive ? 'text-indigo-200' : 'text-slate-100'}`}>
            {block.title}
          </h3>

          <div 
            className="absolute right-2 top-2 flex items-center gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity z-10"
            onClick={(e) => e.stopPropagation()} 
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(block);
              }}
              className={`p-1.5 rounded transition-all hover:scale-110 active:scale-95 ${block.isFavorite ? 'text-rose-500 bg-rose-500/10' : 'text-slate-400 hover:text-rose-400 hover:bg-slate-700'}`}
              title={block.isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            >
              <Heart size={14} fill={block.isFavorite ? "currentColor" : "none"} />
            </button>
            <button
              onClick={(e) => handleCopyToClipboard(e, block.content, block.id)}
              className={`p-1.5 rounded transition-all hover:scale-110 active:scale-95 ${isCopied ? 'text-emerald-400 bg-emerald-900/30' : 'text-slate-400 hover:text-indigo-400 hover:bg-slate-700'}`}
              title="Copy snippet"
            >
              {isCopied ? <Check size={14} /> : <Copy size={14} />}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(block);
              }}
              className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-slate-700 rounded transition-all hover:scale-110 active:scale-95"
              title="Edit"
            >
              <Edit2 size={14} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(block.id);
              }}
              className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-700 rounded transition-all hover:scale-110 active:scale-95"
              title="Delete"
            >
              <Trash2 size={14} />
            </button>
          </div>
          
          {isActive && !isCopied && (
            <div className="absolute right-2 top-2 p-1.5 text-indigo-400 md:group-hover:hidden">
              <Check size={14} strokeWidth={3} />
            </div>
          )}
        </div>

        <p className={`text-xs line-clamp-2 font-mono mb-3 leading-relaxed transition-colors ${isActive ? 'text-indigo-300/80' : 'text-slate-400'}`}>
          {block.content}
        </p>

        <div className="flex items-center gap-2 mt-auto">
          {block.subTag && (
            <span
              className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider border ${
                isActive
                  ? 'bg-indigo-900/50 text-indigo-300/80 border-indigo-800'
                  : 'bg-slate-700/50 text-slate-400 border-slate-700'
              }`}
            >
              {block.subTag}
            </span>
          )}
          {block.isFavorite && !showOnlyFavorites && (
              <Heart size={10} fill="currentColor" className="text-rose-500 ml-auto" />
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 w-full md:w-96 flex-shrink-0 shadow-2xl md:shadow-none font-sans overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900 sticky top-0 z-20 flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            {onClose && (
              <button
                onClick={onClose}
                className="md:hidden p-2 -ml-2 text-slate-400 hover:text-white rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            )}
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="bg-indigo-600 w-2 h-5 rounded-sm shadow-[0_0_10px_rgba(79,70,229,0.3)]"></span>
              Library
            </h2>
          </div>
          <button
            onClick={onAddNew}
            className="p-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all shadow-lg active:scale-95"
            title="Create New Block"
          >
            <Plus size={18} />
          </button>
        </div>

        {/* Search */}
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={14} />
          <input
            type="text"
            placeholder="Search blocks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder-slate-600 transition-all"
          />
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none -mx-1 px-1">
             <button
                onClick={() => { setSelectedTag(null); setShowOnlyFavorites(false); setSearchTerm(''); }}
                className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    (!selectedTag && !showOnlyFavorites && !searchTerm)
                    ? 'bg-white text-slate-900 border-white shadow-lg' 
                    : 'bg-slate-800 text-slate-500 border-slate-700 hover:border-slate-500'
                }`}
             >
                <SlidersHorizontal size={10} />
                All
             </button>
             <button
                onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
                className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    showOnlyFavorites 
                    ? 'bg-rose-600 text-white border-rose-500 shadow-lg shadow-rose-500/25' 
                    : 'bg-slate-800 text-slate-500 border-slate-700 hover:border-slate-500 hover:text-rose-400'
                }`}
             >
                <Heart size={10} fill={showOnlyFavorites ? "currentColor" : "none"} />
                Favorites
             </button>
             {allTags.map(tag => (
                 <button
                    key={tag}
                    onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                    className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all whitespace-nowrap ${
                        selectedTag === tag
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-500/25' 
                        : 'bg-slate-800 text-slate-500 border-slate-700 hover:border-slate-500'
                    }`}
                 >
                    {tag}
                 </button>
             ))}
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
        {sortedTags.length === 0 ? (
            <div className="text-center text-slate-600 mt-10 p-6 border-2 border-dashed border-slate-800 rounded-2xl">
                {(searchTerm || selectedTag || showOnlyFavorites) ? (
                    <>
                        <p className="font-medium text-sm">No matches found.</p>
                        <p className="text-[11px] mt-1 opacity-60">Try loosening your filters.</p>
                    </>
                ) : (
                    <>
                        <Plus size={24} className="mx-auto mb-3 opacity-20" />
                        <p className="font-medium text-sm">Your library is empty.</p>
                        <p className="text-[11px] mt-1 opacity-60">Create blocks to start building prompts faster.</p>
                    </>
                )}
            </div>
        ) : (
            sortedTags.map(tag => {
                const isExpanded = expandedFolders.has(tag);
                const count = groupedBlocks[tag].length;
                return (
                    <div key={tag} className="mb-1">
                        <button
                            onClick={() => toggleFolder(tag)}
                            className={`flex items-center gap-2 w-full text-left p-2 rounded-lg transition-colors group ${
                                isExpanded ? 'text-indigo-300' : 'text-slate-500 hover:text-white hover:bg-slate-800'
                            }`}
                        >
                            {isExpanded ? (
                                <FolderOpen size={16} className="text-indigo-400 shrink-0" />
                            ) : (
                                <Folder size={16} className="text-slate-600 group-hover:text-indigo-400 shrink-0" />
                            )}
                            <span className="font-bold text-[10px] uppercase tracking-widest truncate flex-1">{tag}</span>
                            <span className="text-[10px] font-mono bg-slate-800 text-slate-600 px-1.5 py-0.5 rounded-full group-hover:bg-slate-750 group-hover:text-slate-300">
                                {count}
                            </span>
                            {isExpanded ? <ChevronDown size={12} className="opacity-30" /> : <ChevronRight size={12} className="opacity-30" />}
                        </button>
                        
                        {isExpanded && (
                            <div className="mt-2 pl-2 border-l border-slate-800 ml-3 space-y-3 animate-in slide-in-from-top-1 duration-200">
                                {groupedBlocks[tag].map(renderBlockItem)}
                            </div>
                        )}
                    </div>
                );
            })
        )}
      </div>

      {/* Footer / Data Management */}
      {(onExport && onImport) && (
          <div className="p-3 border-t border-slate-800 bg-slate-900 sticky bottom-0 z-10 flex gap-2">
              <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden" 
                  accept=".json" 
                  onChange={handleFileChange} 
              />
              <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 flex items-center justify-center gap-2 py-1.5 px-3 rounded-lg text-[9px] uppercase font-bold tracking-widest text-slate-500 hover:text-white hover:bg-slate-800 border border-slate-800 transition-all"
                  title="Import Backup"
              >
                  <Upload size={12} />
                  Import
              </button>
              <button
                  onClick={onExport}
                  className="flex-1 flex items-center justify-center gap-2 py-1.5 px-3 rounded-lg text-[9px] uppercase font-bold tracking-widest text-slate-500 hover:text-white hover:bg-slate-800 border border-slate-800 transition-all"
                  title="Export Backup"
              >
                  <Download size={12} />
                  Export
              </button>
          </div>
      )}
    </div>
  );
};
