export interface FilmSetGenrePack {
  id: string;
  label: string;
  locations: string[];
  backdrops: string[];
  props: string[];
  lighting: string[];
  tones: string[];
}

export const FILM_SET_GENRES: FilmSetGenrePack[] = [
  {
    id: 'noir-crime',
    label: 'Noir & Crime',
    locations: [
      '1940s private investigator office',
      'Rain-slicked brick alley behind a jazz club',
      'Empty late-night diner booth by rain-streaked glass',
      'Dimly lit police interrogation room',
      'Abandoned waterfront warehouse dock',
      'Art-deco hotel lobby after midnight',
    ],
    backdrops: [
      'Frosted glass door with stenciled office lettering',
      'Slatted wooden Venetian blinds over fire-escape windows',
      'Wet cobblestone street flanked by brownstone facades',
      'Exposed brick warehouse walls with corrugated steel shutters',
      'Tiled subway platform with arched pillars',
    ],
    props: [
      'Green banker lamp and brass desk fan',
      'Bakelite rotary telephone and overflowing glass ashtray',
      'Manila case folders, typewriter, and coffee-ringed ledger',
      'Vintage fedora on a bentwood coat rack',
      'Flickering red neon cocktail sign reflected in puddles',
      'Red payphone booth with cracked glass pane',
    ],
    lighting: [
      'Hard chiaroscuro shadow stripes through Venetian blinds',
      'Sodium-vapor streetlamp cutting through thick rain mist',
      'Single overhead swinging tungsten bare bulb',
      'Cold blue moonlight balanced with warm desk lamp spill',
    ],
    tones: ['Gritty cynicism', 'Suspenseful stillness', 'Rain-soaked solitude', 'Hardboiled mystery'],
  },
  {
    id: 'scifi-cyberpunk',
    label: 'Sci-Fi & Cyberpunk',
    locations: [
      'Abandoned neon noodle market alley',
      'Brutalist orbital docking bay corridor',
      'Empty cybernetics repair workshop',
      'Subterranean server vault atrium',
      'Rainy rooftop helipad overlooking megacity towers',
      'Sterile white cryo-sleep stasis chamber',
    ],
    backdrops: [
      'Wet concrete brutalist walls layered with power conduits',
      'Towering glass atrium facing a holographic billboard skyline',
      'Hexagonal titanium bulkhead doors with warning stripes',
      'Modular polymer lab panels with recessed LED strips',
      'Steam-venting grated steel catwalk over a dark chasm',
    ],
    props: [
      'Bank of humming CRT diagnostic monitors and dangling cables',
      'Holographic terminal table glowing with wireframe maps',
      'Hydraulic workbench lined with micro-soldering rigs',
      'Sealed bio-containment canisters on steel shelving',
      'Weathered vending machine emitting pale cyan light',
      'Coil-wrapped floor cabling and stacked polycarbonate crates',
    ],
    lighting: [
      'Electric cyan and magenta neon spill on wet asphalt',
      'Cold overhead LED strip arrays with volumetric steam haze',
      'Pulsing amber emergency beacons down an empty corridor',
      'Crisp rim light through frosted polycarbonate panels',
    ],
    tones: ['High-tech isolation', 'Dystopian humidity', 'Clinical precision', 'Neon melancholy'],
  },
  {
    id: 'period-historical',
    label: 'Period & Historical',
    locations: [
      'Candlelit Georgian grand library',
      '1920s railway dining car interior',
      'Empty Victorian apothecary shop',
      'Renaissance stone courtyard cloister',
      'Sun-drenched medieval monastery scriptorium',
      '1890s European opera house stage and empty stalls',
    ],
    backdrops: [
      'Floor-to-ceiling mahogany bookshelves with rolling brass ladder',
      'Arched limestone colonnades draped with aged ivy',
      'Hand-painted theatrical sky cyclorama behind gilded proscenium',
      'Peeling damask wallpaper above dark oak wainscoting',
      'Cobblestone square framed by timber-framed townhouses',
    ],
    props: [
      'Leather-bound folios, quill stand, and melted wax seals',
      'Brass celestial globe, sextant, and rolled parchment maps',
      'Rows of amber apothecary jars and tarnished mortar and pestle',
      'Crystal decanters on a silver inlaid sideboard',
      'Iron candelabra heavy with dripping beeswax',
      'Antique wooden loom and woven tapestry bolt',
    ],
    lighting: [
      'Warm beeswax candlelight pools across dark wood grain',
      'Dusty afternoon sunbeams slanting through leaded-glass windows',
      'Soft gaslight street lantern glow on damp flagstones',
      'Northern skylight painting cool chiaroscuro across plaster walls',
    ],
    tones: ['Timeless authenticity', 'Opulent nostalgia', 'Hushed antiquity', 'Painterly elegance'],
  },
  {
    id: 'horror-gothic',
    label: 'Horror & Gothic',
    locations: [
      'Decaying Victorian asylum hallway',
      'Fog-bound iron cemetery gatehouse',
      'Empty candlelit gothic cathedral nave',
      'Rotted basement boiler room with dripping pipes',
      'Overgrown conservatory with shattered glass roof',
      'Creaky attic nursery under pitched rafters',
    ],
    backdrops: [
      'Peeling institutional mint-green paint over cracked plaster',
      'Pointed stone arches soaring into impenetrable gloom',
      'Warped floorboards scattered with fallen plaster and leaves',
      'Rusted wrought-iron fence framing gnarled dead oaks',
      'Broken frosted skylight panes silhouetted against storm clouds',
    ],
    props: [
      'Abandoned stainless steel surgical trolley and glass specimen jars',
      'Dust-sheeted antique armchairs and cracked gilt mirror',
      'Wrought-iron lantern resting on a mossy stone plinth',
      'Rusted gurney beside a stalled wall clock',
      'Tangled dead vines wrapping an overturned birdcage',
      'Scattered sepia photographs and an old wooden rocking horse',
    ],
    lighting: [
      'Sickly flickering fluorescent tube buzzing at far corridor end',
      'Lightning flash strobing sharply through tall arched windows',
      'Low ground-hugging fog lit by faint cold moonlight',
      'Single guttering taper casting elongated gothic shadows',
    ],
    tones: ['Eerie dread', 'Decaying stillness', 'Suffocating tension', 'Uncanny quiet'],
  },
  {
    id: 'western',
    label: 'Western',
    locations: [
      'Empty 1880s wooden frontier saloon',
      'Dusty main street between clapboard storefronts',
      'Sun-bleached desert stagecoach relay station',
      'Adobe mission courtyard in high noon heat',
      'Abandoned silver mine timber entrance',
      'Weathered timber sheriff office and empty jail cell',
    ],
    backdrops: [
      'Sun-warped plank boardwalk beneath rough-sawn awnings',
      'Red sandstone mesas rising beyond a distant painted horizon',
      'Swinging batwing saloon doors framed by dusty hitching posts',
      'Iron-barred cell wall inside whitewashed adobe brick',
      'Split-rail corral fence silhouetted against amber dusk sky',
    ],
    props: [
      'Long scarred mahogany bar lined with dusty amber whiskey bottles',
      'Unplayed upright honky-tonk piano with yellowed keys',
      'Coil of hemp rope, wooden saddle rack, and tin coffee pot',
      'Leather poker table with fanned playing cards and clay chips',
      'Brass oil hurricane lanterns hanging from ceiling beams',
      'Weathered oak water trough and stacked wooden dynamite crates',
    ],
    lighting: [
      'Harsh midday desert sun carving deep verandah shadows',
      'Golden dust-filled afternoon shafts through plank wall slats',
      'Warm oil-lamp glow inside dark timber interior at twilight',
      'Backlit wind-blown alkali dust swirling across empty street',
    ],
    tones: ['Stark frontier isolation', 'Sun-baked tension', 'Rugged quiet', 'Mythic expanse'],
  },
  {
    id: 'fantasy-mythic',
    label: 'Fantasy & Mythic',
    locations: [
      'Sunlit ancient stone temple sanctuary',
      'Empty grand medieval banquet hall',
      'Alchemist vaulted tower workshop',
      'Moss-covered sunken ruin bridge',
      'Subterranean crystal-lined dwarven vault',
      'Moonlit carved marble courtyard pool',
    ],
    backdrops: [
      'Carved basalt pillars etched with weathered runes',
      'Vaulted stone fireplace framed by frayed heraldic banners',
      'Terraced waterfall ledges spilling behind hanging ferns',
      'Telescoping brass dome skylight above arched alcoves',
      'Colossal stone archway framing distant misty peaks',
    ],
    props: [
      'Tiered brass astrolabe, alembic glassware, and glowing phials',
      'Long oak trestle table with pewter goblets and beeswax candles',
      'Stone pedestal holding an ancient unrolled star map',
      'Carved iron braziers trailing wisps of cold smoke',
      'Ornate gilded chest resting half-open on woven carpet',
      'Ceramic amphorae and stacked weathered grimoires',
    ],
    lighting: [
      'Radiant god-rays piercing mist through a collapsed roof oculus',
      'Flickering warm brazier light against cold wet slate',
      'Silvery moonlight bouncing off a still reflecting basin',
      'Amber stained-glass beams scattering dust across stone flagstones',
    ],
    tones: ['Ancient wonder', 'Sacred stillness', 'Mythic grandeur', 'Forgotten splendor'],
  },
  {
    id: 'action-thriller',
    label: 'Action & Thriller',
    locations: [
      'Empty concrete underground parking garage',
      'Abandoned industrial turbine power hall',
      'Rain-swept shipping container port yard',
      'Sleek glass corporate command war room',
      'Dimly lit boxing gym training ring',
      'Deserted suspension bridge maintenance walkway',
    ],
    backdrops: [
      'Raw poured-concrete support columns with yellow hazard stripes',
      'Stacked weathered steel freight containers forming narrow canyons',
      'Curved floor-to-ceiling tinted glass overlooking night traffic',
      'Brushed steel mezzanine railings above massive generators',
      'Chain-link perimeter fence glistening with cold rain',
    ],
    props: [
      'Rolling aluminum pelican cases and coiled rigging ropes',
      'Glowing wall-mounted tactical map displays and empty swivel chairs',
      'Heavy leather punching bags hanging over canvas ring mat',
      'Stacked wooden pallets, hydraulic jack, and hazard cones',
      'Emergency fire-hose cabinet and cracked security keypad',
      'Steel tool chests scattered around an oil-stained concrete floor',
    ],
    lighting: [
      'Cool industrial mercury-vapor floodlights cutting across wet concrete',
      'Dramatic overhead ring spotlights suspended in rosin haze',
      'Red EXIT signage glow bleeding into shadowed stairwells',
      'Blue night twilight reflecting off steel containers and rain puddles',
    ],
    tones: ['Coiled kinetic tension', 'Raw tactical grit', 'Urban adrenaline', 'Cold precision'],
  },
  {
    id: 'drama-contemporary',
    label: 'Drama & Contemporary',
    locations: [
      'Quiet morning kitchen in a sunlit brownstone',
      'Empty coastal clapboard house porch facing fog',
      'Late-afternoon corner laundromat interior',
      'Minimalist Scandinavian architectural living room',
      'Rain-streaked empty commuter train carriage',
      'Quiet university lecture hall after hours',
    ],
    backdrops: [
      'Painted beadboard walls and sash windows with sheer linen curtains',
      'Wide plank white-oak floors with plaster alcove shelving',
      'Rows of brushed-steel washing machines beneath tiled walls',
      'Empty tiered oak seating facing a chalk-dusted slate board',
      'Weathered cedar decking looking out onto grey ocean horizon',
    ],
    props: [
      'Ceramic mug, folded morning newspaper, and bowl of citrus on wood table',
      'Woven plastic laundry basket and neatly stacked folded towels',
      'Soft wool throw blanket draped over a sunlit armchair',
      'Unfinished ceramic vase, brass reading lamp, and potted olive tree',
      'Abandoned canvas tote resting on a padded train seat',
      'Chalk tray, wooden pointer, and open hardcover textbook on lectern',
    ],
    lighting: [
      'Soft golden morning daylight filtering through sheer curtains',
      'Overcast coastal diffuse window light with gentle shadow falloff',
      'Warm evening tungsten lamp glow contrasting dusk blue windows',
      'Slanted late-afternoon sunbeams warming oak floorboards',
    ],
    tones: ['Intimate stillness', 'Lived-in realism', 'Wistful quiet', 'Grounded warmth'],
  },
  {
    id: 'space-opera',
    label: 'Space Opera',
    locations: [
      'Monumental starship command bridge deck',
      'Empty crystalline senate council chamber',
      'Dusty desert spaceport cantilever hangar',
      'Observation lounge facing a swirling nebula',
      'Subterranean relic vault with monolithic rings',
      'Cantina balcony overlooking glowing orbital traffic',
    ],
    backdrops: [
      'Panoramic reinforced viewport revealing ringed gas giant horizon',
      'Sweeping curved white composite bulkheads with brass trim',
      'Brushed gunmetal hangar arches framing open blast doors',
      'Carved alabaster balcony tiers spiraling upward into light',
      'Exposed thruster ducts and heat-tiled service gantries',
    ],
    props: [
      'Curved glass navigation console with glowing starfield holo-charts',
      'Modular flight crates, tether reels, and oil-smudged diagnostic sled',
      'Row of cantilevered metallic control chairs on raised dais',
      'Ornate illuminated data monoliths set into polished obsidian floor',
      'Weathered hydraulic fuel hoses coiled near landing pad marks',
      'Backlit bar shelves filled with iridescent decanters',
    ],
    lighting: [
      'Massive cool starlight key pouring through forward observation glass',
      'Warm gold architectural cove lighting against brushed metal',
      'Hard hangar sunbeam slashing diagonally through dusty exhaust haze',
      'Iridescent magenta nebula bounce flooding dark console surfaces',
    ],
    tones: ['Awe-inspiring scale', 'Operatic grandeur', 'Mythic futurism', 'Clean monumentality'],
  },
  {
    id: 'post-apocalyptic',
    label: 'Post-Apocalyptic',
    locations: [
      'Reclaimed vine-choked shopping mall atrium',
      'Rusted freeway overpass buried in drifting sand',
      'Flooded municipal library reading room',
      'Empty fortified concrete bunker kitchen',
      'Sun-bleached abandoned amusement park boardwalk',
      'Shattered greenhouse dome filled with wild grasses',
    ],
    backdrops: [
      'Collapsed skylight framing towering cumulus over broken escalators',
      'Cracked asphalt roadbed with twisted guardrails and weeds',
      'Waterlogged timber bookshelves sagging above reflective green water',
      'Reinforced blast doors layered with rust streaks and stenciled numbers',
      'Skeletal rusted Ferris wheel rising behind drifted dunes',
    ],
    props: [
      'Overturned shopping carts, fallen glass shards, and creeping ivy',
      'Rusted car shells stripped clean beside tangled power lines',
      'Water-damaged hardcover books floating near dry oak tables',
      'Tin ration cans, hand-crank radio, and jury-rigged solar battery',
      'Peeling painted carnival booth sign hanging by one rusted chain',
      'Rain-catchment barrels, patched tarps, and salvaged steel tools',
    ],
    lighting: [
      'Hazy golden dust-storm sunlight filtering through broken ceiling ribs',
      'Bright harsh sun contrasting deep cool shadows beneath overpass slabs',
      'Quiet overcast green-tinted daylight bouncing off flooded floor',
      'Warm amber dusk glow illuminating swirling pollen and ash',
    ],
    tones: ['Melancholic ruin', 'Quiet reclamation', 'Bleak resilience', 'Vast emptiness'],
  },
  {
    id: 'mystery-detective',
    label: 'Mystery & Detective',
    locations: [
      'Wood-paneled country manor drawing room',
      'Foggy Victorian coastal lighthouse lantern room',
      'Cluttered antique clockmaker workshop',
      'Empty grand staircase foyer of an estate',
      'Dimly lit archive basement with rolling file stacks',
      'Secluded glass-walled conservatory at twilight',
    ],
    backdrops: [
      'Checkered black-and-white marble foyer beneath vaulted gallery',
      'Walnut paneling inlaid with hidden recessed bookcases',
      'Curved stone tower interior winding up toward Fresnel lens glass',
      'Floor-to-ceiling wrought-iron shelving overflowing with numbered boxes',
      'Rain-dotted tall French doors opening onto manicured hedge maze',
    ],
    props: [
      'Teacup set, brass magnifying glass, and stopped pocket watch',
      'Intricate wall of pendulums, brass gears, and jeweler loupes',
      'Cork evidence board pinned with floorplans, red twine, and key tags',
      'Tall grandfather clock with open glass face and brass weights',
      'Scattered chess pieces on an inlaid mahogany table',
      'Leather-bound visitor ledger open beside a silver inkwell',
    ],
    lighting: [
      'Balanced warm fireplace flicker against cool blue window twilight',
      'Refracted rotating lighthouse beam sweeping through misted glass',
      'Soft green-shaded reading lamp pool illuminating cluttered desk',
      'Quiet overcast skylight revealing dust motes above marble floor',
    ],
    tones: ['Intriguing stillness', 'Refined suspense', 'Clue-rich elegance', 'Whispered secrecy'],
  },
  {
    id: 'musical-retro',
    label: 'Musical & Retro',
    locations: [
      'Empty 1950s pastel chrome roadside diner',
      'Art-deco grand ballroom with polished dance floor',
      'Spotlit vintage Broadway proscenium stage',
      'Retro 1970s wood-paneled analog recording studio',
      'Empty roller-skating rink glowing under mirror ball',
      'Sun-drenched mid-century Palm Springs motel courtyard',
    ],
    backdrops: [
      'Checkered terrazzo floor against mint tile and curved chrome trim',
      'Sweeping burgundy velvet stage curtains framing painted city skyline',
      'Geometric acoustic timber baffles behind large glass control window',
      'Geometric turquoise pool deck bordered by breeze-block privacy walls',
      'Scalloped brass wall sconces along mirror-lined ballroom walls',
    ],
    props: [
      'Chrome countertop swivel stools, milkshake blenders, and neon jukebox',
      'Grand piano centered on gleaming lacquered hardwood stage',
      'Analog mixing console, reel-to-reel tape decks, and vintage ribbon mic',
      'Hanging faceted disco mirror ball scattering crisp starlight dots',
      'Pastel striped poolside loungers and retro rotary payphone',
      'Brass music stands illuminated by tiny warm clip-on lamps',
    ],
    lighting: [
      'Vibrant saturated theatrical footlights and colored gel washes',
      'Warm golden spotlight cone slicing through subtle stage haze',
      'Crisp mid-century desert sunlight casting sharp geometric shadows',
      'Shimmering neon pastel reflections across waxed linoleum floors',
    ],
    tones: ['Theatrical nostalgia', 'Electric anticipation', 'Technicolor exuberance', 'Polished glamour'],
  },
];

