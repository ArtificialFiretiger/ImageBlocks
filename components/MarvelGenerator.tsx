
import React, { useState, useMemo } from 'react';
import { Sparkles, Save, RotateCcw, Shield, Coffee, Home, Camera, Eye, Zap, Layers, Loader2, Check, Send, Box, Dices, Copy, List, Sun, User, ShoppingBag } from 'lucide-react';
import { BlockFormData } from '../types';

interface MarvelGeneratorProps {
  onSaveBlock: (data: BlockFormData) => void;
}

const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const SUGGESTIONS = {
  characters: [
    'Iron Man (Tony Stark)', 'Captain America (Steve Rogers)', 'Thor Odinson', 'The Hulk (Bruce Banner)',
    'Black Widow (Natasha Romanoff)', 'Hawkeye (Clint Barton)', 'Spider-Man (Peter Parker)', 'Doctor Strange',
    'Black Panther (T\'Challa)', 'Captain Marvel (Carol Danvers)', 'Ant-Man (Scott Lang)', 'The Wasp (Hope van Dyne)',
    'Star-Lord (Peter Quill)', 'Gamora', 'Drax the Destroyer', 'Rocket Raccoon', 'Groot', 'Scarlet Witch (Wanda Maximoff)',
    'Vision', 'Falcon (Sam Wilson)', 'Winter Soldier (Bucky Barnes)', 'Loki Laufeyson', 'Wolverine (Logan)',
    'Deadpool (Wade Wilson)', 'Storm (Ororo Munroe)', 'Magneto (Erik Lehnsherr)', 'Daredevil (Matt Murdock)',
    'The Punisher (Frank Castle)', 'Jessica Jones', 'Luke Cage', 'Iron Fist (Danny Rand)', 'Nick Fury',
    'War Machine (James Rhodes)', 'Nebula', 'Mantis', 'Yondu Udonta', 'The Collector', 'Thanos',
    'Ultron', 'Hela', 'Killmonger', 'The Mandarin', 'Green Goblin', 'Doctor Octopus', 'Venom'
  ],
  tasks: [
    'waiting at a very crowded DMV for a license renewal', 'struggling to assemble a complex IKEA bookcase',
    'doing a massive load of laundry at a local laundromat', 'grocery shopping in a busy supermarket at 5 PM',
    'stuck in a bumper-to-bumper city traffic jam', 'carefully mowing a suburban lawn on a Sunday',
    'waiting for a bus in the pouring rain without an umbrella', 'attempting to cook a five-course gourmet meal',
    'attending a very boring elementary school PTA meeting', 'painstakingly filing tax returns with a calculator',
    'eating a messy shawarma wrap at a small corner diner', 'struggling with a self-checkout kiosk that won\'t scan',
    'walking five energetic dogs in a local public park', 'waiting in a long line for the latest smartphone release',
    'trying to find a matching sock in a giant pile of clothes', 'cleaning a very grimy shared bathroom',
    'assembling a trampoline in the backyard', 'reading a confusing digital manual for a toaster',
    'unclogging a kitchen sink with a plunger', 'buying a single carton of milk at a 24-hour convenience store'
  ],
  environments: [
    'A suburban living room with beige carpets', 'A dimly lit city subway platform', 'A local public library reading room',
    'A greasy spoon diner with vinyl booths', 'A generic office cubicle with a dying plant', 'A crowded inner-city laundromat',
    'A messy kitchen with dirty dishes piled up', 'A quiet neighborhood park at dusk', 'A generic airport gate lounge',
    'A cramped elevator in an apartment building', 'A backyard with a white picket fence', 'A busy hardware store aisle',
    'A small apartment balcony overlooking an alley', 'A local post office with long queues', 'A dusty basement storage room',
    'A sunny corner of a local coffee shop', 'A rainy city street sidewalk', 'A cluttered garage full of boxes',
    'A dark cinema theater with popcorn on the floor', 'A pristine but boring dentist waiting room'
  ],
  atmospheres: [
    'Humdrum Tuesday afternoon lighting', 'Flickering fluorescent office bulbs', 'Cold blue morning light',
    'Harsh overhead supermarket lighting', 'Warm golden hour filtering through blinds', 'Moody rainy city evening',
    'Bright, uncompromising midday sun', 'Soft diffused light from a single floor lamp', 'Dim twilight with orange streetlights',
    'Desaturated overcast sky'
  ]
};

const MODIFIERS = [
  'hyper-realistic textures', 'candid photography style', 'shot on iPhone aesthetic',
  'shallow depth of field', 'natural skin pores visible', 'authentic lighting',
  'cinematic 35mm film grain', 'unprocessed raw look', 'subtle lens distortion'
];

