import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  ScanFace,
  Save,
  RotateCcw,
  Dices,
  Copy,
  Check,
  User,
  Eye,
  Scissors,
  Sparkles,
  Camera,
  List,
  ArrowUpRight,
} from 'lucide-react';
import { type BlockFormData } from '../types';
import { cleanSpaces, formatPromptForCopy, safeCopyToClipboard } from '../services/textUtils';
import {
  type CharacterSheetState,
  type CharacterSheetAgePrefix,
  CHAR_SHEET_ORIGINS,
  CHAR_SHEET_SKIN_TONES,
  CHAR_SHEET_FACE_SHAPES,
  CHAR_SHEET_EYE_COLORS,
  CHAR_SHEET_EYE_SHAPE_CHIPS,
  CHAR_SHEET_EYEBROW_CHIPS,
  CHAR_SHEET_NOSE_CHIPS,
  CHAR_SHEET_LIP_CHIPS,
  CHAR_SHEET_EXPRESSION_CHIPS,
  CHAR_SHEET_HAIR_TEXTURES,
  CHAR_SHEET_HAIR_LENGTHS,
  CHAR_SHEET_HAIR_COLORS,
  CHAR_SHEET_HAIRSTYLE_CHIPS,
  CHAR_SHEET_TATTOO_STYLES,
  CHAR_SHEET_TATTOO_DETAILS_CHIPS,
  CHAR_SHEET_BACKGROUNDS,
  CHAR_SHEET_FRONT_PANEL_CHIPS,
  CHAR_SHEET_SIDE_PANEL_CHIPS,
  CHAR_SHEET_BACK_PANEL_CHIPS,
  DEFAULT_AGES,
  createDefaultCharacterSheetState,
  buildCharacterSheetPrompt,
} from '../data/characterSheetData';

interface CharacterSheetGeneratorProps {
  onSaveBlock: (data: BlockFormData) => void;
  onPromptChange?: (prompt: string) => void;
  onOpenInEditor?: (prompt: string) => void;
}

const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const AGE_PREFIX_OPTIONS: Array<{ id: CharacterSheetAgePrefix; label: string }> = [
  { id: 'young', label: 'Young' },
  { id: 'adult', label: 'Adult' },
  { id: 'middle-aged', label: 'Mid-Age' },
  { id: 'older', label: 'Older' },
];

