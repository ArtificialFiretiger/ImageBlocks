import fs from 'fs';
import './buildPart14.mjs';

const p14 = JSON.parse(fs.readFileSync('./scripts/mapP14.json', 'utf8'));
const map = { ...p14 };

function addRole(g, r, o, p) {
  if (!map[g]) map[g] = {};
  map[g][r] = { outfits: o, props: p };
}

// ==========================================
// 19. COSMIC HORROR (20 Roles)
// ==========================================
addRole('Cosmic Horror', 'Miskatonic Professor', [
  'Heavy brown tweed three-piece suit with leather elbow patches and ink-stained cuffs',
  'High-collared cream Oxford shirt with a frayed silk necktie tied in a crooked knot',
  'Pinstriped wool trousers with pockets bulging with fossil fragments and yellowed notes',
  'Heavy wool overcoat in dark charcoal with deep pockets for field notebooks',
  'Worn leather oxford shoes with scuffed toes and salt-stained welts from Arkham docks'
], [
  'Leather-bound handwritten translation notebook containing excerpts from the Necronomicon',
  'Solid brass magnifying glass with 10x magnification for examining ancient basalt carvings',
  'Small snub-nosed .32 caliber revolver loaded with six hollow-point rounds for peace of mind',
  'Handheld brass oil storm lantern with spare wick and matches in a tin box',
  'Glass vial of smelling salts used to recover consciousness after eldritch revelations'
]);

addRole('Cosmic Horror', 'Eldritch Cult High Priest', [
  'Floor-sweeping ceremonial robe of iridescent dark green silk that shimmers like fish scales',
  'High-peaked ceremonial cowl hood lined with deep purple velvet concealing the face in shadow',
  'Heavy gold pectoral necklace depicting an ancient cephalopod entity with emerald eyes',
  'Wide embroidered silk sash covered in alien non-Euclidean geometric glyphs',
  'Soft velvet ceremonial slippers that leave damp, briny footprints behind'
], [
  'Wavy-bladed sacrificial dagger forged from non-terrestrial meteoric black iron',
  'Carved soapstone idol of Great Cthulhu with tentacled visage and bat-like wings',
  'Ancient parchment scroll containing the unholy chant: "Ph\'nglui mglw\'nafh Cthulhu..."',
  'Bronze censer emitting thick, sweet smoke of black lotus and dry sea kelp incense',
  'Polished obsidian scrying bowl filled with dark seawater for communicating with the Deep Ones'
]);

addRole('Cosmic Horror', 'Deep-Sea Diver (Innsmouth)', [
  'Heavy vulcanized rubber diving suit with reinforced seams encrusted with dried sea salt',
  'Massive spherical copper diving helmet with three circular thick glass viewports',
  'Heavy lead-weighted chest and back ballast plates suspended by corroded brass chains',
  'Massive lead-soled brass diving boots weighing thirty pounds each for walking ocean floors',
  'Reinforced rubber umbilical air hose connected to a surface pump on an abandoned schooner'
], [
  'Heavy brass diving knife with serrated sawback spine in a threaded bronze leg sheath',
  'Submersible battery-powered search lantern with heavy bullseye glass lens',
  'Handheld pneumatic speargun powered by compressed air for warding off abyssal horrors',
  'Ancient carved stone bas-relief tablet brought up from the sunken ruins of R\'lyeh',
  'Glass specimen jar containing a writhing, bioluminescent deep-sea worm with human teeth'
]);

addRole('Cosmic Horror', 'Asylum Inmate Painter', [
  'Coarse canvas asylum straightjacket with frayed straps and leather buckle closures',
  'Ragged white linen hospital trousers stained with charcoal, black ink, and dried blood',
  'Bare feet with blackened fingernails and charcoal dust ground into callused soles',
  'Disheveled unwashed hair and wild, bloodshot eyes that have stared into the void',
  'Bruised wrists showing ligature marks from leather hospital bed restraints'
], [
  'Charcoal sticks and crushed chalk used for drawing cyclopean cityscapes on padded cell walls',
  'Canvas oil painting depicting a swirling purple vortex opening in the night sky',
  'Secretly hoarded spoon with handle filed down into a sharp point for self-defense',
  'Torn Bible with all holy names carefully crossed out and replaced with alien glyphs',
  'Handwritten diary filled with frantic descriptions of the piper music beyond the stars'
]);

