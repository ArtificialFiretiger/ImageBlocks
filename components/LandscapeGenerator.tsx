
import React, { useState, useMemo } from 'react';
import { Sparkles, Save, RotateCcw, Cloud, Mountain, Wind, Eye, Zap, Layers, Loader2, Check, Send, Box, Dices, Copy, List, Sun, TreePine, Waves } from 'lucide-react';
import { BlockFormData } from '../types';

interface LandscapeGeneratorProps {
  onSaveBlock: (data: BlockFormData) => void;
}

const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const SUGGESTIONS = {
  environments: [
    'Jagged alpine peaks', 'Vast rolling prairie', 'Deep granite canyons',
    'Arid sandstone mesas', 'Glacial carved fjords', 'Limestone karst formations',
    'Volcanic basalt cliffs', 'High Andean plateaus', 'Ancient river deltas',
    'Steep coastal ridgelines', 'Subterranean limestone caverns', 'Massive alluvial fans',
    'Shattered glacial valleys', 'Seral pine-covered hills', 'Terraced rice fields',
    'Flooded mangrove systems', 'Inland freshwater wetlands', 'Salt-crusted desert flats',
    'Meandering river oxbows', 'Dense tropical rainforest valleys', 'Arctic tundra plains',
    'High-altitude moorlands', 'Fertile volcanic foothills', 'Distant mountain horizons',
    'Jagged sea stacks', 'Hidden mountain lagoons', 'Wide savanna grasslands',
    'Deep temperate woodland', 'Skeletal badlands topography', 'Frozen northern coastlines'
  ],
  biomes: [
    'Ancient giant sequoias', 'Dense redwood canopy', 'Blooming lavender fields',
    'Golden wheat plains', 'Arid sagebrush scrub', 'Lush fern undergrowth',
    'Moss-covered granite boulders', 'Gnarled olive groves', 'Stunted alpine flora',
    'Wild wildflower meadows', 'Swaying kelp forests (visible from surface)', 'Spiky cactus deserts',
    'Autumnal maple forests', 'Silver-tipped spruce groves', 'Subtropical palm clusters',
    'Lichens and arctic moss', 'Thick bamboo thickets', 'Swamp cypress knees',
    'Eucalyptus woodlands', 'Thorny acacia trees', 'Dense heather moors',
    'Vibrant coral shallows', 'Sea-grass estuaries', 'Boreal forest taiga',
    'Deciduous oak and birch', 'High-altitude paramo shrubs', 'Rhizome mangrove roots'
  ],
  atmospheres: [
    'Volumetric golden hour sunlight', 'Dense morning valley mist', 'Approaching thunderstorm clouds',
    'Soft diffused overcast light', 'Harsh high-contrast noon sun', 'Twilight indigo haze',
    'Radiant shafts of "God rays"', 'Dusty heat-haze mirage', 'Cold blue moonlight',
    'Warm amber sunset glow', 'Misty highland drizzle', 'Clear crystalline mountain air',
    'Electrical storm illumination', 'Late afternoon long shadows', 'Pink-hued sunrise clouds',
    'Heavy sea spray and fog', 'Sparkling frost and ice', 'Whirling wind-blown dust',
    'Vivid saturated post-rain colors', 'Moody desaturated grey sky'
  ],
  tones: [
    'Epic grandeur', 'Serene silence', 'Rugged majesty',
    'Ethereal peace', 'Dramatic scale', 'Ancient stillness',
    'Melancholic beauty', 'Vibrant life', 'Stark isolation',
    'Timeless nature', 'Harsh reality', 'Pristine wonder'
  ]
};

const MODIFIERS = [
  'cinematic wide-angle', 'aerial drone survey', 'high-altitude perspective',
  'telephoto compression', 'macro natural detail', 'horizon-locked stability',
  'extreme depth of field', 'sharp hyper-detailed textures', 'professional color grading',
  'naturalistic lighting', 'geographic accuracy', 'landscape photography'
];

