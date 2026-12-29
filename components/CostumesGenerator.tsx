import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Shirt,
  Save,
  RotateCcw,
  Dices,
  Copy,
  Check,
  User,
  Palette,
  Layers,
  Shield,
  Footprints,
  Wrench,
  Sparkles,
  Camera,
  List,
  Briefcase,
  ArrowUpRight,
} from 'lucide-react';
import { type BlockFormData } from '../types';
import { cleanSpaces, formatPromptForCopy, safeCopyToClipboard } from '../services/textUtils';
import { DEFAULT_GENRES, GENRE_DATA_MAP } from '../data/characterData';
import {
  type CostumeFormState,
  COSTUME_HEIGHT_OPTIONS,
  COSTUME_BUILD_OPTIONS,
  COSTUME_SKIN_TONES,
  COSTUME_BACKGROUNDS,
  COSTUME_MATERIAL_FEELS,
  COSTUME_COLOR_PALETTES,
  COSTUME_MAIN_GARMENT_LABELS,
  COSTUME_MAIN_GARMENT_CHIPS,
  COSTUME_COLLAR_CHIPS,
  COSTUME_ARMOUR_LABELS,
  COSTUME_ARMOUR_CHIPS,
  COSTUME_WAIST_CHIPS,
  COSTUME_EXTRA_LAYER_LABELS,
  COSTUME_EXTRA_LAYER_CHIPS,
  COSTUME_FOOTWEAR_CHIPS,
  COSTUME_GLOVES_CHIPS,
  COSTUME_PROP_LABELS,
  COSTUME_PROP_CHIPS,
  COSTUME_WEAR_CHIPS,
  COSTUME_FRONT_PANEL_CHIPS,
  COSTUME_SIDE_PANEL_CHIPS,
  COSTUME_BACK_PANEL_CHIPS,
  createDefaultCostumeState,
  buildCostumePrompt,
} from '../data/costumeData';

interface CostumesGeneratorProps {
  onSaveBlock: (data: BlockFormData) => void;
  onPromptChange?: (prompt: string) => void;
  onOpenInEditor?: (prompt: string) => void;
}