addRole('Cosmic Horror', 'Antique Dealer Occultist', [
  'Vintage dark velvet smoking jacket with quilted satin lapels and bone buttons',
  'Tailored pinstripe trousers with suspenders and deep pockets for magnifying loupes',
  'High-collared black shirt unbuttoned to reveal a strange jade talisman on a silver chain',
  'Soft leather indoor slippers with quiet soles for pacing through dusty antique aisles',
  'Round tortoiseshell reading spectacles perched at the end of a long, inquisitive nose'
], [
  'Locked glass display case containing rare cursed antiquities and Sumerian cylinder seals',
  'Solid gold talisman carved with the Elder Sign to ward off extradimensional entities',
  'Leather-bound auction ledger recording transactions with strange travelers from Innsmouth',
  'Brass microscope for inspecting microscopic glyphs carved on ancient meteorite shards',
  'Heavy cast-iron safe containing a fragment of the original Arabic Al-Azif manuscript'
]);

addRole('Cosmic Horror', 'Lighthouse Keeper', [
  'Heavy dark navy wool pea coat with salt-encrusted collar and anchor buttons',
  'Thick hand-knitted woolen fisherman turtleneck sweater in dark charcoal gray',
  'Heavy duck-canvas work trousers stiffened with brine and grease from the light mechanism',
  'Heavy oiled-leather boots with deep lugged soles for climbing spiral iron stairs',
  'Knitted wool watchman cap pulled low over ears against howling sea gales'
], [
  'Heavy brass clockwork winding key for maintaining the rotation of the giant Fresnel lens',
  'Can of whale oil and box of long sulfur matches for lighting the lighthouse burner wick',
  'Lighthouse daily logbook filled with increasingly erratic entries about things climbing the cliffs',
  'Brass handheld telescope for scanning stormy seas for unnatural glowing green lights',
  'Double-barrel 10-gauge shotgun loaded with heavy buckshot kept beside the light room door'
]);

addRole('Cosmic Horror', 'Antarctic Expedition Doctor', [
  'Heavy sub-zero polar parka lined with wolf fur and stained with strange yellow ichor',
  'Insulated polar bib trousers with reinforced knee patches for working in ice tunnels',
  'Fleece-lined balaclava face mask with breathable vent, frosted with frozen breath',
  'Heavy seal-skin mittens with neck harness cords to prevent dropping in crevasses',
  'Extreme-cold rubberized mukluk boots rated for eighty degrees below zero'
], [
  'Medical dissection kit with bone saws, scalpels, and specimen jars for alien autopsies',
  'Glass sample tube containing frozen black fluid extracted from an Elder Thing specimen',
  'Handheld geological ice pick with hardened steel pick and adze blade',
  'Notebook of anatomical sketches depicting five-lobed alien organisms found in the ice',
  'Portable Primus kerosene stove for melting ice and sterilizing surgical instruments'
]);

addRole('Cosmic Horror', 'Dreamlands Traveler', [
  'Flowing bohemian silk robes patterned with swirling celestial nebulae and silver moons',
  'Layered gossamer shawls that billow gently even in the absence of wind',
  'Soft velvet traveling cloak lined with midnight blue satin embroidered with silver stars',
  'Bare feet or soft velvet slippers that leave no footprints on the enchanted grass',
  'Pouch of strange iridescent silver coins minted in the fantastic city of Celephaïs'
], [
  'Carved silver key that unlocks the seventy steps of light slumber and the Gates of Deeper Slumber',
  'Porcelain flask filled with the sweet dream-wine of Pnath that induces vivid astral projection',
  'Handheld brass astrolabe for navigating the shifting constellations of the Dreamlands',
  'Journal of dream cartography mapping the Enchanted Wood, the river Oukranos, and Kadath',
  'Small jade flute that plays strange otherworldly melodies when blown'
]);

addRole('Cosmic Horror', 'Arkham Sanitarium Nurse', [
  'Starched white nurse uniform dress with stiff standing collar and pearl buttons',
  'Crisp white linen nurse cap pinned securely to swept-back hair with bobby pins',
  'White cotton apron with deep pockets for holding keys, sedatives, and gauze rolls',
  'White nursing support stockings and comfortable rubber-soled nursing duty shoes',
  'Silver nurse watch pinned upside-down on the left lapel for timing patient pulses'
], [
  'Heavy steel ring of keys granting access to the violent ward in the basement annex',
  'Glass syringe and metal carry case loaded with potent chloral hydrate sedatives',
  'Leather restraint straps with heavy brass buckles for securing thrashing patients',
  'Clipboard with patient observation logs noting unnatural nightly screaming in cell 13',
  'Pocket Bible with a pressed four-leaf clover kept for personal spiritual protection'
]);

addRole('Cosmic Horror', 'Private Investigator (Arkham)', [
  'Rumpled charcoal tweed overcoat with frayed cuffs and tobacco-stained collar',
  'Felt fedora hat pulled low over tired, bloodshot eyes that have seen too much',
  'Worn wool suit jacket with unbuttoned vest and loosened dark necktie',
  'Scuffed leather dress shoes with worn-down heels from endless cobblestone stakeouts',
  'Stout leather belt with a holster for a concealed service revolver on the hip'
], [
  '.38 Special Colt Police Positive revolver with six rounds in the cylinder',
  'Spiral-bound case notebook filled with suspect interviews, street maps, and occult sketches',
  'Brass Zippo lighter and a battered tin of unfiltered Chesterfield cigarettes',
  'Pewter hip flask filled with rye whiskey for steadying trembling hands',
  'Torn photograph of a missing Arkham University student last seen near the river bluffs'
]);