const ENHANCERS = [
  '8K resolution', 'National Geographic aesthetic', 'IMAX quality',
  'BBC Earth look', 'hyper-realistic textures', 'volumetric scattering',
  'masterpiece composition', 'fine-grain detail', 'high dynamic range'
];

export const LandscapeGenerator: React.FC<LandscapeGeneratorProps> = ({ onSaveBlock }) => {
  const [batchSize, setBatchSize] = useState(20);
  const [inputs, setInputs] = useState({
    environment: '',
    biome: '',
    atmosphere: '',
    tone: '',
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
    return `videos[${idx}] = \`- ENVIRONMENT: ${data.environment} - BIOME: ${data.biome} - ATMOSPHERE: ${data.atmosphere} - TONE: ${data.tone} - MODIFIERS: ${data.modifiers.join(', ')} - ENHANCERS: ${data.enhancers.join(', ')}\`;`;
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
        const numEnvironments = Math.floor(Math.random() * 2) + 1; // Limit to 1-2 for realism
        const selectedEnvironments = pickN(SUGGESTIONS.environments, numEnvironments).join(' transitioning into ');

        return constructPrompt(i, {
          environment: selectedEnvironments,
          biome: getRandom(SUGGESTIONS.biomes),
          atmosphere: getRandom(SUGGESTIONS.atmospheres),
          tone: getRandom(SUGGESTIONS.tones),
          modifiers: pickN(MODIFIERS, 4),
          enhancers: pickN(ENHANCERS, 3)
        });
      });

      setResult(batchLines.join('\n'));
      setIsGenerating(false);
    }, 400);
  };

  const handleGenerate = () => {
    if (!inputs.environment) return;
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
      title: isBatch ? `Landscape Batch: Nature Reality` : `Landscape: ${inputs.environment.split(',')[0]}`,
      content: result,
      tag: 'Landscapes',
      subTag: isBatch ? 'Batch' : 'Realistic'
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
                ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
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
              <Mountain className="text-emerald-500" size={28} />
              Photorealistic Landscape Engine
            </h1>
            <p className="text-slate-400 text-sm">Real-World Environmental Logic. Zero fantasy elements.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-2 px-4 rounded-xl shadow-lg">
                <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest whitespace-nowrap">Count: {batchSize}</label>
                <input 
                  type="range" min="1" max="50" value={batchSize} 
                  onChange={(e) => setBatchSize(parseInt(e.target.value))}
                  className="accent-emerald-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer w-24"
                />
            </div>
            <button
              onClick={handleRandomizeAndGenerateBatch}
              disabled={isGenerating}
              className={`p-3 bg-slate-900 border border-slate-800 text-emerald-400 hover:text-white hover:border-emerald-500/50 rounded-xl transition-all shadow-xl active:scale-95 group relative ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
              title={`Generate ${batchSize} Realistic Landscapes`}
            >
              {isGenerating ? <Loader2 size={24} className="animate-spin" /> : <Dices size={24} />}
              <span className="absolute -top-2 -right-2 bg-emerald-600 text-white text-[9px] px-1.5 py-0.5 rounded-full font-black shadow-lg group-hover:scale-110 transition-transform">{batchSize}x</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-slate-900/40 border border-emerald-500/20 rounded-2xl p-6 space-y-8 shadow-2xl">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-emerald-400 tracking-widest flex items-center gap-2">
                    <Box size={14}/> 1. Geological Environment
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Jagged alpine peaks"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-emerald-500 outline-none transition-all shadow-inner"
                    value={inputs.environment}
                    onChange={e => setInputs({...inputs, environment: e.target.value})}
                  />
                  {renderSuggestionChips('environment', SUGGESTIONS.environments)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-emerald-400 tracking-widest flex items-center gap-2">
                    <TreePine size={14}/> 2. Biome & Flora
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Ancient giant sequoias"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-emerald-500 outline-none transition-all shadow-inner"
                    value={inputs.biome}
                    onChange={e => setInputs({...inputs, biome: e.target.value})}
                  />
                  {renderSuggestionChips('biome', SUGGESTIONS.biomes)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-emerald-400 tracking-widest flex items-center gap-2">
                    <Cloud size={14}/> 3. Weather & Atmosphere
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Volumetric golden hour"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-emerald-500 outline-none transition-all shadow-inner"
                    value={inputs.atmosphere}
                    onChange={e => setInputs({...inputs, atmosphere: e.target.value})}
                  />
                  {renderSuggestionChips('atmosphere', SUGGESTIONS.atmospheres)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-emerald-400 tracking-widest flex items-center gap-2">
                    <Sun size={14}/> 4. Emotional Tone
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Epic grandeur"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-emerald-500 outline-none transition-all shadow-inner"
                    value={inputs.tone}
                    onChange={e => setInputs({...inputs, tone: e.target.value})}
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {SUGGESTIONS.tones.map(suggestion => {
                      const active = isChipActive('tone', suggestion);
                      return (
                        <button
                          key={suggestion}
                          onClick={() => toggleInputChip('tone', suggestion)}
                          className={`px-2 py-1 rounded-md text-[9px] font-bold border transition-all ${
                            active 
                              ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                              : 'bg-slate-950/50 border-slate-800 text-slate-500 hover:text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          {suggestion}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-emerald-400 tracking-widest flex items-center gap-2">
                    <Layers size={14}/> 5. Photographic Modifiers
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {MODIFIERS.map(mod => (
                      <button
                        key={mod}
                        onClick={() => toggleSetItem(setSelectedModifiers, mod)}
                        className={`px-3 py-2 rounded-lg border text-[10px] font-bold transition-all ${
                          selectedModifiers.has(mod) 
                            ? 'bg-emerald-600 border-emerald-400 text-white shadow-lg shadow-emerald-500/20' 
                            : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-emerald-500/40'
                        }`}
                      >
                        {mod}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-emerald-400 tracking-widest flex items-center gap-2">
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
                  disabled={!inputs.environment || isGenerating}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all shadow-xl ${
                    isGenerating 
                      ? 'bg-emerald-900/50 text-emerald-300' 
                      : !inputs.environment 
                        ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:scale-[1.02] active:scale-95'
                  }`}
                >
                  {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles size={18}/>}
                  {isGenerating ? 'Synthesizing...' : 'Capture Single Frame'}
                </button>
                <button 
                  onClick={() => {
                    setInputs({ environment: '', biome: '', atmosphere: '', tone: '' });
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
            <div className={`rounded-3xl border h-[800px] flex flex-col overflow-hidden shadow-2xl transition-all ${result ? 'bg-slate-900 border-emerald-500/30' : 'bg-slate-900/20 border-slate-800 border-dashed'}`}>
              <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur-md">
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 flex items-center gap-2">
                  <List size={14} />
                  {isBatch ? 'Nature Batch Block' : 'Single Frame Block'}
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
                          : 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-500/20'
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
                      <Waves size={24} className="opacity-20" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-500 mb-2">Terrestrial Synthesis Active</h3>
                    <p className="text-xs leading-relaxed opacity-60">Engine selects possible geological features to ensure photorealistic results.</p>
                  </div>
                ) : isGenerating ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-sm">
                    <div className="relative">
                      <Loader2 size={48} className="text-emerald-500 animate-spin" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 mt-6 animate-pulse">Calculating Terrain Mesh...</span>
                  </div>
                ) : (
                  <div className="p-6 h-full font-mono text-[11px] text-emerald-400/90 leading-relaxed whitespace-pre-wrap selection:bg-emerald-500/30 animate-in fade-in duration-700 overflow-x-auto">
                    {result}
                  </div>
                )}
              </div>
              <div className="p-4 bg-slate-950/80 border-t border-slate-800 text-center">
                <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">Master Structure v2.2 • Possible World Engine</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
