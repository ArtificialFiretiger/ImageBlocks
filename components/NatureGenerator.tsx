
import React, { useState, useMemo } from 'react';
import { Sparkles, Save, RotateCcw, Rabbit, Wind, Eye, Zap, Layers, Loader2, Check, Send, Box, Dices, Copy, List, Sun, Waves, TreePine, Snowflake, Anchor } from 'lucide-react';
import { BlockFormData } from '../types';

interface NatureGeneratorProps {
  onSaveBlock: (data: BlockFormData) => void;
}

const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const ECOLOGICAL_GROUPS = [
  {
    id: 'felines',
    label: 'Big Cats & Land Predators',
    species: [
      'Siberian tiger (Panthera tigris altaica)', 'Snow leopard (Panthera uncia)', 'Cheetah (Acinonyx jubatus)', 
      'Jaguar (Panthera onca)', 'Lioness (Panthera leo)', 'Black panther (Panthera onca / Panthera pardus)', 
      'Clouded leopard (Neofelis nebulosa)', 'Grey wolf (Canis lupus)', 'Lynx (Lynx lynx)', 'Caracal (Caracal caracal)',
      'Cougar (Puma concolor)', 'African Leopard (Panthera pardus pardus)', 'Serval (Leptailurus serval)', 
      'Ocelot (Leopardus pardalis)', 'Fossa (Cryptoprocta ferox)', 'Maned Wolf (Chrysocyon brachyurus)', 
      'Dingo (Canis familiaris dingo)', 'African Wild Dog (Lycaon pictus)', 'Coyote (Canis latrans)', 
      'Ethiopian Wolf (Canis simensis)', 'Red Fox (Vulpes vulpes)', 'Wolverine (Gulo gulo)', 
      'Tasmanian Devil (Sarcophilus harrisii)', 'Honey Badger (Mellivora capensis)', 'Spotted Hyena (Crocuta crocuta)', 
      'Brown Hyena (Parahyaena brunnea)', 'Bobcat (Lynx rufus)', 'Marbled Cat (Pardofelis marmorata)', 
      'Flat-headed Cat (Prionailurus planiceps)', 'Fishing Cat (Prionailurus viverrinus)', 'Sand Cat (Felis margarita)', 
      'Black-footed Cat (Felis nigripes)', 'Margay (Leopardus wiedii)', 'Iberian Lynx (Lynx pardinus)', 
      'Amur Leopard (Panthera pardus orientalis)', 'Asiatic Lion (Panthera leo leo)', 'Malayan Tiger (Panthera tigris jacksoni)', 
      'Sumatran Tiger (Panthera tigris sumatrae)', 'Indochinese Tiger (Panthera tigris corbetti)', 'Ghost Bat (Macroderma gigas)', 
      'King Cobra (Ophiophagus hannah)', 'Black Mamba (Dendroaspis polylepis)', 'Komodo Dragon (Varanus komodoensis)'
    ],
    behaviors: [
      'Stealthy descent down a near-vertical rocky incline while tracking prey', 'Pouncing on hidden prey in tall grass', 
      'Stalking through heavy undergrowth', 'Sprinting at high velocity across open savanna', 
      'Roaring in a territorial display at dusk', 'Surveying territory from a high jagged rock', 
      'Hunting in a synchronized pack', 'Camouflaged in dead leaves before a strike',
      'Dragging a heavy kill up into a tree', 'Defending territory against a rival'
    ],
    habitats: [
      'Deep Amazonian rainforest canopy', 'African savanna at sunset', 'High-altitude jagged crags of the Himalayan mountains', 
      'Golden autumn woodland', 'Snow-capped Siberian pine forest', 'Lush tropical valley with mist', 
      'Arid volcanic landscape', 'Red rock canyons of the American West', 'Misty swamp edge', 'Dense bamboo thicket'
    ],
    icon: <Zap size={14} />,
  },
  {
    id: 'marine',
    label: 'Marine & Aquatic Life',
    species: [
      'Great White shark (Carcharodon carcharias)', 'Humpback whale (Megaptera novaeangliae)', 'Orca (Killer whale) (Orcinus orca)', 
      'Manta ray (Mobula alfredi)', 'Blue-ringed octopus (Hapalochlaena)', 'Hammerhead shark (Sphyrnidae)', 
      'Blue whale (Balaenoptera musculus)', 'Colossal squid (Mesonychoteuthis hamiltoni)', 'Swordfish (Xiphias gladius)', 
      'Leatherback sea turtle (Dermochelys coriacea)', 'Whale Shark (Rhincodon typus)', 'Narwhal (Monodon monoceros)', 
      'Bottlenose Dolphin (Tursiops truncatus)', 'Giant Pacific Octopus (Enteroctopus dofleini)', 'Lion\'s Mane Jellyfish (Cyanea capillata)', 
      'Box Jellyfish (Chironex fleckeri)', 'Sperm Whale (Physeter macrocephalus)', 'Green Sea Turtle (Chelonia mydas)', 
      'Moray Eel (Muraenidae)', 'Barracuda (Sphyraena)', 'Dugong (Dugong dugon)', 'Manatee (Trichechus)', 
      'Sea Lion (Otariinae)', 'Elephant Seal (Mirounga)', 'Leopard Seal (Hydrurga leptonyx)', 'Mako Shark (Isurus oxyrinchus)', 
      'Tiger Shark (Galeocerdo cuvier)', 'Bull Shark (Carcharhinus leucas)', 'Oceanic Whitetip Shark (Carcharhinus longimanus)', 
      'Basking Shark (Cetorhinus maximus)', 'Greenland Shark (Somniosus microcephalus)', 'Thresher Shark (Alopias)', 
      'Sawfish (Pristidae)', 'Electric Eel (Electrophorus electricus)', 'Giant Isopod (Bathynomus giganteus)', 
      'Nautilus (Nautilus pompilius)', 'Vampire Squid (Vampyroteuthis infernalis)', 'Mimic Octopus (Thaumoctopus mimicus)', 
      'Reef Triggerfish (Rhinecanthus rectangulus)', 'Sailfish (Istiophorus)', 'Leafy Seadragon (Phycodurus eques)', 
      'Sunfish (Mola mola)', 'Beluga Whale (Delphinapterus leucas)'
    ],
    behaviors: [
      'Investigating with a "spy-hop" head rise above the waterline', 'Breaching high above the waves in a massive splash', 
      'Diving into deep turquoise water through caustic light', 'Navigating intricate coral reefs', 
      'Swimming in a bioluminescent sea at night', 'Struggling against powerful surface currents', 
      'Emerging from the abyssal zone into the light', 'Hunting schools of silver fish', 'Camouflaged against the sandy seabed'
    ],
    habitats: [
      'Deep blue waters at the edge of a kelp forest', 'Pacific coral reef with prismatic sun rays', 'Abyssal ocean zone', 
      'Bioluminescent lagoon under a full moon', 'Pacific island shallow beach', 'Deep sea geothermal vents', 
      'Flooded mangrove swamps', 'Open ocean blue water', 'Rocky underwater canyon', 'Shipwreck reclaimed by nature'
    ],
    icon: <Anchor size={14} />,
  },
  {
    id: 'avian',
    label: 'Birds of Prey & Flight',
    species: [
      'Bald eagle (Haliaeetus leucocephalus)', 'Peregrine falcon (Falco peregrinus)', 'Golden eagle (Aquila chrysaetos)', 
      'Harpy eagle (Harpia harpyja)', 'Common kingfisher (Alcedo atthis)', 'Puffin (Fratercula)', 
      'Secretary bird (Sagittarius serpentarius)', 'Great Horned Owl (Bubo virginianus)', 'Osprey (Pandion haliaetus)', 
      'Red-tailed Hawk (Buteo jamaicensis)', 'Barn Owl (Tyto alba)', 'Eurasian Eagle-Owl (Bubo bubo)', 
      'Snowy Owl (Bubo scandiacus)', 'California Condor (Gymnogyps californianus)', 'Andean Condor (Vultur gryphus)', 
      'Lammergeier (Gypaetus barbatus)', 'Lappet-faced Vulture (Torgos tracheliotos)', 'Kestrel (Falco tinnunculus)', 
      'Gyrfalcon (Falco rusticolus)', 'Goshawk (Accipiter gentilis)', 'Cooper\'s Hawk (Accipiter cooperii)', 
      'Harris\'s Hawk (Parabuteo unicinctus)', 'Black Kite (Milvus migrans)', 'Red Kite (Milvus milvus)', 
      'Martial Eagle (Polemaetus bellicosus)', 'Wedge-tailed Eagle (Aquila audax)', 'Steller\'s Sea Eagle (Haliaeetus pelagicus)', 
      'Philippine Eagle (Pithecophaga jefferyi)', 'Crowned Eagle (Stephanoaetus coronatus)', 'African Fish Eagle (Icthyophaga vocifer)', 
      'Screech Owl (Megascops)', 'Burrowing Owl (Athene cunicularia)', 'Albatross (Diomedeidae)', 'Frigatebird (Fregata)', 
      'Wandering Albatross (Diomedea exulans)', 'Brown Pelican (Pelecanus occidentalis)', 'Shoebill Stork (Balaeniceps rex)', 
      'Marabou Stork (Leptoptilos crumenifer)', 'Blue Jay (Cyanocitta cristata)', 'Raven (Corvus corax)', 
      'Hummingbird (Trochilidae)', 'Toucan (Ramphastidae)'
    ],
    behaviors: [
      'Mid-air high-speed strike with talons outstretched', 'Diving like a bullet into a crystalline stream', 
      'Perched on a gnarled, mossy branch', 'Soaring on thermal updrafts above mountain peaks', 
      'Building an intricate nest on a vertical cliff face', 'Navigating a heavy tropical monsoon storm',
      'Scanning the ground with telescopic vision', 'Displaying vibrant plumage in a courtship dance'
    ],
    habitats: [
      'Jagged coastal cliffs of the Atlantic', 'Crystalline mountain stream in the Rockies', 'Ancient sequoia grove', 
      'Misty Scottish highlands', 'Arctic tundra at dawn', 'Sky-high tropical rainforest canopy', 
      'Arid desert mesa', 'Dense urban skyline at twilight'
    ],
    icon: <Wind size={14} />,
  },
  {
    id: 'arctic',
    label: 'Arctic & Cold Climate',
    species: [
      'Polar bear (Ursus maritimus)', 'Emperor penguin (Aptenodytes forsteri)', 'Arctic fox (Vulpes lagopus)', 
      'Walrus (Odobenus rosmarus)', 'Reindeer (Rangifer tarandus)', 'Snowy owl (Bubo scandiacus)', 
      'Muskox (Ovibos moschatus)', 'Arctic Hare (Lepus arcticus)', 'Arctic Wolf (Canis lupus arctos)', 
      'Narwhal (Monodon monoceros)', 'Ribbon Seal (Histriophoca fasciata)', 'Harp Seal (Pagophilus groenlandicus)', 
      'Weddell Seal (Leptonychotes weddellii)', 'Crabeater Seal (Lobodon carcinophaga)', 'Ross Seal (Ommatophoca rossii)', 
      'Southern Elephant Seal (Mirounga leonina)', 'Gentoo Penguin (Pygoscelis papua)', 'Adélie Penguin (Pygoscelis adeliae)', 
      'Chinstrap Penguin (Pygoscelis antarcticus)', 'King Penguin (Aptenodytes patagonicus)', 'Rockhopper Penguin (Eudyptes chrysocome)', 
      'Macaroni Penguin (Eudyptes chrysolophus)', 'Antarctic Petrel (Thalassoica antarctica)', 'Snow Petrel (Pagodroma nivea)', 
      'Wandering Albatross (Diomedea exulans)', 'South Polar Skua (Stercorarius maccormicki)', 'Antarctic Tern (Sterna vittata)', 
      'Blue Whale (Balaenoptera musculus)', 'Minke Whale (Balaenoptera acutorostrata)', 'Killer Whale (Orcinus orca)', 
      'Sperm Whale (Physeter macrocephalus)', 'Fin Whale (Balaenoptera physalus)', 'Sei Whale (Balaenoptera borealis)', 
      'Ross Sea Killer Whale (Orcinus orca type C)', 'Colossal Squid (Mesonychoteuthis hamiltoni)', 'Antarctic Krill (Euphausia superba)', 
      'Arctic Tern (Sterna paradisaea)', 'Ptarmigan (Lagopus muta)', 'Lemming (Lemmini)', 'Wolverine (Gulo gulo)',
      'Beluga Whale (Delphinapterus leucas)'
    ],
    behaviors: [
      'Sliding down a jagged icy slope into the sea', 'Playing in deep, powdery snow', 
      'Peeking from behind a frozen snow ridge', 'Walking across floating ice floes at twilight', 
      'Navigating a blinding arctic blizzard', 'Fishing in a sub-zero lead in the ice pack',
      'Huddling for warmth in a massive colony', 'Breaching through a thin layer of sea ice'
    ],
    habitats: [
      'Shattered glacial valley', 'Vast Arctic steppe under a winter storm', 'Frozen northern fjords', 
      'Floating ice floes in the North Atlantic', 'Arctic tundra during the midnight sun', 
      'Icebound coastline of Antarctica', 'Underneath a massive ice shelf'
    ],
    icon: <Snowflake size={14} />,
  },
  {
    id: 'others',
    label: 'Exotics & Forest Dwellers',
    species: [
      'African elephant (Loxodonta africana)', 'Grizzly bear (Ursus arctos horribilis)', 'Black rhinoceros (Diceros bicornis)', 
      'Mountain gorilla (Gorilla beringei beringei)', 'Red panda (Ailurus fulgens)', 'Komodo dragon (Varanus kmodoensis)', 
      'Giant panda (Ailuropoda melanoleuca)', 'Sloth (Folivora)', 'Poison dart frog (Dendrobatidae)', 
      'Axolotl (Ambystoma mexicanum)', 'Meerkat (Suricata suricatta)', 'Capybara (Hydrochoerus hydrochaeris)', 
      'Orangutan (Pongo)', 'Chimpanzee (Pan troglodytes)', 'Bonobo (Pan paniscus)', 'Mandrill (Mandrillus sphinx)', 
      'Proboscis Monkey (Nasalis larvatus)', 'Lemur (Lemuroidea)', 'Aye-aye (Daubentonia madagascariensis)', 
      'Tarsier (Tarsiidae)', 'Okapi (Okapia johnstoni)', 'Tapir (Tapirus)', 'Platypus (Ornithorhynchus anatinus)', 
      'Echidna (Tachyglossidae)', 'Tree Kangaroo (Dendrolagus)', 'Quokka (Setonix bachyurus)', 'Koala (Phascolarctos cinereus)', 
      'Wombat (Vombatidae)', 'Sugar Glider (Petaurus breviceps)', 'Kookaburra (Dacelo)', 'Cassowary (Casuarius)', 
      'Emu (Dromaius novaehollandiae)', 'Lyrebird (Menura)', 'Birds of Paradise (Paradisaeidae)', 
      'Red-eyed Tree Frog (Agalychnis callidryas)', 'Leaf-tailed Gecko (Uroplatus)', 'Chameleon (Chamaeleonidae)', 
      'Pangolin (Pholidota)', 'Armadillo (Cingulata)', 'Giant Anteater (Myrmecophaga tridactyla)', 
      'Sun Bear (Helarctos malayanus)', 'Spectacled Bear (Tremarctos ornatus)', 'Giant Forest Hog (Hylochoerus meinertzhageni)'
    ],
    behaviors: [
      'Wading through a flooded swamp', 'Eating fresh bamboo shoots in the mist', 
      'Emerging from a deep subterranean burrow', 'Grooming young in a secluded forest den', 
      'Sunbathing on hot volcanic rocks', 'Protecting the family group from a predator',
      'Swinging through dense jungle vines', 'Digging for insects in rotting logs'
    ],
    habitats: [
      'Flooded mangrove swamp', 'Ancient giant sequoia grove', 'African savanna at dawn', 
      'Verdant Scottish highlands', 'Subterranean limestone cave', 'Steaming geothermal pool in a rainforest', 
      'Deep Eucalyptus forest', 'Remote volcanic island'
    ],
    icon: <TreePine size={14} />,
  }
];