addRole('Cosmic Horror', 'Alien Hybrid Villager', [
  'Mismatched, ill-fitting coarse woolen fisherman sweater with frayed collar and cuffs',
  'Stained canvas work trousers tied with rough hemp rope instead of a belt',
  'Wide-brimmed oilskin fisherman hat pulled down low to shade wide, unblinking fish eyes',
  'High rubber boots with mud-stained soles smelling strongly of rotting sea kelp and dead fish',
  'Heavy wool scarf wrapped tightly around the throat to conceal deep gill slits in neck'
], [
  'Heavy rusted iron fish-scaling knife with curved bone handle in a wooden sheath',
  'Woven wicker basket containing strange deep-sea fish with bioluminescent fins',
  'Antique gold piece of bizarre non-human craftsmanship depicting sea monsters',
  'Carved bone effigy of Father Dagon worn secretly beneath the woolen sweater',
  'Heavy iron key to the padlocked Esoteric Order of Dagon meeting hall door'
]);

addRole('Cosmic Horror', 'Forbidden Grimoire Translator', [
  'Dark velvet scholar robe with wide sleeves and hood, lined with faded silk',
  'High-collared linen shirt with ink-stained collar and bone buttons',
  'Tailored dark wool trousers tucked into soft leather slippers',
  'Magnifying reading spectacles with dark amber-tinted lenses to protect from cursed text glare',
  'Soft white cotton handling gloves used for turning hundred-year-old vellum pages'
], [
  'Heavy iron-bound copy of the "De Vermis Mysteriis" chained securely to a reading desk',
  'Bottle of permanent iron-gall ink and fine steel dip pens for transcribing alien scripts',
  'Bronze incense burner filled with burning sage and frankincense to ward off possessing spirits',
  'Handwritten lexicon translating ancient Aklo and R\'lyehian glyphs into Latin',
  'Silver hand bell used for ringing emergency alerts if an entity begins manifesting'
]);

addRole('Cosmic Horror', 'Underground Speleologist', [
  'Heavy-duty abrasion-resistant Cordura exploration suit with mud stains and cave slime',
  'Rigid caving helmet equipped with dual ultra-bright LED headlamps and battery pack',
  'Neoprene elbow and knee protectors strapped over the exterior of the caving suit',
  'Heavy waterproof rubber wellington boots with deep mud-gripping lugged tread',
  'Chest harness rigged with specialized ascenders and descending gear for deep shafts'
], [
  'Mechanical ascender and descender system for descending bottomless subterranean abysses',
  'Handheld radiation and air-quality gas detector with crackling Geiger speaker',
  'High-powered halogen searchlight for illuminating cyclopean subterranean cavern pillars',
  'Geological rock hammer for chipping samples off strange non-terrestrial rock formations',
  'Spool of luminous yellow guideline cord for marking the way back to the surface'
]);

addRole('Cosmic Horror', 'Occult Bibliophile', [
  'Classic three-piece dark wool suit with velvet collar trim and brass watch chain',
  'Fine linen dress shirt with starched wing collar and silk ascot tie',
  'Tailored charcoal trousers over polished leather balmoral boots',
  'Heavy cashmere overcoat in deep raven black for visiting secretive private auctions',
  'Tortoiseshell reading glasses on a delicate gold chain around the neck'
], [
  'First-edition copy of "Cultes des Goules" by the Comte d\'Erlette in a velvet slipcase',
  'Ivory-handled bone paper knife used for carefully opening uncut historic book leaves',
  'Solid brass magnifying glass with 8x triplet lens for inspecting printer colophons',
  'Leather briefcase with double brass combination locks holding rare occult manuscripts',
  'Private auction catalog marked with secret bidding codes for forbidden book lots'
]);

addRole('Cosmic Horror', 'Mad Astrologer', [
  'Floor-length midnight blue velvet robe embroidered with gold constellations and astrological sigils',
  'Pointed astrological scholar cap adorned with silver crescent moons and glass beads',
  'Layered silk sashes wrapped around the waist holding brass measuring instruments',
  'Soft leather slippers embroidered with silver stars on the toes',
  'Wild untrimmed gray beard and hair adorned with small brass constellation charms'
], [
  'Massive brass celestial telescope pointed at the dark void between the stars',
  'Handheld brass astrolabe and planisphere for tracking the alignment of the dread stars',
  'Leather-bound astrological ledger filled with calculations for when the stars will be right',
  'Horoscope chart for the cosmos showing the impending return of the Great Old Ones',
  'Hourglass filled with glowing luminescent sand from the plateau of Leng'
]);

