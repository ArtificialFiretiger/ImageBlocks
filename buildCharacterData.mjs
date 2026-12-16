import fs from 'fs';

// Complete dictionary of all 20 Genres and their 20 Roles with rich, highly descriptive outfits and props.

const GENRES_LIST = [
  'Action', 'Sci-Fi', 'Fantasy', 'Horror', 'Noir', 
  'Western', 'Cyberpunk', 'Steampunk', 'Space Opera', 'Post-Apoc', 
  'Adventure', 'Thriller', 'Historical', 'Superhero', 'War', 
  'Mystery', 'Musical', 'Samurai', 'Cosmic Horror', 'Solar Punk'
];

// Helper to construct a deep database
const DATABASE = {};

// 1. ACTION
DATABASE['Action'] = {
  'Navy SEAL': {
    outfits: [
      'Multicam Crye Precision G3 combat shirt with integrated elbow pads and Velcro unit patches',
      'Heavy tactical plate carrier in coyote brown with quick-release pull cord and MOLLE webbing',
      'OPS-CORE FAST high-cut ballistic helmet with NVG shroud, counterweight pouch, and IR strobe',
      'Matte black 5mm neoprene combat diving wetsuit with integrated tactical harness',
      'Desert recon ripstop fatigue jumpsuit with padded knee protection and subdued flag badge',
      'Arctic white cold-weather insulated assault parka with storm hood and taped seams',
      'High-durability Cordura combat pants with reinforced seat and ankle cinch cuffs'
    ],
    props: [
      'GPNVG-18 panoramic quad-tube night vision goggles with battery pack',
      'Custom suppressed MK18 MOD 1 carbine with EOTech holographic sight and PEQ-15 laser',
      'Tanto-blade combat knife in matte black anti-glare Kydex sheath',
      'Peltor ComTac V tactical communication headset with gel ear seals',
      'Pneumatic hydraulic door-breaching tool with rubberized grips',
      'Heavy-duty hydro-pack tactical hydration backpack with insulated drink tube',
      'CTS 9-bang distraction flashbang grenade mounted on chest rig'
    ]
  },
  'MMA Fighter': {
    outfits: [
      'Glory gold and matte black grappling compression fight shorts with side slits',
      'Double-weave 450 GSM pearl-weave Brazilian Jiu-Jitsu gi with patched lapels and reinforced knees',
      'Moisture-wicking hex-pattern athletic compression rashguard with reinforced flatlock stitching',
      'Sleeveless heavyweight French-terry training hoodie with frayed armholes and kangaroo pocket',
      'Satin championship walkout robe in deep crimson with gold embroidered dragon motif',
      'Elasticized neoprene ankle compression wraps and reinforced knee stabilizers',
      'Raw unbleached cotton sparring sweatpants with wide ribbed waistband and drawstring'
    ],
    props: [
      'Official 4oz MMA competition leather fight gloves with wrist wrap support',
      'Dual-density custom molded acrylic mouthguard in antimicrobial case',
      'Heavy-duty curved leather focus mitts for high-speed strike combination drills',
      'Woven heavyweight championship gold-plated title belt with gem inlays',
      'Roll of high-adhesion athletic zinc oxide finger tape',
      'One-gallon frosted water jug with time-stamped hydration markers',
      'Glass bottle of authentic Thai herbal warming liniment oil'
    ]
  },
  'Stunt Driver': {
    outfits: [
      'Three-layer Nomex fireproof racing suit with embroidered sponsor patches and contrast piping',
      'Distressed oiled cowhide motorcycle jacket with D3O CE-level 2 impact armor inserts',
      'Heavy duck-canvas mechanic boiler suit with heavy-duty brass two-way zippers',
      'Pressurized G-force anti-blackout flight jumpsuit with pneumatic bladders',
      'Two-tone leather speedway suit with accordion stretch panels across lower back',
      'Aramid-lined abrasion-resistant selvedge denim riding jeans with reinforced seat',
      'Perforated calfskin paddock jacket with snap-tab mandarin collar'
    ],
    props: [
      'Bell carbon fiber full-face racing helmet with anti-fog tinted iridium visor',
      'Fire-retardant Nomex balaclava head sock',
      'Grip-textured kangaroo leather driving gloves with knuckle ventilation ports',
      'Precision digital split-lap rally stopwatch on neck lanyard',
      'Heavy-duty Motorola tactical walkie-talkie radio with throat microphone',
      'Billet aluminum weighted sequential manual shift knob',
      'Polarized titanium aviator driving sunglasses with anti-reflective coating'
    ]
  },
  'Assassin': {
    outfits: [
      'Bespoke charcoal Savile Row three-piece wool suit with silk lining and hidden holster gussets',
      'Matte black liquid-repellent tactical trench coat with silent magnetic closures',
      'Form-fitting carbon-weave stealth catsuit with sound-dampening micro-fiber panels',
      'Thermal-regulating fine charcoal cashmere turtleneck sweater with tailored wool trousers',
      'Waterproof storm parka with concealed interior weapon retention channels',
      'Shadow-stripe Italian wool blazer with reinforced shoulder seams for rapid draw',
      'Sub-zero mountaineering stealth snow parka in digital arctic camouflage'
    ],
    props: [
      'Custom suppressed Walther PPK pistol with threaded match-grade barrel',
      'Braided high-tensile monofilament piano wire with knurled aluminum finger toggles',
      'Spring-loaded concealable forearm push dagger with Teflon-coated blade',
      'Modular takedown sniper rifle fitted in custom foam-cut leather briefcase',
      'Compact digital thermal night-vision monocular with laser rangefinder',
      'Titanium lockpick and bypass shim set in supple suede leather roll',
      'Diamond-tip glass-cutting suction disc tool for silent window entry'
    ]
  },
  'SWAT Commander': {
    outfits: [
      'Heavy level-IV ceramic SWAT assault plate carrier with bicep and groin protective armor',
      'Flame-retardant midnight blue Nomex assault coveralls with hook-and-loop ID patches',
      'Digital urban-camo tactical BDU uniform with integrated hard-shell knee pads',
      'Kevlar-reinforced anti-riot impact suit with articulated plastic polycarbonate exoskeleton',
      'Command patrol softshell jacket with tactical Velcro identifier patches on shoulders',
      'Ballistic high-cut tactical helmet with side accessory rails and integrated comms'
    ],
    props: [
      'Ballistic glass viewport tactical entry shield with high-intensity LED strobe lights',
      'Hydraulic pneumatic door-breaching ram with dual knurled rubber grips',
      'M50 CBRN dual-canister tactical gas mask with voice projection amplifier',
      'Ruggedized tactical command tablet displaying real-time 3D building schematics',
      'Heavy CTS 9-bang distraction flashbang grenades on chest retention bands',
      'Suppressed submachine gun with angled foregrip and high-lumen weapon light',
      'Heavy-duty nylon flex-cuff bundle for rapid tactical detentions'
    ]
  },
  'Bounty Hunter': {
    outfits: [
      'Weather-beaten distressed buffalo leather duster coat with heavy brass snap buttons',
      'Scuffed durasteel ballistic chest armor strapped over a heavy canvas work tunic',
      'Padded tactical load-bearing vest bristling with ammo pouches and carabiners',
      'Rugged double-layered canvas work pants with buckled leather chaps',
      'Reinforced oiled-canvas field coat with high stand-up storm collar',
      'Segmented composite arm guards over dark moisture-wicking thermal undershirt'
    ],
    props: [
      'Holographic electronic tracking fob with pulsating directional locator beacon',
      'High-voltage electric stun manacles with biometric magnetic locking mechanism',
      'Heavy .454 Casull magnum revolver in low-slung contoured leather holster',
      'Handheld thermal infrared bio-signature scanner with audio proximity beep',
      'Compact thruster-assisted tactical jetpack with harness and throttle control',
      'Pneumatic grappling hook launcher with 50-foot braided steel cable',
      'Ammunition bandolier loaded with explosive custom sabot slugs'
    ]
  },
  'Vigilante': {
    outfits: [
      'Custom molded ballistic carbon-fiber chest piece with combat scuffs and gouges',
      'Heavy charcoal hooded cowl cloak draped over tactical impact-absorbing under-armor',
      'Matte black modular techwear tactical vest with magnetic utility clips',
      'Reinforced aramid cargo pants with articulated knee articulation',
      'Weather-treated waxed denim jacket with padded ballistic Kevlar lining',
      'Impact-absorbing gauntlet sleeves with steel knuckle reinforcement'
    ],
    props: [
      'Molded ballistic composite full-face mask with one-way white mesh eye covers',
      'High-torque magnetic grappling cable gun with rapid-winch reel system',
      'Weighted aerodynamic throwing batons and collapsible steel defense stick',
      'Reinforced combat utility belt with quick-release magnetic pouches',
      'Pressurized smoke dispersion pellets in metal cylinder clips',
      'Encrypted wideband police radio frequency monitoring headset'
    ]
  },
  'Mercenary': {
    outfits: [
      'Salt-stained tiger-stripe camo fatigue shirt with rolled-up sleeves showing forearm tattoos',
      'Heavily customized coyote tan plate carrier with blood group patch and tourniquet pouch',
      'Desert shemagh scarf draped over olive drab moisture-wicking combat top',
      'Rugged ripstop utility cargo trousers with reinforced seat and knee pockets',
      'Heavy combat assault harness with cross-draw pistol holster and radio pouch',
      'Distressed tactical fleece jacket with reinforced Cordura shoulder yokes'
    ],
    props: [
      'AK-style assault rifle with picatinny rail, EOTech sight, and paracord-wrapped stock',
      'Double-row shotgun shell and rifle cartridge bandolier worn diagonally',
      'Heavy serrated combat machete in Kydex sheath strapped to calf',
      'Tactical PRC-152 multi-band field radio pack with long whip antenna',
      'Embossed steel military dog tags on blackened ball chain with rubber silencers',
      'Fragmentation hand grenades mounted on chest webbing',
      'Hardened aluminum field canteen with dented steel cup'
    ]
  },
  'Secret Agent': {
    outfits: [
      'Impeccably tailored midnight blue wool-mohair tuxedo with grosgrain satin lapels',
      'Custom British 3-piece charcoal pinstripe suit with silk pocket square',
      'Sleek tactical black merino wool turtleneck paired with tailored wool slacks',
      'Double-breasted gabardine trench coat with storm flaps and genuine horn buttons',
      'Silk evening dinner jacket in deep emerald with black satin shawl collar',
      'Discreet high-tech lightweight microfiber blazer with hidden device lining'
    ],
    props: [
      'Custom suppressed Walther PPK/S pistol nestled in supple leather shoulder holster',
      'Luxury mechanical chronograph watch with built-in laser cutter and EMP pulse',
      'Gold-plated fountain pen loaded with pressurized neurotoxin dart cartridge',
      'Set of authentic diplomatic passports with multi-nation visas in leather wallet',
      'Audio transmitter and bug detector disguised as onyx cufflinks',
      'Windproof 24k gold lighter with hidden flash-bang ignite toggle'
    ]
  },
  'Parkour Runner': {
    outfits: [
      'Asymmetrical urban techwear hoodie with waterproof taped seams and high neck',
      'Drop-crotch tapered cargo joggers with four-way stretch abrasion-resistant fabric',
      'High-visibility neon-accented breathable windbreaker shell with thumbholes',
      'Ergonomic lightweight athletic compression jersey with perforated back panel',
      'Reinforced ripstop runner vest with minimalist hydration pocket',
      'Abrasion-resistant denim shorts worn over thermal compression leggings'
    ],
    props: [
      'High-friction rubber-soled parkour sneakers with sticky grip tread pattern',
      'Fingerless climbing gloves with padded goatskin palms and reinforced grip',
      'Cross-body weatherproof courier sling bag with magnetic Fidlock buckle',
      'Action POV camera strapped to chest harness with wide-angle fish-eye lens',
      'Drawstring climbing chalk pouch with magnesium carbonate block',
      'Ultralight smart sports glasses with heads-up velocity and jump display',
      'Elasticized supportive neoprene ankle and wrist wraps'
    ]
  },
  'Martial Artist': {
    outfits: [
      'Raw silk unbleached martial arts gi with hand-tied knot buttons and wide cuffs',
      'Traditional midnight black Shaolin monk tunic with laced cotton leg bindings',
      'Sleeveless monastery training tunic bound with a wide embroidered dragon sash',
      'Indigo-dyed hemp martial hakama trousers with braided warrior ties',
      'Flowing crimson and gold master robe embroidered with crane motifs',
      'Lightweight cotton Kung Fu jacket with frog-toggle fastenings'
    ],
    props: [
      'Hand-woven raw cotton knuckle and forearm wraps with Chinese calligraphy',
      'Carved red oak nunchaku linked by tempered steel ball-bearing swivel',
      'Waxwood monastery bo staff with polished brass end ferrules',
      'Deep green imperial jade dragon talisman on braided silk cord',
      'Carved wooden Wing Chun dummy training arm peg',
      'Brass bowl filled with aromatic sandalwood burning incense',
      'Ancient hand-inked silk scroll detailing internal pressure points'
    ]
  },
  'Demolitionist': {
    outfits: [
      'Heavy blast-resistant EOD bomb suit with thick ballistic collar and polycarbonate visor',
      'Heat-deflecting aluminized proximity furnace suit with insulated boots',
      'Heavy-duty split cowhide leather welder apron over canvas work shirt',
      'High-visibility hazard orange blast vest with multiple fuse and wire pouches',
      'Flame-retardant Nomex boiler suit with reflective safety stripes across torso'
    ],
    props: [
      'Ruggedized wireless digital radio detonator with flip-cover safety switch',
      'M112 C4 explosive demolition block with military lot number markings',
      'Heavy ballistic fragmentation face shield with polycarbonate visor',
      'Insulated precision wire strippers and crimping multi-pliers',
      'Brass casing digital countdown timer with magnetic backing',
      'Electronic circuit continuity multimeter tester with needle probes'
    ]
  },
  'Fighter Pilot': {
    outfits: [
      'Pressurized high-altitude G-suit with pneumatic bladders and oxygen hose connectors',
      'Sage green Nomex flight suit adorned with squadron, carrier, and callsign patches',
      'Desert tan flight coveralls with dual zipper chest pockets and pen slots',
      'Thermal-lined fleece flight deck jacket with fur-trimmed collar',
      'Integrated parachute harness with quick-eject chest clip assembly'
    ],
    props: [
      'HGU-55/P flight helmet with high-contrast tinted visor and oxygen mask',
      'Aviator chronograph wrist watch with rotating slide-rule bezel',
      'Titanium drop-point aircrew survival knife in sheath',
      'Phosphor emergency signal flare gun with waterproof cartridges',
      'Strap-on illuminated pilot kneeboard with navigational flight cards',
      'Classic drop-shape gold-wire polarized aviator sunglasses'
    ]
  },
  'Samurai Agent': {
    outfits: [
      'Matte black bulletproof woven aramid modern kimono with folded lapels',
      'Carbon-fiber articulated cybernetic armor over pleated dark hakama trousers',
      'Stealth shinobi split-toe tabi tunic with concealed shoulder blade sheaths',
      'Indigo dyed high-density canvas tunic with leather shoulder pauldrons',
      'Neon-trimmed urban street gi with magnetic belt clasp'
    ],
    props: [
      'Folded Tamahagane steel high-frequency vibrating katana in lacquer saya',
      'Matching tanto companion blade with ray-skin handle wrap',
      'Carbon-weave cybernetic Oni demon face mask with voice synthesizer',
      'Hand-braided silk sageo cord with weighted throwing spikes (bo-shuriken)',
      'Wrist-mounted high-tensile grappling wire launcher',
      'Traditional ceramic smoke and blinding flash dispersion pots'
    ]
  },
  'Underground Pit Fighter': {
    outfits: [
      'Distressed denim vest covered in metal studs and hardcore band patches',
      'Blood-splattered heavy satin fight trunks with gold fringe trim',
      'Cross-chest studded leather harness over scarred bare torso',
      'Frayed sleeveless graphic tee paired with oil-stained cargo pants',
      'Heavy steel-toe combat boots laced with thick paracord'
    ],
    props: [
      'Cast-iron spiked knuckle dusters with blood patina',
      'Heavy industrial steel chain wrapped around forearm for striking',
      'Blood-crusted raw linen knuckle and wrist bandages',
      'Dual-colored molded mouthguard in cracked plastic case',
      'Stainless steel pocket hip flask filled with high-proof whiskey',
      'Scrumpled wad of cash and handwritten underground betting slips'
    ]
  },
  'Special Forces Medic': {
    outfits: [
      'Olive drab tactical combat shirt with Red Cross velcro arm badge',
      'Trauma medic load-bearing plate carrier with dedicated shears holster',
      'Ripstop field paramedic uniform with reinforced seat and knee pockets',
      'Sanitized weatherproof hazardous-material tactical hooded jacket',
      'Coyote tan cargo pants loaded with tourniquets and sterile bandage packs'
    ],
    props: [
      'Trauma jump-bag backpack packed with blood bags and IV infusion lines',
      'Automated portable defibrillator unit with voice prompts',
      'Windlass CAT combat application tourniquets in rapid-deploy loops',
      'Subcutaneous automated morphine auto-injector pens',
      'Titanium surgical trauma shears with fluoropolymer non-stick coating',
      'QuikClot hemostatic combat gauze dressings in sealed foil packages'
    ]
  },
  'Street Racer': {
    outfits: [
      'Custom embroidered leather racing jacket with sponsor badges and speed stripes',
      'Distressed slim-fit raw selvedge denim jeans with turn-up cuffs',
      'Heavyweight mechanic hoodie with bold garage typography on back',
      'Flame-resistant DuPont Nomex track pants with zipped ankle cuffs',
      'Wind-resistant satin souvenir jacket with embroidered tiger motif'
    ],
    props: [
      'Perforated calfskin and carbon fiber fingerless driving gloves',
      'Nitrous oxide (NOS) electronic solenoid activation button fob',
      'Heavy keyring with high-performance car keys and intake manifold charm',
      'Digital tire pressure gauge with illuminated LCD readout',
      'Aerosol spray paint can with custom chrome-tip nozzle',
      'Black canvas mechanic tool roll packed with metric spanners'
    ]
  },
  'Bodyguard': {
    outfits: [
      'Tailored charcoal two-piece security suit made of cut-resistant fabric',
      'Concealed level-IIIA ballistic vest hidden beneath a crisp white dress shirt',
      'Heavy wool executive trench coat with reinforced shoulder structure',
      'Tactical security blazer with concealed holster gussets and radio routing',
      'Formal dark waist-coat over moisture-wicking stretch dress shirt'
    ],
    props: [
      'Clear acoustic coiled surveillance earpiece with collar clip microphone',
      'Sub-compact 9mm semi-automatic pistol in custom molded IWB Kydex holster',
      'Deployable Kevlar ballistic briefcase that unfolds into a full body shield',
      'Laminated VIP all-access holographic security pass badge on lanyard',
      'Heavy anodized aluminum tactical flashlight with integrated stun taser bezel',
      'High-strength nickel-plated chain link handcuffs with universal key'
    ]
  },
  'Rogue Spy': {
    outfits: [
      'Liquid-crystal adaptive camouflage windbreaker with chameleon weave',
      'Matte black supple calfskin infiltration jacket with quiet zippers',
      'Thermal-mapped charcoal knit turtleneck with articulated elbow patches',
      'DWR-treated urban tactical raincoat with magnetic hidden inner pockets',
      'Reinforced ripstop covert pants with concealed shiv waistband'
    ],
    props: [
      'Sub-vocal throat microphone with active voice modulation chip',
      'Laser-cut titanium keycard bypass shim and RFID cloner device',
      'Micro-surveillance drone disguised as an insect with HD camera',
      'Compact suction glass-cutter with circular diamond scoring arm',
      'Forged diplomatic passports and biometric ID card set in leather wallet',
      'Wideband frequency jammer device in brushed aluminum housing'
    ]
  },
  'Navy Captain': {
    outfits: [
      'Immaculate white ceremonial dress uniform with gold epaulets and service ribbons',
      'Heavy double-breasted navy blue wool bridge coat with anchor-embossed brass buttons',
      'Ceremonial dress tunic featuring ornate gold oak leaf embroidery on cuffs and collar',
      'Gore-Tex foul-weather storm parka with reflective high-seas marine tape',
      'Tailored tropical service khaki shirt and trousers with command insignia pin'
    ],
    props: [
      'Gold-trimmed navy officer peaked visor cap (scrambled eggs embroidery)',
      'Ceremonial naval officer saber with gilt-brass guard and engraved blade',
      'Heirloom brass nautical sextant housed in fitted polished mahogany case',
      'High-magnification nitrogen-purged rubber-armored marine binoculars',
      'Hardbound calfskin ship deck logbook with gold leaf page edges',
      'Traditional brass boatswain pipe whistle on braided lanyard'
    ]
  }
};