const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const CostumesGenerator: React.FC<CostumesGeneratorProps> = ({
  onSaveBlock,
  onPromptChange,
  onOpenInEditor,
}) => {
  const [state, setState] = useState<CostumeFormState>(() => createDefaultCostumeState());
  const [hasSaved, setHasSaved] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const dynamicRoles = useMemo(() => {
    if (!state.genre || !GENRE_DATA_MAP[state.genre]) return [];
    return Object.keys(GENRE_DATA_MAP[state.genre]);
  }, [state.genre]);

  const personaOutfits = useMemo(() => {
    if (!state.genre || !state.role || !GENRE_DATA_MAP[state.genre]?.[state.role]) return [];
    return GENRE_DATA_MAP[state.genre][state.role].outfits;
  }, [state.genre, state.role]);

  const personaProps = useMemo(() => {
    if (!state.genre || !state.role || !GENRE_DATA_MAP[state.genre]?.[state.role]) return [];
    return GENRE_DATA_MAP[state.genre][state.role].props;
  }, [state.genre, state.role]);

  const result = useMemo(() => buildCostumePrompt(state), [state]);

  const unfilledCount = useMemo(() => {
    const matches = result.match(/\[[A-Z0-9 /,'\-]+\]/g);
    return matches ? matches.length : 0;
  }, [result]);

  const hasUserSelection = useMemo(() => {
    return Boolean(
      cleanSpaces(state.genre) ||
        cleanSpaces(state.role) ||
        cleanSpaces(state.heightAndBuild) ||
        cleanSpaces(state.skinTone) ||
        cleanSpaces(state.mainGarmentDetails) ||
        cleanSpaces(state.collar) ||
        cleanSpaces(state.armourDetails) ||
        cleanSpaces(state.waist) ||
        cleanSpaces(state.extraLayerDetails) ||
        cleanSpaces(state.footwear) ||
        cleanSpaces(state.propDetails) ||
        cleanSpaces(state.colors) ||
        cleanSpaces(state.wearAndTexture) ||
        cleanSpaces(state.frontPanel) ||
        cleanSpaces(state.sidePanel) ||
        cleanSpaces(state.backPanel)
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

  const toggleCommaChip = (field: keyof CostumeFormState, value: string) => {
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

  const isCommaChipActive = (field: keyof CostumeFormState, value: string): boolean => {
    const current = String(state[field] || '');
    if (!current) return false;
    const escaped = escapeRegExp(value.trim());
    return new RegExp(`(^|,\\s*)${escaped}(,\\s*|$)`, 'i').test(current);
  };

  const setSingleField = (field: keyof CostumeFormState, value: string) => {
    setState((prev) => ({
      ...prev,
      [field]: prev[field] === value ? '' : value,
    }));
  };

  const handleSelectGenre = (genreText: string) => {
    setState((prev) => ({
      ...prev,
      genre: prev.genre === genreText ? '' : genreText,
      role: '',
    }));
  };

  const handleSelectRole = (roleText: string) => {
    setState((prev) => ({
      ...prev,
      role: prev.role === roleText ? '' : roleText,
    }));
  };

  const handleRandomize = () => {
    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    const genreObj = state.genre
      ? DEFAULT_GENRES.find((g) => g.text === state.genre) || pick(DEFAULT_GENRES)
      : pick(DEFAULT_GENRES);
    const rolesMap = GENRE_DATA_MAP[genreObj.text] || {};
    const roleNames = Object.keys(rolesMap);
    const roleName = roleNames.length > 0 ? pick(roleNames) : '';
    const roleData = roleName ? rolesMap[roleName] : undefined;

    const palette = pick(COSTUME_COLOR_PALETTES);
    const height = pick(COSTUME_HEIGHT_OPTIONS);
    const build = pick(COSTUME_BUILD_OPTIONS);

    setState({
      gender: Math.random() > 0.5 ? 'woman' : 'man',
      refTag: '@image1',
      heightAndBuild: `${height}, ${build}`,
      skinTone: pick(COSTUME_SKIN_TONES),
      background: pick(COSTUME_BACKGROUNDS),
      genre: genreObj.text,
      role: roleName,
      outfitLook: 'grounded practical film wardrobe',
      matchHairColors: true,
      hairColors: palette,
      materialFeel: pick(COSTUME_MATERIAL_FEELS),
      mainGarmentLabel: pick(COSTUME_MAIN_GARMENT_LABELS),
      mainGarmentDetails: roleData?.outfits?.length
        ? pick(roleData.outfits)
        : pick(COSTUME_MAIN_GARMENT_CHIPS),
      collar: pick(COSTUME_COLLAR_CHIPS),
      armourLabel: pick(COSTUME_ARMOUR_LABELS),
      armourDetails: pick(COSTUME_ARMOUR_CHIPS),
      waist: pick(COSTUME_WAIST_CHIPS),
      extraLayerLabel: pick(COSTUME_EXTRA_LAYER_LABELS),
      extraLayerDetails: pick(COSTUME_EXTRA_LAYER_CHIPS),
      footwear: pick(COSTUME_FOOTWEAR_CHIPS),
      gloves: pick(COSTUME_GLOVES_CHIPS),
      propLabel: pick(COSTUME_PROP_LABELS),
      propDetails: roleData?.props?.length
        ? `${pick(roleData.props)}, strapped securely at the hip or shoulder`
        : pick(COSTUME_PROP_CHIPS),
      colors: palette,
      wearAndTexture: pick(COSTUME_WEAR_CHIPS),
      frontPanel: pick(COSTUME_FRONT_PANEL_CHIPS),
      sidePanel: pick(COSTUME_SIDE_PANEL_CHIPS),
      backPanel: pick(COSTUME_BACK_PANEL_CHIPS),
    });
  };

  const handleReset = () => {
    setState(createDefaultCostumeState());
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
    const label = cleanSpaces(state.role) || cleanSpaces(state.genre) || 'Headless Costume Sheet';
    onSaveBlock({
      title: `Costume: ${label}`,
      content: result,
      tag: 'Costumes',
      subTag: state.genre || '3-Column Turnaround',
    });
    setHasSaved(true);
  };

  const renderCommaChips = (
    field: keyof CostumeFormState,
    options: string[],
    accent: 'fuchsia' | 'indigo' = 'fuchsia'
  ) => (
    <div className="flex flex-wrap gap-1.5 mt-2 max-h-36 overflow-y-auto pr-1 custom-scrollbar">
      {options.map((opt) => {
        const active = isCommaChipActive(field, opt);
        return (
          <button
            key={opt}
            type="button"
            onClick={() => toggleCommaChip(field, opt)}
            className={`px-2 py-1 rounded-md text-[10px] font-semibold border transition-all text-left ${
              active
                ? accent === 'indigo'
                  ? 'bg-indigo-600 border-indigo-400 text-white shadow'
                  : 'bg-fuchsia-600 border-fuchsia-400 text-white shadow shadow-fuchsia-600/20'
                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );

  const renderSingleChips = (field: keyof CostumeFormState, options: string[]) => (
    <div className="flex flex-wrap gap-1.5 mt-2 max-h-36 overflow-y-auto pr-1 custom-scrollbar">
      {options.map((opt) => {
        const active = state[field] === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => setSingleField(field, opt)}
            className={`px-2 py-1 rounded-md text-[10px] font-semibold border transition-all text-left ${
              active
                ? 'bg-fuchsia-600 border-fuchsia-400 text-white shadow shadow-fuchsia-600/20'
                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );

  const labelCls = 'text-[10px] font-black uppercase text-fuchsia-400 tracking-widest flex items-center gap-2';
  const inputCls =
    'w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-fuchsia-500 outline-none transition-all shadow-inner';

  return (
    <div className="flex-1 h-full overflow-y-auto bg-slate-950 p-6 md:p-8 custom-scrollbar">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1.5 flex items-center gap-3">
              <Shirt className="text-fuchsia-400" size={28} />
              Costumes Generator
            </h1>
            <p className="text-slate-400 text-sm">
              Build headless 3-column full-length film costume reference sheets powered by Persona genres, roles, outfits, props, and traits.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleRandomize}
              className="px-4 py-2.5 bg-slate-900 border border-slate-800 text-fuchsia-400 hover:text-white hover:border-fuchsia-500/50 rounded-xl transition-all shadow-xl active:scale-95 flex items-center gap-2 text-xs font-bold whitespace-nowrap"
              title="Randomize costume from Persona roles & wardrobe blocks"
            >
              <Dices size={17} />
              Randomize
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-3.5 py-2.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-600 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-bold whitespace-nowrap"
              title="Reset all blocks"
            >
              <RotateCcw size={15} />
              Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Builder Blocks */}
          <div className="lg:col-span-6 space-y-5">
            {/* Block 1: Body & Reference Anchor */}
            <section className="bg-slate-900/40 border border-fuchsia-500/20 rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className={labelCls}>
                  <User size={14} /> 1. Body &amp; @Image Reference
                </h2>
                <div className="flex items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-lg">
                  {(['woman', 'man'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setState((prev) => ({ ...prev, gender: g }))}
                      aria-pressed={state.gender === g}
                      className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-colors ${
                        state.gender === g
                          ? 'bg-fuchsia-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {g === 'woman' ? "Woman's" : "Man's"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="costume-ref" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Reference Tag
                  </label>
                  <input
                    id="costume-ref"
                    type="text"
                    value={state.refTag}
                    onChange={(e) => setState((prev) => ({ ...prev, refTag: e.target.value }))}
                    placeholder="@image1"
                    className={`${inputCls} font-mono`}
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="costume-bg" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Background
                  </label>
                  <input
                    id="costume-bg"
                    type="text"
                    value={state.background}
                    onChange={(e) => setState((prev) => ({ ...prev, background: e.target.value }))}
                    className={inputCls}
                  />
                </div>
              </div>
              {renderSingleChips('background', COSTUME_BACKGROUNDS)}

              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <label htmlFor="costume-body" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Height &amp; Build (from Persona Traits)
                </label>
                <input
                  id="costume-body"
                  type="text"
                  value={state.heightAndBuild}
                  onChange={(e) => setState((prev) => ({ ...prev, heightAndBuild: e.target.value }))}
                  placeholder="e.g. tall stature, lean build"
                  className={inputCls}
                />
                {renderCommaChips('heightAndBuild', [...COSTUME_HEIGHT_OPTIONS, ...COSTUME_BUILD_OPTIONS])}
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <label htmlFor="costume-skin" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Hand Skin Tone (matches {state.refTag || '@image1'})
                </label>
                <input
                  id="costume-skin"
                  type="text"
                  value={state.skinTone}
                  onChange={(e) => setState((prev) => ({ ...prev, skinTone: e.target.value }))}
                  placeholder="e.g. olive skin"
                  className={inputCls}
                />
                {renderSingleChips('skinTone', COSTUME_SKIN_TONES)}
              </div>
            </section>

            {/* Block 2: Persona Genre, Role & Style */}
            <section className="bg-slate-900/40 border border-fuchsia-500/20 rounded-2xl p-5 space-y-4 shadow-xl">
              <h2 className={labelCls}>
                <Briefcase size={14} /> 2. Role, Style &amp; Persona Wardrobe Sync
              </h2>

              <div className="space-y-2">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Genre (20 Persona Genres)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {DEFAULT_GENRES.map((genre) => {
                    const active = state.genre === genre.text;
                    return (
                      <button
                        key={genre.text}
                        type="button"
                        onClick={() => handleSelectGenre(genre.text)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all ${
                          active
                            ? 'bg-indigo-600 border-indigo-400 text-white shadow shadow-indigo-500/20'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                        }`}
                      >
                        {genre.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {dynamicRoles.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-800/80">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Role ({state.genre})
                  </span>
                  <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto pr-1 custom-scrollbar">
                    {dynamicRoles.map((roleName) => {
                      const active = state.role === roleName;
                      return (
                        <button
                          key={roleName}
                          type="button"
                          onClick={() => handleSelectRole(roleName)}
                          className={`px-2 py-1 rounded-md text-[10px] font-semibold border transition-all ${
                            active
                              ? 'bg-indigo-600 border-indigo-400 text-white shadow'
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                          }`}
                        >
                          {roleName}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <label htmlFor="costume-look" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Outfit Look / Style Description
                </label>
                <input
                  id="costume-look"
                  type="text"
                  value={state.outfitLook}
                  onChange={(e) => setState((prev) => ({ ...prev, outfitLook: e.target.value }))}
                  placeholder="e.g. weathered practical expedition wardrobe"
                  className={inputCls}
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="costume-hair-colors" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Hair-Matched Colors ({state.refTag || '@image1'})
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setState((prev) => ({ ...prev, matchHairColors: !prev.matchHairColors }))
                    }
                    aria-pressed={state.matchHairColors}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold border transition-colors ${
                      state.matchHairColors
                        ? 'bg-fuchsia-600/20 border-fuchsia-500/50 text-fuchsia-300'
                        : 'bg-slate-950 border-slate-800 text-slate-500'
                    }`}
                  >
                    {state.matchHairColors ? 'Included' : 'Omitted'}
                  </button>
                </div>
                {state.matchHairColors && (
                  <input
                    id="costume-hair-colors"
                    type="text"
                    value={state.hairColors}
                    onChange={(e) => setState((prev) => ({ ...prev, hairColors: e.target.value }))}
                    placeholder="e.g. deep auburn, obsidian black, ash brown"
                    className={inputCls}
                  />
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="costume-material" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Material Feel
                </label>
                <input
                  id="costume-material"
                  type="text"
                  value={state.materialFeel}
                  onChange={(e) => setState((prev) => ({ ...prev, materialFeel: e.target.value }))}
                  placeholder="matte and rugged"
                  className={inputCls}
                />
                {renderSingleChips('materialFeel', COSTUME_MATERIAL_FEELS)}
              </div>
            </section>

            {/* Block 3: Garments & Layers */}
            <section className="bg-slate-900/40 border border-fuchsia-500/20 rounded-2xl p-5 space-y-5 shadow-xl">
              <h2 className={labelCls}>
                <Layers size={14} /> 3. Garments, Collar, Layers &amp; Waist
              </h2>

              {/* Main Garment */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="costume-main" className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    [MAIN GARMENT]
                  </label>
                  <select
                    aria-label="Main garment label"
                    value={state.mainGarmentLabel}
                    onChange={(e) => setState((prev) => ({ ...prev, mainGarmentLabel: e.target.value }))}
                    className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-[11px] text-slate-200 focus:border-fuchsia-500 outline-none"
                  >
                    {COSTUME_MAIN_GARMENT_LABELS.map((lbl) => (
                      <option key={lbl} value={lbl}>
                        {lbl}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  id="costume-main"
                  rows={2}
                  value={state.mainGarmentDetails}
                  onChange={(e) => setState((prev) => ({ ...prev, mainGarmentDetails: e.target.value }))}
                  placeholder="cut, fabric, colours, details..."
                  className={`${inputCls} resize-none`}
                />
                {personaOutfits.length > 0 && (
                  <div className="space-y-1">
                    <span className="text-[10px] font-semibold text-indigo-300">
                      Persona outfits for {state.role}:
                    </span>
                    {renderCommaChips('mainGarmentDetails', personaOutfits, 'indigo')}
                  </div>
                )}
                {renderCommaChips('mainGarmentDetails', COSTUME_MAIN_GARMENT_CHIPS)}
              </div>

              {/* Collar */}
              <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                <label htmlFor="costume-collar" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Collar <span className="text-slate-600 normal-case">(auto-adds empty dark opening clause)</span>
                </label>
                <input
                  id="costume-collar"
                  type="text"
                  value={state.collar}
                  onChange={(e) => setState((prev) => ({ ...prev, collar: e.target.value }))}
                  placeholder="e.g. high structured stand collar with matte metal snap tabs"
                  className={inputCls}
                />
                {renderSingleChips('collar', COSTUME_COLLAR_CHIPS)}
              </div>

              {/* Armour / Layers */}
              <div className="space-y-2 pt-3 border-t border-slate-800/80">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="costume-armour" className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Shield size={12} className="text-fuchsia-400" /> [ARMOUR / LAYERS]
                  </label>
                  <select
                    aria-label="Armour or layers label"
                    value={state.armourLabel}
                    onChange={(e) => setState((prev) => ({ ...prev, armourLabel: e.target.value }))}
                    className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-[11px] text-slate-200 focus:border-fuchsia-500 outline-none"
                  >
                    {COSTUME_ARMOUR_LABELS.map((lbl) => (
                      <option key={lbl} value={lbl}>
                        {lbl}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  id="costume-armour"
                  type="text"
                  value={state.armourDetails}
                  onChange={(e) => setState((prev) => ({ ...prev, armourDetails: e.target.value }))}
                  placeholder="pauldrons, harness, vest, bracers..."
                  className={inputCls}
                />
                {renderCommaChips('armourDetails', COSTUME_ARMOUR_CHIPS)}
              </div>

              {/* Waist */}
              <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                <label htmlFor="costume-waist" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Waist (Belt, Sash, Pouches)
                </label>
                <input
                  id="costume-waist"
                  type="text"
                  value={state.waist}
                  onChange={(e) => setState((prev) => ({ ...prev, waist: e.target.value }))}
                  placeholder="belt, buckle, sash, pouches, side placement..."
                  className={inputCls}
                />
                {renderCommaChips('waist', COSTUME_WAIST_CHIPS)}
              </div>

              {/* Cape / Coat / Extra Layer */}
              <div className="space-y-2 pt-3 border-t border-slate-800/80">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="costume-extra" className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    [CAPE / COAT / EXTRA LAYER]
                  </label>
                  <select
                    aria-label="Extra layer label"
                    value={state.extraLayerLabel}
                    onChange={(e) => setState((prev) => ({ ...prev, extraLayerLabel: e.target.value }))}
                    className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-[11px] text-slate-200 focus:border-fuchsia-500 outline-none"
                  >
                    {COSTUME_EXTRA_LAYER_LABELS.map((lbl) => (
                      <option key={lbl} value={lbl}>
                        {lbl}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  id="costume-extra"
                  type="text"
                  value={state.extraLayerDetails}
                  onChange={(e) => setState((prev) => ({ ...prev, extraLayerDetails: e.target.value }))}
                  placeholder="details, length, clasp, which side..."
                  className={inputCls}
                />
                {renderSingleChips('extraLayerDetails', COSTUME_EXTRA_LAYER_CHIPS)}
              </div>
            </section>

            {/* Block 4: Footwear, Gloves, Props, Colors & Wear */}
            <section className="bg-slate-900/40 border border-fuchsia-500/20 rounded-2xl p-5 space-y-5 shadow-xl">
              <h2 className={labelCls}>
                <Footprints size={14} /> 4. Footwear, Gloves, Prop, Palette &amp; Wear
              </h2>

              <div className="space-y-1.5">
                <label htmlFor="costume-footwear" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Footwear
                </label>
                <input
                  id="costume-footwear"
                  type="text"
                  value={state.footwear}
                  onChange={(e) => setState((prev) => ({ ...prev, footwear: e.target.value }))}
                  placeholder="boots, soles, scuffing..."
                  className={inputCls}
                />
                {renderSingleChips('footwear', COSTUME_FOOTWEAR_CHIPS)}
              </div>

              <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                <label htmlFor="costume-gloves" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Gloves
                </label>
                <input
                  id="costume-gloves"
                  type="text"
                  value={state.gloves}
                  onChange={(e) => setState((prev) => ({ ...prev, gloves: e.target.value }))}
                  placeholder="No gloves — bare hands fully visible."
                  className={inputCls}
                />
                {renderSingleChips('gloves', COSTUME_GLOVES_CHIPS)}
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-800/80">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="costume-prop" className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Wrench size={12} className="text-fuchsia-400" /> [WEAPON OR PROP]
                  </label>
                  <select
                    aria-label="Weapon or prop label"
                    value={state.propLabel}
                    onChange={(e) => setState((prev) => ({ ...prev, propLabel: e.target.value }))}
                    className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-[11px] text-slate-200 focus:border-fuchsia-500 outline-none"
                  >
                    {COSTUME_PROP_LABELS.map((lbl) => (
                      <option key={lbl} value={lbl}>
                        {lbl}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  id="costume-prop"
                  type="text"
                  value={state.propDetails}
                  onChange={(e) => setState((prev) => ({ ...prev, propDetails: e.target.value }))}
                  placeholder="where it is worn, which shoulder or hip..."
                  className={inputCls}
                />
                {personaProps.length > 0 && (
                  <div className="space-y-1">
                    <span className="text-[10px] font-semibold text-indigo-300">
                      Persona props for {state.role}:
                    </span>
                    {renderCommaChips('propDetails', personaProps, 'indigo')}
                  </div>
                )}
                {renderCommaChips('propDetails', COSTUME_PROP_CHIPS)}
              </div>

              <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                <label htmlFor="costume-colors" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Palette size={12} className="text-fuchsia-400" /> Colors (3–4 Colours Only)
                </label>
                <input
                  id="costume-colors"
                  type="text"
                  value={state.colors}
                  onChange={(e) => setState((prev) => ({ ...prev, colors: e.target.value }))}
                  placeholder="e.g. charcoal, slate grey, dark brown"
                  className={inputCls}
                />
                {renderSingleChips('colors', COSTUME_COLOR_PALETTES)}
              </div>

              <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                <label htmlFor="costume-wear" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Sparkles size={12} className="text-fuchsia-400" /> Wear &amp; Texture Everywhere
                </label>
                <textarea
                  id="costume-wear"
                  rows={2}
                  value={state.wearAndTexture}
                  onChange={(e) => setState((prev) => ({ ...prev, wearAndTexture: e.target.value }))}
                  placeholder="dust, scuffs, creases, frayed stitching..."
                  className={`${inputCls} resize-none`}
                />
                {renderCommaChips('wearAndTexture', COSTUME_WEAR_CHIPS)}
              </div>
            </section>

            {/* Block 5: 3-Column Panel Visibility */}
            <section className="bg-slate-900/40 border border-fuchsia-500/20 rounded-2xl p-5 space-y-5 shadow-xl">
              <h2 className={labelCls}>
                <Camera size={14} /> 5. Three-Column Panel Visibility
              </h2>

              <div className="space-y-1.5">
                <label htmlFor="costume-front" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Left, FRONT — Visible From Front
                </label>
                <input
                  id="costume-front"
                  type="text"
                  value={state.frontPanel}
                  onChange={(e) => setState((prev) => ({ ...prev, frontPanel: e.target.value }))}
                  placeholder="what must be visible from the front..."
                  className={inputCls}
                />
                {renderCommaChips('frontPanel', COSTUME_FRONT_PANEL_CHIPS)}
              </div>

              <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                <label htmlFor="costume-side" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Center, SIDE (LEFT side toward camera)
                </label>
                <input
                  id="costume-side"
                  type="text"
                  value={state.sidePanel}
                  onChange={(e) => setState((prev) => ({ ...prev, sidePanel: e.target.value }))}
                  placeholder="what must be visible from the left side..."
                  className={inputCls}
                />
                {renderCommaChips('sidePanel', COSTUME_SIDE_PANEL_CHIPS)}
              </div>

              <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                <label htmlFor="costume-back" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Right, BACK — Visible From Behind
                </label>
                <input
                  id="costume-back"
                  type="text"
                  value={state.backPanel}
                  onChange={(e) => setState((prev) => ({ ...prev, backPanel: e.target.value }))}
                  placeholder="what must be visible from behind..."
                  className={inputCls}
                />
                {renderCommaChips('backPanel', COSTUME_BACK_PANEL_CHIPS)}
              </div>
            </section>
          </div>

          {/* Right Sticky Template Preview */}
          <div className="lg:col-span-6 lg:sticky lg:top-6">
            <div className="rounded-3xl border border-fuchsia-500/30 bg-slate-900 flex flex-col overflow-hidden shadow-2xl h-[780px]">
              <div className="p-4 md:p-5 border-b border-slate-800 flex flex-wrap justify-between items-center gap-3 bg-slate-900/70 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-fuchsia-400 flex items-center gap-2">
                    <List size={14} />
                    3-Column Costume Sheet Prompt
                  </span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded border tabular-nums ${
                      unfilledCount === 0
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                        : 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                    }`}
                  >
                    {unfilledCount === 0 ? 'All blocks filled' : `${unfilledCount} open slot${unfilledCount === 1 ? '' : 's'}`}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                      isCopied
                        ? 'bg-emerald-600 text-white shadow-lg'
                        : 'bg-slate-800 text-slate-200 hover:text-white border border-slate-700'
                    }`}
                  >
                    {isCopied ? <Check size={13} /> : <Copy size={13} />}
                    {isCopied ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={hasSaved}
                    className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                      hasSaved
                        ? 'bg-fuchsia-600/20 text-fuchsia-300 border border-fuchsia-500/30'
                        : 'bg-fuchsia-600 text-white hover:bg-fuchsia-500 shadow-lg shadow-fuchsia-600/20'
                    }`}
                  >
                    {hasSaved ? <Check size={13} /> : <Save size={13} />}
                    {hasSaved ? 'Saved' : 'Save Block'}
                  </button>
                  {onOpenInEditor && (
                    <button
                      type="button"
                      onClick={() => onOpenInEditor(formatPromptForCopy(result))}
                      className="px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-1.5 transition-colors"
                    >
                      <ArrowUpRight size={13} />
                      Editor
                    </button>
                  )}
                </div>
              </div>

              <div className="flex-1 p-6 overflow-y-auto custom-scrollbar bg-slate-950">
                <pre className="font-mono text-xs text-fuchsia-100/90 leading-relaxed whitespace-pre-wrap break-words selection:bg-fuchsia-500/30">
                  {result}
                </pre>
              </div>

              <div className="p-3.5 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between gap-2 text-[10px] text-slate-500 font-mono tabular-nums">
                <span>Headless 3-Column Full-Length Template · 16:9 / 3:2 Recommended</span>
                <span>{result.length} chars</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