export const CharacterSheetGenerator: React.FC<CharacterSheetGeneratorProps> = ({
  onSaveBlock,
  onPromptChange,
  onOpenInEditor,
}) => {
  const [state, setState] = useState<CharacterSheetState>(() => createDefaultCharacterSheetState());
  const [hasSaved, setHasSaved] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const result = useMemo(() => buildCharacterSheetPrompt(state), [state]);

  const unfilledCount = useMemo(() => {
    const matches = result.match(/\[[A-Z0-9 /,'\-]+\]/g);
    return matches ? matches.length : 0;
  }, [result]);

  const hasUserSelection = useMemo(() => {
    return Boolean(
      cleanSpaces(state.age) ||
        cleanSpaces(state.origin) ||
        cleanSpaces(state.skinTone) ||
        cleanSpaces(state.faceShape) ||
        cleanSpaces(state.eyes) ||
        cleanSpaces(state.eyebrows) ||
        cleanSpaces(state.nose) ||
        cleanSpaces(state.lips) ||
        cleanSpaces(state.hair) ||
        cleanSpaces(state.tattooDetails) ||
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

  const toggleCommaChip = (field: keyof CharacterSheetState, value: string) => {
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

  const isCommaChipActive = (field: keyof CharacterSheetState, value: string): boolean => {
    const current = String(state[field] || '');
    if (!current) return false;
    const escaped = escapeRegExp(value.trim());
    return new RegExp(`(^|,\\s*)${escaped}(,\\s*|$)`, 'i').test(current);
  };

  const setSingleField = (field: keyof CharacterSheetState, value: string) => {
    setState((prev) => ({
      ...prev,
      [field]: prev[field] === value ? '' : value,
    }));
  };

  const handleRandomize = () => {
    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    const ageNum = Number(pick(DEFAULT_AGES));
    const agePrefix: CharacterSheetAgePrefix =
      ageNum < 32 ? 'young' : ageNum < 44 ? 'adult' : ageNum < 50 ? 'middle-aged' : 'older';

    setState({
      gender: Math.random() > 0.5 ? 'woman' : 'man',
      agePrefix,
      age: String(ageNum),
      origin: pick(CHAR_SHEET_ORIGINS),
      background: CHAR_SHEET_BACKGROUNDS[0],
      skinTone: pick(CHAR_SHEET_SKIN_TONES),
      faceShape: pick(CHAR_SHEET_FACE_SHAPES),
      eyes: pick(CHAR_SHEET_EYE_SHAPE_CHIPS),
      eyebrows: pick(CHAR_SHEET_EYEBROW_CHIPS),
      nose: pick(CHAR_SHEET_NOSE_CHIPS),
      lips: pick(CHAR_SHEET_LIP_CHIPS),
      expression: pick(CHAR_SHEET_EXPRESSION_CHIPS),
      hair: pick(CHAR_SHEET_HAIRSTYLE_CHIPS),
      hasTattoos: true,
      tattooStyle: pick(CHAR_SHEET_TATTOO_STYLES),
      tattooDetails: pick(CHAR_SHEET_TATTOO_DETAILS_CHIPS),
      frontPanel: pick(CHAR_SHEET_FRONT_PANEL_CHIPS),
      sidePanel: pick(CHAR_SHEET_SIDE_PANEL_CHIPS),
      backPanel: pick(CHAR_SHEET_BACK_PANEL_CHIPS),
    });
  };

  const handleReset = () => {
    setState(createDefaultCharacterSheetState());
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
    const who = [state.age ? `${state.age}yo` : '', state.origin, state.gender].filter(Boolean).join(' ');
    onSaveBlock({
      title: `Character Sheet: ${who || '3-Column Turnaround'}`,
      content: result,
      tag: 'Characters',
      subTag: '3-Column Sheet',
    });
    setHasSaved(true);
  };

  const renderCommaChips = (
    field: keyof CharacterSheetState,
    options: string[],
    accent: 'teal' | 'indigo' = 'teal'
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
                  : 'bg-teal-600 border-teal-400 text-white shadow shadow-teal-600/20'
                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );

  const renderSingleChips = (field: keyof CharacterSheetState, options: string[]) => (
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
                ? 'bg-teal-600 border-teal-400 text-white shadow shadow-teal-600/20'
                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );

  const labelCls = 'text-[10px] font-black uppercase text-teal-400 tracking-widest flex items-center gap-2';
  const inputCls =
    'w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-teal-500 outline-none transition-all shadow-inner';

  return (
    <div className="flex-1 h-full overflow-y-auto bg-slate-950 p-6 md:p-8 custom-scrollbar">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1.5 flex items-center gap-3">
              <ScanFace className="text-teal-400" size={28} />
              Character Sheet Generator
            </h1>
            <p className="text-slate-400 text-sm">
              Build 3-column collarbone-up character reference sheets (front, left profile, back) powered by Persona traits.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleRandomize}
              className="px-4 py-2.5 bg-slate-900 border border-slate-800 text-teal-400 hover:text-white hover:border-teal-500/50 rounded-xl transition-all shadow-xl active:scale-95 flex items-center gap-2 text-xs font-bold whitespace-nowrap"
              title="Randomize character from Persona traits"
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
            {/* Block 1: Subject, Age, Origin & Skin */}
            <section className="bg-slate-900/40 border border-teal-500/20 rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className={labelCls}>
                  <User size={14} /> 1. Subject, Age, Origin &amp; Skin
                </h2>
                <div className="flex items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-lg">
                  {(['woman', 'man'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setState((prev) => ({ ...prev, gender: g }))}
                      aria-pressed={state.gender === g}
                      className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-colors ${
                        state.gender === g ? 'bg-teal-600 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {g === 'woman' ? 'Woman' : 'Man'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-8 space-y-1.5">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Opening Label
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {AGE_PREFIX_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setState((prev) => ({ ...prev, agePrefix: opt.id }))}
                        aria-pressed={state.agePrefix === opt.id}
                        className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-bold transition-colors ${
                          state.agePrefix === opt.id
                            ? 'bg-teal-600 border-teal-400 text-white'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {opt.label} {state.gender === 'woman' ? 'Woman' : 'Man'}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="sm:col-span-4 space-y-1.5">
                  <label htmlFor="csheet-age" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Exact Age
                  </label>
                  <input
                    id="csheet-age"
                    type="text"
                    value={state.age}
                    onChange={(e) => setState((prev) => ({ ...prev, age: e.target.value }))}
                    placeholder="e.g. 28"
                    className={`${inputCls} font-mono`}
                  />
                </div>
              </div>
              {renderSingleChips('age', DEFAULT_AGES)}

              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <label htmlFor="csheet-origin" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Origin (from Persona Backgrounds)
                </label>
                <input
                  id="csheet-origin"
                  type="text"
                  value={state.origin}
                  onChange={(e) => setState((prev) => ({ ...prev, origin: e.target.value }))}
                  placeholder="e.g. Mediterranean"
                  className={inputCls}
                />
                {renderSingleChips('origin', CHAR_SHEET_ORIGINS)}
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <label htmlFor="csheet-skin" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Skin Tone (from Persona Traits)
                </label>
                <input
                  id="csheet-skin"
                  type="text"
                  value={state.skinTone}
                  onChange={(e) => setState((prev) => ({ ...prev, skinTone: e.target.value }))}
                  placeholder="e.g. olive skin"
                  className={inputCls}
                />
                {renderSingleChips('skinTone', CHAR_SHEET_SKIN_TONES)}
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <label htmlFor="csheet-bg" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Background
                </label>
                <input
                  id="csheet-bg"
                  type="text"
                  value={state.background}
                  onChange={(e) => setState((prev) => ({ ...prev, background: e.target.value }))}
                  className={inputCls}
                />
                {renderSingleChips('background', CHAR_SHEET_BACKGROUNDS)}
              </div>
            </section>

            {/* Block 2: Facial Features & Expression */}
            <section className="bg-slate-900/40 border border-teal-500/20 rounded-2xl p-5 space-y-4 shadow-xl">
              <h2 className={labelCls}>
                <Eye size={14} /> 2. Face Shape, Features &amp; Expression
              </h2>

              <div className="space-y-1.5">
                <label htmlFor="csheet-face-shape" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Face Shape (from Persona)
                </label>
                <input
                  id="csheet-face-shape"
                  type="text"
                  value={state.faceShape}
                  onChange={(e) => setState((prev) => ({ ...prev, faceShape: e.target.value }))}
                  placeholder="e.g. oval face"
                  className={inputCls}
                />
                {renderSingleChips('faceShape', CHAR_SHEET_FACE_SHAPES)}
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <label htmlFor="csheet-eyes" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Eyes (Shape + Persona Eye Colors)
                </label>
                <input
                  id="csheet-eyes"
                  type="text"
                  value={state.eyes}
                  onChange={(e) => setState((prev) => ({ ...prev, eyes: e.target.value }))}
                  placeholder="e.g. almond-shaped dark brown eyes with fine dark lashes"
                  className={inputCls}
                />
                {renderCommaChips('eyes', CHAR_SHEET_EYE_COLORS, 'indigo')}
                {renderSingleChips('eyes', CHAR_SHEET_EYE_SHAPE_CHIPS)}
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <label htmlFor="csheet-brows" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Eyebrows
                </label>
                <input
                  id="csheet-brows"
                  type="text"
                  value={state.eyebrows}
                  onChange={(e) => setState((prev) => ({ ...prev, eyebrows: e.target.value }))}
                  placeholder="e.g. natural full dark eyebrows with a soft arch"
                  className={inputCls}
                />
                {renderSingleChips('eyebrows', CHAR_SHEET_EYEBROW_CHIPS)}
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <label htmlFor="csheet-nose" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Nose
                </label>
                <input
                  id="csheet-nose"
                  type="text"
                  value={state.nose}
                  onChange={(e) => setState((prev) => ({ ...prev, nose: e.target.value }))}
                  placeholder="e.g. a straight narrow nose with a subtle tip"
                  className={inputCls}
                />
                {renderSingleChips('nose', CHAR_SHEET_NOSE_CHIPS)}
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <label htmlFor="csheet-lips" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Lips
                </label>
                <input
                  id="csheet-lips"
                  type="text"
                  value={state.lips}
                  onChange={(e) => setState((prev) => ({ ...prev, lips: e.target.value }))}
                  placeholder="e.g. naturally full balanced lips with a clear Cupid's bow"
                  className={inputCls}
                />
                {renderSingleChips('lips', CHAR_SHEET_LIP_CHIPS)}
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <label htmlFor="csheet-expression" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Expression
                </label>
                <input
                  id="csheet-expression"
                  type="text"
                  value={state.expression}
                  onChange={(e) => setState((prev) => ({ ...prev, expression: e.target.value }))}
                  className={inputCls}
                />
                {renderSingleChips('expression', CHAR_SHEET_EXPRESSION_CHIPS)}
              </div>
            </section>

            {/* Block 3: Hair & Tattoos */}
            <section className="bg-slate-900/40 border border-teal-500/20 rounded-2xl p-5 space-y-5 shadow-xl">
              <h2 className={labelCls}>
                <Scissors size={14} /> 3. Hair &amp; Tattoos
              </h2>

              <div className="space-y-2">
                <label htmlFor="csheet-hair" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Hairstyle, Colours &amp; Accessories
                </label>
                <textarea
                  id="csheet-hair"
                  rows={3}
                  value={state.hair}
                  onChange={(e) => setState((prev) => ({ ...prev, hair: e.target.value }))}
                  placeholder="detailed hairstyle, colours, part, tie/clips/braids..."
                  className={`${inputCls} resize-none`}
                />
                <div className="space-y-1">
                  <span className="text-[10px] font-semibold text-indigo-300">
                    Persona hair traits (combine):
                  </span>
                  {renderCommaChips(
                    'hair',
                    [...CHAR_SHEET_HAIR_COLORS, ...CHAR_SHEET_HAIR_TEXTURES, ...CHAR_SHEET_HAIR_LENGTHS],
                    'indigo'
                  )}
                </div>
                {renderSingleChips('hair', CHAR_SHEET_HAIRSTYLE_CHIPS)}
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-800/80">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Sparkles size={12} className="text-teal-400" /> Tattoos
                  </span>
                  <button
                    type="button"
                    onClick={() => setState((prev) => ({ ...prev, hasTattoos: !prev.hasTattoos }))}
                    aria-pressed={state.hasTattoos}
                    className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold transition-colors ${
                      state.hasTattoos
                        ? 'bg-teal-600/20 border-teal-500/50 text-teal-300'
                        : 'bg-slate-950 border-slate-800 text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    {state.hasTattoos ? 'Tattoos Included' : 'No Tattoos'}
                  </button>
                </div>

                {state.hasTattoos && (
                  <>
                    <div className="space-y-1.5">
                      <label htmlFor="csheet-tat-style" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Tattoo Style
                      </label>
                      <input
                        id="csheet-tat-style"
                        type="text"
                        value={state.tattooStyle}
                        onChange={(e) => setState((prev) => ({ ...prev, tattooStyle: e.target.value }))}
                        placeholder="e.g. fine-line black ink"
                        className={inputCls}
                      />
                      {renderSingleChips('tattooStyle', CHAR_SHEET_TATTOO_STYLES)}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="csheet-tat-details" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Each Tattoo &amp; Placement (Left / Right)
                      </label>
                      <textarea
                        id="csheet-tat-details"
                        rows={2}
                        value={state.tattooDetails}
                        onChange={(e) => setState((prev) => ({ ...prev, tattooDetails: e.target.value }))}
                        placeholder="each tattoo and exact side (LEFT or RIGHT)..."
                        className={`${inputCls} resize-none`}
                      />
                      {renderCommaChips('tattooDetails', CHAR_SHEET_TATTOO_DETAILS_CHIPS)}
                    </div>
                  </>
                )}
              </div>
            </section>

            {/* Block 4: 3-Column Panel Visibility */}
            <section className="bg-slate-900/40 border border-teal-500/20 rounded-2xl p-5 space-y-5 shadow-xl">
              <h2 className={labelCls}>
                <Camera size={14} /> 4. Three-Column Panel Visibility
              </h2>

              <div className="space-y-1.5">
                <label htmlFor="csheet-front" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Left, FRONT — Visible From Front
                </label>
                <input
                  id="csheet-front"
                  type="text"
                  value={state.frontPanel}
                  onChange={(e) => setState((prev) => ({ ...prev, frontPanel: e.target.value }))}
                  placeholder="what must be visible from the front..."
                  className={inputCls}
                />
                {renderCommaChips('frontPanel', CHAR_SHEET_FRONT_PANEL_CHIPS)}
              </div>

              <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                <label htmlFor="csheet-side" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Center, SIDE (LEFT side of face toward camera)
                </label>
                <input
                  id="csheet-side"
                  type="text"
                  value={state.sidePanel}
                  onChange={(e) => setState((prev) => ({ ...prev, sidePanel: e.target.value }))}
                  placeholder="what must be visible from the left profile..."
                  className={inputCls}
                />
                {renderCommaChips('sidePanel', CHAR_SHEET_SIDE_PANEL_CHIPS)}
              </div>

              <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                <label htmlFor="csheet-back" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Right, BACK — Visible From Behind
                </label>
                <input
                  id="csheet-back"
                  type="text"
                  value={state.backPanel}
                  onChange={(e) => setState((prev) => ({ ...prev, backPanel: e.target.value }))}
                  placeholder="what must be visible from behind..."
                  className={inputCls}
                />
                {renderCommaChips('backPanel', CHAR_SHEET_BACK_PANEL_CHIPS)}
              </div>
            </section>
          </div>

          {/* Right Sticky Output Preview */}
          <div className="lg:col-span-6 lg:sticky lg:top-6">
            <div className="rounded-3xl border border-teal-500/30 bg-slate-900 flex flex-col overflow-hidden shadow-2xl h-[780px]">
              <div className="p-4 md:p-5 border-b border-slate-800 flex flex-wrap justify-between items-center gap-3 bg-slate-900/70 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-teal-400 flex items-center gap-2">
                    <List size={14} />
                    3-Column Character Sheet Prompt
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
                        ? 'bg-teal-600/20 text-teal-300 border border-teal-500/30'
                        : 'bg-teal-600 text-white hover:bg-teal-500 shadow-lg shadow-teal-600/20'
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
                <pre className="font-mono text-xs text-teal-100/90 leading-relaxed whitespace-pre-wrap break-words selection:bg-teal-500/30">
                  {result}
                </pre>
              </div>

              <div className="p-3.5 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between gap-2 text-[10px] text-slate-500 font-mono tabular-nums">
                <span>Collarbone-Up 3-Column Sheet · 16:9 / 3:2 Recommended</span>
                <span>{result.length} chars</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