const LIGHTING_SUGGESTIONS = [
  'Golden hour rim lighting highlighting fur texture', 'Harsh high-contrast noon sun casting sharp shadows', 'Soft diffused overcast light through dense canopy',
  'Moonlit silhouettes against a starry sky', 'Dappled sunlight through swaying leaves', 'Electric blue lightning strike illuminating the scene',
  'Volumetric morning mist with god rays', 'Glowing bioluminescent accents', 'Twilight indigo haze',
  'Stormy grey heavy atmosphere with dramatic clouds', 'Prismatic caustic light patterns dancing underwater',
  'Ethereal aurora borealis glow casting green light', 'Warm desert sunset with deep orange gradients'
];

const MODIFIERS = [
  'National Geographic aesthetic', 'Macro extreme detail', 'High-speed shutter freeze',
  'Telephoto lens compression', 'Underwater housing clarity', 'Motion blur for speed',
  'Low-angle hero perspective', 'Aerial drone cinematography', 'Sharp eye-focus',
  'Shallow depth of field with creamy bokeh', 'Extreme wide-angle environmental shot'
];

const ENHANCERS = [
  '8K resolution', 'BBC Earth quality', 'hyper-realistic renders',
  'award-winning wildlife shot', 'perfect composition', 'volumetric scattering',
  'intricate fur and feather detail', 'professional color grading'
];

