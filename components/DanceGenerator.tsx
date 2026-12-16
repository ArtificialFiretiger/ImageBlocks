
import React, { useState, useMemo } from 'react';
import { Sparkles, Save, RotateCcw, Laugh, Music, Camera, Eye, Zap, Layers, Loader2, Check, Send, Box, Dices, Copy, List, Sun, Ghost, Rocket } from 'lucide-react';
import { BlockFormData } from '../types';
import { cleanSpaces, safeCopyToClipboard } from '../services/textUtils';

interface DanceGeneratorProps {
  onSaveBlock: (data: BlockFormData) => void;
}

const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const SUGGESTIONS = {
  performers: [
    // Memes & Characters
    'Shrek in a sparkling gold tutu', 'A very distracted boyfriend', 'Grumpy Cat with a tiny disco ball',
    'Success Kid holding a giant lollipop', 'Doge (Shiba Inu) wearing deal-with-it shades', 'Pepe the Frog in a business suit',
    'The "Hide the Pain Harold" old man', 'A confused John Travolta in a grocery store', 'Gigachad with a rainbow wig',
    'Spider-Man pointing at himself', 'The crying Jordan face on a professional athlete', 'Rick Astley in a futuristic neon trench coat',
    'A sophisticated Winnie the Pooh in a tuxedo', 'Evil Kermit the Frog', 'Disaster Girl in front of a giant cake',
    // Animals
    'A fat orange tabby cat', 'A group of sophisticated capybaras', 'A T-Rex with tiny pom-poms',
    'A majestic penguin in a speedo', 'A confused alpaca with a monocle', 'A baby goat in pajamas',
    'A giant panda trying to breakdance', 'A squirrel holding a tiny acoustic guitar', 'A walrus in a hula skirt',
    'A flock of flamingos wearing leg warmers', 'A very buff kangaroo', 'An owl with disco-fever eyes',
    'A golden retriever in a graduation gown', 'A sloth moving at hyper-speed', 'A lobster playing the drums'
  ],
  styles: [
    'Performing the Floss with aggressive precision', 'High-energy Twerking', 'A very slow and dramatic Moonwalk',
    'The classic Carlton dance', 'The Chicken Dance but it\'s interpretive art', 'Feverish 70s Disco Finger',
    'Intense heavy-metal headbanging', 'A graceful but chaotic ballet routine', 'Old-school Breakdancing power moves',
    'The "Macarena" with a straight face', 'Interpretive dance about paying taxes', 'A very bouncy "Gangnam Style"',
    'The "Single Ladies" hand choreography', 'Robot dancing but actually malfunctioning', 'Vogueing like a 90s supermodel'
  ],
  environments: [
    'In a high-stakes corporate boardroom', 'On the deck of a sinking medieval pirate ship', 'The surface of a giant pepperoni pizza',
    'Inside a very crowded and awkward elevator', 'A futuristic cyberpunk monastery', 'A local supermarket cereal aisle',
    'A high-security bank vault filled with rubber ducks', 'On the wing of a flying jumbo jet', 'In the middle of a serious military parade',
    'A wedding reception for two aliens', 'Inside a giant washing machine', 'On the set of a 1950s black-and-white soap opera',
    'The surface of the sun (wearing SPF 10,000)', 'A dark Gothic cathedral during a heavy metal concert', 'A bounce house at a corporate retreat'
  ],
  atmospheres: [
    'Blinding neon magenta strobe lights', 'Heavy volumetric morning mist and god rays', 'Falling glitter and confetti rain',
    'Harsh office fluorescent flickering lighting', 'Dramatic lightning storm silhouette', 'Bubbles everywhere',
    'Vibrant 90s MTV music video aesthetic', 'VHS-glitch retro horror vibe', 'Soft pastel dreamland with unicorns'
  ]
};

const MODIFIERS = [
  'fisheye lens distortion', 'extreme slow-motion (1000fps)', 'handheld shaky-cam (Found Footage style)',
  'cinematic 35mm film grain', 'unreal engine 5 hyper-realism', 'professional color grading (Teal & Orange)',
  'motion blur for chaotic energy', '4-wall breaking eye contact'
];