addRole('Cosmic Horror', 'Alien Abductee', [
  'Disheveled civilian flannel shirt worn over a faded gray t-shirt with stretched collar',
  'Faded blue denim jeans with grass stains and scorch marks around the cuffs',
  'Mismatched socks and unlaced sneakers showing signs of running through dense woods',
  'Distressed military field jacket with empty pockets and torn lining',
  'Bruised neck showing small triangular puncture scars glowing faintly under blacklight'
], [
  'Small metallic implant removed from behind the ear, resting in a glass specimen vial',
  'Audio voice recorder containing hypnotic regression therapy sessions describing the grey beings',
  'Battered polaroid camera with blurry photographs of glowing disc-shaped craft in night sky',
  'Notebook filled with compulsive, repetitive hand-drawn maps of the Zeta Reticuli star system',
  'Handheld radio that emits strange static pulses whenever approaching UFO landing sites'
]);

addRole('Cosmic Horror', 'Wharf Longshoreman', [
  'Heavy wool cable-knit fisherman sweater smelling of diesel fuel, salt water, and fish oil',
  'Heavy oilskin waterproof overalls with heavy brass buckle suspenders over boots',
  'Heavy steel-toed rubber dock boots with slip-resistant traction soles for slimy piers',
  'Frayed canvas flat cap pulled down against icy North Atlantic drizzle',
  'Heavy split-cowhide work gloves stiffened with seawater and fish scales'
], [
  'Heavy forged-steel cargo hook with turned wooden handle for hauling wooden crates',
  'Heavy crowbar used for prying open suspicious sealed shipping crates from South America',
  'Kerosene hurricane lantern with brass wire cage for night shifts on the foggy pier',
  'Flask of cheap rum shared among dockworkers during midnight cargo unloading',
  'Shipping manifest clipboard listing unmarked wooden boxes consigned to the university museum'
]);

addRole('Cosmic Horror', 'Gargoyle Stone Carver', [
  'Heavy split-leather stonemason apron scarred with stone chips and chisel cuts',
  'Coarse linen work smock with sleeves rolled high over muscular dust-coated forearms',
  'Heavy duck-canvas work trousers reinforced with double front knee patches',
  'Stout steel-toed leather work boots with thick soles to resist falling stone blocks',
  'Protective wire-mesh safety goggles shielding eyes from flying granite shards'
], [
  'Set of hardened carbon-steel stone carving chisels, gouges, and pointing tools in a canvas roll',
  'Three-pound forged steel mason hammer with balanced hickory handle',
  'Unfinished granite gargoyle carving whose grotesque features seem to shift in the dark',
  'Sketchbook filled with designs of non-Euclidean architectural arches and alien faces',
  'Plaster cast of a strange fossilized claw found embedded inside a block of quarry marble'
]);

addRole('Cosmic Horror', 'Shadow-Stalked Sleuth', [
  'Dark water-resistant trench coat with collar turned up against driving rain and shadows',
  'Dark fedora hat pulled low over brow to conceal face from watchers across the street',
  'Dark charcoal wool suit with comfortable sneakers replacing loud dress shoes',
  'Fleece-lined leather gloves for gripping cold fire escape ladders during escapes',
  'Dark polarized sunglasses worn even on foggy nights to protect from strange light flashes'
], [
  '.45 caliber semi-automatic pistol with two spare magazines in a shoulder rig',
  'Handheld mirror used for checking around corners without exposing the head to line of sight',
  'Pocket cassette recorder documenting the strange synchronized clicking sounds in the walls',
  'Set of high-quality stainless steel lock picks in a folding leather wallet',
  'Map of the city marked with red pins showing locations where people have vanished without trace'
]);

addRole('Cosmic Horror', 'Dimensional Rift Physicist', [
  'Sterile white cleanroom lab coat with lead-lined apron worn beneath for radiation shielding',
  'Charcoal research polo shirt with electromagnetic field monitoring badge on lapel',
  'Comfortable research trousers with non-magnetic titanium belt buckle',
  'Anti-static grounding lab shoes with conductive carbon inserts in soles',
  'Polarized laser safety goggles with heads-up display projecting dimensional wave frequencies'
], [
  'Handheld quantum flux sensor measuring micro-tears in the fabric of local spacetime',
  'High-voltage tachyon particle emitter wand capable of briefly sealing small dimensional rifts',
  'Transparent glass datapad displaying real-time calculations of extra-dimensional manifold stability',
  'Magnetic containment cylinder holding a sample of glowing purple void matter',
  'Emergency panic button beacon that triggers an instant laboratory electromagnetic pulse wipe'
]);

console.log('Cosmic Horror loaded.');

