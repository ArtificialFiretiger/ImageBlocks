
import React, { useState, useMemo } from 'react';
import { Sparkles, Save, RotateCcw, Rocket, Zap, Eye, Layers, Loader2, Check, Send, Box, Dices, Copy, List, Radio, Globe, Cpu, Component } from 'lucide-react';
import { BlockFormData } from '../types';

interface SciFiGeneratorProps {
  onSaveBlock: (data: BlockFormData) => void;
}

const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const SUGGESTIONS = {
  subjects: [
    'Imperial Star Destroyer', 'Millennium Falcon-class light freighter', 'Sleek Federation starship',
    'Ancient monolith hovering over dunes', 'Gargantuan Dyson sphere', 'Cybernetic alien hive queen',
    'Advanced battle droid battalion', 'Rogue bounty hunter with chrome plating', 'Experimental warp-drive core',
    'Orbital defense platform', 'Nanotech-infused space suit', 'Intergalactic council chamber',
    'Heavy industrial mining mech', 'Bioluminescent jellyfish alien', 'Fractured moon shipyard',
    'Shattered orbital elevator', 'Holographic sentient AI core', 'Translucent energy-based lifeform',
    'Corrupted corporate security detail', 'Cyberpunk street merchant with augmentations',
    'Massive colony seed ship', 'Stealth recon vessel', 'Ancient alien sarcophagus',
    'Space station market district', 'Tactical bridge command center', 'Deep-space sensor array',
    'Interstellar jump-gate', 'High-tech medical med-bay', 'Reinforced cargo freighter',
    'Sleek solar-sail yacht', 'Atmospheric entry pod', 'Mobile planetary fortress',
    'Xenobiological research lab', 'Underground resistance bunker', 'Floating holographic city',
    'Plasma-charged defense turret', 'Encrypted data courier drone', 'Heavy assault dropship',
    'Modular science outpost', 'Derelict ghost ship'
  ],
  actions: [
    'Engaging in a high-speed dogfight', 'Executing a hyperspace jump', 'Performing a precise docking maneuver',
    'Firing a barrage of plasma torpedos', 'Entering a planetary atmosphere in flames', 'Broadcasting a distress signal',
    'Engaging emergency tractor beams', 'Deploying a swarm of repair drones', 'Opening a massive hangar bay door',
    'Conducting a tactical sensor sweep', 'Establishing a neural link with the hive mind', 'Mining a rare mineral asteroid',
    'Negotiating a tense diplomatic peace treaty', 'Infiltrating a high-security vault', 'Defending against a pirate raid',
    'Navigating a dense asteroid field', 'Colliding with an invisible energy barrier', 'Scanning for signs of life',
    'Warping reality with a prototype engine', 'Crashing into a desert planet surface', 'Beaming down to the surface',
    'Charging up a spinal-mount railgun', 'Activating stealth cloaking field', 'Launching an escape pod',
    'Overloading the fusion reactor', 'Transmitting stolen blueprints', 'Initiating self-destruct sequence',
    'Floating silently in the void', 'Emerging from a wormhole', 'Repairing hull damage mid-flight'
  ],
  environments: [
    'Coruscant-style ecumenopolis at night', 'Desert planet with binary suns', 'Icy moon of a gas giant',
    'Volcanic world with obsidian rivers', 'Lush forest moon with giant redwoods', 'Swamp planet with glowing spores',
    'Deep space nebula of purple and gold', 'Inside a massive hollow asteroid', 'Surface of a dying star',
    'Ruins of an ancient precursor civilization', 'High-orbit space dock', 'Shattered planetary rings',
    'Cyberpunk city drenched in rain and neon', 'Bioluminescent underwater alien city', 'Endless salt flats of a red planet',
    'Misty valley of floating mountains', 'Toxic green atmosphere of a gas giant', 'Edge of a massive event horizon',
    'Liminal space station corridor', 'Grand archive of a galactic empire', 'Active battlefield in a meteor shower',
    'Peaceful farm on a colony world', 'Industrial zone of a megastructure', 'Steaming geyser field on a moon',
    'Sky-city above the clouds', 'Frozen tundra with aurora borealis', 'Crystal cave system on a rogue planet',
    'Abandoned terraforming outpost', 'Ancient temple on a jungle world', 'Deep sea geothermal vent'
  ],
  vibes: [
    'Star Wars: Gritty, lived-in, industrial', 'Star Trek: Sleek, utopian, high-tech', 'Cyberpunk: Dark, neon, corporate',
    'Hard Sci-Fi: Realistic, technical, functional', 'Space Opera: Grand, dramatic, epic', 'Alien Horror: Claustrophobic, dread',
    'Retro-Futurism: Chrome, clean lines', 'Post-Apoc Sci-Fi: Rusty, scavenged', 'Solar-Punk: Bright, green, integrated',
    'Military Sci-Fi: Tactical, cold, powerful'
  ]
};