// Now let's define all the other genres systematically
const ALL_GENRES_ROLES_DATA = {
  // SCI-FI
  'Sci-Fi': {
    'Starship Captain': {
      outfits: [
        'High-collar midnight blue fleet command tunic with gold rank braids on wrists',
        'Sub-orbital ceremonial dress coat crafted from dark iridescent nanoweave fabric',
        'Zero-G tailored bridge jacket with integrated magnetic boots and life-support seals',
        'Fleet admiral velvet dress cape with silver star-constellation embroidery',
        'Insulated command flight jumpsuit with pressurized neck ring and comms badge',
        'Matte charcoal tactical bridge uniform with reinforced Kevlar-polymer shoulders'
      ],
      props: [
        'Holographic fleet command insignia comms badge on left chest',
        'Standard issue sidearm pulse-laser pistol with charge indicator LEDs',
        'Dual-fold transparent graphene datapad with real-time star-system readout',
        'Desktop 3D holographic star-chart projector sphere',
        'Quantum-encrypted command override keycard with glowing microchips',
        'Heirloom titanium chronometer displaying UTC and Ship Relative Time'
      ]
    },
    'Grey Alien Infiltrator': {
      outfits: [
        'Translucent bioluminescent bio-suit pulsing with cyan lymphatic nodes',
        'Holographic disguise matrix cloak projecting human civilian clothes',
        'Second-skin grey silicone exomembrane with atmospheric filtration ports',
        'Zero-mass liquid metallic tunic that shifts color according to mood',
        'Shimmering silver telepathic resonance robes with hooded cowl'
      ],
      props: [
        'Telepathic resonance psi-node floating crystal orb',
        'Anti-gravity levitation stasis wand with pulsing indigo beam tip',
        'Neural memory-eraser flash device with multifaceted crystal lens',
        'Crystalline star-chart sphere containing mapped wormhole vectors',
        'Sub-harmonic vocal translator disk adhered to throat',
        'Cylinder containing liquid mercury-like alien genetic catalyst'
      ]
    },
    'Xenomorph Hive Queen': {
      outfits: [
        'Towering biomechanical chitinous carapace with obsidian gloss sheen',
        'Segmented dorsal armor plates flaring into elongated spine crowns',
        'Hardened acid-proof obsidian exoskeleton shell with ribcage vents',
        'Crown-shaped flared cranial headcrest with deep ribbed skeletal ridges',
        'Thick subterranean resin-crusted hide with bio-luminescent mucus sheen'
      ],
      props: [
        'Secondary extendable telescopic pharyngeal jaw dripping with viscous slime',
        'Prehensile 12-foot blade-tipped tail with razor serrations',
        'Translucent resin egg sac attachment dripping with enzymatic fluids',
        'Four-inch curved obsidian biomechanical talons and claws',
        'Dorsal atmospheric filtration tubes emitting pressurized hissing vapor'
      ]
    },
    'Reptilian Ambassador': {
      outfits: [
        'Ceremonial imperial Draco sash draped across iridescent emerald scale armor',
        'Gold-threaded diplomatic solar silk cloak with heavy jewel-encrusted collar',
        'Climate-regulated velvet tunic designed to sustain cold-blooded physiology',
        'High-collar imperial ambassadorial robe with embroidered serpentine sigils',
        'Intricate filigree chest pectoral made of polished meteorite bronze'
      ],
      props: [
        'Gilded ceremonial plasma blade scepter with pulsating garnet focus stone',
        'Holographic interstellar peace treaty scroll projector',
        'Bifocal thermal-spectrum viewing monocle with reptilian eye housing',
        'Miniature atmospheric humidity humidifier dispenser on belt',
        'Universal multi-frequency vocal translator collar with golden speaker grill'
      ]
    },
    'Insectoid Swarm Commander': {
      outfits: [
        'Hardened amber resin thorax armor with interlocking chitin segments',
        'Iridescent membranous wing-casing cape that shimmers under ultraviolet light',
        'Bio-synthetic exoskeleton harness with neural feedback conduits',
        'Fibrous hive-woven organic silk mantle with spiked shoulder carapaces',
        'Dense black chitin greaves and arm bracers with barbed edges'
      ],
      props: [
        'Bio-plasma stinger cannon attached directly to forearm carapace',
        'Pheromone communication antenna array emitting violet scent-vapors',
        'Serrated organic chitin sickles grown from wrists',
        'Hive-mind resonance crystalline orb humming at 400Hz',
        'Gestation pod cylinder housing dormant bio-engineered swarm larvae'
      ]
    },
    'Bioluminescent Cephalopod Alien': {
      outfits: [
        'Fluidic chromatophore mantle shifting in mesmerizing rainbow color waves',
        'Pressurized aqueous gel-filled environmental containment suit',
        'Aqua-atmospheric membrane suit with transparent hydrodynamic cowl',
        'Flexible cartilage body harness with magnetic suction clamp points',
        'Phosphorescent organic silk sash woven from deep-ocean kelp fibers'
      ],
      props: [
        'Eight prehensile bioluminescent tentacles equipped with tactile sensor pods',
        'Hydro-jet omnidirectional propulsion siphon backpack',
        'Neural-disruptive luminescent ink cloud dispenser nozzle',
        'Sub-aquatic compressed plasma harpoon pistol',
        'Glass sample flask containing shimmering phosphorescent photophores'
      ]
    },
    'Silicon Crystalline Nomad': {
      outfits: [
        'Fractal amethyst and quartz geode armor plates bound by magnetic forces',
        'Prismatic mineral shard mantle that refracts light into vivid spectrums',
        'Molten core heat-sink harness made of basalt and tungsten filament',
        'Magnetic levitation tunic composed of floating interlocking crystal rings',
        'Durable silicate fiber robe with embedded glowing fiber optic veins'
      ],
      props: [
        'Piezo-electric resonance staff that channels high-frequency sound waves',
        'Handheld geological seismic wave scanner with crystalline LCD needle',
        'Floating crystal monolith drone orbiting the user with defensive energy',
        'Laser-focusing faceted diamond lens mounted on brass articulated arm',
        'Terraforming geological sonic spike for breaking mineral crusts'
      ]
    },
    'Cybernetic Extraterrestrial': {
      outfits: [
        'Mirror-polished chrome and titanium armor plates fused to alien organic sinew',
        'Sub-dermal optic fiber weave glowing through translucent cyber-skin',
        'Exo-atmospheric vacuum assault suit with integrated micro-thrusters',
        'Heavy reinforced bionic chassis with exposed glowing heat-pipe radiators',
        'Matte carbon-fiber cybernetic tunic with quick-access modular ports'
      ],
      props: [
        'Integrated forearm Gauss particle accelerator with optical HUD reticle',
        'Multi-lens bionic ocular cyber-eye with 100x zoom and infrared thermal overlay',
        'High-density nanite regeneration canister connected to bloodstream ports',
        'High-frequency plasma arc welding claw replacing left hand',
        'Overclocked quantum logic processor core pulsing with cobalt blue light'
      ]
    },
    'Plasma Energy Entity': {
      outfits: [
        'Magnetic confinement containment suit with glowing energy bleed vents',
        'Luminous solar flare aura lattice stabilized by gyroscopic superconducting rings',
        'Particle-accelerating mesh tunic that retains coherent humanoid shape',
        'Heavy lead-lined containment armor with glowing golden visor slit',
        'Superheated ionic plasma cloak floating suspended above the shoulders'
      ],
      props: [
        'Floating zero-point energy core orb contained in magnetic field lines',
        'Fusion discharge scepter with electromagnetic induction coils',
        'High-voltage arc discharge gauntlets with insulated rubber handles',
        'Anti-matter particle containment flask with emergency jettison valve',
        'Cosmic gamma radiation sensor with analog dosage meter needle'
      ]
    },
    'Martian Terraform Pioneer': {
      outfits: [
        'High-pressure red-planet environmental suit with reinforced rust-resistant seals',
        'Thermal-insulated hooded pioneer parka over heavy EVA survival jumpsuit',
        'Dust-storm survival poncho made of self-cleaning Teflon microfiber',
        'Radiation-shielded lead-composite boiler suit with oxygen regulator port',
        'Pressurized biodome worker overalls with magnetic boot clips'
      ],
      props: [
        'Handheld atmospheric CO2 scrubber and oxygen generation wand',
        'Sub-surface permafrost ice-core sampling drill with titanium bit',
        'Martian regolith spectrometer with digital mineral breakdown screen',
        'Climate-resistant genetically modified extremophile seed pod canisters',
        'Holographic planetary terraforming progress map datapad'
      ]
    },
    'Void Walker Extraterrestrial': {
      outfits: [
        'Dimensional phase-shift cloak that ripples with pitch-black event horizons',
        'Zero-mass dark matter weave tunic that absorbs 99.9% of all ambient light',
        'Starless obsidian plate armor etched with glowing violet dimensional runes',
        'Ethereal shrouded cowl revealing swirling starlight within the hood',
        'Phase-stabilized void suit with quantum-tethered reality anchors'
      ],
      props: [
        'Null-space astral compass pointing toward interdimensional rifts',
        'Void blade forged from solidified dark matter with razor-sharp gravity edge',
        'Sub-spatial gravitational anchor pylon with magnetic ground spikes',
        'Entropy disruption shield emitter mounted on left gauntlet',
        'Miniature black hole singularity core charm suspended in stasis field'
      ]
    },
    'Xenobiologist': {
      outfits: [
        'Sterile bio-hazard level-4 hazmat suit with positive-pressure HEPA helmet',
        'Cleanroom white laboratory coat with antimicrobial copper threads',
        'All-terrain planetary research field parka with insulated sample pockets',
        'Pressurized expedition membrane suit with integrated specimen pouch harness',
        'Reinforced synthetic field coveralls with chemical-resistant silicone cuffs'
      ],
      props: [
        'Holographic DNA sequencing bio-scanner with laser analysis beam',
        'Cryogenic specimen containment cylinder with liquid nitrogen cooling',
        'Micro-laser surgical scalpel and titanium dissection tweezers',
        'Digital xenobiology field encyclopedia tablet with interactive 3D anatomy',
        'Pressurized chemical neutralizer spray pistol with multi-reagent tanks'
      ]
    },
    'Cyber-Technician': {
      outfits: [
        'Anti-static grounded technician jumpsuit with high-durability Cordura knee pads',
        'Heavy-duty tool harness vest fitted with magnetic bit holders and wire reels',
        'Augmented reality work jacket with conductive fiber optic sleeve conduits',
        'Grease-stained thermal maintenance overalls with multiple zippered cargo pockets',
        'Reinforced flame-retardant utility shirt with rolled-up sleeves'
      ],
      props: [
        'Direct neural link cable interface with gold-plated USB-7 jack',
        'Omni-tool electronic diagnostic multi-wand with laser soldering tip',
        'Over-eye augmented reality HUD visor with wireframe circuit overlays',
        'Handheld mainframe diagnostic tablet with real-time bus telemetry',
        'Sub-dermal cyberware grafting and repair field kit in metal case'
      ]
    },
    'Warp Engineer': {
      outfits: [
        'Radiation-hardened heavy lead-foil engineering suit with coolant lines',
        'High-temperature plasma baffle jumpsuit with insulated aluminized sleeves',
        'Heavy magnetic work overalls with reinforced lumbar support exoskeleton',
        'Zero-G reactor bay utility suit with pressurized magnetic boots',
        'Thick leather-composite blast apron over high-voltage lineman shirt'
      ],
      props: [
        'High-energy plasma arc welding torch with adjustable flame cone',
        'Heavy-duty electromagnetic clamp wrench for antimatter conduit bolts',
        'Personal radiation dosimeter badge with audible Geiger-counter beeper',
        'Pressurized liquid helium coolant canister with pressure gauge',
        'Sub-space harmonic warp-core tuning fork wrench'
      ]
    },
    'AI Supervisor': {
      outfits: [
        'Minimalist seamless white polymer tunic with glowing turquoise edge lighting',
        'Liquid metallic silver boardroom blazer with micro-circuitry pin-stripes',
        'Flowing digital silk kimono with programmable fiber-optic animations',
        'Ergonomic carbon-mesh observation suit with neural telemetry collar',
        'Translucent polycarbonate coat worn over high-tech dark undersuit'
      ],
      props: [
        'Neural halo crown interface transmitting direct cognitive telemetry',
        'Ultra-thin transparent glass tablet with volumetric holographic UI',
        'Companion autonomous AI drone orb hovering beside the shoulder',
        'Master encryption override keycard embedded with optical crystal memory',
        'Cognitive core diagnostics scanner with live synthetic thought graph'
      ]
    },
    'Space Marine': {
      outfits: [
        'Heavy powered hydraulic assault armor with combat scuffs and burn marks',
        'Orbital drop-pod shock trooper ballistic suit with explosive reactive plating',
        'Digital vacuum-camo pressurized combat uniform with magnetic weapon mounts',
        'Ceramic-titanium heavy breach armor with built-in life support rebreather',
        'Tactical EVA combat vest with armored shoulder pauldrons and groin protector'
      ],
      props: [
        'Heavy plasma assault rifle with underslung grenade launcher and ammo counter',
        'Shoulder-mounted automated tracking micro-missile pod',
        'Thermal motion tracker screen with directional audio sensors',
        'Tactical ballistic helmet with full HUD targeting display and night-vision',
        'High-frequency vibro-combat knife with serrated spine'
      ]
    },
    'Android Pilot': {
      outfits: [
        'Synthetic skin-tight pressurized flight suit with gold-plated dorsal ports',
        'Streamlined aerodynamic carbon-fiber flight jumpsuit with cockpit interface plugs',
        'Modular chassis flight harness with integrated cockpit restraint clips',
        'Chrome-accented minimalist flight deck uniform with glowing status strip',
        'Matte black composite pilot bodysuit with internal cooling channels'
      ],
      props: [
        'Direct cerebral fly-by-wire cockpit uplink cable and optical jack',
        'Internal lithium-ion battery gauge with illuminated chest status bar',
        'Cockpit multi-touch glass control flight yoke and throttle controls',
        'Bionic eye overlay with artificial horizon, airspeed, and altitude reticles',
        'High-capacity encrypted navigational memory core drive'
      ]
    },
    'Cyborg Mercenary': {
      outfits: [
        'Mirror chrome-plated ballistic chest rig worn over worn combat fatigues',
        'Reinforced Kevlar cyber-jacket with torn left sleeve exposing robotic bicep',
        'Subcutaneous armor plating visible through scarred synthetic flesh',
        'Heavy weathered leather trench coat lined with ammo bandoliers',
        'Steel-reinforced combat pants with heavy drop-holster thigh rigs'
      ],
      props: [
        'Bionic right arm with integrated 20mm rotary autocannon',
        'Glowing crimson thermal cybernetic eye implant with zoom lens',
        'High-frequency red plasma blade emerging from mechanical forearm',
        'Heavy six-round rotary grenade launcher loaded with EMP charges',
        'High-torque hydraulic leg booster pistons for super-human leaping'
      ]
    },
    'Planetary Scout': {
      outfits: [
        'Extreme environment scout parka with thermal fur trim and solar charging hood',
        'Adaptive camouflage reconnaissance jumpsuit that blends with alien terrain',
        'Lightweight pressurized exploration suit with multi-terrain ankle gaiters',
        'Wind-resistant synthetic survival duster with built-in water collection hood',
        'All-terrain breathable utility pants with reinforced Cordura seat and knees'
      ],
      props: [
        'Multispectral high-magnification macro binoculars with distance telemetry',
        'Atmospheric and ecological analysis sensor probe on extendable rod',
        'Ultralight carbon-composite terrain walking staff with built-in compass',
        'Deployable micro-recon quadcopter drone in shoulder-mounted tube',
        'Emergency laser distress flare pen with 50-kilometer visible beam'
      ]
    },
    'Astro-Navigator': {
      outfits: [
        'Deep navy velvet star-chart coat with constellation map silk lining',
        'Stellar cartography bridge uniform with gold quadrant embroidery on collar',
        'High-collar astrometric dress tunic with brass star-chart buttons',
        'Zero-G pressurized navigation jumpsuit with navigational HUD wristwatch',
        'Tailored astronomical observation vest with specialized lens pockets'
      ],
      props: [
        'Handheld 3D holographic star-chart projector generating rotating galaxy models',
        'Brass quantum astrolabe chronometer measuring sub-space time dilation',
        'Optical parallax stellar compass sextant with diamond reticle',
        'Hyperspace trajectory calculation datapad with route plotting software',
        'Gold-plated Stellar Guild navigational compass medallion'
      ]
    }
  }
};