// ==========================================
// 20. SOLAR PUNK (20 Roles)
// ==========================================
addRole('Solar Punk', 'Vertical Farm Architect', [
  'Breathable lightweight organic hemp linen tunic in natural beige with green leaf embroidery',
  'Flexible technical cargo trousers made from recycled ocean plastics with tool loops',
  'Lightweight breathable mesh trail sneakers with high-traction recycled rubber soles',
  'Wide-brimmed woven bamboo sun hat with integrated flexible solar panel charging rim',
  'Natural cotton utility apron fitted with pruners, soil testing probes, and seed pouches'
], [
  'Holographic architectural tablet projecting real-time 3D vertical aeroponic tower models',
  'Handheld soil nutrient and microbial health sensor with digital OLED display',
  'Titanium bypass pruning shears for harvesting vertical hydroponic salad greens',
  'Seed vault canister containing hundreds of heirloom organic crop seeds in sealed glass ampoules',
  'Stainless steel reusable water flask with built-in solar UV water sterilization cap'
]);

addRole('Solar Punk', 'Solar Grid Engineer', [
  'Lightweight high-visibility solar technician vest in bright yellow with silver reflective stripes',
  'Durable ripstop work trousers with reinforced knees and dedicated multimeter pockets',
  'Breathable moisture-wicking organic cotton work shirt with roll-up sleeve tabs',
  'Steel-toed lightweight work boots with electrical hazard rating and solar charging heel sensors',
  'UV-blocking polarized work safety glasses with integrated heads-up power telemetry'
], [
  'Precision digital solar panel efficiency analyzer and thermal imaging camera',
  'High-voltage insulated technician screwdriver set with ergonomic bamboo handles',
  'Spool of flexible superconducting graphene wiring for high-efficiency micro-grids',
  'Portable lithium-iron-phosphate power storage pack with dual USB-C and AC solar inputs',
  'Drone controller console for piloting autonomous solar panel cleaning and inspection drones'
]);

addRole('Solar Punk', 'Mycelium Bio-Builder', [
  'Comfortable linen overalls grown from biodegradable bio-composites and hemp fibers',
  'Moisture-wicking organic cotton long-sleeve shirt with fungal spore print designs',
  'Reinforced natural rubber gardening clogs with natural cork insoles',
  'Lightweight breathable sun visor made from compressed mycelium leather',
  'Heavy split-hemp work gloves for handling raw organic growth substrate blocks'
], [
  'Mycelium culture inoculation spray gun loaded with fast-growing structural fungus spores',
  'Digital temperature and humidity environmental sensor probe for bio-brick curing chambers',
  'Carved wooden spore dispersal shaker containing mushroom strains engineered for water purification',
  'Sample block of ultra-lightweight structural mycelium foam with compressive strength of concrete',
  'Detailed botanical growth ledger detailing structural building curing cycles'
]);

addRole('Solar Punk', 'Algae Bio-Fuel Chemist', [
  'Crisp white laboratory coat woven from algae-based bio-polymers with green pocket accents',
  'Comfortable organic bamboo-fiber scrubs in sage green with breathable mesh panels',
  'Ergonomic slip-resistant laboratory clogs made from algae foam (Bloom materials)',
  'Lightweight protective lab glasses with blue-light filtration and anti-fog coating',
  'Nitrile-alternative biodegradable laboratory gloves for chemical processing'
], [
  'Clear glass bioreactor flask glowing with vibrant green photosynthetic microalgae',
  'Handheld digital refractometer for measuring biofuel lipid concentration in algal slurries',
  'Stainless steel microfluidic testing cassette for rapid genetic sequencing of algae strains',
  'Insulated thermal transport container holding living cultures of hydrogen-producing spirulina',
  'Electronic pipette with digital volume display and disposable bio-plastic tips'
]);

addRole('Solar Punk', 'Community Eco-Mayor', [
  'Tailored two-piece suit crafted from natural nettle fiber and organic undyed linen',
  'Bespoke embroidered silk tie patterned with native pollinator bees and wildflowers',
  'Crisp organic cotton button-down dress shirt with mother-of-pearl recycled shell buttons',
  'Tailored trousers with clean pressed creases over handmade vegetable-tanned leather oxfords',
  'Lapel pin cast in recycled bronze depicting the town solar sunburst symbol'
], [
  'Community town-hall voting datapad with participatory direct-democracy civic software',
  'Solid brass ceremonial spade used for planting native fruit trees in public urban parks',
  'Leather-bound municipal charter scroll documenting the city zero-waste sustainability laws',
  'Handmade wooden gavel carved from fallen urban oak wood for conducting council meetings',
  'Ceramic mug of community-grown herbal mint tea on a cork presentation coaster'
]);