const MODIFIERS = [
    'intricate greebles', 'holographic UI overlays', 'energy shield distortions', 
    'weathered hull textures', 'volumetric engine glow', 'cinematic anamorphic lens flare', 
    'atmospheric scattering', 'ray-traced reflections', 'macro mechanical detail',
    'motion blur for speed', 'dramatic high-contrast lighting', 'scale-reference elements'
];

const ENHANCERS = [
    '8K resolution', 'ILM VFX quality', 'Unreal Engine 5 render', 
    'Masterpiece concept art', 'Weta Workshop detail', 'National Geographic Space photography',
    'Perfect composition', 'Hyper-realistic textures', 'Professional color grading'
];

export const SciFiGenerator: React.FC<SciFiGeneratorProps> = ({ onSaveBlock }) => {
  const [batchSize, setBatchSize] = useState(20);
  const [inputs, setInputs] = useState({
    subject: '',
    action: '',
    environment: '',
    vibe: '',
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
    return `videos[${idx}] = \`- SUBJECT: ${data.subject} - ACTION: ${data.action} - ENVIRONMENT: ${data.environment} - VIBE: ${data.vibe} - MODIFIERS: ${data.modifiers.join(', ')} - ENHANCERS: ${data.enhancers.join(', ')}\`;`;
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
        const numSubjects = Math.floor(Math.random() * 3) + 1;
        const selectedSubjects = pickN(SUGGESTIONS.subjects, numSubjects).join(', ');

        return constructPrompt(i, {
          subject: selectedSubjects,
          action: getRandom(SUGGESTIONS.actions),
          environment: getRandom(SUGGESTIONS.environments),
          vibe: getRandom(SUGGESTIONS.vibes),
          modifiers: pickN(MODIFIERS, 4),
          enhancers: pickN(ENHANCERS, 3)
        });
      });

      setResult(batchLines.join('\n'));
      setIsGenerating(false);
    }, 400);
  };

  const handleGenerate = () => {
    if (!inputs.subject) return;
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
      title: isBatch ? `Sci-Fi Batch: Cinematic Engagements` : `Sci-Fi: ${inputs.subject}`,
      content: result,
      tag: 'Sci-Fi',
      subTag: isBatch ? 'Batch' : 'Cinematic'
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
                ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20' 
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
              <Rocket className="text-blue-500" size={28} />
              Sci-Fi Action Engine
            </h1>
            <p className="text-slate-400 text-sm">Instant Cinematic Logic. Fleet engagement synthesis.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-2 px-4 rounded-xl shadow-lg">
                <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest whitespace-nowrap">Count: {batchSize}</label>
                <input 
                  type="range" min="1" max="50" value={batchSize} 
                  onChange={(e) => setBatchSize(parseInt(e.target.value))}
                  className="accent-blue-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer w-24"
                />
            </div>
            <button
              onClick={handleRandomizeAndGenerateBatch}
              disabled={isGenerating}
              className={`p-3 bg-slate-900 border border-slate-800 text-blue-400 hover:text-white hover:border-blue-500/50 rounded-xl transition-all shadow-xl active:scale-95 group relative ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
              title={`Generate ${batchSize} Programmatic Sci-Fi Shots`}
            >
              {isGenerating ? <Loader2 size={24} className="animate-spin" /> : <Dices size={24} />}
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[9px] px-1.5 py-0.5 rounded-full font-black shadow-lg group-hover:scale-110 transition-transform">{batchSize}x</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-slate-900/40 border border-blue-500/20 rounded-2xl p-6 space-y-8 shadow-2xl">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-blue-400 tracking-widest flex items-center gap-2">
                    <Box size={14}/> 1. Core Subject
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Imperial Star Destroyer"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all shadow-inner"
                    value={inputs.subject}
                    onChange={e => setInputs({...inputs, subject: e.target.value})}
                  />
                  {renderSuggestionChips('subject', SUGGESTIONS.subjects)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-blue-400 tracking-widest flex items-center gap-2">
                    <Zap size={14}/> 2. Action or Scene
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Hyperspace jump"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all shadow-inner"
                    value={inputs.action}
                    onChange={e => setInputs({...inputs, action: e.target.value})}
                  />
                  {renderSuggestionChips('action', SUGGESTIONS.actions)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-blue-400 tracking-widest flex items-center gap-2">
                    <Globe size={14}/> 3. Environment or Planet
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Coruscant-style city"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all shadow-inner"
                    value={inputs.environment}
                    onChange={e => setInputs({...inputs, environment: e.target.value})}
                  />
                  {renderSuggestionChips('environment', SUGGESTIONS.environments)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-blue-400 tracking-widest flex items-center gap-2">
                    <Cpu size={14}/> 4. Style & Vibe
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Gritty, industrial"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all shadow-inner"
                    value={inputs.vibe}
                    onChange={e => setInputs({...inputs, vibe: e.target.value})}
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {SUGGESTIONS.vibes.map(suggestion => {
                      const active = isChipActive('vibe', suggestion);
                      return (
                        <button
                          key={suggestion}
                          onClick={() => toggleInputChip('vibe', suggestion)}
                          className={`px-2 py-1 rounded-md text-[9px] font-bold border transition-all ${
                            active 
                              ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20' 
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
                  <label className="text-[10px] font-black uppercase text-blue-400 tracking-widest flex items-center gap-2">
                    <Component size={14}/> 5. Sci-Fi Modifiers
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {MODIFIERS.map(mod => (
                      <button
                        key={mod}
                        onClick={() => toggleSetItem(setSelectedModifiers, mod)}
                        className={`px-3 py-2 rounded-lg border text-[10px] font-bold transition-all ${
                          selectedModifiers.has(mod) 
                            ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-500/20' 
                            : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-blue-500/40'
                        }`}
                      >
                        {mod}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-blue-400 tracking-widest flex items-center gap-2">
                    <Eye size={14}/> 6. Cinematic Enhancers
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
                  disabled={!inputs.subject || isGenerating}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all shadow-xl ${
                    isGenerating 
                      ? 'bg-blue-900/50 text-blue-300' 
                      : !inputs.subject 
                        ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:scale-[1.02] active:scale-95'
                  }`}
                >
                  {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles size={18}/>}
                  {isGenerating ? 'Synthesizing...' : 'Capture Single Shot'}
                </button>
                <button 
                  onClick={() => {
                    setInputs({ subject: '', action: '', environment: '', vibe: '' });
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
            <div className={`rounded-3xl border h-[800px] flex flex-col overflow-hidden shadow-2xl transition-all ${result ? 'bg-slate-900 border-blue-500/30' : 'bg-slate-900/20 border-slate-800 border-dashed'}`}>
              <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur-md">
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-400 flex items-center gap-2">
                  <List size={14} />
                  {isBatch ? 'Sci-Fi Batch Block' : 'Single Shot Block'}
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
                          : 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-500/20'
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
                    <h3 className="text-sm font-bold text-slate-500 mb-2">Technological Core Ready</h3>
                    <p className="text-xs leading-relaxed opacity-60">The batch engine picks ships or tech subjects to create complex galactic scale.</p>
                  </div>
                ) : isGenerating ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-sm">
                    <div className="relative">
                      <Loader2 size={48} className="text-blue-500 animate-spin" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-blue-400 mt-6 animate-pulse">Scanning Deep Space Sectors...</span>
                  </div>
                ) : (
                  <div className="p-6 h-full font-mono text-[11px] text-blue-400/90 leading-relaxed whitespace-pre-wrap selection:bg-blue-500/30 animate-in fade-in duration-700 overflow-x-auto">
                    {result}
                  </div>
                )}
              </div>
              <div className="p-4 bg-slate-950/80 border-t border-slate-800 text-center">
                <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">Master Structure v2.1 • Multi-Subject Sci-Fi Engine</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
