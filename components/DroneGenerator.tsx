
import React, { useState, useMemo } from 'react';
import { Sparkles, Save, RotateCcw, Navigation, Wind, Eye, Zap, Layers, Loader2, Check, Send, Box, Dices, Copy, List, Sun, Mountain, Building2, Car, Users, Globe } from 'lucide-react';
import { BlockFormData } from '../types';

interface DroneGeneratorProps {
  onSaveBlock: (data: BlockFormData) => void;
}

const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const SUGGESTIONS = {
  focus: [
    // Natural Wonders & Landscapes
    'The Grand Canyon at sunrise with mist in the base', 'Mount Everest base camp during trekking season', 'The Amazon rainforest canopy with rising morning steam',
    'Victoria Falls with a massive permanent rainbow', 'The Sahara Desert sand dunes at sunset', 'The Dead Sea salt formations at dusk',
    'Yosemite Valley with El Capitan in the frame', 'The Giant\'s Causeway hexagonal basalt columns', 'Ha Long Bay emerald waters and limestone pillars',
    'The Great Barrier Reef crystalline turquoise waters', 'Pamukkale thermal pools in Turkey', 'The Dolomites jagged peaks in autumn',
    'Angel Falls in Venezuela during the rainy season', 'The White Cliffs of Dover hitting the English Channel', 'Mount Fuji with cherry blossoms in the foreground',
    'The Antelope Canyon narrow sandstone curves', 'The Iguazu Falls massive water curtain', 'The Galápagos Islands rocky coastline',
    'The Serengeti plains with a moving wildebeest herd', 'The Fjords of Norway with deep blue water', 'The Isle of Skye rugged coastline',
    'Lake Baikal frozen ice bubbles in winter', 'The Salar de Uyuni mirror reflection at sunset', 'Table Mountain overlooking Cape Town',
    'The Cliffs of Moher during a heavy storm', 'The Marble Caves of Chile over turquoise water', 'Mount Kilimanjaro peak above the clouds',
    'The Okavango Delta winding waterways', 'The Great Blue Hole in Belize from directly above', 'Zhangjiajie National Forest stone spires',
    'The Sahara Eye (Richat Structure) from high altitude', 'Mount Rainier silhouetted against a golden sky', 'The Plitvice Lakes tiered waterfalls',
    'Banff National Park turquoise glacial lakes', 'The Namib Desert where red dunes meet the Atlantic', 'The Danakil Depression colorful volcanic pools',
    'Wadi Rum desert rock formations in Jordan', 'The Twelve Apostles sea stacks in Australia', 'The Black Forest in Germany during winter snow',
    'The Kappadokia fairy chimneys and valleys', 'The Galapagos volcanic craters', 'The Atacama Desert salt flats',

    // Coastal & Marine
    'The Amalfi Coast colorful villages on cliffs', 'Santorini blue-domed churches over the Aegean', 'The Great Ocean Road winding coastal path',
    'Bondi Beach with surfers catching morning waves', 'The Maldives overwater bungalows and lagoons', 'Maya Bay hidden beach in Thailand',
    'The French Riviera luxury yachts in the harbor', 'Cape Creus rugged Mediterranean coast', 'The Big Sur coastline in California',
    'Zakynthos Shipwreck Beach from the cliffs', 'The Algarve sea caves and golden sand', 'Diamond Beach in Iceland with ice chunks on black sand',
    'The Seven Sisters chalk cliffs in Sussex', 'Navagio Beach turquoise cove', 'Bora Bora turquoise lagoon and Otemanu peak',
    'The Seychelles granite boulders on the beach', 'Cornwall hidden coves and turquoise water', 'The Outer Banks barrier islands',
    'The Florida Keys overseas highway', 'The Whitsunday Islands white silica sand', 'Phuket limestone karsts rising from the sea',
    'The Gili Islands coral reefs', 'The Cape York Peninsula wilderness', 'The Skeleton Coast shipwrecks',

    // Urban & Architectural (Real World)
    'The Eiffel Tower silhouetted at twilight', 'NYC Central Park surrounded by skyscrapers', 'The London Eye and Houses of Parliament',
    'The Burj Khalifa piercing the clouds', 'The Sydney Opera House and Harbor Bridge', 'The Golden Gate Bridge in heavy morning fog',
    'The Venice Canals with gondolas moving through', 'The Colosseum in Rome from a low orbit', 'The Great Wall of China snaking over ridges',
    'The Pyramids of Giza in the desert haze', 'Machu Picchu ruins in the high Andes', 'Petra Treasury carved into the red rock',
    'The Taj Mahal reflecting in the garden pool', 'The Acropolis overlooking Athens at night', 'The Sagrada Familia intricate spires',
    'The Kyoto Golden Pavilion in a snowstorm', 'The Statue of Liberty and NYC skyline', 'The Marina Bay Sands hotel in Singapore',
    'The Blue Mosque in Istanbul at sunset', 'The Kremlin and Red Square in Moscow', 'The Forbidden City in Beijing from above',
    'The Christ the Redeemer statue in Rio', 'The Burj Al Arab on its private island', 'The Empire State Building at night',
    'The Shard overlooking the Thames', 'The Louvre Pyramid at night with lights', 'The Hollywood Sign on the hillside',
    'The Vatican City and St. Peters Square', 'The Brandenburg Gate in Berlin', 'The Arc de Triomphe and Champs-Élysées',
    'The Panama Canal with a massive container ship', 'The Millau Viaduct bridge in France', 'The Palm Jumeirah man-made island',

    // Historical & Archaeological
    'Angkor Wat temple complex in the jungle', 'Chichen Itza Mayan pyramid', 'The Stonehenge stone circle at dawn',
    'The Parthenon ruins on the Acropolis', 'Easter Island Moai statues in a row', 'The Alhambra palace in Granada',
    'The Terracotta Army pits in Xi\'an', 'The Pompeii ruins near Vesuvius', 'The Tikal Mayan ruins in Guatemala',
    'The Luxor Temple in Egypt at night', 'The Cappadocia cave dwellings', 'The Mesa Verde cliff dwellings',
    'The Bagan temple plains in Myanmar', 'The Hampi ruins in India', 'The Masada fortress on the plateau',
    'The Mont Saint-Michel island commune', 'The Neuschwanstein Castle in the Alps', 'The Edinburgh Castle on the rock',
    'The Carcassonne medieval walled city', 'The Mykonos windmills', 'The Dubrovnik old town walls',
    'The Rhodes medieval harbor', 'The Kyoto Fushimi Inari torii gates', 'The Borobudur temple in Java',

    // Industrial & Infrastructure (Realistic)
    'A massive offshore oil rig in the North Sea', 'A sprawling solar farm in the Spanish desert', 'A fleet of wind turbines in the North Sea',
    'A high-speed TGV train crossing the French countryside', 'A massive container terminal in Singapore harbor', 'A vertical marble quarry in Carrara',
    'A hydroelectric dam spilling massive white water', 'A diamond mine pit in the Siberian tundra', 'A geothermal power plant in Iceland',
    'A sprawling railway switching yard at night', 'A massive cargo plane taking off from a forest runway', 'A winding mountain pass with sports cars',
    'A luxury super-yacht slicing through glassy water', 'A massive bridge construction site', 'A fleet of fishing trawlers in the Atlantic',
    'A rural vineyard in the heart of Tuscany', 'A vast field of blooming tulips in Holland', 'A lavender field in Provence at sunset',
    'A rice terrace network in Bali', 'A cattle ranch in the Australian outback', 'A logging site in the Pacific Northwest',
    'A massive stadium during a night game', 'A high-altitude research station in the Alps', 'A desert observatory with multiple domes',
    'A salt evaporation pond with vibrant colors', 'A gold mine processing plant', 'A massive telescope array in Chile',
    'A lighthouse battling 50-foot storm waves', 'A rural village in the English Cotswolds', 'A floating market in Thailand',
    'A desert caravan crossing the Sahara', 'A nomadic camp on the Mongolian steppe', 'A high-mountain monastery in Tibet',
    'A deep-sea research vessel in the Arctic', 'A shipwreck on the Skeleton Coast', 'A train bridge over a deep canyon',
    'A skyscraper window cleaning crew', 'A massive open-pit copper mine', 'A solar thermal plant with a central tower',
    'A nuclear power plant cooling towers', 'A massive aircraft boneyard in the desert', 'A luxury resort on a private island',
    'A high-speed pursuit on a Los Angeles freeway', 'A chaotic street market in Marrakech', 'A peaceful zen garden in Kyoto',
    'A waterfall inside a modern airport', 'A vertical forest building in Milan', 'A massive iceberg calving into the ocean',
    'A solitary tree in a vast salt flat', 'A row of traditional Dutch windmills', 'A cluster of igloos in the Arctic',
    'A tea plantation in Sri Lanka', 'A coffee farm in Colombia', 'A massive suspension bridge at night',
    'A desert oasis with emerald green water', 'A volcanic crater lake with turquoise water', 'A group of hot air balloons over a valley',
    'A high-stakes yacht race in the Med', 'A surfers lineup at Pipeline Hawaii', 'A cliff diver jumping in Mexico',
    'A mountain climbers camp on a ridge', 'A remote lighthouse on a rock', 'A snowy village in Lapland',
    'A traditional dhow sailing in Dubai creek', 'A massive industrial harbor at sunrise', 'A rural farm with a red barn',
    'A high-speed train in the Japanese Alps', 'A winding road in the Scottish Highlands', 'A coastal road in Big Sur',
    'A massive herd of elephants at a watering hole', 'A pride of lions on the savanna', 'A breaching whale in the Pacific',
    'A school of dolphins jumping in the wake', 'A polar bear on an ice floe', 'A penguin colony in Antarctica',
    'A coral reef with thousands of fish', 'A jungle river with a slow boat', 'A mountain stream with salmon jumping',
    'A forest fire being fought by planes', 'A landslide on a remote mountain road', 'A flood in a rural valley',
    'A desert sandstorm approaching a city', 'A rainbow over a tropical island', 'A lightning storm over the ocean',
    'A clear night sky with the Milky Way', 'A sunset over the Pacific horizon', 'A sunrise over the Atlantic coast'
  ],
  movements: [
    'Cinematic low-altitude terrain sweep', 'Epic high-speed FPV proximity flight',
    'Smooth 360-degree subject orbit', 'Dynamic forward tracking leading shot',
    'Slow vertical pedestal reveal', 'Whip-pan transition between subjects',
    'Dizzying spiral climb towards the clouds', 'Aggressive FPV proximity dive through structures',
    'Ultra-stable backward tracking pull-away', 'Lateral truck shot following parallel motion',
    'Handheld-simulated low-altitude follow', 'Infinite fly-through of narrow openings'
  ],
  altitudes: [
    'Ultra-low altitude (6ft) ground-grazing', 'Low altitude (30ft) proximity flight',
    'Mid-altitude (150ft) architectural survey', 'High altitude (400ft) sweeping landscape',
    'Bird\'s-eye view (1000ft) geometric top-down', 'Dynamic variable altitude flight path'
  ],
  atmospheres: [
    'Dense morning volumetric fog with god rays', 'Golden hour rim lighting with long shadows',
    'Rain-slicked surfaces under streetlights', 'Harsh high-contrast desert noon sun',
    'Cold blue twilight haze with stars', 'Electrical storm with purple lightning arcs',
    'Dusty sepia-toned sandstorm atmosphere', 'Ethereal aurora borealis night glow',
    'Soft overcast diffused light', 'Misty highland drizzle', 'Warm amber sunset glow'
  ]
};