export const NatureGenerator: React.FC<NatureGeneratorProps> = ({ onSaveBlock }) => {
  const [batchSize, setBatchSize] = useState(20);
  const [inputs, setInputs] = useState({
    species: '',
    behavior: '',
    habitat: '',
    lighting: '',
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
    return `videos[${idx}] = \`- SPECIES: ${data.species} - BEHAVIOR: ${data.behavior} - HABITAT: ${data.habitat} - LIGHTING: ${data.lighting} - MODIFIERS: ${data.modifiers.join(', ')} - ENHANCERS: ${data.enhancers.join(', ')}\`;`;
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
        const group = getRandom(ECOLOGICAL_GROUPS);
        const numSpecies = 1;
        const selectedSpecies = pickN(group.species, numSpecies).join(', ');
        
        return constructPrompt(i, {
          species: selectedSpecies,
          behavior: getRandom(group.behaviors),
          habitat: getRandom(group.habitats),
          lighting: getRandom(LIGHTING_SUGGESTIONS),
          modifiers: pickN(MODIFIERS, 4),
          enhancers: pickN(ENHANCERS, 3)
        });
      });

      setResult(batchLines.join('\n'));
      setIsGenerating(false);
    }, 400);
  };

  const handleGenerate = () => {
    if (!inputs.species) return;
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
      title: isBatch ? `Nature Batch: Multiple Species` : `Nature: ${inputs.species.split('(')[0].trim()}`,
      content: result,
      tag: 'Nature',
      subTag: isBatch ? 'Batch' : 'Wildlife'
    });
    setHasSaved(true);
  };

  const renderCategorizedChips = (field: keyof typeof inputs, getList: (g: typeof ECOLOGICAL_GROUPS[0]) => string[]) => (
    <div className="space-y-3 mt-2 max-h-[350px] overflow-y-auto pr-1 custom-scrollbar">
      {ECOLOGICAL_GROUPS.map(group => (
        <div key={group.id} className="p-2 bg-slate-900/50 border border-slate-800 rounded-lg">
          <div className="flex items-center gap-2 mb-2 px-1">
             <span className="text-slate-500">{group.icon}</span>
             <span className="text-[9px] font-black uppercase text-slate-500 tracking-tighter">{group.label}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {getList(group).map(suggestion => {
              const active = isChipActive(field, suggestion);
              return (
                <button
                  key={suggestion}
                  onClick={() => toggleInputChip(field, suggestion)}
                  className={`px-2 py-1 rounded-md text-[9px] font-bold border transition-all text-left ${
                    active 
                      ? 'bg-lime-600 border-lime-500 text-white shadow-lg shadow-lime-500/20' 
                      : 'bg-slate-950/50 border-slate-800 text-slate-500 hover:text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {suggestion}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex-1 h-full overflow-y-auto bg-slate-950 p-6 md:p-8 custom-scrollbar">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
              <Rabbit className="text-lime-500" size={28} />
              Nature & Wildlife Engine
            </h1>
            <p className="text-slate-400 text-sm">Offline Wildlife Logic. Multi-species action synthesis.</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-2 px-4 rounded-xl shadow-lg">
                <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest whitespace-nowrap">Count: {batchSize}</label>
                <input 
                  type="range" min="1" max="50" value={batchSize} 
                  onChange={(e) => setBatchSize(parseInt(e.target.value))}
                  className="accent-lime-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer w-24"
                />
             </div>
            <button
              onClick={handleRandomizeAndGenerateBatch}
              disabled={isGenerating}
              className={`p-3 bg-slate-900 border border-slate-800 text-lime-400 hover:text-white hover:border-lime-500/50 rounded-xl transition-all shadow-xl active:scale-95 group relative ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
              title={`Generate ${batchSize} Programmatic Wildlife Shots`}
            >
              {isGenerating ? <Loader2 size={24} className="animate-spin" /> : <Dices size={24} />}
              <span className="absolute -top-2 -right-2 bg-lime-600 text-white text-[9px] px-1.5 py-0.5 rounded-full font-black shadow-lg group-hover:scale-110 transition-transform">{batchSize}x</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-slate-900/40 border border-lime-500/20 rounded-2xl p-6 space-y-8 shadow-2xl">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-lime-400 tracking-widest flex items-center gap-2">
                    <Box size={14}/> 1. Species (Local Database)
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Snow Leopard (Panthera uncia)"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-lime-500 outline-none transition-all shadow-inner"
                    value={inputs.species}
                    onChange={e => setInputs({...inputs, species: e.target.value})}
                  />
                  {renderCategorizedChips('species', g => g.species)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-lime-400 tracking-widest flex items-center gap-2">
                    <Zap size={14}/> 2. Natural Behaviors
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Stealthy descent"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-lime-500 outline-none transition-all shadow-inner"
                    value={inputs.behavior}
                    onChange={e => setInputs({...inputs, behavior: e.target.value})}
                  />
                  {renderCategorizedChips('behavior', g => g.behaviors)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-lime-400 tracking-widest flex items-center gap-2">
                    <Waves size={14}/> 3. Scientific Habitats
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Himalayan mountains"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-lime-500 outline-none transition-all shadow-inner"
                    value={inputs.habitat}
                    onChange={e => setInputs({...inputs, habitat: e.target.value})}
                  />
                  {renderCategorizedChips('habitat', g => g.habitats)}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-lime-400 tracking-widest flex items-center gap-2">
                    <Sun size={14}/> 4. Atmospheric Lighting
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. Golden hour rim lighting"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-lime-500 outline-none transition-all shadow-inner"
                    value={inputs.lighting}
                    onChange={e => setInputs({...inputs, lighting: e.target.value})}
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {LIGHTING_SUGGESTIONS.map(suggestion => {
                      const active = isChipActive('lighting', suggestion);
                      return (
                        <button
                          key={suggestion}
                          onClick={() => toggleInputChip('lighting', suggestion)}
                          className={`px-2 py-1 rounded-md text-[9px] font-bold border transition-all text-left ${
                            active 
                              ? 'bg-lime-600 border-lime-500 text-white shadow-lg shadow-lime-500/20' 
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
                  <label className="text-[10px] font-black uppercase text-lime-400 tracking-widest flex items-center gap-2">
                    <Layers size={14}/> 5. Camera & Lens Modifiers
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {MODIFIERS.map(mod => (
                      <button
                        key={mod}
                        onClick={() => toggleSetItem(setSelectedModifiers, mod)}
                        className={`px-3 py-2 rounded-lg border text-[10px] font-bold transition-all ${
                          selectedModifiers.has(mod) 
                            ? 'bg-lime-600 border-lime-400 text-white shadow-lg shadow-lime-500/20' 
                            : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-lime-500/40'
                        }`}
                      >
                        {mod}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-lime-400 tracking-widest flex items-center gap-2">
                    <Eye size={14}/> 6. Cinematic & Quality Enhancers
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
                  disabled={!inputs.species || isGenerating}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all shadow-xl ${
                    isGenerating 
                      ? 'bg-lime-900/50 text-lime-300' 
                      : !inputs.species 
                        ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-lime-600 to-emerald-600 text-white hover:scale-[1.02] active:scale-95'
                  }`}
                >
                  {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles size={18}/>}
                  {isGenerating ? 'Synthesizing...' : 'Capture Single Shot'}
                </button>
                <button 
                  onClick={() => {
                    setInputs({ species: '', behavior: '', habitat: '', lighting: '' });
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
            <div className={`rounded-3xl border h-[800px] flex flex-col overflow-hidden shadow-2xl transition-all ${result ? 'bg-slate-900 border-lime-500/30' : 'bg-slate-900/20 border-slate-800 border-dashed'}`}>
              <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur-md">
                <span className="text-[10px] font-black uppercase tracking-widest text-lime-400 flex items-center gap-2">
                  <List size={14} />
                  {isBatch ? 'Nature Batch Block' : 'Single Shot Block'}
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
                          : 'bg-lime-600 text-white hover:bg-lime-500 shadow-lg shadow-lime-500/20'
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
                    <h3 className="text-sm font-bold text-slate-500 mb-2">Scientific Logic Engaged</h3>
                    <p className="text-xs leading-relaxed opacity-60">The batch engine selects unique species per prompt to visualize biodiversity.</p>
                  </div>
                ) : isGenerating ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-sm">
                    <div className="relative">
                      <Loader2 size={48} className="text-lime-500 animate-spin" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-lime-400 mt-6 animate-pulse">Mixing Ecological Parameters...</span>
                  </div>
                ) : (
                  <div className="p-6 h-full font-mono text-[11px] text-lime-400/90 leading-relaxed whitespace-pre-wrap selection:bg-lime-500/30 animate-in fade-in duration-700 overflow-x-auto">
                    {result}
                  </div>
                )}
              </div>
              <div className="p-4 bg-slate-950/80 border-t border-slate-800 text-center">
                <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">Master Structure v2.1 • Multi-Species Nature Engine</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