const ENHANCERS = [
  '8K masterpiece', 'viral TikTok quality', 'BBC Earth level detail',
  'hyper-realistic fur/textures', 'award-winning comedy shot', 'volumetric atmospheric scattering',
  'flawless character mesh', 'high dynamic range'
];

export const DanceGenerator: React.FC<DanceGeneratorProps> = ({ onSaveBlock }) => {
  const [inputs, setInputs] = useState({
    performer: '',
    style: '',
    environment: '',
    atmosphere: '',
  });
  const [selectedModifiers, setSelectedModifiers] = useState<Set<string>>(new Set());
  const [selectedEnhancers, setSelectedEnhancers] = useState<Set<string>>(new Set());
  const [result, setResult] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasSaved, setHasSaved] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const toggleInputChip = (field: keyof typeof inputs, value: string) => {
    setInputs(prev => {
      const current = prev[field];
      const escaped = escapeRegExp(value.trim());
      const regex = new RegExp(`(^|,\\s*)${escaped}(,\\s*|$)`, 'i');
      if (regex.test(current)) {
        let next = current.replace(regex, (match, p1, p2) => (p1 && p2 ? (p1.includes(',') && p2.includes(',') ? ', ' : '') : ''));
        return { ...prev, [field]: next.trim().replace(/^,|,$/g, '').trim() };
      } else {
        const clean = current.trim();
        const next = clean ? (clean.endsWith(',') ? `${clean} ${value}` : `${clean}, ${value}`) : value;
        return { ...prev, [field]: next };
      }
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
    setter(prev => {
      const next = new Set(prev);
      if (next.has(item)) next.delete(item);
      else if (next.size < 8) next.add(item);
      return next;
    });
  };

  const constructPrompt = (data: { performer: string; style?: string; environment?: string; atmosphere?: string; modifiers?: string[]; enhancers?: string[] }) => {
    const parts = [
      cleanSpaces(data.performer) ? `PERFORMER: ${cleanSpaces(data.performer)}` : '',
      cleanSpaces(data.style) ? `DANCE STYLE: ${cleanSpaces(data.style)}` : '',
      cleanSpaces(data.environment) ? `ENVIRONMENT: ${cleanSpaces(data.environment)}` : '',
      cleanSpaces(data.atmosphere) ? `ATMOSPHERE: ${cleanSpaces(data.atmosphere)}` : '',
      data.modifiers && data.modifiers.length > 0 ? `MODIFIERS: ${data.modifiers.map(cleanSpaces).filter(Boolean).join(', ')}` : '',
      data.enhancers && data.enhancers.length > 0 ? `ENHANCERS: ${data.enhancers.map(cleanSpaces).filter(Boolean).join(', ')}` : '',
    ].filter(Boolean);
    return cleanSpaces(parts.join(' - '));
  };

  const runCombine = (
    targetInputs: typeof inputs,
    targetModifiers: Set<string>,
    targetEnhancers: Set<string>
  ) => {
    if (!targetInputs.performer) return;
    setIsGenerating(true);
    setHasSaved(false);
    setIsCopied(false);

    setTimeout(() => {
      const prompt = constructPrompt({
        ...targetInputs,
        modifiers: Array.from(targetModifiers),
        enhancers: Array.from(targetEnhancers)
      });
      setResult(prompt);
      setIsGenerating(false);
    }, 300);
  };

  const handleRandomizeAndGenerate = () => {
    const getRandom = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    const pickN = <T,>(arr: T[], n: number): T[] => {
      const shuffled = [...arr].sort(() => 0.5 - Math.random());
      return shuffled.slice(0, n);
    };

    const nextInputs = {
      performer: getRandom(SUGGESTIONS.performers),
      style: getRandom(SUGGESTIONS.styles),
      environment: getRandom(SUGGESTIONS.environments),
      atmosphere: getRandom(SUGGESTIONS.atmospheres)
    };
    const nextModifiers = new Set(pickN(MODIFIERS, 4));
    const nextEnhancers = new Set(pickN(ENHANCERS, 3));

    setInputs(nextInputs);
    setSelectedModifiers(nextModifiers);
    setSelectedEnhancers(nextEnhancers);

    runCombine(nextInputs, nextModifiers, nextEnhancers);
  };

  const handleGenerate = () => {
    runCombine(inputs, selectedModifiers, selectedEnhancers);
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
    onSaveBlock({
      title: `Dance: ${inputs.performer.split(' ')[0] || 'Dance Performance'}`,
      content: result,
      tag: 'Funny',
      subTag: 'Dance'
    });
    setHasSaved(true);
  };

  const renderSuggestionChips = (field: keyof typeof inputs, list: string[]) => (
    <div className="flex flex-wrap gap-1.5 mt-2 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
      {list.map(suggestion => {
        const active = isChipActive(field, suggestion);
        return (
          <button
            key={suggestion}
            onClick={() => toggleInputChip(field, suggestion)}
            className={`px-2 py-1 rounded-md text-[9px] font-bold border transition-all text-left ${
              active 
                ? 'bg-orange-600 border-orange-500 text-white shadow-lg shadow-orange-500/20' 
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
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
              <Laugh className="text-orange-500" size={28} />
              Funny Dance Engine
            </h1>
            <p className="text-slate-400 text-sm">Meme Synthesis Core. Generates viral chaos and absurdist performances.</p>
          </div>
          <button
            onClick={handleRandomizeAndGenerate}
            disabled={isGenerating}
            className={`p-3 bg-slate-900 border border-slate-800 text-orange-400 hover:text-white hover:border-orange-500/50 rounded-xl transition-all shadow-xl active:scale-95 group relative flex items-center gap-2 ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
            title="Randomize & Generate Prompt"
          >
            {isGenerating ? <Loader2 size={20} className="animate-spin" /> : <Dices size={20} />}
            <span className="text-xs font-bold hidden sm:inline">Randomize</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-slate-900/40 border border-orange-500/20 rounded-2xl p-6 space-y-8 shadow-2xl">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-orange-400 tracking-widest flex items-center gap-2">
                    <Ghost size={14}/> 1. Viral Performer (Memes & Animals)
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Shrek in a gold tutu..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-orange-500 outline-none transition-all shadow-inner"
                    value={inputs.performer}
                    onChange={e => setInputs({...inputs, performer: e.target.value})}
                  />
                  {renderSuggestionChips('performer', SUGGESTIONS.performers)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-orange-400 tracking-widest flex items-center gap-2">
                    <Music size={14}/> 2. Dance Style
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. The Floss with precision..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-orange-500 outline-none transition-all shadow-inner"
                    value={inputs.style}
                    onChange={e => setInputs({...inputs, style: e.target.value})}
                  />
                  {renderSuggestionChips('style', SUGGESTIONS.styles)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-orange-400 tracking-widest flex items-center gap-2">
                    <Box size={14}/> 3. Absurd Environment
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Surface of a giant pizza..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-orange-500 outline-none transition-all shadow-inner"
                    value={inputs.environment}
                    onChange={e => setInputs({...inputs, environment: e.target.value})}
                  />
                  {renderSuggestionChips('environment', SUGGESTIONS.environments)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-orange-400 tracking-widest flex items-center gap-2">
                    <Sun size={14}/> 4. Atmospheric Vibe
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Confetti rain..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-orange-500 outline-none transition-all shadow-inner"
                    value={inputs.atmosphere}
                    onChange={e => setInputs({...inputs, atmosphere: e.target.value})}
                  />
                  {renderSuggestionChips('atmosphere', SUGGESTIONS.atmospheres)}
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-orange-400 tracking-widest flex items-center gap-2">
                    <Layers size={14}/> 5. Lens & Shutter Modifiers
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {MODIFIERS.map(mod => (
                      <button
                        key={mod}
                        onClick={() => toggleSetItem(setSelectedModifiers, mod)}
                        className={`px-3 py-2 rounded-lg border text-[10px] font-bold transition-all ${
                          selectedModifiers.has(mod) 
                            ? 'bg-orange-600 border-orange-400 text-white shadow-lg shadow-orange-500/20' 
                            : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-orange-500/40'
                        }`}
                      >
                        {mod}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-orange-400 tracking-widest flex items-center gap-2">
                    <Eye size={14}/> 6. Comedic Enhancers
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ENHANCERS.map(enh => (
                      <button
                        key={enh}
                        onClick={() => toggleSetItem(setSelectedEnhancers, enh)}
                        className={`px-3 py-2 rounded-lg border text-[10px] font-bold transition-all ${
                          selectedEnhancers.has(enh) 
                            ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-500/20' 
                            : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-orange-500/40'
                        }`}
                      >
                        {enh}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleGenerate}
                  disabled={!inputs.performer || isGenerating}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all shadow-xl ${
                    isGenerating 
                      ? 'bg-orange-900/50 text-orange-300' 
                      : !inputs.performer 
                        ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-orange-600 to-yellow-600 text-white hover:scale-[1.02] active:scale-95'
                  }`}
                >
                  {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles size={18}/>}
                  {isGenerating ? 'Combining...' : 'Combine'}
                </button>
                <button 
                  onClick={() => {
                    setInputs({ performer: '', style: '', environment: '', atmosphere: '' });
                    setSelectedModifiers(new Set());
                    setSelectedEnhancers(new Set());
                    setResult('');
                  }} 
                  className="px-6 bg-slate-800 text-slate-400 hover:text-white rounded-xl border border-slate-700 transition-colors"
                >
                  <RotateCcw size={20}/>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 sticky top-8">
            <div className={`rounded-3xl border h-[800px] flex flex-col overflow-hidden shadow-2xl transition-all ${result ? 'bg-slate-900 border-orange-500/30' : 'bg-slate-900/20 border-slate-800 border-dashed'}`}>
              <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur-md">
                <span className="text-[10px] font-black uppercase tracking-widest text-orange-400 flex items-center gap-2">
                  <List size={14} />
                  Generated Prompt
                </span>
                {result && (
                  <div className="flex items-center gap-2">
                    <button 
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
                      onClick={handleSave} 
                      disabled={hasSaved} 
                      className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-tighter transition-all flex items-center gap-2 ${
                        hasSaved 
                          ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-orange-600 text-white hover:bg-orange-500 shadow-lg shadow-orange-500/20'
                      }`}
                    >
                      {hasSaved ? <Check size={14} /> : <Save size={14} />}
                      {hasSaved ? 'Saved' : 'Save Block'}
                    </button>
                  </div>
                )}
              </div>
              <div className="flex-1 p-0 relative overflow-y-auto custom-scrollbar bg-slate-950">
                {!result && !isGenerating ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-700 text-center p-10">
                    <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
                      <Send size={24} className="opacity-20" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-500 mb-2">Comedic Core Ready</h3>
                    <p className="text-xs leading-relaxed opacity-60">Engine selects from a vast database of memes, animals, and ridiculous scenarios. Batch mode creates 10 unique clips for video compilations.</p>
                  </div>
                ) : isGenerating ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-sm">
                    <div className="relative">
                      <Loader2 size={48} className="text-orange-500 animate-spin" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-orange-400 mt-6 animate-pulse">Syncing Meme Telemetry...</span>
                  </div>
                ) : (
                  <div className="p-6 h-full font-mono text-[11px] text-orange-400/90 leading-relaxed whitespace-pre-wrap selection:bg-orange-500/30 animate-in fade-in duration-700 overflow-x-auto">
                    {result}
                  </div>
                )}
              </div>
              <div className="p-4 bg-slate-950/80 border-t border-slate-800 text-center">
                <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">Master Structure v3.0 • Funny Dance Engine</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