// Let's create an exhaustive builder for the remaining 18 genres, giving all 20 roles in each genre deep, authentic, detailed wardrobes and props.
const GENRE_ROLES_DEFINITIONS = {
  'Fantasy': [
    'Archmage', 'High Knight', 'Forest Ranger', 'Holy Paladin', 'Shadow Rogue',
    'High Druid', 'Dread Necromancer', 'Wandering Bard', 'Temple Cleric', 'Berserker Barbarian',
    'Grand Alchemist', 'Coven Witch', 'High King', 'Sovereign Queen', 'Ascetic Monk',
    'Viking Warlord', 'Blade Master Samurai', 'Master Blacksmith', 'Elite Assassin', 'Dragon Rider'
  ],
  'Horror': [
    'Vampire Lord', 'Gothic Countess', 'Cursed Werewolf', 'Final Survivor Girl', 'Occult Investigator',
    'Mad Asylum Doctor', 'Possessed Nun', 'Plague Doctor', 'Haunted Dollmaster', 'Chainsaw Slasher',
    'Crypt Gravedigger', 'Voodoo Priestess', 'Sewer Ghoul', 'Cult High Priest', 'Wandering Ghost',
    'Demonic Summoner', 'Forensic Mortician', 'Swamp Creature', 'Exorcist Priest', 'Mummy Sovereign'
  ],
  'Noir': [
    'Private Eye', 'Femme Fatale', 'Crooked Cop', 'Jazz Singer', 'Hardboiled Detective',
    'Mob Boss', 'Speakeasy Bartender', 'Newspaper Reporter', 'Corrupt Politician', 'Getaway Driver',
    'Nightclub Owner', 'Police Captain', 'Shady Pawnbroker', 'Underground Boxer', 'Forensic Doctor',
    'Cigar-Smoking Informant', 'Cab Driver', 'Safe Cracker', 'District Attorney', 'Hotel Detective'
  ],
  'Western': [
    'Gunslinger', 'Town Sheriff', 'Bank Robbing Outlaw', 'Saloon Showgirl', 'Gold Prospector',
    'Cavalry Captain', 'Desert Bounty Hunter', 'Railroad Baron', 'Frontier Gambler', 'Apache Scout',
    'Stagecoach Driver', 'Frontier Blacksmith', 'Travelling Preacher', 'Saloon Barkeep', 'Ranch Cattleman',
    'Borden Town Marshall', 'Mexican Bandito', 'Frontier Schoolmarm', 'Hanging Judge', 'Telegraph Operator'
  ],
  'Cyberpunk': [
    'Netrunner Hacker', 'Street Samurai Solo', 'Back-Alley Ripperdoc', 'Arasaka Megacorp Agent', 'Tech Decker Engineer',
    'Braindance Editor', 'Night City Fixer', 'Chrome Biker Punk', 'Corporate Executive', 'Combat Paramedic (Trauma)',
    'Rogue AI Construct', 'Sub-Level Smuggler', 'Neon Street Courier', 'Cyber-Psychosis Hunter', 'Augmented Gunsmith',
    'Drone Controller', 'Sub-Dermal Tatooist', 'Black-Market Shard Dealer', 'Corporate Bodyguard', 'Slum Scavenger'
  ],
  'Steampunk': [
    'Airship Captain', 'Clockwork Engineer', 'Gentleman Explorer', 'Clockwork Automaton', 'Sky Pirate Raider',
    'Victorian Detective', 'Steam-Gatling Gunner', 'Aether Alchemist', 'Locomotive Machinist', 'Deep-Sea Diver',
    'Gilded Aristocrat', 'Chimney Chimney Sweep', 'Aeronaut Balloonist', 'Royal Society Scholar', 'Guild Blacksmith',
    'Clocktower Keeper', 'Steam Automaton Maid', 'Brass Inventor', 'Tesla Coil Electrician', 'Submersible Captain'
  ],
  'Space Opera': [
    'Galactic Emperor', 'Imperial Admiral', 'Alien Princess', 'Smuggler Pilot', 'Jedi Knight Paragon',
    'Sith Dark Inquisitor', 'Starship Chief Engineer', 'Wookiee Warrior', 'Interstellar Bounty Hunter', 'Cyborg Diplomat',
    'Rebel Alliance Leader', 'Space Station Overseer', 'Cosmic Oracle', 'Planetary Governor', 'Quantum Scientist',
    'Hyper-Drive Mechanic', 'Star Fighter Ace', 'Imperial Grand Moff', 'Alien Cantina Musician', 'Astro-Archaeologist'
  ],
  'Post-Apoc': [
    'Wasteland Scavenger', 'Road Warlord Raider', 'Scrap Metal Mechanic', 'Vault Overseer Scholar', 'Mutant Beast Hunter',
    'Radiation Shaman', 'Nomadic Water Trader', 'Dome Enforcer', 'Bio-Dome Botanist', 'Cybernetic Wastelander',
    'Bunker Survivalist', 'Crossbow Stalker', 'War-Rig Driver', 'Cannibal Chieftain', 'Tribal Beastmaster',
    'EMP Specialist', 'Wasteland Doctor', 'Scrap Armor Blacksmith', 'Radio Tower Operator', 'Solar Caravaner'
  ],
  'Adventure': [
    'Archeologist Explorer', 'Treasure Hunter', 'Jungle Guide', 'Deep-Sea Salvager', 'Mountain Climber',
    'Desert Nomad', 'Arctic Expedition Lead', 'Ancient Crypt Looter', 'Bush Pilot', 'Volcano Researcher',
    'Cave Spelunker', 'Big Game Safari Lead', 'Lost City Cartographer', 'Submarine Explorer', 'Ruins Trapsmith',
    'Tribal Liaison', 'Hot-Air Balloonist', 'Shipwreck Diver', 'Botanical Hunter', 'Survival Instructor'
  ],
  'Thriller': [
    'Hostage Negotiator', 'Undercover FBI Agent', 'Bomb Squad Tech', 'Cyber Crime Analyst', 'Profiler Detective',
    'Rogue Intelligence Officer', 'Kidnapped VIP', 'International Fixer', 'Black Ops Operative', 'Witness in Hiding',
    'Crisis Manager', 'Surveillance Specialist', 'Corrupt Senator', 'Bioterrorism Expert', 'Interpol Detective',
    'Counter-Terrorist Specialist', 'Deep-Cover Mole', 'Forensic Accountant', 'High-Risk Escort', 'Parole Officer'
  ],
  'Historical': [
    'Roman Centurion', 'Spartan Hoplite', 'Gladiator Champion', 'Egyptian Pharaoh', 'Cleopatra Sovereign',
    'Medieval Crusader Knight', 'Renaissance Polymath', 'Tudor King', 'French Musketeer', 'Napoleonic General',
    'Ottoman Janissary', 'Victorian Gentleman', '1920s Flapper Dancer', 'Ancient Greek Philosopher', 'Mayan High Priest',
    'Byzantine Emperor', 'Chinese Han Dynasty Officer', 'Highland Scottish Chieftain', 'Prussian Hussar', 'Aztec Eagle Warrior'
  ],
  'Superhero': [
    'Armored High-Tech Vigilante', 'Alien Super-Hero (Man of Steel)', 'Web-Slinging Wall Crawler', 'Amazonian Warrior Princess', 'Lightning Speedster',
    'Dark Night Vigilante Detective', 'Cosmic Energy Champion', 'Mutant Feral Brawler', 'Master Sorcerer Supreme', 'Shape-Shifting Alien Hero',
    'Titan Super-Villain', 'Mastermind Archenemy', 'Telepathic Mutant Leader', 'Underwater Atlantean King', 'Cybernetic Cyborg Titan',
    'Shadow Assassin Antihero', 'Elemental Ice Hero', 'Solar Powered Paragon', 'Acrobatic Archer Hero', 'Symbiote Anti-Hero'
  ],
  'War': [
    'WWII Infantry Sergeant', 'Frontline Combat Medic', 'Sniper Scout', 'Panzer Tank Commander', 'Airborne Paratrooper',
    'Trench Warfare Doughboy', 'Field Artillery Gunner', 'Combat Engineer Sapper', 'Radio Communications Officer', 'Prisoner of War Officer',
    'Guerrilla Resistance Fighter', 'Military Police Officer', 'Naval Battleship Gunner', 'Dogfight Ace Fighter', 'Combat Diver Frogman',
    'Heavy Machine Gunner', 'Forward Air Controller', 'Supply Logistics Officer', 'Military Chaplain', 'Decorated Five-Star General'
  ],
  'Mystery': [
    'Eccentric Consulting Detective', 'Forensic Pathologist', 'Scotland Yard Inspector', 'Crime Scene Investigator', 'Agatha Christie Country Sleuth',
    'Hardnosed News Reporter', 'Insurance Fraud Investigator', 'Antiquities Appraiser', 'Handwriting & Document Expert', 'True Crime Podcaster',
    'Disgraced Ex-Cop', 'Ballistics Analyst', 'Cryptographer Codebreaker', 'Private Defense Attorney', 'Museum Curator',
    'Crime Scene Cleaner', 'Coroner Investigator', 'Bounty Recoverer', 'Cold Case Specialist', 'Hotel Concierge Sleuth'
  ],
  'Musical': [
    'Broadway Lead Diva', 'Tap Dancing Showman', 'Jazz Club Trumpeter', 'Classical Symphony Maestro', 'Opera Soprano Primadonna',
    'Rock and Roll Frontman', 'Cabaret Master of Ceremonies', 'Hip-Hop Beat Producer', 'Flamenco Dancer', 'Gospel Choir Director',
    'Street Busker Guitarist', 'Ballet Prima Ballerina', 'Delta Blues Harmonica Player', 'Big Band Swing Drummer', 'EDM Festival DJ',
    'Folk Singer-Songwriter', 'Music Hall Troubadour', 'Reggae Roots Singer', 'Heavy Metal Shredder', 'Country Barn-Dance Fiddler'
  ],
  'Samurai': [
    'Daimyo Warlord', 'Ronin Wandering Swordsman', 'Onna-Musha Female Warrior', 'Shinobi Shadow Ninja', 'Shogun Supreme Commander',
    'Kendo Sword Master', 'Imperial Palace Guard', 'Buddhist Sohei Monk', 'Kabuki Warrior Actor', 'Kyudo Zen Archer',
    'Master Swordsmith (Muramasa)', 'Geisha Assassin', 'Tea Ceremony Master', 'Mountain Yamabushi Hermit', 'Ashigaru Spearman',
    'Sekigahara Veteran', 'Samurai Banner Bearer', 'Castle Falconry Master', 'Edo Magistrate Judge', 'Tokugawa Hatamoto Guard'
  ],
  'Cosmic Horror': [
    'Miskatonic University Professor', 'Arkham Asylum Alienist', 'Insane Cultist Zealot', 'Cthulhu Deep Sea Priest', 'Occult Book Antiquarian',
    'Deep One Hybrid Fisherman', 'Astronomy Observatory Scholar', 'Eldritch Relic Collector', 'Possessed Painter Artist', 'Psychiatric Ward Patient',
    'Yellow Sign Herald', 'Esoteric Order of Dagon Elder', 'Antarctic Expedition Doctor', 'Dunwich Rural Hermit', 'Haunted Violinist Musician',
    'Forbidden Translation Scholar', 'Lighthouse Keeper', 'Nightmare Detective', 'Alien Botanist of the Void', 'Ancient Outer God Herald'
  ],
  'Solar Punk': [
    'Vertical Urban Permaculturist', 'Clean Wind Turbine Engineer', 'Living Mycelium Architect', 'Bioluminescent Algae Farmer', 'Open-Source Bio-Hacker',
    'Solar Rail Conductor', 'Community Compost Warden', 'Passive-Solar Glassblower', 'Atmospheric Fog Harvester', 'Electric Cargo Bike Courier',
    'Rewilding Forest Ranger', 'Zero-Waste Culinary Chef', 'Hydroponic Floating Farmer', 'Renewable Micro-Grid Operator', 'Eco-Textile Weaver',
    'Seed Bank Guardian', 'Tidal Wave Power Diver', 'Solar Glider Aeronaut', 'Upcycling Fabrication Craftsman', 'Ecological Restoration Biologist'
  ]
};

console.log('Writing detailed generation logic to populate characterData.ts...');
