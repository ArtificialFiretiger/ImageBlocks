import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Save,
  RotateCcw,
  Clapperboard,
  Eye,
  Layers,
  Check,
  MapPin,
  Dices,
  Copy,
  List,
  Sun,
  Lamp,
  Package,
  Building2,
  Film,
  UserX,
} from 'lucide-react';
import { BlockFormData } from '../types';
import { cleanSpaces, formatPromptForCopy, safeCopyToClipboard } from '../services/textUtils';
import {
  FILM_SET_GENRES,
  ALL_FILM_SET_LOCATIONS,
  ALL_FILM_SET_BACKDROPS,
  ALL_FILM_SET_PROPS,
  ALL_FILM_SET_LIGHTING,
  ALL_FILM_SET_TONES,
  FILM_SET_MODIFIERS,
  FILM_SET_ENHANCERS,
  EMPTY_SET_CLAUSE,
} from '../data/filmSetsData';

interface SetsGeneratorProps {
  onSaveBlock: (data: BlockFormData) => void;
  onPromptChange?: (prompt: string) => void;
}

const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const SetsGenerator: React.FC<SetsGeneratorProps> = ({ onSaveBlock, onPromptChange }) => {
  const [selectedGenreId, setSelectedGenreId] = useState<string>('all');
  const [inputs, setInputs] = useState({
    location: '',
    backdrop: '',
    props: '',
    lighting: '',
    tone: '',
  });
  const [selectedModifiers, setSelectedModifiers] = useState<Set<string>>(new Set());
  const [selectedEnhancers, setSelectedEnhancers] = useState<Set<string>>(new Set());
  const [lockEmptySet, setLockEmptySet] = useState(true);
  const [hasSaved, setHasSaved] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const activeGenre = useMemo(
    () => FILM_SET_GENRES.find((g) => g.id === selectedGenreId) || null,
    [selectedGenreId]
  );

  const suggestionLists = useMemo(() => {
    if (!activeGenre) {
      return {
        locations: ALL_FILM_SET_LOCATIONS,
        backdrops: ALL_FILM_SET_BACKDROPS,
        props: ALL_FILM_SET_PROPS,
        lighting: ALL_FILM_SET_LIGHTING,
        tones: ALL_FILM_SET_TONES,
      };
    }
    return {
      locations: activeGenre.locations,
      backdrops: activeGenre.backdrops,
      props: activeGenre.props,
      lighting: activeGenre.lighting,
      tones: activeGenre.tones,
    };
  }, [activeGenre]);

  const toggleInputChip = (field: keyof typeof inputs, value: string) => {
    setInputs((prev) => {
      const current = prev[field];
      const escaped = escapeRegExp(value.trim());
      const regex = new RegExp(`(^|,\\s*)${escaped}(,\\s*|$)`, 'i');
      if (regex.test(current)) {
        const next = current.replace(regex, (_match, p1, p2) =>
          p1 && p2 ? (p1.includes(',') && p2.includes(',') ? ', ' : '') : ''
        );
        return { ...prev, [field]: next.trim().replace(/^,|,$/g, '').trim() };
      }
      const clean = current.trim();
      const next = clean ? (clean.endsWith(',') ? `${clean} ${value}` : `${clean}, ${value}`) : value;
      return { ...prev, [field]: next };
    });
  };

  const isChipActive = (field: keyof typeof inputs, value: string) => {
    const current = inputs[field];
    if (!current) return false;
    const escaped = escapeRegExp(value.trim());
    const regex = new RegExp(`(^|,\\s*)${escaped}(,\\s*|$)`, 'i');
    return regex.test(current);
  };

  const toggleSetItem = (setter: React.Dispatch<React.SetStateAction<Set<string>>>, item: string) => {
    setter((prev) => {
      const next = new Set(prev);
      if (next.has(item)) next.delete(item);
      else if (next.size < 8) next.add(item);
      return next;
    });
  };

  const hasContent = Boolean(
    cleanSpaces(inputs.location) ||
      cleanSpaces(inputs.backdrop) ||
      cleanSpaces(inputs.props) ||
      cleanSpaces(inputs.lighting) ||
      cleanSpaces(inputs.tone) ||
      selectedModifiers.size > 0 ||
      selectedEnhancers.size > 0 ||
      activeGenre
  );

  const result = useMemo(() => {
    if (!hasContent) return '';
    const parts = [
      activeGenre ? `GENRE: ${activeGenre.label} film set` : '',
      cleanSpaces(inputs.location) ? `SET / LOCATION: ${cleanSpaces(inputs.location)}` : '',
      cleanSpaces(inputs.backdrop) ? `BACKDROP & ARCHITECTURE: ${cleanSpaces(inputs.backdrop)}` : '',
      cleanSpaces(inputs.props) ? `PROPS & SET DRESSING: ${cleanSpaces(inputs.props)}` : '',
      cleanSpaces(inputs.lighting) ? `LIGHTING & ATMOSPHERE: ${cleanSpaces(inputs.lighting)}` : '',
      cleanSpaces(inputs.tone) ? `TONE: ${cleanSpaces(inputs.tone)}` : '',
      selectedModifiers.size > 0
        ? `MODIFIERS: ${Array.from(selectedModifiers).map(cleanSpaces).filter(Boolean).join(', ')}`
        : '',
      selectedEnhancers.size > 0
        ? `ENHANCERS: ${Array.from(selectedEnhancers).map(cleanSpaces).filter(Boolean).join(', ')}`
        : '',
      lockEmptySet ? `EMPTY SET: ${EMPTY_SET_CLAUSE}` : '',
    ].filter(Boolean);
    return cleanSpaces(parts.join(' - '));
  }, [hasContent, activeGenre, inputs, selectedModifiers, selectedEnhancers, lockEmptySet]);

  const hasEmittedPromptRef = useRef(false);

  useEffect(() => {
    setHasSaved(false);
    setIsCopied(false);
    if (result) {
      hasEmittedPromptRef.current = true;
      onPromptChange?.(formatPromptForCopy(result));
    } else if (hasEmittedPromptRef.current) {
      hasEmittedPromptRef.current = false;
      onPromptChange?.('');
    }
  }, [result, onPromptChange]);

  const handleRandomize = () => {
    const getRandom = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    const pickN = <T,>(arr: T[], n: number): T[] => {
      const shuffled = [...arr].sort(() => 0.5 - Math.random());
      return shuffled.slice(0, Math.min(n, arr.length));
    };

    const genrePool = activeGenre || getRandom(FILM_SET_GENRES);
    setSelectedGenreId(genrePool.id);
    setInputs({
      location: getRandom(genrePool.locations),
      backdrop: pickN(genrePool.backdrops, Math.random() > 0.5 ? 2 : 1).join(', '),
      props: pickN(genrePool.props, 2 + Math.floor(Math.random() * 2)).join(', '),
      lighting: getRandom(genrePool.lighting),
      tone: getRandom(genrePool.tones),
    });
    setSelectedModifiers(new Set(pickN(FILM_SET_MODIFIERS, 4)));
    setSelectedEnhancers(new Set(pickN(FILM_SET_ENHANCERS, 3)));
  };

  const handleReset = () => {
    setSelectedGenreId('all');
    setInputs({
      location: '',
      backdrop: '',
      props: '',
      lighting: '',
      tone: '',
    });
    setSelectedModifiers(new Set());
    setSelectedEnhancers(new Set());
    setLockEmptySet(true);
  };

  const handleCopy = async () => {
    if (!result) return;
    const ok = await safeCopyToClipboard(result);
    if (ok) {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleSave = () => {
    if (!result) return;
    const titlePrefix = inputs.location
      ? inputs.location.split(',')[0]
      : activeGenre?.label || 'Empty Film Set';
    onSaveBlock({
      title: `Set: ${titlePrefix}`,
      content: result,
      tag: 'Film Sets',
      subTag: activeGenre?.label || 'Multi-Genre',
    });
    setHasSaved(true);
  };

  const renderSuggestionChips = (field: keyof typeof inputs, list: string[]) => (
    <div className="flex flex-wrap gap-1.5 mt-2 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
      {list.map((suggestion) => {
        const active = isChipActive(field, suggestion);
        return (
          <button
            key={suggestion}
            type="button"
            onClick={() => toggleInputChip(field, suggestion)}
            className={`px-2 py-1 rounded-md text-[9px] font-bold border transition-all text-left ${
              active
                ? 'bg-amber-600 border-amber-500 text-white shadow-lg shadow-amber-500/20'
                : 'bg-slate-950/50 border-slate-800 text-slate-500 hover:text-slate-300 hover:border-slate-700'
            }`}
          >
            {suggestion}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="flex-1 h-full overflow-y-auto bg-slate-950 p-6 md:p-8 custom-scrollbar">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex justify-between items-start gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
              <Clapperboard className="text-amber-500" size={28} />
              Film Sets &amp; Locations Engine
            </h1>
            <p className="text-slate-400 text-sm">
              Empty film sets, backdrops, and dressed locations with practical props across 12 genres. Zero actors.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleRandomize}
              className="p-3 bg-slate-900 border border-slate-800 text-amber-400 hover:text-white hover:border-amber-500/50 rounded-xl transition-all shadow-xl active:scale-95 flex items-center gap-2 whitespace-nowrap"
              title="Randomize & Generate Film Set Prompt"
            >
              <Dices size={20} />
              <span className="text-xs font-bold hidden sm:inline">Randomize</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-slate-900/40 border border-amber-500/20 rounded-2xl p-6 space-y-8 shadow-2xl">
              {/* Genre Filter */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-[10px] font-black uppercase text-amber-400 tracking-widest flex items-center gap-2">
                    <Film size={14} /> 1. Film Genre
                  </label>
                  <button
                    type="button"
                    onClick={() => setLockEmptySet((v) => !v)}
                    aria-pressed={lockEmptySet}
                    className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                      lockEmptySet
                        ? 'bg-amber-600/20 border-amber-500/50 text-amber-300'
                        : 'bg-slate-950 border-slate-800 text-slate-500 hover:text-slate-300'
                    }`}
                    title="Include explicit instruction excluding actors and people"
                  >
                    <UserX size={12} />
                    {lockEmptySet ? 'Empty Set Locked' : 'No-Actor Clause Off'}
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedGenreId('all')}
                    className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold border transition-all whitespace-nowrap ${
                      selectedGenreId === 'all'
                        ? 'bg-amber-600 border-amber-400 text-white shadow-lg shadow-amber-500/20'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    All Genres
                  </button>
                  {FILM_SET_GENRES.map((genre) => {
                    const active = selectedGenreId === genre.id;
                    return (
                      <button
                        key={genre.id}
                        type="button"
                        onClick={() => setSelectedGenreId(active ? 'all' : genre.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold border transition-all whitespace-nowrap ${
                          active
                            ? 'bg-amber-600 border-amber-400 text-white shadow-lg shadow-amber-500/20'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-amber-500/40'
                        }`}
                      >
                        {genre.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Text Inputs & Suggestion Chips */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-amber-400 tracking-widest flex items-center gap-2">
                    <MapPin size={14} /> 2. Set / Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 1940s private investigator office"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-amber-500 outline-none transition-all shadow-inner"
                    value={inputs.location}
                    onChange={(e) => setInputs({ ...inputs, location: e.target.value })}
                  />
                  {renderSuggestionChips('location', suggestionLists.locations)}
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-amber-400 tracking-widest flex items-center gap-2">
                    <Building2 size={14} /> 3. Backdrops &amp; Architecture
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Frosted glass door, slatted Venetian blinds"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-amber-500 outline-none transition-all shadow-inner"
                    value={inputs.backdrop}
                    onChange={(e) => setInputs({ ...inputs, backdrop: e.target.value })}
                  />
                  {renderSuggestionChips('backdrop', suggestionLists.backdrops)}
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-amber-400 tracking-widest flex items-center gap-2">
                    <Package size={14} /> 4. Props &amp; Set Dressing
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Green banker lamp, rotary phone, manila folders"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-amber-500 outline-none transition-all shadow-inner"
                    value={inputs.props}
                    onChange={(e) => setInputs({ ...inputs, props: e.target.value })}
                  />
                  {renderSuggestionChips('props', suggestionLists.props)}
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-amber-400 tracking-widest flex items-center gap-2">
                    <Lamp size={14} /> 5. Lighting &amp; Atmosphere
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Hard chiaroscuro shadows through Venetian blinds"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-amber-500 outline-none transition-all shadow-inner"
                    value={inputs.lighting}
                    onChange={(e) => setInputs({ ...inputs, lighting: e.target.value })}
                  />
                  {renderSuggestionChips('lighting', suggestionLists.lighting)}
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-amber-400 tracking-widest flex items-center gap-2">
                    <Sun size={14} /> 6. Tone &amp; Mood
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Gritty cynicism, suspenseful stillness"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-amber-500 outline-none transition-all shadow-inner"
                    value={inputs.tone}
                    onChange={(e) => setInputs({ ...inputs, tone: e.target.value })}
                  />
                  {renderSuggestionChips('tone', suggestionLists.tones)}
                </div>
              </div>

              {/* Modifiers & Enhancers */}
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-amber-400 tracking-widest flex items-center gap-2">
                    <Layers size={14} /> 7. Camera &amp; Staging Modifiers
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {FILM_SET_MODIFIERS.map((mod) => (
                      <button
                        key={mod}
                        type="button"
                        onClick={() => toggleSetItem(setSelectedModifiers, mod)}
                        className={`px-3 py-2 rounded-lg border text-[10px] font-bold transition-all ${
                          selectedModifiers.has(mod)
                            ? 'bg-amber-600 border-amber-400 text-white shadow-lg shadow-amber-500/20'
                            : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-amber-500/40'
                        }`}
                      >
                        {mod}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-amber-400 tracking-widest flex items-center gap-2">
                    <Eye size={14} /> 8. Quality &amp; Film Enhancers
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {FILM_SET_ENHANCERS.map((enh) => (
                      <button
                        key={enh}
                        type="button"
                        onClick={() => toggleSetItem(setSelectedEnhancers, enh)}
                        className={`px-3 py-2 rounded-lg border text-[10px] font-bold transition-all ${
                          selectedEnhancers.has(enh)
                            ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-500/20'
                            : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-indigo-500/40'
                        }`}
                      >
                        {enh}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-slate-800/80">
                <button
                  type="button"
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

          <div className="lg:col-span-6 sticky top-8 self-start">
            <div
              className={`rounded-3xl border h-[800px] flex flex-col overflow-hidden shadow-2xl transition-all ${
                result ? 'bg-slate-900 border-amber-500/30' : 'bg-slate-900/20 border-slate-800 border-dashed'
              }`}
            >
              <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur-md">
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 flex items-center gap-2">
                  <List size={14} />
                  Generated Prompt
                </span>
                {result && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-tighter transition-all flex items-center gap-2 ${
                        isCopied
                          ? 'bg-indigo-600 text-white shadow-lg'
                          : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'
                      }`}
                    >
                      {isCopied ? <Check size={14} /> : <Copy size={14} />}
                      {isCopied ? 'Copied' : 'Copy Prompt'}
                    </button>
                    <button
                      type="button"
                      onClick={handleSave}
                      disabled={hasSaved}
                      className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-tighter transition-all flex items-center gap-2 ${
                        hasSaved
                          ? 'bg-amber-600/20 text-amber-400 border border-amber-500/20'
                          : 'bg-amber-600 text-white hover:bg-amber-500 shadow-lg shadow-amber-500/20'
                      }`}
                    >
                      {hasSaved ? <Check size={14} /> : <Save size={14} />}
                      {hasSaved ? 'Saved' : 'Save Block'}
                    </button>
                  </div>
                )}
              </div>
              <div className="flex-1 p-0 relative overflow-y-auto custom-scrollbar bg-slate-950">
                {!result ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-700 text-center p-10">
                    <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
                      <Clapperboard size={24} className="opacity-20" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-500 mb-2">Production Design Plate Active</h3>
                    <p className="text-xs leading-relaxed opacity-60">
                      Pick a genre or click set, backdrop, and prop pills on the left to build an actor-free film set prompt, or click Randomize.
                    </p>
                  </div>
                ) : (
                  <div className="p-6 h-full font-mono text-[11px] text-amber-300/90 leading-relaxed whitespace-pre-wrap selection:bg-amber-500/30 overflow-x-auto">
                    {result}
                  </div>
                )}
              </div>
              <div className="p-4 bg-slate-950/80 border-t border-slate-800 text-center">
                <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">
                  Production Design Plate • Empty Set Engine
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