const ENHANCERS = [
  '8K masterpiece', 'photorealistic detail', 'National Geographic realism',
  'unreal engine 5 local lighting', 'professional color grading', 'volumetric morning fog',
  'perfect anatomical accuracy', 'award-winning portrait composition'
];

export const MarvelGenerator: React.FC<MarvelGeneratorProps> = ({ onSaveBlock }) => {
  const [batchSize, setBatchSize] = useState(20);
  const [inputs, setInputs] = useState({
    character: '',
    task: '',
    environment: '',
    atmosphere: '',
  });
  const [selectedModifiers, setSelectedModifiers] = useState<Set<string>>(new Set());
  const [selectedEnhancers, setSelectedEnhancers] = useState<Set<string>>(new Set());
  const [result, setResult] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasSaved, setHasSaved] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const isBatch = useMemo(() => result.includes('videos[1]'), [result]);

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

  const constructPrompt = (idx: number, data: any) => {
    return `videos[${idx}] = \`- CHARACTER: ${data.character} - TASK: ${data.task} - ENVIRONMENT: ${data.environment} - ATMOSPHERE: ${data.atmosphere} - MODIFIERS: ${data.modifiers.join(', ')} - ENHANCERS: ${data.enhancers.join(', ')}\`;`;
  };

  const handleRandomizeAndGenerateBatch = () => {
    const getRandom = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    const pickN = <T,>(arr: T[], n: number): T[] => {
      const shuffled = [...arr].sort(() => 0.5 - Math.random());
      return shuffled.slice(0, n);
    };

    setIsGenerating(true);
    setResult('');
    setHasSaved(false);
    setIsCopied(false);

    setTimeout(() => {
      const batchLines = Array.from({ length: batchSize }).map((_, i) => {
        return constructPrompt(i, {
          character: getRandom(SUGGESTIONS.characters),
          task: getRandom(SUGGESTIONS.tasks),
          environment: getRandom(SUGGESTIONS.environments),
          atmosphere: getRandom(SUGGESTIONS.atmospheres),
          modifiers: pickN(MODIFIERS, 4),
          enhancers: pickN(ENHANCERS, 3)
        });
      });

      setResult(batchLines.join('\n'));
      setIsGenerating(false);
    }, 400);
  };

  const handleGenerate = () => {
    if (!inputs.character) return;
    setIsGenerating(true);
    setHasSaved(false);
    setIsCopied(false);
    
    setTimeout(() => {
      const prompt = constructPrompt(0, {
        ...inputs,
        modifiers: Array.from(selectedModifiers),
        enhancers: Array.from(selectedEnhancers)
      });
      setResult(prompt);
      setIsGenerating(false);
    }, 300);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSave = () => {
    if (!result) return;
    onSaveBlock({
      title: isBatch ? `Marvel Batch: Mundane Heroes` : `Marvel: ${inputs.character.split(' ')[0]}`,
      content: result,
      tag: 'Marvel',
      subTag: isBatch ? 'Batch' : 'Mundane'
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
                ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-500/20' 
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
              <Shield className="text-red-600" size={28} />
              Marvel Mundane Engine
            </h1>
            <p className="text-slate-400 text-sm">Grounded Hero Logic. Realistic every-day scenarios.</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-2 px-4 rounded-xl shadow-lg">
                <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest whitespace-nowrap">Count: {batchSize}</label>
                <input 
                  type="range" min="1" max="50" value={batchSize} 
                  onChange={(e) => setBatchSize(parseInt(e.target.value))}
                  className="accent-red-600 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer w-24"
                />
             </div>
            <button
              onClick={handleRandomizeAndGenerateBatch}
              disabled={isGenerating}
              className={`p-3 bg-slate-900 border border-slate-800 text-red-400 hover:text-white hover:border-red-500/50 rounded-xl transition-all shadow-xl active:scale-95 group relative ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
              title={`Generate ${batchSize} Mundane Marvel Clips`}
            >
              {isGenerating ? <Loader2 size={24} className="animate-spin" /> : <Dices size={24} />}
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[9px] px-1.5 py-0.5 rounded-full font-black shadow-lg group-hover:scale-110 transition-transform">{batchSize}x</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-slate-900/40 border border-red-500/20 rounded-2xl p-6 space-y-8 shadow-2xl">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-red-500 tracking-widest flex items-center gap-2">
                    <User size={14}/> 1. Marvel Character
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Iron Man (Tony Stark)..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-red-500 outline-none transition-all shadow-inner"
                    value={inputs.character}
                    onChange={e => setInputs({...inputs, character: e.target.value})}
                  />
                  {renderSuggestionChips('character', SUGGESTIONS.characters)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-red-500 tracking-widest flex items-center gap-2">
                    <Coffee size={14}/> 2. Everyday Mundane Task
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. assembling IKEA furniture..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-red-500 outline-none transition-all shadow-inner"
                    value={inputs.task}
                    onChange={e => setInputs({...inputs, task: e.target.value})}
                  />
                  {renderSuggestionChips('task', SUGGESTIONS.tasks)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-red-500 tracking-widest flex items-center gap-2">
                    <Home size={14}/> 3. Real-World Environment
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. A local public library..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-red-500 outline-none transition-all shadow-inner"
                    value={inputs.environment}
                    onChange={e => setInputs({...inputs, environment: e.target.value})}
                  />
                  {renderSuggestionChips('environment', SUGGESTIONS.environments)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-red-500 tracking-widest flex items-center gap-2">
                    <Sun size={14}/> 4. Atmospheric Vibe
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Humdrum Tuesday afternoon..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-red-500 outline-none transition-all shadow-inner"
                    value={inputs.atmosphere}
                    onChange={e => setInputs({...inputs, atmosphere: e.target.value})}
                  />
                  {renderSuggestionChips('atmosphere', SUGGESTIONS.atmospheres)}
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-red-500 tracking-widest flex items-center gap-2">
                    <Layers size={14}/> 5. Photographic Modifiers
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {MODIFIERS.map(mod => (
                      <button
                        key={mod}
                        onClick={() => toggleSetItem(setSelectedModifiers, mod)}
                        className={`px-3 py-2 rounded-lg border text-[10px] font-bold transition-all ${
                          selectedModifiers.has(mod) 
                            ? 'bg-red-600 border-red-400 text-white shadow-lg shadow-red-500/20' 
                            : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-red-500/40'
                        }`}
                      >
                        {mod}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-red-500 tracking-widest flex items-center gap-2">
                    <Eye size={14}/> 6. Quality Enhancers
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ENHANCERS.map(enh => (
                      <button
                        key={enh}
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

              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleGenerate}
                  disabled={!inputs.character || isGenerating}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all shadow-xl ${
                    isGenerating 
                      ? 'bg-red-900/50 text-red-300' 
                      : !inputs.character 
                        ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-red-700 to-rose-600 text-white hover:scale-[1.02] active:scale-95'
                  }`}
                >
                  {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles size={18}/>}
                  {isGenerating ? 'Synthesizing...' : 'Capture Grounded Hero'}
                </button>
                <button 
                  onClick={() => {
                    setInputs({ character: '', task: '', environment: '', atmosphere: '' });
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
            <div className={`rounded-3xl border h-[800px] flex flex-col overflow-hidden shadow-2xl transition-all ${result ? 'bg-slate-900 border-red-500/30' : 'bg-slate-900/20 border-slate-800 border-dashed'}`}>
              <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur-md">
                <span className="text-[10px] font-black uppercase tracking-widest text-red-500 flex items-center gap-2">
                  <List size={14} />
                  {isBatch ? 'Grounded Batch Block' : 'Single Scene Assignment'}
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
                      {isCopied ? 'Copied Block' : 'Copy All'}
                    </button>
                    <button 
                      onClick={handleSave} 
                      disabled={hasSaved} 
                      className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-tighter transition-all flex items-center gap-2 ${
                        hasSaved 
                          ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-red-600 text-white hover:bg-red-500 shadow-lg shadow-red-500/20'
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
                      <ShoppingBag size={24} className="opacity-20" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-500 mb-2">Mundane Core Activated</h3>
                    <p className="text-xs leading-relaxed opacity-60">Engine mixes legendary heroes with painfully realistic, every-day scenarios. Batch synthesis active.</p>
                  </div>
                ) : isGenerating ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-sm">
                    <div className="relative">
                      <Loader2 size={48} className="text-red-600 animate-spin" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-red-500 mt-6 animate-pulse">Scanning Civilian Data...</span>
                  </div>
                ) : (
                  <div className="p-6 h-full font-mono text-[11px] text-red-400/90 leading-relaxed whitespace-pre-wrap selection:bg-red-500/30 animate-in fade-in duration-700 overflow-x-auto">
                    {result}
                  </div>
                )}
              </div>
              <div className="p-4 bg-slate-950/80 border-t border-slate-800 text-center">
                <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">Master Structure v3.1 • Marvel Mundane Engine</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
