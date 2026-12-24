import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  User, 
  Save, 
  RotateCcw, 
  Shield, 
  Palette, 
  Briefcase, 
  Check, 
  Shirt, 
  Plus, 
  X, 
  Wand2, 
  Tv, 
  Video, 
  Clapperboard, 
  Gamepad2, 
  Camera, 
  ChevronDown, 
  ChevronRight, 
  Copy, 
  Tag, 
  Package, 
  Code,
  Dices,
  FileText
} from 'lucide-react';
import { getCharacterSnippets, saveCharacterSnippet, deleteCharacterSnippet } from '../services/storage';
import { BlockFormData, CharacterSubBlock } from '../types';
import { cleanSpaces, formatPromptForCopy, safeCopyToClipboard } from '../services/textUtils';
import { 
  DEFAULT_GENRES, 
  DEFAULT_STYLES, 
  DEFAULT_TRAITS, 
  GENRE_DATA_MAP 
} from '../data/characterData';

interface CharacterGeneratorProps {
  onSaveBlock: (data: BlockFormData) => void;
  onPromptChange?: (prompt: string) => void;
}

const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const CharacterGenerator: React.FC<CharacterGeneratorProps> = ({ onSaveBlock, onPromptChange }) => {
  const [inputs, setInputs] = useState({
    genre: '',
    role: '',
    attire: '',
    props: '',
    traits: '',
    environment: '',
    style: ''
  });
  
  const [customSnippets, setCustomSnippets] = useState<CharacterSubBlock[]>([]);
  const [hasSaved, setHasSaved] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [outputFormat, setOutputFormat] = useState<'text' | 'json'>('text');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(['Ethnic / Ancestral Background', 'Age', 'Alien & Extraterrestrial Anatomy'])
  );

  // Snippet Modal State
  const [isSnippetModalOpen, setIsSnippetModalOpen] = useState(false);
  const [snippetType, setSnippetType] = useState<CharacterSubBlock['type']>('traits');
  const [snippetLabel, setSnippetLabel] = useState('');
  const [snippetText, setSnippetText] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    loadCustomSnippets();
  }, []);

  const loadCustomSnippets = async () => {
    try {
      const data = await getCharacterSnippets();
      setCustomSnippets(data);
    } catch (e) {
      console.error("Failed to load snippets", e);
    }
  };

  const dynamicRoles = useMemo(() => {
    if (!inputs.genre || !GENRE_DATA_MAP[inputs.genre]) return [];
    return Object.keys(GENRE_DATA_MAP[inputs.genre]).map(text => ({ 
      type: 'role' as const, 
      label: text, 
      text 
    }));
  }, [inputs.genre]);

  const dynamicOutfits = useMemo(() => {
    if (!inputs.genre || !inputs.role || !GENRE_DATA_MAP[inputs.genre]?.[inputs.role]) return [];
    return GENRE_DATA_MAP[inputs.genre][inputs.role].outfits.map(text => ({ 
      type: 'attire' as const, 
      label: text, 
      text 
    }));
  }, [inputs.genre, inputs.role]);

  const dynamicProps = useMemo(() => {
    if (!inputs.genre || !inputs.role || !GENRE_DATA_MAP[inputs.genre]?.[inputs.role]) return [];
    return GENRE_DATA_MAP[inputs.genre][inputs.role].props.map(text => ({ 
      type: 'props' as const, 
      label: text, 
      text 
    }));
  }, [inputs.genre, inputs.role]);

  // Build both plain-text prompt and structured JSON Schema prompt
  const { textPrompt, jsonPrompt } = useMemo(() => {
    const attireList = inputs.attire ? inputs.attire.split(',').map(s => cleanSpaces(s)).filter(Boolean) : [];
    const propsList = inputs.props ? inputs.props.split(',').map(s => cleanSpaces(s)).filter(Boolean) : [];
    const traitsList = inputs.traits ? inputs.traits.split(',').map(s => cleanSpaces(s)).filter(Boolean) : [];
    const cleanGenre = cleanSpaces(inputs.genre);
    const cleanRole = cleanSpaces(inputs.role);
    const cleanEnv = cleanSpaces(inputs.environment);
    const cleanStyle = cleanSpaces(inputs.style);

    const profile: Record<string, unknown> = {
      genre: cleanGenre || undefined,
      role: cleanRole || undefined,
      attire: attireList.length > 0 ? attireList : undefined,
      character_props: propsList.length > 0 ? propsList : undefined,
      physical_traits: traitsList.length > 0 ? traitsList : undefined,
      environment: cleanEnv || undefined,
      aesthetic_style: cleanStyle || undefined,
    };

    Object.keys(profile).forEach(k => {
      if (profile[k] === undefined) delete profile[k];
    });

    const hasAnyField = Object.keys(profile).length > 0;
    if (!hasAnyField) {
      return { textPrompt: '', jsonPrompt: '' };
    }

    const personaJson = {
      persona: profile,
      metadata: {
        engine: "PersonaForge",
        format: "json_schema",
        schema_version: "2.6.0"
      }
    };

    const textParts: string[] = [];
    if (cleanGenre && cleanRole) {
      textParts.push(`${cleanGenre} ${cleanRole}`);
    } else if (cleanRole) {
      textParts.push(cleanRole);
    } else if (cleanGenre) {
      textParts.push(`${cleanGenre} character`);
    }
    if (traitsList.length > 0) {
      textParts.push(traitsList.join(', '));
    }
    if (attireList.length > 0) {
      textParts.push(`wearing ${attireList.join(', ')}`);
    }
    if (propsList.length > 0) {
      textParts.push(`carrying ${propsList.join(', ')}`);
    }
    if (cleanEnv) {
      textParts.push(`in ${cleanEnv}`);
    }
    if (cleanStyle) {
      textParts.push(cleanStyle);
    }

    return {
      textPrompt: formatPromptForCopy(textParts.join(', ')),
      jsonPrompt: JSON.stringify(personaJson, null, 2)
    };
  }, [inputs]);

  const activePrompt = outputFormat === 'json' ? jsonPrompt : textPrompt;
  const hasEmittedPromptRef = useRef(false);

  useEffect(() => {
    if (activePrompt) {
      hasEmittedPromptRef.current = true;
      onPromptChange?.(formatPromptForCopy(activePrompt));
    } else if (hasEmittedPromptRef.current) {
      hasEmittedPromptRef.current = false;
      onPromptChange?.('');
    }
  }, [activePrompt, onPromptChange]);

  // Active attribute tokens for quick chips inspection
  const activeKeywordChips = useMemo(() => {
    const chips: { type: string; label: string; field: keyof typeof inputs; text: string; color: string }[] = [];
    if (inputs.genre) {
      chips.push({ type: 'Genre', label: cleanSpaces(inputs.genre), field: 'genre', text: inputs.genre, color: 'border-blue-500/40 bg-blue-500/10 text-blue-300' });
    }
    if (inputs.role) {
      chips.push({ type: 'Role', label: cleanSpaces(inputs.role), field: 'role', text: inputs.role, color: 'border-indigo-500/40 bg-indigo-500/10 text-indigo-300' });
    }
    if (inputs.attire) {
      inputs.attire.split(',').map(s => cleanSpaces(s)).filter(Boolean).forEach(a => {
        chips.push({ type: 'Attire', label: a, field: 'attire', text: a, color: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300' });
      });
    }
    if (inputs.props) {
      inputs.props.split(',').map(s => cleanSpaces(s)).filter(Boolean).forEach(p => {
        chips.push({ type: 'Prop', label: p, field: 'props', text: p, color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300' });
      });
    }
    if (inputs.traits) {
      inputs.traits.split(',').map(s => cleanSpaces(s)).filter(Boolean).forEach(t => {
        chips.push({ type: 'Trait', label: t, field: 'traits', text: t, color: 'border-purple-500/40 bg-purple-500/10 text-purple-300' });
      });
    }
    if (inputs.style) {
      const matched = DEFAULT_STYLES.find(s => s.text === inputs.style);
      chips.push({ type: 'Style', label: matched ? cleanSpaces(matched.label) : 'Style', field: 'style', text: inputs.style, color: 'border-amber-500/40 bg-amber-500/10 text-amber-300' });
    }
    return chips;
  }, [inputs]);

  const handleCopy = async (textToCopy?: string) => {
    const rawTarget = textToCopy || activePrompt;
    if (!rawTarget) return;
    const ok = await safeCopyToClipboard(rawTarget);
    if (ok) {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleSave = () => {
    if (!activePrompt) return;
    const title = `${cleanSpaces(inputs.role) || 'Character'} (${cleanSpaces(inputs.genre) || 'Persona'})`;
    onSaveBlock({
      title,
      content: activePrompt,
      tag: 'Characters',
      subTag: inputs.genre || 'General'
    });
    setHasSaved(true);
    setTimeout(() => setHasSaved(false), 2500);
  };

  const handleRandomizePersona = () => {
    const getRandom = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    const pickN = <T,>(arr: T[], n: number): T[] => {
      const shuffled = [...arr].sort(() => 0.5 - Math.random());
      return shuffled.slice(0, Math.min(n, shuffled.length));
    };

    const pickedGenre = getRandom(DEFAULT_GENRES);
    const genreRoles = Object.keys(GENRE_DATA_MAP[pickedGenre.text] || {});
    const pickedRole = genreRoles.length > 0 ? getRandom(genreRoles) : '';
    const roleData = pickedRole ? GENRE_DATA_MAP[pickedGenre.text]?.[pickedRole] : undefined;

    const pickedOutfits = roleData?.outfits?.length
      ? pickN(roleData.outfits, Math.min(roleData.outfits.length, Math.random() > 0.5 ? 2 : 1))
      : [];
    const pickedProps = roleData?.props?.length
      ? pickN(roleData.props, Math.min(roleData.props.length, Math.random() > 0.5 ? 2 : 1))
      : [];

    const pickedTraits = pickN(DEFAULT_TRAITS, 3);
    const pickedStyle = DEFAULT_STYLES.length > 0 ? getRandom(DEFAULT_STYLES).text : '';

    setInputs({
      genre: cleanSpaces(pickedGenre.text),
      role: cleanSpaces(pickedRole),
      attire: pickedOutfits.map(cleanSpaces).filter(Boolean).join(', '),
      props: pickedProps.map(cleanSpaces).filter(Boolean).join(', '),
      traits: pickedTraits.map(t => cleanSpaces(t.text)).filter(Boolean).join(', '),
      environment: '',
      style: cleanSpaces(pickedStyle)
    });

    setExpandedCategories(prev => {
      const next = new Set(prev);
      pickedTraits.forEach(t => {
        if (t.category) next.add(t.category);
      });
      return next;
    });

    setHasSaved(false);
    setIsCopied(false);
  };

  const handleReset = () => {
    setInputs({ genre: '', role: '', attire: '', props: '', traits: '', environment: '', style: '' });
    setHasSaved(false);
    setIsCopied(false);
  };

  const setInputValue = (field: keyof typeof inputs, value: string) => {
    setInputs(prev => ({ ...prev, [field]: cleanSpaces(value) }));
  };

  const isSnippetActive = (field: keyof typeof inputs, textToMatch: string) => {
    const current = inputs[field];
    if (!current) return false;
    const cleanMatch = cleanSpaces(textToMatch);
    const escaped = escapeRegExp(cleanMatch);
    const regex = new RegExp(`(^|,\\s*)${escaped}(,\\s*|$)`, 'i');
    return regex.test(cleanSpaces(current));
  };

  const toggleSnippetText = (field: keyof typeof inputs, textToToggle: string) => {
    const cleanToggle = cleanSpaces(textToToggle);
    setInputs(prev => {
      const current = cleanSpaces(prev[field] || '');
      const escaped = escapeRegExp(cleanToggle);
      const regex = new RegExp(`(^|,\\s*)${escaped}(,\\s*|$)`, 'i');
      
      if (regex.test(current)) {
        let next = current.replace(regex, (match, p1, p2) => (p1 && p2 ? (p1.includes(',') && p2.includes(',') ? ', ' : '') : ''));
        return { ...prev, [field]: cleanSpaces(next.trim().replace(/^,|,$/g, '')) };
      } else {
        const clean = current.trim();
        const next = clean ? (clean.endsWith(',') ? `${clean} ${cleanToggle}` : `${clean}, ${cleanToggle}`) : cleanToggle;
        return { ...prev, [field]: cleanSpaces(next) };
      }
    });
  };

  const openSnippetModal = (type: CharacterSubBlock['type']) => {
    setSnippetType(type);
    setSnippetLabel('');
    setSnippetText('');
    setIsSnippetModalOpen(true);
  };

  const handleSaveSnippet = async () => {
    if (!snippetLabel || !snippetText) return;
    try {
      const newSnippet = await saveCharacterSnippet({
        type: snippetType,
        label: snippetLabel,
        text: snippetText,
        isCustom: true
      });
      setCustomSnippets(prev => [newSnippet, ...prev]);
      setIsSnippetModalOpen(false);
    } catch (e) {
      alert("Failed to save snippet");
    }
  };

  const handleDeleteSnippet = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm("Delete custom snippet?")) return;
    setDeletingId(id);
    try {
      await deleteCharacterSnippet(id);
      setCustomSnippets(prev => prev.filter(s => s.id !== id));
    } finally {
      setDeletingId(null);
    }
  };

  const toggleCategory = (cat: string) => {
    setExpandedCategories(prev => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  };

  const renderSnippetChips = (type: CharacterSubBlock['type'], defaults: any[], field: keyof typeof inputs) => {
    const custom = customSnippets.filter(s => s.type === type);
    const all = [...custom, ...defaults];

    // If traits, group by category
    if (type === 'traits') {
      const grouped: Record<string, any[]> = {};
      all.forEach(item => {
        const cat = item.category || 'Custom / Uncategorized';
        if (!grouped[cat]) grouped[cat] = [];
        grouped[cat].push(item);
      });

      return (
        <div className="space-y-4 mt-2 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
          <button 
            onClick={() => openSnippetModal(type)}
            className="w-full px-3 py-2 rounded-lg bg-indigo-900/20 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest shadow-sm mb-4"
          >
            <Plus size={14} /> Add Custom Trait
          </button>
          {Object.entries(grouped).map(([category, items]) => {
            const isExpanded = expandedCategories.has(category);
            return (
              <div key={category} className="border border-slate-800 rounded-lg overflow-hidden bg-slate-900/30">
                <button 
                  onClick={() => toggleCategory(category)}
                  className="w-full flex items-center justify-between px-3 py-2 bg-slate-800/50 hover:bg-slate-800 transition-colors text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-800"
                >
                  <span className="flex items-center gap-2">
                    {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                    {category}
                  </span>
                  <span className="text-[9px] bg-slate-900 text-slate-500 px-1.5 py-0.5 rounded-full">{items.length}</span>
                </button>
                {isExpanded && (
                  <div className="p-3 flex flex-wrap gap-2 animate-in slide-in-from-top-1 duration-200">
                    {items.map((snippet, i) => {
                      const isActive = isSnippetActive(field, snippet.text);
                      const chipKey = snippet.isCustom ? `custom-${snippet.id}` : `trait-${category}-${i}`;
                      return (
                        <div key={chipKey} className="group relative">
                          <button 
                            onClick={() => toggleSnippetText(field, snippet.text)}
                            className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold transition-all flex items-center gap-2 h-9 whitespace-nowrap relative select-none ${
                              isActive 
                                ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' 
                                : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {snippet.label}
                          </button>
                          {snippet.isCustom && (
                            <button 
                              onClick={(e) => handleDeleteSnippet(snippet.id!, e)}
                              className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full h-4 w-4 hover:bg-red-500 transition-all z-20 shadow-lg border border-slate-950 flex items-center justify-center"
                            >
                              <X size={10} strokeWidth={3} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      );
    }
    
    // Default rendering for other types (e.g. attire, props)
    return (
      <div className="flex flex-wrap gap-2 max-h-56 overflow-y-auto pr-2 scrollbar-none pb-2 mt-2">
        <button 
          onClick={() => openSnippetModal(type)}
          className="px-3 py-1.5 rounded-lg bg-indigo-900/20 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider h-9 shadow-sm"
        >
          <Plus size={14} /> Add
        </button>
        {all.map((snippet: any, i) => {
          const isActive = isSnippetActive(field, snippet.text);
          const chipKey = snippet.isCustom ? `custom-${snippet.id}` : `default-${type}-${i}-${snippet.label}`;
          return (
            <div key={chipKey} className="group relative">
              <button 
                onClick={() => toggleSnippetText(field, snippet.text)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all flex items-center gap-2 h-9 whitespace-nowrap relative select-none ${
                  isActive 
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' 
                    : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200'
                }`}
              >
                {snippet.label}
              </button>
              {snippet.isCustom && (
                <button 
                  onClick={(e) => handleDeleteSnippet(snippet.id!, e)}
                  className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full h-4 w-4 hover:bg-red-500 transition-all z-20 shadow-lg border border-slate-950 flex items-center justify-center"
                >
                  <X size={10} strokeWidth={3} />
                </button>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderStyleIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clapperboard': return <Clapperboard size={14} />;
      case 'Video': return <Video size={14} />;
      case 'Tv': return <Tv size={14} />;
      case 'Camera': return <Camera size={14} />;
      case 'Gamepad2': return <Gamepad2 size={14} />;
      default: return <Wand2 size={14} />;
    }
  };

  return (
    <div className="flex-1 h-full overflow-y-auto bg-slate-950 p-6 md:p-8 custom-scrollbar">
      <div className="max-w-6xl mx-auto">
        {/* Header with live keyword counter and instant copy */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-3">
              <User className="text-indigo-500" size={28} />
              Character Forge
            </h1>
            <p className="text-slate-400 text-sm">
              Modular Persona Generator with Separated Attire, Functional Props, and Text or JSON Schema Output.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            {activePrompt && (
              <>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 flex items-center gap-1.5">
                  <Tag size={12} />
                  {activeKeywordChips.length} Attributes Active
                </span>
                <button
                  onClick={() => handleCopy()}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    isCopied
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md'
                  }`}
                  title={`Copy ${outputFormat === 'json' ? 'JSON' : 'Text'} prompt to clipboard`}
                >
                  {isCopied ? <Check size={14} /> : <Copy size={14} />}
                  {isCopied ? 'Copied!' : outputFormat === 'json' ? 'Copy JSON' : 'Copy Text'}
                </button>
              </>
            )}
            <button
              onClick={handleRandomizePersona}
              className="p-2.5 px-3 bg-slate-900 border border-slate-800 text-indigo-400 hover:text-white hover:border-indigo-500/50 rounded-xl transition-all shadow-xl active:scale-95 flex items-center gap-2"
              title="Randomize tags & assemble Persona prompt"
            >
              <Dices size={18} />
              <span className="text-xs font-bold hidden sm:inline">Randomize</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Attribute Selectors */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-8 shadow-xl">
              
              {/* 1. Genre Selection */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <Shield size={16} /> 1. Select Hollywood Genre
                  </label>
                  {inputs.genre && (
                    <span className="text-[10px] text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-500/20 font-bold">
                      {inputs.genre}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2">
                  {DEFAULT_GENRES.map((g, idx) => (
                    <button
                      key={idx}
                      onClick={() => { 
                        const nextGenre = inputs.genre === g.text ? '' : g.text;
                        setInputValue('genre', nextGenre); 
                        setInputValue('role', ''); 
                        setInputValue('attire', '');
                        setInputValue('props', ''); 
                      }}
                      className={`px-2 py-2 rounded-lg border text-[10px] font-bold transition-all truncate ${
                        inputs.genre === g.text 
                          ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' 
                          : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Role Selection (Genre-Specific) */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <Briefcase size={16} /> 2. Pick a Role
                  </label>
                  {inputs.role && (
                    <span className="text-[10px] text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-500/20 font-bold">
                      {inputs.role}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar p-1">
                  {inputs.genre ? dynamicRoles.map((role, idx) => (
                    <button
                      key={idx}
                      onClick={() => { 
                        const nextRole = inputs.role === role.text ? '' : role.text;
                        setInputValue('role', nextRole); 
                        setInputValue('attire', '');
                        setInputValue('props', ''); 
                      }}
                      className={`px-3 py-2 rounded-lg border text-[10px] font-bold transition-all truncate ${
                        inputs.role === role.text 
                          ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' 
                          : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400'
                      }`}
                    >
                      {role.label}
                    </button>
                  )) : (
                    <div className="col-span-full py-4 text-center text-slate-600 text-xs italic">
                      Select a genre above to load character roles...
                    </div>
                  )}
                </div>
              </div>

              {/* 3. Attire & Outfits */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                    <Shirt size={16} /> 3. Attire & Outfits (Min 5-10 Options)
                  </label>
                  {inputs.attire && (
                    <span className="text-[10px] text-cyan-300 font-mono bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
                      {inputs.attire.split(',').filter(Boolean).length} selected
                    </span>
                  )}
                </div>
                <textarea 
                  placeholder="Click attire chips below or type custom clothing/wardrobe..."
                  className="w-full h-20 bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-cyan-500 transition-all resize-none text-xs font-mono"
                  value={inputs.attire}
                  onChange={(e) => setInputValue('attire', e.target.value)}
                />
                <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-1 custom-scrollbar border border-slate-800 rounded-lg bg-slate-950/30">
                  {inputs.role ? dynamicOutfits.map((outfit, idx) => {
                    const isActive = isSnippetActive('attire', outfit.text);
                    return (
                      <button
                        key={idx}
                        onClick={() => toggleSnippetText('attire', outfit.text)}
                        className={`px-3 py-1.5 rounded-lg border text-[10px] font-semibold transition-all ${
                          isActive 
                            ? 'bg-cyan-600 border-cyan-400 text-white shadow-lg shadow-cyan-600/20' 
                            : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {outfit.label}
                      </button>
                    );
                  }) : (
                    <div className="text-slate-600 text-[10px] italic p-2">
                      Pick a role to view tailored wardrobe and outfit options...
                    </div>
                  )}
                </div>
              </div>

              {/* 4. Props, Tools & Gear */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                    <Package size={16} /> 4. Props, Tools & Gear (Min 5-10 Options)
                  </label>
                  {inputs.props && (
                    <span className="text-[10px] text-emerald-300 font-mono bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                      {inputs.props.split(',').filter(Boolean).length} selected
                    </span>
                  )}
                </div>
                <textarea 
                  placeholder="Click props below or type custom equipment..."
                  className="w-full h-20 bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-emerald-500 transition-all resize-none text-xs font-mono"
                  value={inputs.props}
                  onChange={(e) => setInputValue('props', e.target.value)}
                />
                <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-1 custom-scrollbar border border-slate-800 rounded-lg bg-slate-950/30">
                  {inputs.role ? dynamicProps.map((prop, idx) => {
                    const isActive = isSnippetActive('props', prop.text);
                    return (
                      <button
                        key={idx}
                        onClick={() => toggleSnippetText('props', prop.text)}
                        className={`px-3 py-1.5 rounded-lg border text-[10px] font-semibold transition-all ${
                          isActive 
                            ? 'bg-emerald-600 border-emerald-400 text-white shadow-lg shadow-emerald-600/20' 
                            : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {prop.label}
                      </button>
                    );
                  }) : (
                    <div className="text-slate-600 text-[10px] italic p-2">
                      Pick a role to view specialized weapons, gear, and tools...
                    </div>
                  )}
                </div>
              </div>

              {/* 5. Physical Traits & Background */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-2">
                    <Palette size={16} /> 5. Physical Traits & Background
                  </label>
                  {inputs.traits && (
                    <span className="text-[10px] text-purple-300 font-mono bg-purple-950/60 px-2 py-0.5 rounded border border-purple-500/30">
                      {inputs.traits.split(',').filter(Boolean).length} chosen
                    </span>
                  )}
                </div>
                <textarea 
                  placeholder="Click trait chips below or type custom physical traits..."
                  className="w-full h-20 bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-purple-500 transition-all resize-none text-xs font-mono mb-2"
                  value={inputs.traits}
                  onChange={(e) => setInputValue('traits', e.target.value)}
                />
                {renderSnippetChips('traits', DEFAULT_TRAITS, 'traits')}
              </div>

              {/* 6. Visual Style */}
              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                  <Wand2 size={16} /> 6. Visual Style
                </label>
                <div className="flex flex-wrap gap-2">
                  {DEFAULT_STYLES.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => setInputValue('style', inputs.style === s.text ? '' : s.text)}
                      className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold transition-all flex items-center gap-2 ${
                        inputs.style === s.text 
                          ? 'bg-amber-600 border-amber-500 text-white shadow-lg shadow-amber-600/20' 
                          : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400'
                      }`}
                    >
                      {renderStyleIcon(s.icon)} {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Button: Reset */}
              <div className="flex justify-end pt-4 border-t border-slate-800/80">
                <button 
                  onClick={handleReset} 
                  className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl border border-slate-700 hover:border-slate-600 transition-colors flex items-center justify-center gap-2 text-xs font-bold shadow"
                  title="Reset all selections"
                >
                  <RotateCcw size={16} />
                  Reset All
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Live Copyable JSON Persona Panel */}
          <div className="lg:col-span-5 sticky top-8 space-y-4">
            <div className={`rounded-2xl border flex flex-col overflow-hidden shadow-2xl transition-all ${
              activePrompt ? 'bg-slate-900 border-indigo-500/40' : 'bg-slate-900/40 border-slate-800 border-dashed'
            }`}>
              
              {/* Top Header of Prompt Panel */}
              <div className="p-4 border-b border-slate-800/80 flex flex-wrap justify-between items-center gap-2 bg-slate-900/80 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-indigo-600/20 border border-indigo-500/30 text-indigo-400">
                    {outputFormat === 'json' ? <Code size={16} /> : <FileText size={16} />}
                  </div>
                  <div>
                    <h2 className="text-xs font-bold text-slate-200">
                      {outputFormat === 'json' ? 'JSON Persona Schema' : 'Text Persona Prompt'}
                    </h2>
                    <p className="text-[10px] text-slate-500">
                      {outputFormat === 'json' ? 'Structured JSON definition' : 'Plain-text prompt (no JSON)'}
                    </p>
                  </div>
                </div>

                {/* Format Switcher & Actions */}
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg p-0.5 mr-1" role="group" aria-label="Output format">
                    <button
                      type="button"
                      onClick={() => { setOutputFormat('text'); setIsCopied(false); setHasSaved(false); }}
                      className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1 ${
                        outputFormat === 'text'
                          ? 'bg-indigo-600 text-white shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      title="Use plain text prompt output"
                    >
                      <FileText size={11} />
                      Text
                    </button>
                    <button
                      type="button"
                      onClick={() => { setOutputFormat('json'); setIsCopied(false); setHasSaved(false); }}
                      className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1 ${
                        outputFormat === 'json'
                          ? 'bg-indigo-600 text-white shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      title="Use structured JSON output"
                    >
                      <Code size={11} />
                      JSON
                    </button>
                  </div>

                  <button
                    onClick={() => handleCopy()}
                    disabled={!activePrompt}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                      isCopied
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                        : !activePrompt
                          ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-500'
                    }`}
                    title={`Copy ${outputFormat === 'json' ? 'JSON' : 'Text'} prompt to clipboard`}
                  >
                    {isCopied ? <Check size={13} /> : <Copy size={13} />}
                    {isCopied ? 'Copied' : 'Copy'}
                  </button>

                  <button
                    onClick={handleSave}
                    disabled={!activePrompt || hasSaved}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                      hasSaved
                        ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
                        : !activePrompt
                          ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                          : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20'
                    }`}
                    title="Save as block in library"
                  >
                    {hasSaved ? <Check size={13} /> : <Save size={13} />}
                    {hasSaved ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>

              {/* Body: Live Keywords & Content Display */}
              <div className="p-5 flex-1 min-h-[320px] max-h-[580px] overflow-y-auto custom-scrollbar bg-slate-950/60 flex flex-col justify-between">
                {!activePrompt ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-slate-600 text-center p-6 my-auto">
                    <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-3">
                      <Tag size={24} className="text-slate-700" />
                    </div>
                    <h3 className="text-xs font-bold text-slate-400 mb-1">Live Persona Builder</h3>
                    <p className="text-[11px] leading-relaxed max-w-[260px]">
                      Select any genre, role, attire, props, physical trait, or style on the left. Choose Text or JSON above to assemble the output in real time.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Active Component Chips */}
                    {activeKeywordChips.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500">
                          Active Components ({activeKeywordChips.length})
                        </span>
                        <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-1.5 bg-slate-900/60 rounded-xl border border-slate-800/80 custom-scrollbar">
                          {activeKeywordChips.map((chip, idx) => (
                            <span
                              key={idx}
                              className={`px-2 py-0.5 rounded-md border text-[9px] font-bold flex items-center gap-1 ${chip.color}`}
                            >
                              <span className="opacity-60 text-[8px] font-mono uppercase">{chip.type}:</span>
                              {chip.label}
                              <button
                                onClick={() => {
                                  if (chip.field === 'genre') setInputValue('genre', '');
                                  else if (chip.field === 'role') setInputValue('role', '');
                                  else if (chip.field === 'style') setInputValue('style', '');
                                  else toggleSnippetText(chip.field, chip.text);
                                }}
                                className="hover:text-red-400 ml-0.5 opacity-70 hover:opacity-100 transition-colors"
                                title={`Remove ${chip.label}`}
                              >
                                <X size={10} />
                              </button>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Live Assembled Prompt Box (Text or JSON) */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500">
                          {outputFormat === 'json' ? 'JSON Schema Output' : 'Text Prompt Output'}
                        </span>
                        <span className="text-[9px] text-slate-600 font-mono">
                          {activePrompt.length} chars
                        </span>
                      </div>
                      <div className="p-4 bg-slate-900 border border-indigo-500/20 rounded-xl text-xs font-mono text-indigo-200/90 leading-relaxed whitespace-pre-wrap selection:bg-indigo-500/30 select-all relative group shadow-inner">
                        {activePrompt}
                        <button
                          onClick={() => handleCopy()}
                          className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 opacity-0 group-hover:opacity-100 transition-all border border-slate-700 shadow"
                          title={`Copy ${outputFormat === 'json' ? 'JSON' : 'Text'} prompt`}
                        >
                          <Copy size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Footer bar */}
                <div className="pt-3 mt-4 border-t border-slate-800/60 flex items-center justify-between text-[9px] text-slate-500 font-mono">
                  <span>Persona Engine v2.6</span>
                  {activePrompt && (
                    <button
                      onClick={() => handleCopy()}
                      className="text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1 transition-colors"
                    >
                      {isCopied ? <Check size={10} /> : <Copy size={10} />}
                      {isCopied ? 'Copied to clipboard' : outputFormat === 'json' ? 'Click to copy JSON' : 'Click to copy text'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Snippet Modal */}
      {isSnippetModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-sm rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-white">Add Custom Snippet ({snippetType})</h3>
            <input 
              type="text" 
              placeholder="Label..." 
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white" 
              value={snippetLabel} 
              onChange={(e) => setSnippetLabel(e.target.value)} 
            />
            <textarea 
              placeholder="Text to inject..." 
              className="w-full h-24 bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white resize-none" 
              value={snippetText} 
              onChange={(e) => setSnippetText(e.target.value)} 
            />
            <div className="flex gap-2">
              <button 
                onClick={() => setIsSnippetModalOpen(false)} 
                className="flex-1 py-2 text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveSnippet} 
                className="flex-1 bg-indigo-600 text-white font-bold rounded-lg"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