export const ALL_FILM_SET_LOCATIONS = Array.from(
  new Set(FILM_SET_GENRES.flatMap((g) => g.locations))
);
export const ALL_FILM_SET_BACKDROPS = Array.from(
  new Set(FILM_SET_GENRES.flatMap((g) => g.backdrops))
);
export const ALL_FILM_SET_PROPS = Array.from(
  new Set(FILM_SET_GENRES.flatMap((g) => g.props))
);
export const ALL_FILM_SET_LIGHTING = Array.from(
  new Set(FILM_SET_GENRES.flatMap((g) => g.lighting))
);
export const ALL_FILM_SET_TONES = Array.from(
  new Set(FILM_SET_GENRES.flatMap((g) => g.tones))
);

export const FILM_SET_MODIFIERS = [
  'establishing wide shot',
  'locked-off tripod frame',
  'symmetrical one-point perspective',
  'anamorphic widescreen framing',
  'deep-focus production design',
  'eye-level camera plate',
  'low-angle architectural framing',
  'high-angle stage overview',
  'practical built film set',
  'soundstage backdrop realism',
  'clean background plate',
  'uninhabited dressed set',
];

export const FILM_SET_ENHANCERS = [
  '35mm celluloid film grain',
  'ARRI Alexa Mini LF look',
  'IMAX 70mm plate clarity',
  'production design lookbook quality',
  'photorealistic practical lighting',
  'hyper-detailed surface wear',
  'volumetric atmospheric haze',
  'color-graded DI master',
  '8K architectural detail',
];

export const EMPTY_SET_CLAUSE = 'no actors, no people, no human figures, empty uninhabited film set';
