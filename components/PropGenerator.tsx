import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Package,
  Save,
  RotateCcw,
  Dices,
  Copy,
  Check,
  Shield,
  Layers,
  Sparkles,
  Camera,
  Sun,
  Eye,
  Code,
  FileText,
  Search,
  X,
  ArrowUpRight,
  Ban,
  Wrench,
} from 'lucide-react';
import { type BlockFormData } from '../types';
import { cleanSpaces, formatPromptForCopy, safeCopyToClipboard } from '../services/textUtils';
import {
  PROP_GENRE_CATALOG,
  PROP_MATERIALS,
  PROP_CONDITIONS,
  PROP_PRESENTATIONS,
  PROP_BACKDROPS,
  PROP_LIGHTING,
  PROP_STYLES,
  createDefaultPropState,
  buildPropPrompt,
  type PropFormState,
} from '../data/propData';

interface PropGeneratorProps {
  onSaveBlock: (data: BlockFormData) => void;
  onPromptChange?: (prompt: string) => void;
  onOpenInEditor?: (prompt: string) => void;
}

const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const PropGenerator: React.FC<PropGeneratorProps> = ({
  onSaveBlock,
  onPromptChange,
  onOpenInEditor,
}) => {
  const [state, setState] = useState<PropFormState>(() => createDefaultPropState());
  const [outputFormat, setOutputFormat] = useState<'text' | 'json'>('text');
  const [propSearch, setPropSearch] = useState('');
  const [hasSaved, setHasSaved] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const activeCatalog = useMemo(
    () => PROP_GENRE_CATALOG.find((g) => g.genre === state.genre) || null,
    [state.genre]
  );

  const displayedProps = useMemo(() => {
    const query = propSearch.trim().toLowerCase();
    if (query) {
      const source = activeCatalog
        ? activeCatalog.props.map((p) => ({ ...p, genre: activeCatalog.genre }))
        : PROP_GENRE_CATALOG.flatMap((g) => g.props.map((p) => ({ ...p, genre: g.genre })));
      return source.filter(
        (p) =>
          p.label.toLowerCase().includes(query) ||
          p.text.toLowerCase().includes(query) ||
          p.genre.toLowerCase().includes(query)
      );
    }
    if (!activeCatalog) return [];
    return activeCatalog.props.map((p) => ({ ...p, genre: activeCatalog.genre }));
  }, [activeCatalog, propSearch]);

  const result = useMemo(
    () => buildPropPrompt(state, outputFormat),
    [state, outputFormat]
  );

  const hasUserSelection = useMemo(() => {
    return Boolean(
      cleanSpaces(state.genre) ||
        cleanSpaces(state.heroProps) ||
        cleanSpaces(state.materials) ||
        cleanSpaces(state.condition) ||
        cleanSpaces(state.presentation) ||
        cleanSpaces(state.backdrop) ||
        cleanSpaces(state.lighting) ||
        cleanSpaces(state.style)
    );
  }, [state]);

  const hasEmittedRef = useRef(false);
  useEffect(() => {
    setHasSaved(false);
    setIsCopied(false);
    if (result && hasUserSelection) {
      hasEmittedRef.current = true;
      onPromptChange?.(formatPromptForCopy(result));
    } else if (!hasUserSelection && hasEmittedRef.current) {
      hasEmittedRef.current = false;
      onPromptChange?.('');
    }
  }, [result, hasUserSelection, onPromptChange]);

  const setField = <K extends keyof PropFormState>(field: K, value: PropFormState[K]) => {
    setState((prev) => ({ ...prev, [field]: value }));
  };

  const isCommaChipActive = (field: 'heroProps' | 'materials' | 'condition', value: string) => {
    const current = state[field];
    if (!current) return false;
    const escaped = escapeRegExp(value.trim());
    const regex = new RegExp(`(^|,\\s*)${escaped}(,\\s*|$)`, 'i');
    return regex.test(current);
  };

  const toggleCommaChip = (field: 'heroProps' | 'materials' | 'condition', value: string) => {
    setState((prev) => {
      const current = String(prev[field] || '');
      const escaped = escapeRegExp(value.trim());
      const regex = new RegExp(`(^|,\\s*)${escaped}(,\\s*|$)`, 'i');
      if (regex.test(current)) {
        const next = current.replace(regex, (_m, p1, p2) =>
          p1 && p2 ? (p1.includes(',') && p2.includes(',') ? ', ' : '') : ''
        );
        return { ...prev, [field]: next.trim().replace(/^,|,$/g, '').trim() };
      }
      const clean = current.trim();
      const next = clean ? (clean.endsWith(',') ? `${clean} ${value}` : `${clean}, ${value}`) : value;
      return { ...prev, [field]: next };
    });
  };

  const handleSelectGenre = (genre: string) => {
    const nextGenre = state.genre === genre ? '' : genre;
    setState((prev) => ({
      ...prev,
      genre: nextGenre,
    }));
  };

  const handleRandomize = () => {
    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    const pickedGenre = pick(PROP_GENRE_CATALOG);
    const pickedProp = pick(pickedGenre.props);
    const pickedMaterial = pick(PROP_MATERIALS);
    const pickedCondition = pick(PROP_CONDITIONS);
    const pickedPresentation = pick(PROP_PRESENTATIONS);
    const pickedBackdrop = pick(PROP_BACKDROPS);
    const pickedLighting = pick(PROP_LIGHTING);
    const pickedStyle = pick(PROP_STYLES);

    setPropSearch('');
    setState({
      genre: pickedGenre.genre,
      heroProps: pickedProp.text,
      materials: pickedMaterial.text,
      condition: pickedCondition.text,
      presentation: pickedPresentation.text,
      backdrop: pickedBackdrop.text,
      lighting: pickedLighting.text,
      style: pickedStyle.text,
      isolatedProp: true,
    });
  };

  const handleReset = () => {
    setPropSearch('');
    setState(createDefaultPropState());
    setHasSaved(false);
    setIsCopied(false);
  };

  const handleCopy = async () => {
    if (!result) return;
    const text = formatPromptForCopy(result);
    const ok = await safeCopyToClipboard(text);
    if (ok) {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleSave = () => {
    if (!result) return;
    const firstPropLabel =
      PROP_GENRE_CATALOG.flatMap((g) => g.props).find((p) =>
        isCommaChipActive('heroProps', p.text)
      )?.label || 'Hero Prop';
    const title = `${firstPropLabel} (${state.genre || 'Prop'})`;
    onSaveBlock({
      title,
      content: formatPromptForCopy(result),
      tag: 'Props',
      subTag: state.genre || 'General',
    });
    setHasSaved(true);
    setTimeout(() => setHasSaved(false), 2500);
  };

  const activeSelectedPropCount = useMemo(() => {
    if (!state.heroProps.trim()) return 0;
    return state.heroProps.split(',').map((s) => s.trim()).filter(Boolean).length;
  }, [state.heroProps]);

  return (
    <div className="flex-1 h-full overflow-y-auto bg-slate-950 p-6 md:p-8 custom-scrollbar">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-3">
              <Wrench className="text-orange-500" size={26} />
              Prop Forge
            </h1>
            <p className="text-slate-400 text-sm">
              Modeled on Persona: 20 genres × 20 curated hero props (400 total) with materials, wear, staging, and studio lighting.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            {state.genre && (
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-orange-950/70 border border-orange-500/30 text-orange-300">
                {state.genre} · 20 Props
              </span>
            )}
            <button
              type="button"
              onClick={handleRandomize}
              className="px-3.5 py-2 bg-slate-900 border border-slate-800 text-orange-400 hover:text-white hover:border-orange-500/50 rounded-xl transition-all shadow active:scale-95 flex items-center gap-2 text-xs font-bold"
              title="Randomize genre, prop, materials, and studio framing"
            >
              <Dices size={16} />
              Randomize
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-3.5 py-2 bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 rounded-xl transition-all flex items-center gap-2 text-xs font-bold"
              title="Clear all prop builder selections"
            >
              <RotateCcw size={15} />
              Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Prop Builder Controls */}
          <div className="lg:col-span-6 space-y-5">
            {/* 1. Persona Genre + Isolation Lock */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <Shield size={15} className="text-orange-400" /> 1. Persona Genre (20 Genres × 20 Props)
                </label>
                <button
                  type="button"
                  onClick={() => setField('isolatedProp', !state.isolatedProp)}
                  className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                    state.isolatedProp
                      ? 'bg-orange-600/20 border-orange-500/40 text-orange-300'
                      : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                  title="Append no-hands / no-people / no-logos isolation guardrails"
                >
                  <Ban size={12} />
                  {state.isolatedProp ? 'Isolated Prop Locked' : 'Isolated Prop Off'}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2">
                {PROP_GENRE_CATALOG.map((catalog) => {
                  const isActive = state.genre === catalog.genre;
                  return (
                    <button
                      key={catalog.genre}
                      type="button"
                      onClick={() => handleSelectGenre(catalog.genre)}
                      className={`px-2.5 py-2 rounded-lg border text-[10px] font-bold transition-all truncate ${
                        isActive
                          ? 'bg-orange-600 border-orange-500 text-white shadow-lg shadow-orange-600/20'
                          : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200'
                      }`}
                      title={catalog.tagline}
                    >
                      {catalog.genre}
                    </button>
                  );
                })}
              </div>
              {activeCatalog && (
                <p className="text-[11px] text-slate-500 italic">{activeCatalog.tagline}</p>
              )}
            </div>

            {/* 2. Curated 20 Props per Genre */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-orange-400 flex items-center gap-2">
                  <Package size={15} />
                  2. Hero Props {activeCatalog ? `(${activeCatalog.genre} · 20 Options)` : '(Select a Genre or Search 400 Props)'}
                </label>
                {activeSelectedPropCount > 0 && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-orange-950/60 border border-orange-500/30 text-orange-300">
                    {activeSelectedPropCount} selected
                  </span>
                )}
              </div>

              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={propSearch}
                  onChange={(e) => setPropSearch(e.target.value)}
                  placeholder={
                    activeCatalog
                      ? `Filter ${activeCatalog.genre} props...`
                      : 'Search across all 400 props by name or material...'
                  }
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-8 py-2 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-orange-500"
                />
                {propSearch && (
                  <button
                    type="button"
                    onClick={() => setPropSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                    title="Clear prop search"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>

              <textarea
                value={state.heroProps}
                onChange={(e) => setField('heroProps', e.target.value)}
                placeholder="Click prop chips below or describe custom hero props..."
                className="w-full h-20 bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-orange-500 resize-none"
              />

              {displayedProps.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1 custom-scrollbar">
                  {displayedProps.map((item) => {
                    const active = isCommaChipActive('heroProps', item.text);
                    return (
                      <button
                        key={`${item.genre}-${item.label}`}
                        type="button"
                        onClick={() => {
                          if (!state.genre) {
                            setField('genre', item.genre);
                          }
                          toggleCommaChip('heroProps', item.text);
                        }}
                        className={`text-left px-3 py-2 rounded-lg border transition-all ${
                          active
                            ? 'bg-orange-600 border-orange-400 text-white shadow-lg shadow-orange-600/20'
                            : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold truncate">{item.label}</span>
                          {!activeCatalog && (
                            <span className="text-[9px] font-mono uppercase opacity-70 shrink-0">
                              {item.genre}
                            </span>
                          )}
                        </div>
                        <p
                          className={`text-[10px] line-clamp-2 mt-0.5 leading-snug ${
                            active ? 'text-orange-100' : 'text-slate-400'
                          }`}
                        >
                          {item.text}
                        </p>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="py-6 text-center text-slate-600 text-xs italic border border-dashed border-slate-800 rounded-lg bg-slate-950/30">
                  {propSearch
                    ? 'No matching props found. Try another keyword or clear search.'
                    : 'Choose one of the 20 Persona genres above to browse its 20 bespoke props.'}
                </div>
              )}
            </div>

            {/* 3. Presentation & Framing */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-3 shadow-xl">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Eye size={15} className="text-amber-400" /> 3. Framing & Turnaround Layout
              </label>
              <div className="flex flex-wrap gap-2">
                {PROP_PRESENTATIONS.map((item) => {
                  const active = state.presentation === item.text;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setField('presentation', active ? '' : item.text)}
                      className={`px-3 py-1.5 rounded-lg border text-[11px] font-semibold transition-all ${
                        active
                          ? 'bg-amber-600 border-amber-400 text-white shadow'
                          : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <input
                type="text"
                value={state.presentation}
                onChange={(e) => setField('presentation', e.target.value)}
                placeholder="Or customize camera framing / orthographic layout..."
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* 4. Materials & Condition */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-5 shadow-xl">
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <Layers size={15} className="text-cyan-400" /> 4. Materials & Fabrication
                </label>
                <div className="flex flex-wrap gap-2">
                  {PROP_MATERIALS.map((item) => {
                    const active = isCommaChipActive('materials', item.text);
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => toggleCommaChip('materials', item.text)}
                        className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-semibold transition-all ${
                          active
                            ? 'bg-cyan-600 border-cyan-400 text-white shadow'
                            : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={state.materials}
                  onChange={(e) => setField('materials', e.target.value)}
                  placeholder="Combine material chips or type custom materials..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-800/80">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <Sparkles size={15} className="text-emerald-400" /> 5. Condition & Surface Patina
                </label>
                <div className="flex flex-wrap gap-2">
                  {PROP_CONDITIONS.map((item) => {
                    const active = isCommaChipActive('condition', item.text);
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => toggleCommaChip('condition', item.text)}
                        className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-semibold transition-all ${
                          active
                            ? 'bg-emerald-600 border-emerald-400 text-white shadow'
                            : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={state.condition}
                  onChange={(e) => setField('condition', e.target.value)}
                  placeholder="Or specify custom wear, scratches, dust, oil, patina..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* 5. Surface, Lighting & Photo Style */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 space-y-5 shadow-xl">
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <Sun size={15} className="text-sky-400" /> 6. Surface & Lighting
                </label>
                <div className="flex flex-wrap gap-2">
                  {PROP_BACKDROPS.map((item) => {
                    const active = state.backdrop === item.text;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setField('backdrop', active ? '' : item.text)}
                        className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-semibold transition-all ${
                          active
                            ? 'bg-sky-600 border-sky-400 text-white shadow'
                            : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {PROP_LIGHTING.map((item) => {
                    const active = state.lighting === item.text;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setField('lighting', active ? '' : item.text)}
                        className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-semibold transition-all ${
                          active
                            ? 'bg-indigo-600 border-indigo-400 text-white shadow'
                            : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-800/80">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <Camera size={15} className="text-rose-400" /> 7. Photographic Render Style
                </label>
                <div className="flex flex-wrap gap-2">
                  {PROP_STYLES.map((item) => {
                    const active = state.style === item.text;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setField('style', active ? '' : item.text)}
                        className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-semibold transition-all ${
                          active
                            ? 'bg-rose-600 border-rose-400 text-white shadow'
                            : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Prop Prompt Preview */}
          <div className="lg:col-span-6 sticky top-6 space-y-4">
            <div
              className={`rounded-2xl border flex flex-col overflow-hidden shadow-2xl transition-all ${
                result && hasUserSelection
                  ? 'bg-slate-900 border-orange-500/40'
                  : 'bg-slate-900/40 border-slate-800 border-dashed'
              }`}
            >
              {/* Top Bar */}
              <div className="p-4 border-b border-slate-800/80 flex flex-wrap justify-between items-center gap-2 bg-slate-900/80 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-orange-600/20 border border-orange-500/30 text-orange-400">
                    {outputFormat === 'json' ? <Code size={16} /> : <FileText size={16} />}
                  </div>
                  <div>
                    <h2 className="text-xs font-bold text-slate-200">
                      {outputFormat === 'json' ? 'JSON Prop Sheet Schema' : 'Live Prop Reference Prompt'}
                    </h2>
                    <p className="text-[10px] text-slate-500">
                      Synced directly to Editor · {PROP_GENRE_CATALOG.length} genres × 20 props
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <div
                    className="flex items-center bg-slate-950 border border-slate-800 rounded-lg p-0.5 mr-1"
                    role="group"
                    aria-label="Output format"
                  >
                    <button
                      type="button"
                      onClick={() => setOutputFormat('text')}
                      className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1 ${
                        outputFormat === 'text'
                          ? 'bg-orange-600 text-white shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <FileText size={11} />
                      Text
                    </button>
                    <button
                      type="button"
                      onClick={() => setOutputFormat('json')}
                      className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1 ${
                        outputFormat === 'json'
                          ? 'bg-orange-600 text-white shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Code size={11} />
                      JSON
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
                    disabled={!result || !hasUserSelection}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                      isCopied
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                        : !result || !hasUserSelection
                          ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                    }`}
                  >
                    {isCopied ? <Check size={13} /> : <Copy size={13} />}
                    {isCopied ? 'Copied' : 'Copy'}
                  </button>

                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={!result || !hasUserSelection || hasSaved}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                      hasSaved
                        ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
                        : !result || !hasUserSelection
                          ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                          : 'bg-orange-600 hover:bg-orange-500 text-white shadow-md shadow-orange-600/20'
                    }`}
                  >
                    {hasSaved ? <Check size={13} /> : <Save size={13} />}
                    {hasSaved ? 'Saved' : 'Save'}
                  </button>

                  {onOpenInEditor && (
                    <button
                      type="button"
                      onClick={() => result && onOpenInEditor(formatPromptForCopy(result))}
                      disabled={!result || !hasUserSelection}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1 ${
                        !result || !hasUserSelection
                          ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                          : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md'
                      }`}
                      title="Open assembled prop prompt in Editor"
                    >
                      Editor <ArrowUpRight size={13} />
                    </button>
                  )}
                </div>
              </div>

              {/* Preview Body */}
              <div className="p-5 min-h-[380px] max-h-[68vh] overflow-y-auto custom-scrollbar bg-slate-950/60 flex flex-col justify-between gap-4">
                {!hasUserSelection || !result ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-slate-600 text-center p-8 my-auto">
                    <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-3">
                      <Package size={24} className="text-slate-700" />
                    </div>
                    <h3 className="text-xs font-bold text-slate-400 mb-1">Persona Prop Builder</h3>
                    <p className="text-[11px] leading-relaxed max-w-[290px]">
                      Pick a Persona genre on the left to unlock its 20 tailored props—or search all 400 props, choose materials and lighting, or click Randomize.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                      <span>{outputFormat === 'json' ? 'STRUCTURED PROP JSON' : 'PROMPT OUTPUT'}</span>
                      <span>{result.length} chars</span>
                    </div>
                    <div className="p-4 bg-slate-900 border border-orange-500/20 rounded-xl text-xs font-mono text-orange-100/90 leading-relaxed whitespace-pre-wrap select-all shadow-inner">
                      {result}
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                  <span>Persona Props · 20 × 20 Catalog</span>
                  {result && hasUserSelection && (
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="text-orange-400 hover:text-orange-300 font-bold flex items-center gap-1"
                    >
                      {isCopied ? <Check size={11} /> : <Copy size={11} />}
                      {isCopied ? 'Copied' : 'Click to copy'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