addRole('Solar Punk', 'Wind Turbine Climber', [
  'High-visibility bright orange wind technician harness suit with integrated fall-arrest D-rings',
  'Reinforced climbing trousers with Schoeller Kevlar knee patches for climbing tower ladders',
  'Climbing helmet with integrated LED headlamp, chin strap, and ear protection comms',
  'Heavy leather climbing gloves with reinforced palms and touch-screen conductive index fingertips',
  'Technical climbing boots with stiff carbon shanks for standing on narrow tower platforms'
], [
  'Dual shock-absorbing elastic lanyard lines with large aluminum scaffolding snap hooks',
  'Ultrasonic non-destructive testing wand for detecting internal composite blade cracks',
  'Digital anemometer wind-speed gauge measuring real-time wind gusts at 300 feet elevation',
  'Compact torque multiplier wrench for tightening massive turbine hub mounting bolts',
  'Two-way tactical radio linking directly to the ground base safety management crew'
]);

addRole('Solar Punk', 'Pollinator Drone Keeper', [
  'Lightweight organic cotton beekeeper smock in clean white with fine mesh face veil',
  'Breathable linen cargo pants with dedicated compartments for micro-drone docking bays',
  'Comfortable canvas espadrille sneakers with natural jute soles for quiet garden walking',
  'Soft deerskin handling gloves allowing fine dexterity for repairing miniature mechanical wings',
  'Wide leather belt supporting a battery charging dock for eight miniature drone bees'
], [
  'Swarm of six solar-powered biomimetic micro-drone bees that assist in flower pollination',
  'Handheld drone swarm controller tablet displaying pollination coverage heat maps of urban orchards',
  'Glass vial of synthetic floral pheromone attractant for guiding pollinator swarms to crops',
  'Micro-soldering iron powered by a rechargeable lithium battery for delicate wing repairs',
  'Jar of raw urban honey harvested from rooftop community beehives'
]);

addRole('Solar Punk', 'Urban Herbalist Healer', [
  'Flowing earthy green wrap dress woven from organic eucalyptus Tencel fabric',
  'Hand-embroidered linen apron featuring colorful botanical illustrations of medicinal herbs',
  'Comfortable natural cork sandals with soft suede straps and ergonomic arch support',
  'Hair adorned with fresh sprigs of fragrant lavender and dried chamomile flowers',
  'Pouch of dried medicinal seeds and roots tied securely around the waist'
], [
  'Solid granite mortar and pestle for grinding dried herbs, roots, and tree barks',
  'Set of amber glass apothecary bottles filled with tinctures of echinacea, valerian, and elderberry',
  'Handheld steam distiller for extracting pure essential oils from garden mint and rosemary',
  'Handwritten herbal pharmacopeia detailing natural remedies for common urban ailments',
  'Stainless steel tea infuser ball and ceramic teapot steaming with herbal restorative brew'
]);

addRole('Solar Punk', 'Kinetic Sculptor Artist', [
  'Splattered denim artist work smock made from upcycled vintage cotton jeans',
  'Comfortable hemp canvas trousers with deep pockets for wrenches, bolts, and calipers',
  'Protective brass-framed welding goggles with flip-up tinted lenses for metal fabrication',
  'Stout leather workshop boots with reinforced steel toe caps and oil-resistant soles',
  'Heavy split-cowhide work gloves for handling polished copper and aluminum sheet metal'
], [
  'Delicate wind-powered kinetic sculpture of spinning copper leaves and glass prisms',
  'Portable micro-arc welder powered by an ultra-capacitor battery pack',
  'Set of precision metal snips, ball-peen hammers, and curved metal-forming stakes',
  'Digital CAD drafting tablet displaying wind-flow aerodynamic stress calculations',
  'Jar of natural beeswax polish for protecting outdoor bronze kinetic art installations'
]);

addRole('Solar Punk', 'Permaculture Landscape Designer', [
  'Earth-toned organic cotton utility vest with multiple pockets for seeds, maps, and tools',
  'Durable hemp cargo pants reinforced with double knee patches for kneeling in soil',
  'Wide-brimmed felt sun hat with a breathable mesh crown band and chin strap',
  'Rugged waterproof hiking boots made from vegetable-tanned leather and recycled rubber',
  'Leather tool belt equipped with a folding soil knife, trowel, and measuring tape'
], [
  'Handheld A-frame level tool for marking water-retaining swale contours across hillsides',
  'Detailed topographic permaculture master plan showing food forests, swales, and ponds',
  'Stainless steel soil core sampling probe for analyzing topsoil depth and organic humus layers',
  'Packet of nitrogen-fixing clover and native wildflower seeds for revitalizing damaged soil',
  'Brass compass and solar pathfinder tool for mapping sunlight angles throughout the seasons'
]);