const MODIFIERS = [
  'Wide-angle 14mm lens distortion', 'Anamorphic lens flare', 'High-speed shutter motion freeze',
  'Propeller-wash visible in water/dust', 'Gimbal-stabilized cinematic motion', 'Raw handheld micro-jitters',
  'ND-filter long exposure blur', 'Extreme parallax depth of field'
];

const ENHANCERS = [
  '8K IMAX quality', 'Unreal Engine 5 global illumination', 'Professional color grading',
  'Hyper-realistic textures', 'Masterpiece composition', 'Volumetric atmospheric scattering',
  'Ray-traced reflections', 'High dynamic range'
];

export const DroneGenerator: React.FC<DroneGeneratorProps> = ({ onSaveBlock }) => {
  const [batchSize, setBatchSize] = useState(20);
  const [inputs, setInputs] = useState({
    focus: '',
    movement: '',
    altitude: '',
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
    return `videos[${idx}] = \`- FOCUS: ${data.focus} - MOVEMENT: ${data.movement} - ALTITUDE: ${data.altitude} - ATMOSPHERE: ${data.atmosphere} - MODIFIERS: ${data.modifiers.join(', ')} - ENHANCERS: ${data.enhancers.join(', ')}\`;`;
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
        // Choose exactly 1 random focus per prompt for clean cinematography
        const selectedFocus = getRandom(SUGGESTIONS.focus);

        return constructPrompt(i, {
          focus: selectedFocus,
          movement: getRandom(SUGGESTIONS.movements),
          altitude: getRandom(SUGGESTIONS.altitudes),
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
    if (!inputs.focus) return;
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
      title: isBatch ? `Drone Batch: World Tour` : `Drone: ${inputs.focus.split(',')[0]}`,
      content: result,
      tag: 'Drone',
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
                ? 'bg-cyan-600 border-cyan-500 text-white shadow-lg shadow-cyan-500/20' 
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
              <Navigation className="text-cyan-500" size={28} />
              Cinematic Drone Engine
            </h1>
            <p className="text-slate-400 text-sm">Real-World Aerial Synthesizer. Grounded flight logic.</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-2 px-4 rounded-xl shadow-lg">
                <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest whitespace-nowrap">Count: {batchSize}</label>
                <input 
                  type="range" min="1" max="50" value={batchSize} 
                  onChange={(e) => setBatchSize(parseInt(e.target.value))}
                  className="accent-cyan-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer w-24"
                />
             </div>
            <button
              onClick={handleRandomizeAndGenerateBatch}
              disabled={isGenerating}
              className={`p-3 bg-slate-900 border border-slate-800 text-cyan-400 hover:text-white hover:border-cyan-500/50 rounded-xl transition-all shadow-xl active:scale-95 group relative ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
              title={`Generate ${batchSize} Programmatic Drone Shots`}
            >
              {isGenerating ? <Loader2 size={24} className="animate-spin" /> : <Dices size={24} />}
              <span className="absolute -top-2 -right-2 bg-cyan-600 text-white text-[9px] px-1.5 py-0.5 rounded-full font-black shadow-lg group-hover:scale-110 transition-transform">{batchSize}x</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-slate-900/40 border border-cyan-500/20 rounded-2xl p-6 space-y-8 shadow-2xl">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-cyan-400 tracking-widest flex items-center gap-2">
                    <Globe size={14}/> 1. Real-World Focal Point (200+ Sites)
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. The Amalfi Coast villages..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-cyan-500 outline-none transition-all shadow-inner"
                    value={inputs.focus}
                    onChange={e => setInputs({...inputs, focus: e.target.value})}
                  />
                  {renderSuggestionChips('focus', SUGGESTIONS.focus)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-cyan-400 tracking-widest flex items-center gap-2">
                    <Zap size={14}/> 2. Flight Movement
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. High-speed FPV flight..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-cyan-500 outline-none transition-all shadow-inner"
                    value={inputs.movement}
                    onChange={e => setInputs({...inputs, movement: e.target.value})}
                  />
                  {renderSuggestionChips('movement', SUGGESTIONS.movements)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-cyan-400 tracking-widest flex items-center gap-2">
                    <Mountain size={14}/> 3. Altitude Profile
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. High altitude sweeping..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-cyan-500 outline-none transition-all shadow-inner"
                    value={inputs.altitude}
                    onChange={e => setInputs({...inputs, altitude: e.target.value})}
                  />
                  {renderSuggestionChips('altitude', SUGGESTIONS.altitudes)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-cyan-400 tracking-widest flex items-center gap-2">
                    <Sun size={14}/> 4. Atmospheric Conditions
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Golden hour rim lighting..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-cyan-500 outline-none transition-all shadow-inner"
                    value={inputs.atmosphere}
                    onChange={e => setInputs({...inputs, atmosphere: e.target.value})}
                  />
                  {renderSuggestionChips('atmosphere', SUGGESTIONS.atmospheres)}
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-cyan-400 tracking-widest flex items-center gap-2">
                    <Layers size={14}/> 5. Camera & Lens Modifiers
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {MODIFIERS.map(mod => (
                      <button
                        key={mod}
                        onClick={() => toggleSetItem(setSelectedModifiers, mod)}
                        className={`px-3 py-2 rounded-lg border text-[10px] font-bold transition-all ${
                          selectedModifiers.has(mod) 
                            ? 'bg-cyan-600 border-cyan-400 text-white shadow-lg shadow-cyan-500/20' 
                            : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-cyan-500/40'
                        }`}
                      >
                        {mod}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-cyan-400 tracking-widest flex items-center gap-2">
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
                  disabled={!inputs.focus || isGenerating}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all shadow-xl ${
                    isGenerating 
                      ? 'bg-cyan-900/50 text-cyan-300' 
                      : !inputs.focus 
                        ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-cyan-600 to-teal-600 text-white hover:scale-[1.02] active:scale-95'
                  }`}
                >
                  {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles size={18}/>}
                  {isGenerating ? 'Computing Telemetry...' : 'Capture Realistic Flight'}
                </button>
                <button 
                  onClick={() => {
                    setInputs({ focus: '', movement: '', altitude: '', atmosphere: '' });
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
            <div className={`rounded-3xl border h-[800px] flex flex-col overflow-hidden shadow-2xl transition-all ${result ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-900/20 border-slate-800 border-dashed'}`}>
              <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur-md">
                <span className="text-[10px] font-black uppercase tracking-widest text-cyan-400 flex items-center gap-2">
                  <List size={14} />
                  {isBatch ? 'Realistic Batch Block' : 'Single Flight Assignment'}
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
                          : 'bg-cyan-600 text-white hover:bg-cyan-500 shadow-lg shadow-cyan-500/20'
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
                    <h3 className="text-sm font-bold text-slate-500 mb-2">Grounded Flight Logic Engaged</h3>
                    <p className="text-xs leading-relaxed opacity-60">Engine selects from 200+ real-world sites. Multi-shot batch synthesis active.</p>
                  </div>
                ) : isGenerating ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-sm">
                    <div className="relative">
                      <Loader2 size={48} className="text-cyan-500 animate-spin" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-cyan-400 mt-6 animate-pulse">Scanning Real-World Coordinates...</span>
                  </div>
                ) : (
                  <div className="p-6 h-full font-mono text-[11px] text-cyan-400/90 leading-relaxed whitespace-pre-wrap selection:bg-cyan-500/30 animate-in fade-in duration-700 overflow-x-auto">
                    {result}
                  </div>
                )}
              </div>
              <div className="p-4 bg-slate-950/80 border-t border-slate-800 text-center">
                <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">Master Structure v2.3 • Real-World Drone Engine</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