addRole('Solar Punk', 'Solar-Sail Glider Pilot', [
  'Ultra-lightweight aerodynamic flight suit made of breathable windproof recycled nylon',
  'Ergonomic flight harness with padded shoulder straps and quick-release carabiner mounts',
  'Sleek composite flight helmet with tinted polarized visor and integrated altimeter HUD',
  'Supple leather pilot gloves with conductive fingertip pads for flight navigation screens',
  'High-top trail running shoes with sticky rubber soles for high-altitude mountain launches'
], [
  'Collapsible carbon-fiber hang-glider wings overlaid with flexible solar photovoltaic skin',
  'Wrist-mounted flight variometer measuring rate of climb in rising thermal updrafts',
  'Compact emergency ballistic parachute deployment handle mounted on chest harness',
  'Two-way aviation radio transceiver for coordinating flights with local thermal soaring clubs',
  'Detailed topographic thermal soaring map showing mountain wave lift zones and landing fields'
]);

addRole('Solar Punk', 'Aquaponic Fish Farmer', [
  'Water-resistant organic cotton smock with neoprene forearm sleeves for working in fish tanks',
  'Quick-drying nylon cargo shorts with drain grommets and water-sealed zipper pockets',
  'Heavy-duty non-slip deck boots made from natural vulcanized rubber',
  'Breathable cotton baseball cap with solar-powered mini cooling fan on the visor',
  'Lightweight neoprene fishing gloves with textured silicone grip palms'
], [
  'Handheld digital water quality multi-meter measuring dissolved oxygen, pH, and ammonia',
  'Fine-mesh fish transfer net with smooth bamboo handle for gentle fish handling',
  'Bucket of organic duckweed and black soldier fly larvae pellets for feeding tilapia fish',
  'Aquaponic system plumbing wrench and spare bio-filter bacterial inoculation sponges',
  'Underwater inspection camera displaying healthy fish schools swimming among plant roots'
]);

addRole('Solar Punk', 'Upcycling Fashion Weaver', [
  'Avant-garde patchwork jacket constructed from hundreds of recycled silk and linen fabric scraps',
  'High-waisted trousers woven from recycled denim yarn with colorful natural plant dye stripes',
  'Chic handmade sandals crafted from discarded automobile tire tread and soft leather straps',
  'Statement necklace made of polished sea glass, brass watch gears, and wooden beads',
  'Measuring tape draped effortlessly around the neck like an elegant fashion scarf'
], [
  'Portable wooden hand-loom with warping pegs for weaving custom recycled yarn textiles',
  'Pair of vintage forged-steel tailor shears with razor-sharp brass-riveted blades',
  'Assortment of natural plant dye pots containing madder root, indigo, and marigold extracts',
  'Sketchbook filled with zero-waste clothing pattern layouts and fashion sketches',
  'Wooden sewing kit box stocked with wooden spools of organic cotton thread and bone needles'
]);

addRole('Solar Punk', 'Bio-Acoustic Ecologist', [
  'Muted forest-green technical softshell jacket with sound-absorbing micro-fiber lining',
  'Durable ripstop field pants with silent zippers and reinforced water-resistant seat',
  'Breathable waterproof trail hiking boots with quiet vibram soles for silent forest tracking',
  'Lightweight boonie sun hat with mosquito netting attachment and foliage loops',
  'Ergonomic shoulder harness supporting heavy audio recording hardware and headphones'
], [
  'High-sensitivity parabolic reflector microphone dish for capturing distant bird songs',
  'Studio-grade field audio recorder with 32-bit float recording for zero sound distortion',
  'Professional monitoring headphones with noise-canceling circumaural earcups',
  'Tablet computer running real-time AI bio-acoustic species identification software',
  'Set of autonomous solar-powered audio recording units for deploying in nature reserves'
]);

addRole('Solar Punk', 'Geothermal Heating Tech', [
  'Durable flame-retardant utility coveralls in earth-brown with safety reflective piping',
  'Heavy-duty technician tool belt loaded with pipe wrenches, pressure gauges, and sealant',
  'Protective thermal work gloves capable of handling piping carrying 200-degree steam',
  'Steel-toed waterproof work boots with oil-resistant vulcanized rubber lugged soles',
  'Safety hard hat with integrated flip-down face shield and LED work light'
], [
  'Infrared thermal imaging camera for detecting underground geothermal heat pipe leaks',
  'Heavy forged-steel pipe wrench for tightening high-pressure ground-loop valves',
  'Digital pressure manifold gauge with Bluetooth telemetry for balancing heating loops',
  'Canister of biodegradable non-toxic propylene glycol geothermal heat-transfer fluid',
  'Subterranean geological ground-temperature probe with 50-foot extension cable'
]);

addRole('Solar Punk', 'Zero-Waste Chef', [
  'Immaculate chef coat crafted from breathable organic hemp linen with bamboo buttons',
  'Comfortable striped cotton kitchen trousers with elastic waistband and deep pockets',
  'Non-slip closed-toe kitchen clogs with orthopedic cork footbeds for long shifts',
  'Crisp linen chef apron tied securely with long waist ties holding a tasting spoon',
  'Neat cotton skull cap keeping hair secure during high-speed dinner service'
], [
  'Hand-forged Damascus steel chef knife with stabilized maple burl wood handle',
  'Ceramic fermentation crock filled with naturally bubbling seasonal wild kimchi',
  'Dehydrator tray filled with fruit peel leathers and vegetable powder seasonings',
  'Wooden recipe notebook filled with innovative recipes utilizing food scraps and stems',
  'Set of stainless steel tasting spoons and precision plating tweezers in a leather roll'
]);

addRole('Solar Punk', 'Solar Boat Ferry Captain', [
  'Classic navy blue maritime deck coat made from waterproof recycled ocean canvas',
  'Comfortable white linen captain shirt with embroidered solar propeller crest on collar',
  'Khaki deck trousers with water-repellent coating over non-marking boat shoes',
  'Traditional naval peaked captain cap with embroidered gold solar leaf wreath insignia',
  'Polarized marine sunglasses with floating neck strap and anti-glare blue lenses'
], [
  'Solar electric boat helm console displaying battery percentage, solar input, and GPS speed',
  'Solid brass ship bell mounted on the bridge for sounding ceremonial docking chimes',
  'Detailed nautical navigation chart of the city river canal network and solar charging docks',
  'Handheld VHF marine radio transceiver for communicating with river traffic control',
  'Heavy woven hemp docking line with spliced eye loop for securing the solar ferry to piers'
]);

addRole('Solar Punk', 'Tree-Canopy Bridge Weaver', [
  'Lightweight aerial arborists harness with padded leg loops and forged aluminum D-rings',
  'Flexible ripstop climbing pants with reinforced knees and chainsaw protection fibers',
  'Breathable moisture-wicking compression shirt with high collar shielding from bark scrapes',
  'Arborist climbing helmet with integrated mesh face visor and peltor hearing protection',
  'Flexible high-traction tree climbing boots with aggressive sticky rubber heel bails'
], [
  'Spool of living ficus root grafting tape used for training living tree-root bridges',
  'Pair of mechanical tree ascenders and 200-foot static arborist climbing rope',
  'Precision hand folding pruning saw with razor-sharp Japanese pull-teeth for shaping limbs',
  'Botanical hormone paste in a squeeze tube for accelerating natural bark branch grafting',
  'Laser distance meter for calculating bridge span tension and living load capacities'
]);

addRole('Solar Punk', 'Micro-Hydro Technician', [
  'Waterproof breathable wading overalls with reinforced knees and adjustable shoulder straps',
  'Thermal long-sleeve merino wool base layer shirt providing warmth in cold mountain streams',
  'Heavy-duty river wading boots with sticky felt soles for gripping slippery mossy rocks',
  'Durable waterproof technician jacket with sealed storm zippers and hood',
  'Neoprene water gloves keeping hands warm while adjusting submerged water turbine blades'
], [
  'Modular Pelton wheel micro-hydro turbine unit capable of generating 1 kW from stream flow',
  'Digital flow-meter instrument for measuring water velocity and flow rate in cubic feet per second',
  'Heavy-duty waterproof multimeter for testing voltage output from stream generators',
  'Set of stainless steel wrenches and replacement ceramic turbine bearing assemblies',
  'Detailed hydrological watershed map showing seasonal stream flow volumes and drop heads'
]);

addRole('Solar Punk', 'Open-Source Seed Archivist', [
  'Comfortable organic cotton smock with oversized bellows pockets for storing seed packets',
  'Earth-toned linen trousers with reinforced pockets for labeling pens and magnifying loupes',
  'Comfortable handmade leather moccasins with flexible soles for walking garden rows',
  'Hand-woven straw sun hat draped with a natural linen neck shade cloth',
  'Leather field journal belt pouch holding airtight seed storage envelopes'
], [
  'Cryogenic seed storage canister filled with rare heritage heirloom tomato and bean seeds',
  'Precision electronic micro-scale for counting and weighing delicate flower seeds',
  'Handheld digital microscope with USB connection for inspecting seed germination embryos',
  'Open-source seed genetics ledger documenting public-domain breeding rights for food crops',
  'Wooden seed drying rack with fine stainless steel mesh screens for harvest curing'
]);

console.log('Solar Punk loaded.');

// Export checkpoint
fs.writeFileSync('./scripts/mapP15.json', JSON.stringify(map, null, 2));
console.log('Total Genres:', Object.keys(map).length);
for (const g of Object.keys(map)) {
  console.log(`  - ${g}: ${Object.keys(map[g]).length} roles`);
}
