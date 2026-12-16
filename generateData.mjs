import fs from 'fs';

// We will define specific, descriptive, non-generic outfits and props for all 20 genres and their 20 roles.
// Let's ensure every single item has rich materials, colors, textures, cuts, and cinematic details.

const STYLES = [
  { label: 'Cinematic', icon: 'Clapperboard', text: 'cinematic film still, 35mm lens, shallow depth of field, dramatic lighting, high production value, professional color grading' },
  { label: 'Animation', icon: 'Video', text: 'high-quality 3d animation, pixar style, vibrant colors, expressive character features, soft global illumination, clean textures' },
  { label: 'TV', icon: 'Tv', text: 'high-definition television broadcast style, multi-cam setup, natural studio lighting, 16:9 aspect ratio look, clear details' },
  { label: 'Documentary', icon: 'Camera', text: 'verite documentary photography, handheld camera feel, natural lighting, raw and authentic, candid moment, grainy texture' },
  { label: 'Videogame', icon: 'Gamepad2', text: 'unreal engine 5 render, high fidelity game asset, ray-traced shadows, 4k textures, intricate character mesh, immersive environment' },
];

const GENRES = [
  'Action', 'Sci-Fi', 'Fantasy', 'Horror', 'Noir', 
  'Western', 'Cyberpunk', 'Steampunk', 'Space Opera', 'Post-Apoc', 
  'Adventure', 'Thriller', 'Historical', 'Superhero', 'War', 
  'Mystery', 'Musical', 'Samurai', 'Cosmic Horror', 'Solar Punk'
];

const DATA = {
  'Action': {
    'Navy SEAL': {
      outfits: [
        'Multicam Crye Precision combat shirt with reinforced elbow pads',
        'Heavy tactical plate carrier in coyote brown with MOLLE webbing',
        'OPS-CORE FAST ballistic helmet with NVG mount and IR strobe',
        'Matte black neoprene combat diving wetsuit with quick-release harness',
        'Desert recon fatigue jumpsuit with subdued unit patches and knee protection',
        'Thermal-insulated maritime assault drysuit with integrated boots',
        'Tear-resistant ripstop BDU pants with padded tactical belt'
      ],
      props: [
        'GPNVG-18 panoramic quad-tube night vision goggles',
        'Custom suppressed MK18 MOD 1 carbine with holographic sight',
        'Tanto blade combat knife with matte black anti-glare finish',
        'Peltor ComTac tactical communication headset',
        'Pneumatic hydraulic door breaching tool',
        'Hydro-pack tactical hydration backpack with insulated tube',
        'Stun flashbang grenade attached to chest rig'
      ]
    },
    'MMA Fighter': {
      outfits: [
        'Glory gold and matte black grappling compression shorts',
        'Double-weave reinforced Brazilian Jiu-Jitsu gi with patched lapels',
        'Moisture-wicking hex-pattern athletic rashguard',
        'Sleeveless heavyweight French-terry training hoodie with frayed armholes',
        'Satin championship walkout robe with embroidered dragon emblem',
        'Elasticized ankle compression wraps and neoprene knee braces',
        'Raw cotton sparring sweatpants with drawstring waist'
      ],
      props: [
        '4oz official MMA leather competition gloves with wrist wraps',
        'Dual-density custom molded acrylic mouthguard',
        'Heavy-duty leather focus mitts for strike training',
        'Woven championship gold-plated heavyweight title belt',
        'Roll of athletic zinc oxide finger tape',
        'One-gallon frosted training water jug with time markers',
        'Thai herbal warming liniment oil bottle'
      ]
    },
    'Stunt Driver': {
      outfits: [
        'Three-layer Nomex fireproof racing suit with sponsor patches',
        'Distressed oiled cowhide motorcycle jacket with impact armor',
        'Heavy duck-canvas mechanic overalls with brass zippers',
        'Pressurized G-force anti-blackout flight jumpsuit',
        'Two-tone leather speedway suit with accordion stretch panels',
        'Aramid-lined abrasion-resistant denim riding jeans',
        'Custom perforated calfskin paddock jacket'
      ],
      props: [
        'Bell open-face carbon fiber racing helmet with tinted visor',
        'Fire-retardant Nomex balaclava hood',
        'Grip-textured kangaroo leather driving gloves with knuckle vents',
        'Precision digital split-lap rally stopwatch',
        'Heavy-duty Motorola tactical walkie-talkie radio with throat mic',
        'Billet aluminum sequential shift knob',
        'Polarized titanium aviator driving sunglasses'
      ]
    },
    'Assassin': {
      outfits: [
        'Bespoke charcoal Savile Row three-piece wool suit with silk lining',
        'Matte black liquid-repellent tactical trench coat with concealed holster channels',
        'Form-fitting carbon-weave stealth catsuit with sound-dampening panels',
        'Thermal-regulating fine cashmere turtleneck sweater with dark wool trousers',
        'Waterproof storm parka with magnetic-closure hidden weapon pockets',
        'Shadow-stripe Italian wool blazer with reinforced shoulder gussets',
        'Sub-zero mountaineering stealth snow parka in arctic camo'
      ],
      props: [
        'Custom suppressed Walther PPK pistol with threaded barrel',
        'Braided monofilament piano wire with knurled alloy handles',
        'Spring-loaded concealable forearm push dagger',
        'Modular takedown sniper rifle fitted in leather briefcase',
        'Compact night-vision monocular with heads-up rangefinder',
        'Titanium lockpick set in supple leather pouch',
        'Diamond-tip glass cutting suction tool'
      ]
    },
    'SWAT Commander': {
      outfits: [
        'Heavy level-IV ceramic SWAT plate carrier with groin and bicep armor',
        'Flame-retardant midnight blue Nomex assault suit',
        'Digital urban-camo tactical BDU with reinforced Cordura knees',
        'Kevlar-reinforced anti-riot impact suit with hard plastic shells',
        'Command patrol softshell jacket with tactical Velcro identifier patches',
        'Ballistic high-cut tactical helmet with rails and integrated headset'
      ],
      props: [
        'Heavy ballistic glass viewport riot shield with high-intensity strobe',
        'Hydraulic pneumatic door-breaching ram with dual rubber grips',
        'M50 CBRN dual-canister tactical gas mask',
        'Ruggedized tactical command tablet with real-time building schematics',
        'Heavy CTS 9-bang distraction flashbang grenades',
        'Suppressed submachine gun with angled foregrip and weapon light',
        'Heavy-duty nylon flex-cuff bundle'
      ]
    },
    'Bounty Hunter': {
      outfits: [
        'Weather-beaten distressed buffalo leather duster coat with brass snap buttons',
        'Scuffed durasteel ballistic chest armor over heavy canvas tunic',
        'Heavy-duty padded tactical vest bristling with ammo pouches and carabiners',
        'Rugged double-layered canvas work pants with buckled leather chaps',
        'Reinforced oiled-canvas field coat with high storm collar',
        'Segmented composite arm guards over dark thermal undershirt'
      ],
      props: [
        'Holographic electronic tracking fob with blinking locator light',
        'High-voltage electric stun manacles with magnetic lock',
        'Heavy .454 Casull magnum revolver in low-slung leather holster',
        'Handheld thermal infrared bio-signature scanner',
        'Compact thruster-assisted tactical jetpack with harness',
        'Pneumatic grappling hook launcher with steel cable',
        'Ammunition bandolier loaded with explosive custom slugs'
      ]
    },
    'Vigilante': {
      outfits: [
        'Custom molded ballistic carbon-fiber chest piece with combat scuffs',
        'Heavy charcoal hooded cowl cloak draped over tactical under-armor',
        'Matte black modular techwear tactical vest with magnetic utility clips',
        'Reinforced aramid cargo pants with articulated knee articulation',
        'Weather-treated waxed denim jacket with padded ballistic lining',
        'Impact-absorbing gauntlet sleeves with steel knuckle reinforcement'
      ],
      props: [
        'Molded ballistic composite full-face mask with white mesh eyes',
        'High-torque magnetic grappling cable gun with winch reel',
        'Weighted aerodynamic throwing bolas and batons',
        'Reinforced combat utility belt with quick-release pouches',
        'Pressurized smoke dispersion pellets in metal cylinder clips',
        'Encrypted police radio frequency monitoring headset'
      ]
    },
    'Mercenary': {
      outfits: [
        'Salt-stained tiger-stripe camo fatigue shirt with rolled-up sleeves',
        'Heavily customized coyote tan plate carrier with blood group patch',
        'Desert shemagh scarf draped over olive drab moisture-wicking combat top',
        'Rugged ripstop utility cargo trousers with reinforced seat and knee pockets',
        'Heavy combat assault harness with cross-draw pistol holster',
        'Distressed tactical fleece jacket with reinforced Cordura shoulders'
      ],
      props: [
        'AK-style assault rifle with picatinny rail, EOTech sight, and paracord wrap',
        'Double-row shotgun shell and rifle cartridge bandolier',
        'Heavy serrated combat machete in Kydex sheath',
        'Tactical PRC-152 multi-band field radio pack with long whip antenna',
        'Embossed steel military dog tags on blackened ball chain',
        'Fragmentation hand grenades mounted on chest webbing',
        'Hardened aluminum field canteen with dented cup'
      ]
    },
    'Secret Agent': {
      outfits: [
        'Impeccably tailored midnight blue wool-mohair tuxedo with satin lapels',
        'Custom British 3-piece charcoal pinstripe suit with silk pocket square',
        'Sleek tactical black merino wool turtleneck paired with tailored slacks',
        'Double-breasted gabardine trench coat with storm flaps and horn buttons',
        'Silk evening dinner jacket in deep emerald with black grosgrain trim',
        'Discreet high-tech lightweight microfiber blazer with hidden device lining'
      ],
      props: [
        'Custom suppressed Walther PPK/S pistol nestled in shoulder holster',
        'Luxury mechanical chronograph watch with built-in laser cutter and EMP',
        'Gold-plated fountain pen loaded with neurotoxin dart cartridge',
        'Set of authentic diplomatic passports with multi-nation visas',
        'Audio transmitter and bug detector disguised as onyx cufflinks',
        'Windproof 24k gold lighter with hidden flash-bang ignite toggle'
      ]
    },
    'Parkour Runner': {
      outfits: [
        'Asymmetrical urban techwear hoodie with waterproof taped seams',
        'Drop-crotch tapered cargo joggers with four-way stretch fabric',
        'High-visibility neon-accented breathable windbreaker shell',
        'Ergonomic lightweight athletic compression jersey',
        'Reinforced ripstop runner vest with minimalist hydration pocket',
        'Abrasion-resistant denim shorts over thermal compression leggings'
      ],
      props: [
        'High-friction rubber-soled parkour sneakers with sticky grip tread',
        'Fingerless climbing gloves with padded goatskin palms',
        'Cross-body weatherproof courier sling bag with magnetic Fidlock buckle',
        'Action POV camera strapped to chest harness with wide-angle lens',
        'Drawstring climbing chalk pouch with magnesium carbonate block',
        'Ultralight smart sports glasses with heads-up velocity display',
        'Elasticized supportive neoprene ankle and wrist wraps'
      ]
    },
    'Martial Artist': {
      outfits: [
        'Raw silk unbleached martial arts gi with hand-tied knot buttons',
        'Traditional midnight black Shaolin monk tunic with leg bindings',
        'Sleeveless monastery training tunic bound with a wide embroidered sash',
        'Indigo-dyed hemp martial hakama trousers with braided ties',
        'Flowing crimson and gold master robe embroidered with crane motifs',
        'Lightweight cotton Kung Fu jacket with frog-toggle fastenings'
      ],
      props: [
        'Hand-woven raw cotton knuckle and forearm wraps',
        'Carved red oak nunchaku linked by tempered steel ball-bearing swivel',
        'Waxwood monastery bo staff with polished brass ferrules',
        'Deep green imperial jade dragon talisman on braided silk cord',
        'Carved wooden Wing Chun dummy training arm peg',
        'Brass bowl filled with aromatic sandalwood burning incense',
        'Ancient hand-inked silk scroll detailing internal pressure points'
      ]
    },
    'Demolitionist': {
      outfits: [
        'Heavy blast-resistant EOD bomb suit with thick ballistic collar and visor',
        'Heat-deflecting aluminized proximity furnace suit with insulated boots',
        'Heavy-duty split cowhide leather welder apron over canvas work shirt',
        'High-visibility hazard orange blast vest with multiple fuse pouches',
        'Flame-retardant Nomex boiler suit with reflective safety stripes'
      ],
      props: [
        'Ruggedized wireless digital radio detonator with flip-cover safety switch',
        'M112 C4 explosive demolition block with military markings',
        'Heavy ballistic fragmentation face shield with polycarbonate visor',
        'Insulated precision wire strippers and crimping multi-pliers',
        'Brass casing digital countdown timer with magnetic backing',
        'Electronic circuit continuity multimeter tester with probe needles'
      ]
    },
    'Fighter Pilot': {
      outfits: [
        'Pressurized high-altitude G-suit with pneumatic bladders and hose connectors',
        'Sage green Nomex flight suit adorned with squadron and callsign patches',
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
        'Carbon-fiber articulated cybernetic armor over pleated dark hakama',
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
        'Distressed denim vest covered in metal studs and band patches',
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
  },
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

// Now let's define rich, descriptive outfits and props for ALL remaining genres:
// 'Fantasy', 'Horror', 'Noir', 'Western', 'Cyberpunk', 'Steampunk', 'Space Opera', 
// 'Post-Apoc', 'Adventure', 'Thriller', 'Historical', 'Superhero', 'War', 'Mystery', 
// 'Musical', 'Samurai', 'Cosmic Horror', 'Solar Punk'

const OTHER_GENRES_DATA = {
  'Fantasy': {
    'Archmage': {
      outfits: [
        'Deep violet silk robes embroidered with glowing gold celestial runes',
        'High-collared velvet wizard mantle lined with midnight-blue satin and star maps',
        'Layered arcane vestments bound with a braided mithril and silk sash',
        'Star-woven hooded cowl woven from gossamer threads that shimmer in the dark',
        'Heavy wool traveling scholar robes with embroidered planetary sigils'
      ],
      props: [
        'Gnarled ancient elderwood staff crowned with a floating glowing crystal orb',
        'Massive leather-bound spell grimoire with brass corner clasps and locked chain',
        'Prismatic focusing crystal pendant suspended on a silver torque',
        'Carved dragon-bone wand inscribed with elemental fire runes',
        'Pouch of crushed rare gemstones and iridescent alchemical casting powders'
      ]
    },
    'High Knight': {
      outfits: [
        'Mirror-polished engraved mythril full plate armor with gold filigree flourishes',
        'Heraldic crimson and gold tabard displaying a rampant lion kingdom crest',
        'Steel great-helm adorned with cascading swan feathers and gilded visor',
        'Interlocking tempered chainmail hauberk worn over padded leather gambeson',
        'Heavy ermine-trimmed royal knightly mantle fastened with an enamel lion brooch'
      ],
      props: [
        'Masterwork broadsword with a fuller etched in ancient high-realm runes',
        'Tower heater shield painted with the royal heraldic coat of arms',
        'Tourney jousting lance with fluted grip and painted battle pennant',
        'Jeweled crossguard parrying dagger nestled in a velvet-lined scabbard',
        'Enamelled medallion of the Order of the Radiant Sun'
      ]
    },
    'Forest Ranger': {
      outfits: [
        'Mottled woodland camouflage cloak woven from autumn leaves and forest moss',
        'Supple deerskin leather archer jerkin with reinforced draw-side shoulder patch',
        'Embossed boiled-leather forearm bracers laced with waxed linen cord',
        'Quiet leaf-patterned moccasin hunting boots designed for silent footsteps',
        'Hooded hunter smock dyed in forest-green and earthy bark tones'
      ],
      props: [
        'Laminated yew recurve longbow with carved horn nocks and silk bowstring',
        'Birchbark quiver holding thirty goose-feather fletched bodkin arrows',
        'Dual hunting knives with stag-horn hilts in shared leather hip sheath',
        'Brass magnetic tracking compass engraved with celestial tree cardinal points',
        'Woven pouch containing dried medicinal forest herbs and poultices'
      ]
    },
    'Holy Paladin': {
      outfits: [
        'Gleaming silvered plate armor inlaid with radiant gold sunbursts',
        'Snow-white battle cloak with gold-tasselled hem and sun embroidered back',
        'Crusader surcoat emblazoned with a golden sacred cross',
        'Spiked iron shoulder pauldrons engraved with protective prayers',
        'Sanctified knightly breastplate with polished mirrored finish'
      ],
      props: [
        'Massive two-handed blessed steel warhammer with radiant holy runes',
        'Aegis sun shield emitting a subtle golden protective aura',
        'Sacred prayer libram bound in white leather and suspended on a waist chain',
        'Sanctified holy relic vial containing tears of the dawn goddess',
        'Blessed silver holy water flask with sprinkler nozzle'
      ]
    },
    'Shadow Rogue': {
      outfits: [
        'Midnight black velvet hood and cowl that muffles facial features',
        'Flexible oiled leather armor treated with soot to prevent light reflections',
        'Fingerless supple goatskin climbing gloves with sticky tar palms',
        'Form-fitting dark linen stalker tunic with concealed dagger pockets',
        'Soft-soled split-toe shadow boots lined with silent shearling wool'
      ],
      props: [
        'Twin serrated poison-grooved daggers coated in paralyzing nightshade',
        'Velvet roll holding tempered steel lockpicks, tension wrenches, and skeleton keys',
        'Clay smoke dispersal pellets that create dense clouds of obscuring black mist',
        'Set of six balanced throwing stars held in a quick-draw forearm strap',
        'Silk-cord miniature grappling hook with silent rubber-coated prongs'
      ]
    },
    'High Druid': {
      outfits: [
        'Living moss and woven bark robe that blooms with small wild orchids',
        'Antler-crowned ceremonial headdress draped with raven feathers and pine needles',
        'Woven ivy and hemp leaf tunic bound with a braided river-grass belt',
        'Heavy bear-fur traveling mantle with preserved claws acting as shoulder clasps',
        'Twisted willow-bark sandals laced up to the knees'
      ],
      props: [
        'Gnarled staff carved from the heartwood of a thousand-year-old sacred oak',
        'Golden harvesting sickle for cutting sacred mistletoe under the full moon',
        'Bead-strung pouch filled with ancient acorns and enchanted plant seeds',
        'Carved mammoth-bone animal totem that resonates with beast-speech',
        'Pewter scrying bowl filled with mountain spring water and floating lotus petals'
      ]
    },
    'Dread Necromancer': {
      outfits: [
        'Tattered obsidian shroud that seems to drink in surrounding candlelight',
        'Bleached human bone shoulder pauldrons linked with tarnished silver wire',
        'Black velvet crypt vestments embroidered with skeletal hand iconography',
        'Deep cowl woven from grave-shrouds that casts face in complete shadow',
        'Corpse-ash dusted mourning tunic with ragged hemlines'
      ],
      props: [
        'Scepter topped with a polished crystal skull with emerald soul-flames in eye sockets',
        'Tome of forbidden resurrections bound in cured humanoid skin and iron hinges',
        'Dark glass phial filled with swirling captured phantom soul essence',
        'Sacrificial curved bone athame dagger with obsidian hilt',
        'Wrought-iron brazier emitting smoldering green brimstone smoke'
      ]
    },
    'Wandering Bard': {
      outfits: [
        'Plumed velvet beret adorned with a peacock feather and silver buckle',
        'Crimson doublet with slashed silk sleeves revealing golden satin underneath',
        'Colorful patchwork traveling cape lined with hidden inside coin pockets',
        'High-cuffed soft leather riding boots with decorative brass spurs',
        'Ruffled linen poet shirt with lace-trimmed cuffs and mother-of-pearl buttons'
      ],
      props: [
        'Masterfully carved rosewood lute with intricate mother-of-pearl fret inlays',
        'Handwritten leather songbook of ancient tavern ballads and royal scandals',
        'Slender steel rapier with a gilded swept-hilt basket and ruby pommel',
        'Embossed silver pocket wine flask engraved with a laughing theater mask',
        'Velvet drawstring pouch filled with foreign silver and copper coins'
      ]
    },
    'Temple Cleric': {
      outfits: [
        'Pure white linen temple vestments with gold-threaded sanctuary borders',
        'Silk embroidered ceremonial stole depicting the seven virtues of grace',
        'Soft linen prayer hood fastened with a polished silver dove pin',
        'Silver-trimmed anointing tunic with deep water-resistant bell sleeves',
        'Simple woven hemp monk sandals with cork soles'
      ],
      props: [
        'Solid silver ankh talisman radiating warm divine healing energy',
        'Swinging silver incense censer on triple chains emitting frankincense smoke',
        'Illuminated scripture scroll on vellum with gold-leaf lettering',
        'Ceremonial chalice carved from a single piece of milky chalcedony',
        'Set of five crystal phials containing blessed anointing oils'
      ]
    },
    'Berserker Barbarian': {
      outfits: [
        'Massive dire-wolf pelt war cape with the taxidermy wolf head draped over shoulder',
        'Studded rawhide battle harness strapped across battle-scarred muscular torso',
        'Bone-spiked boiled-leather forearm bracers with iron edge bindings',
        'Tattered heavy wool tartan kilt with thick leather war belt',
        'Heavy fur-lined mountain boots strapped with rawhide thongs'
      ],
      props: [
        'Colossal two-handed bearded greataxe with notched blood-stained edge',
        'Carved mammoth-ivory war horn with iron reinforcement rings',
        'Spiked oak war club studded with jagged iron railway spikes',
        'Necklace of trophy predator claws and defeated warlord teeth',
        'Coarse volcanic whetstone for sharpening blades before battle'
      ]
    },
    'Grand Alchemist': {
      outfits: [
        'Acid-resistant thick cowhide leather apron stained with sulfur and copper salts',
        'Multi-pocketed alchemical scholar frock coat with reinforced vial loops',
        'Brass-rimmed magnifying goggles with swappable colored polarizing lenses',
        'Heavy split-leather heat-resistant smelting gloves up to the elbow',
        'Heavy linen work trousers with reinforced double knees and tool loops'
      ],
      props: [
        'Bubbling glass Florence retort flask filled with luminescent cyan liquid',
        'Solid nephrite jade mortar and pestle for grinding mineral reagents',
        'Alchemical laboratory ledger filled with cryptic transmutation formulas',
        'Set of phosphorus striking flints and brass spirit lamp burner',
        'Reinforced lead flask containing volatile liquid alchemist fire'
      ]
    },
    'Coven Witch': {
      outfits: [
        'Wide-brimmed pointed black wool witching hat adorned with dried nightshade',
        'Layered pleated black and purple velvet skirt with frayed petticoat trim',
        'Crow-feather trimmed shoulder shawl pinned with a silver crescent brooch',
        'Patchwork linen herb-gathering apron with deep pockets for roots',
        'Fitted velvet bodice laced with black satin cord over a billowy blouse'
      ],
      props: [
        'Cast-iron miniature cauldron with tripod legs and swinging iron handle',
        'Hand-carved willow wand tipped with a raw unpolished moonstone',
        'Bundle of dried sage, rosemary, and mugwort herbs tied with twine',
        'Black obsidian scrying mirror framed in blackened twisted silver',
        'Deck of hand-painted parchment divination tarot cards'
      ]
    },
    'High King': {
      outfits: [
        'Royal ermine fur-lined crimson velvet mantle cascading in heavy royal folds',
        'Gold-brocade court tunic woven with heraldic dragons and golden thread',
        'High imperial robe trimmed with gold bullion lace and seed pearls',
        'Imperial crown crafted of solid 24-karat gold set with rubies and sapphires',
        'Embroidered royal silk sash displaying dynastic battle honors'
      ],
      props: [
        'Golden scepter of sovereign dominion topped with a massive cut diamond',
        'Heavy gold sovereign signet ring engraved with the royal realm seal',
        'Ceremonial jewel-encrusted coronation sword in gold scabbard',
        'Royal seal stamp carved from royal bloodstone with ivory handle',
        'Illuminated royal parchment charter decree bearing the realm wax seal'
      ]
    },
    'Sovereign Queen': {
      outfits: [
        'Cascading sapphire silk court gown with a five-foot embroidered train',
        'Diamond-encrusted royal diadem crown resting on styled regal hair',
        'Heavy midnight-blue velvet royal robe lined with white winter fox fur',
        'Intricate lace-trimmed corset embroidered with silver filigree flowers',
        'Gilded courtly stole woven with cloth-of-gold and bordered with seed pearls'
      ],
      props: [
        'Jeweled sovereign orb of pure gold topped with a gem-set cross',
        'Slender silver filigree scepter topped with a carved crystal lily',
        'Heirloom star-sapphire pendant necklace on triple platinum chains',
        'Handheld folding court fan made of silver lace and mother-of-pearl ribs',
        'Vellum scroll of royal diplomatic treaties with foreign empires'
      ]
    },
    'Ascetic Monk': {
      outfits: [
        'Simple unbleached saffron wool cassock tied with a braided hemp rope',
        'Sleeveless prayer tunic with patches worn at the elbows and knees',
        'Monastery linen hakama trousers bound at the shins with cotton wraps',
        'Wide conical straw traveling hat (kasa) shielding against sun and rain',
        'Simple wooden geta sandals with cloth straps'
      ],
      props: [
        'Heavy iron Zen Buddhist monk staff (khakkhara) with six ringing brass rings',
        'Carved wooden alms bowl with a warm oiled patina from years of use',
        'Strand of 108 polished bodhi-seed prayer beads wrapped around wrist',
        'Woven straw meditation mat rolled up and strapped to back',
        'Handheld bronze singing bowl with wooden friction mallet'
      ]
    },
    'Viking Warlord': {
      outfits: [
        'Interlocking iron ringmail war hauberk reaching down to mid-thigh',
        'Thick brown bear-pelt war cape fastened with a heavy silver annular brooch',
        'Spangenhelm spectacle helmet with iron nose guard and chainmail aventail',
        'Cross-gartered wool trousers wrapped tightly with leather binding strips',
        'Boiled leather wrist bracers engraved with dragon-knotwork patterns'
      ],
      props: [
        'Broad bearded battleaxe with an ash wood haft and patterned steel bit',
        'Round wooden oak shield with heavy iron center boss and rawhide rim',
        'Long single-edged iron seax fighting knife in horizontal back sheath',
        'Carved drinking horn of spiced honey-mead with silver rim and chain',
        'Leather drawstring pouch filled with carved bone rune divination stones'
      ]
    },
    'Blade Master Samurai': {
      outfits: [
        'Lacquered crimson and gold O-yoroi samurai armor with silk cord lacing',
        'Indigo-dyed pleated silk hakama trousers over a patterned crest kimono',
        'Crested Kabuto battle helmet with a crescent moon brass maedate crest',
        'Fierce demon Oni iron face mask (mempo) with horsehair mustache',
        'Traditional straw war sandals (waraji) bound over indigo tabi socks'
      ],
      props: [
        'Masterwork Tamahagane folded-steel katana with ray-skin handle and gold menuki',
        'Companion wakizashi short sword in matching black lacquer scabbard',
        'Braided silk sageo sword cord tied in an intricate warrior knot',
        'Heavy wooden practice bokken made of polished white oak',
        'Hand-brushed calligraphy scroll declaring the samurai Bushido oath'
      ]
    },
    'Master Blacksmith': {
      outfits: [
        'Heavy split-bison hide forging apron blackened with soot and slag marks',
        'Soot-covered heavy linen tunic with rolled-up sleeves exposing scarred forearms',
        'Heavy canvas work trousers reinforced with steel rivets at stress points',
        'Thick heat-treated moose-hide smelting gloves with long protective gauntlets',
        'Steel-toed heavy foundry boots with thick wooden heat-shield soles'
      ],
      props: [
        'Heavy eight-pound cross-peen forging sledgehammer with hickory handle',
        'Long curved iron wolf-jaw tongs for gripping red-hot sword blanks',
        'Hardened steel cold chisel and drift punch set in a leather roll',
        'Brass flask of herbal quenching oil for tempering exotic metals',
        'Raw glowing billet of folded Damascus steel displaying wavy grain patterns'
      ]
    },
    'Elite Assassin': {
      outfits: [
        'Form-fitting shadow-leather bodysuit tailored for absolute zero noise',
        'Muffled black velvet hood and face-wrap leaving only the cold eyes visible',
        'Adaptive dark camouflage cloak that shifts tone between shadow and moonlight',
        'Concealed leather harness loaded with hidden sheath sockets across chest and thighs',
        'Soft suede shin-high stalker boots with silent gum-rubber soles'
      ],
      props: [
        'Set of twelve silver throwing needles coated in concentrated blue krait venom',
        'Spring-loaded retractable forearm blade with pneumatic quick-release',
        'Dark crystal vial of rare black lotus paralytic venom with dropper',
        'Pouch of four-pointed steel caltrops for deterring pursuing guards',
        'Braided black silk garrote wire with knurled steel finger rings'
      ]
    },
    'Dragon Rider': {
      outfits: [
        'Fireproof iridescent dragon-scale armor molded to chest and shoulders',
        'Heavy leather aviator flight helmet with amber glass tinted goggles',
        'Reinforced saddle-leather riding breeches with inner-thigh friction patches',
        'Thermal-insulated shearling flight cloak with wind-buckled chest straps',
        'Spurred dragonback riding boots with stirrup-locking brass heels'
      ],
      props: [
        'Dragon-guiding reins crafted from braided titanium wire and padded leather',
        'Twelve-foot dragon lance with a barbed tip for aerial combat',
        'High-pitched carved bone whistle for calling dragon mount from the clouds',
        'Heavy canvas satchel filled with cured volcanic meat treats for dragon training',
        'Detailed parchment map of high-altitude sky currents and floating islands'
      ]
    }
  },
  'Cyberpunk': {
    'Netrunner': {
      outfits: [
        'Form-fitting liquid-cooled neural compression suit with spine interface ports',
        'Holographic glowing trench coat with animated LED circuit diagrams in the fabric',
        'Oversized neon-yellow padded techwear bomber jacket with reflective safety tape',
        'Tapered drop-crotch cargo joggers with quick-disconnect magnetic cables',
        'High-top cybernetic sneakers with illuminated sole units and charging ports'
      ],
      props: [
        'Military-grade cyberdeck console strapped to forearm with mechanical keyboard',
        'Fiber-optic direct brain interface cable with gold-plated jack',
        'Sub-dermal neural link implant pulsing with cobalt data-transfer LEDs',
        'Encrypted ICE-breaker data shard in titanium protective sleeve',
        'AR augmented reality cyber-glasses displaying floating green terminal screens'
      ]
    },
    'Street Samurai': {
      outfits: [
        'Carbon-fiber reinforced armored motorcycle jacket with reinforced shoulder pads',
        'Matte black bulletproof tactical vest worn over a high-collar compression shirt',
        'Distressed Japanese denim pants with built-in Kevlar knee protectors',
        'Sleeveless synthetic leather combat vest showing chrome bionic arms',
        'High-traction tactical combat boots with reinforced steel toe caps'
      ],
      props: [
        'High-frequency thermal mono-molecular katana with glowing red edge',
        'Custom Smart-Gun pistol with laser targeting link to retinal display',
        'Chrome cybernetic cyber-arm with pop-up submachine gun barrel',
        'Retinal targeting HUD overlay display with real-time biometric tracking',
        'Reinforced carbon-weave forearm bracers with slide-out titanium blades'
      ]
    },
    'Ripperdoc': {
      outfits: [
        'Blood-splattered rubber surgeon apron worn over a dark techwear utility tunic',
        'High-tech medical scrubs infused with antimicrobial copper threads',
        'Heavy industrial work jacket loaded with scalpel and suture tool loops',
        'Stain-resistant silicone laboratory coat with glowing holographic cross emblem',
        'Reinforced work boots with non-slip oil-resistant thick rubber soles'
      ],
      props: [
        'High-speed pneumatic bone saw with diamond-grit rotary blade',
        'Laser cauterizer wand with variable beam intensity dial',
        'Multi-lens surgical binocular loupes with integrated fiber-optic spotlight',
        'Stasis cooler box housing black-market chrome bionic eye implants',
        'Pneumatic hypodermic injector gun loaded with synthetic synth-morphine'
      ]
    },
    'Corporate Agent': {
      outfits: [
        'Bespoke nanotechnology charcoal suit with self-cleaning liquid-repellent weave',
        'Structured corporate power blazer with high angular collar and minimalist lines',
        'Double-breasted executive overcoat made of bullet-resistant microfiber',
        'Silk-blend executive blouse with integrated micro-recording fiber threads',
        'Mirror-finish luxury Oxford dress shoes with concealed escape knife heels'
      ],
      props: [
        'Corporate security ID badge with biometric thumbprint scanner and NFC chip',
        'Ultra-slim transparent OLED executive datapad with encrypted market streams',
        'Discreet micro-pistol crafted from ceramic composites to pass metal detectors',
        'Encrypted corporate datacube containing proprietary corporate secrets',
        'Sub-vocal titanium audio transmitter adhered to jawline'
      ]
    },
    'Tech Decker': {
      outfits: [
        'Patchwork oversized techwear hoodie with customized hacker guild patches',
        'Multi-pocket tactical hacker vest bristling with flash drives and connector cables',
        'Loose cargo pants with reinforced pockets for heavy battery power banks',
        'Fingerless compression gloves with rubberized tactile fingertips for typing',
        'Weatherproof nylon windbreaker with built-in Faraday cage lining'
      ],
      props: [
        'Custom-built Cyberdeck with mechanical RGB switches and folding OLED screen',
        'Handheld multi-frequency radio frequency cloner and signal interceptor',
        'Bundle of multi-pin adapter dongles, optical fiber patch cables, and splitters',
        'High-gain directional Yagi Wi-Fi antenna mounted to backpack',
        'Canister of industrial aerosol freeze spray for bypassing biometric thermal sensors'
      ]
    }
  },
  'Western': {
    'Gunslinger': {
      outfits: [
        'Dust-caked canvas duster coat with wind-torn hem and brass snaps',
        'Low-slung double-loop tooled leather gun belt with tied-down holster thongs',
        'Faded chambray work shirt with pearl snap buttons and sweat-stained collar',
        'Heavy buckskin fringed trail vest worn over red union suit underwear',
        'High-heeled cowboy riding boots with five-point rowel jingle-bob spurs'
      ],
      props: [
        'Colt Single Action Army .45 Peacemaker revolver with smooth bone grips',
        'Winchester Model 1873 lever-action repeater rifle with walnut stock',
        'Braided horsehair leather lasso lariat rope coiled on saddle horn',
        'Weathered silver pocket watch with train locomotive engraving on case',
        'Brass tin of Bull Durham tobacco and yellow rolling papers with matches'
      ]
    },
    'Sheriff': {
      outfits: [
        'Tailored black wool frock coat with silk lapels and five-point star badge',
        'Starched white bib-front shirt with a narrow black string bow tie',
        'Heavy pinstripe town trousers held up with wide leather suspenders',
        'Wide-brimmed beaver-felt Stetson hat with braided leather hatband',
        'Polished black leather boots with engraved silver heel plates'
      ],
      props: [
        'Solid nickel-plated Sheriff star badge pinned to left chest',
        'Double-barrel coach shotgun with side hammers and shortened barrel',
        'Heavy iron town jail cell keys on a thick brass ring',
        'Leather-bound town arrest ledger with carbon receipts',
        'Handwritten Wanted Dead or Alive reward poster for local outlaw'
      ]
    },
    'Outlaw': {
      outfits: [
        'Frayed bandana mask pulled up over face to conceal identity from marshals',
        'Weather-beaten buffalo hide coat with bullet graze marks across chest',
        'Grease-stained wool flannel shirt with mismatched horn buttons',
        'Rugged canvas work trousers patched at the knees with saddle leather',
        'Battered wide-brim felt hat with bullet hole through the crown'
      ],
      props: [
        'Sawed-off double-barrel shotgun hidden beneath coat on sling',
        'Stolen canvas bank deposit bag stamped with Wells Fargo & Co. logo',
        'Stick of mining dynamite with slow-burning sulfur fuse attached',
        'Cast-iron lockpick tool set for cracking railway station safes',
        'Half-empty clay bottle of moonshine corn whiskey with cork stopper'
      ]
    },
    'Saloon Girl': {
      outfits: [
        'Vibrant scarlet satin corset with black lace ruffle trim and sweetheart neckline',
        'Multi-tiered flounced crinoline skirt cut high in front to reveal petticoats',
        'Black fishnet silk stockings with a hidden lace garter gun holster',
        'Ostrich feather headdress attached to high-swept Victorian updo hair',
        'French-heel satin dance boots with mother-of-pearl buttons up the side'
      ],
      props: [
        'Pearl-handled two-shot .41 rimfire Remington Derringer pistol in garter',
        'Folding sandalwood hand fan decorated with painted lace flowers',
        'Cut-crystal cocktail glass filled with amber bourbon whiskey',
        'Velvet evening purse embroidered with glass beads and coin drawstring',
        'Feather boa in deep burgundy draped around the shoulders'
      ]
    },
    'Prospector': {
      outfits: [
        'Mud-caked denim bib overalls with copper rivets and tool loops',
        'Heavy red flannel miner shirt with sleeves rolled past rugged forearms',
        'Battered floppy felt hat stained with river water and sweat rings',
        'Heavy oiled leather miner boots with hobnail traction soles',
        'Faded canvas field jacket with deep pockets for ore samples'
      ],
      props: [
        'Heavy cast-iron gold panning dish with concentric riffle rings',
        'Forged steel miner pickaxe with curved pick and flat chisel ends',
        'Leather drawstring pouch heavy with raw gold nuggets and gold dust',
        'Magnifying jeweler loupe for inspecting quartz crystal veins',
        'Lead-crystal vial of nitric acid for testing pure precious metals'
      ]
    }
  },
  'Noir': {
    'Private Eye': {
      outfits: [
        'Rumpled khaki gabardine trench coat with storm collar turned up against rain',
        'Charcoal grey wool 3-piece suit with slightly loosened silk necktie',
        'Wide-brimmed felt fedora hat casting a deep shadow over the eyes',
        'Starched white dress shirt with slight yellowing at the collar and cuffs',
        'Scuffed leather wingtip Oxford shoes with worn leather soles'
      ],
      props: [
        'Snub-nosed .38 Special revolver tucked in a worn shoulder leather holster',
        'Silver-plated Zippo lighter with satisfying metallic click action',
        'Pack of unfiltered Lucky Strike cigarettes with matches',
        'Spiral-bound pocket reporter notebook scribbled with murder suspect alibis',
        'Engraved brass magnifying glass with horn handle for inspecting clues'
      ]
    },
    'Femme Fatale': {
      outfits: [
        'Backless midnight-black silk satin evening gown with a high leg slit',
        'Floor-length emerald green velvet coat with plush black mink collar',
        'Sheer black lace cocktail veil hat (fascinator) partially hiding face',
        'Long black satin evening opera gloves reaching past the elbows',
        'Strappy stiletto high-heeled shoes with rhinestone ankle buckles'
      ],
      props: [
        'Mother-of-pearl cigarette holder with a smoking Virginia Slim cigarette',
        'Compact powder mirror case with hidden poison compartment',
        'Small .25 ACP pocket automatic pistol concealed in beaded evening clutch bag',
        'Heavy diamond tennis bracelet that caught the light at the crime scene',
        'Glass martini glass with a single green olive on a silver toothpick'
      ]
    },
    'Crooked Cop': {
      outfits: [
        'Heavy navy blue police inspector overcoat with tarnished city brass buttons',
        'Rumpled uniform shirt with unbuttoned collar and crooked gold badge',
        'Baggy dark wool trousers with flashlight baton ring on belt',
        'Battered inspector fedora hat pushed back on forehead',
        'Heavy-duty scuffed black leather patrol duty shoes'
      ],
      props: [
        'Standard issue police service revolver with checkered walnut grips',
        'Heavy weighted leather blackjack sap baton for back-alley interrogations',
        'Thick envelope stuffed with payoff hush-money cash from the mob',
        'Pair of heavy chrome police handcuffs with scratched serial numbers',
        'Steel pocket flask filled with rye whiskey'
      ]
    },
    'Jazz Singer': {
      outfits: [
        'Sparkling gold sequined strapless mermaid gown that catches stage spotlight',
        'Plush white fox fur stole draped elegantly across bare shoulders',
        'Vintage diamond drop earrings that glisten with every head movement',
        'Satin opera gloves in champagne color with delicate wrist buttons',
        'Metallic gold open-toe evening sandals with ankle straps'
      ],
      props: [
        'Vintage Shure 55 chrome ribbon microphone on cast-iron stand',
        'Embossed leather folder holding handwritten musical score sheets',
        'Cut-crystal coupe glass of French champagne bubbling on piano lid',
        'Engraved silver compact powder mirror with plush velour puff',
        'Long thin ivory cigarette holder with glowing red tip'
      ]
    },
    'Hardboiled Detective': {
      outfits: [
        'Heavy charcoal tweed suit jacket with leather elbow reinforcement patches',
        'Waterproof double-breasted oilskin trench coat glistening with rain drops',
        'Brown felt fedora with a dark grosgrain ribbon and folded press pass card',
        'Striped Oxford button-down shirt with sweat stains under armpits',
        'Heavy-duty storm welt brogue shoes with rubber half-soles'
      ],
      props: [
        'Heavy .45 ACP Colt M1911 semi-automatic pistol in leather holster',
        'Yellowed Manila case folder containing black-and-white crime scene photos',
        'Solid brass knuckle duster carried in right overcoat pocket',
        'Pocket tape recorder with miniature magnetic reel-to-reel spools',
        'Chrome pocket flashlight with focused spotlight lens'
      ]
    }
  },
  'Steampunk': {
    'Airship Captain': {
      outfits: [
        'Double-breasted navy wool sky-fleet bridge coat with polished brass anchor buttons',
        'Leather-trimmed aviator flight jacket with shearling fur collar and brass epaulets',
        'High-waisted cavalry jodhpurs tucked into knee-high buckled brown leather boots',
        'Starched high-collar Victorian dress shirt with silk ascot tie and cameo pin',
        'Officer peaked cap adorned with brass clockwork wings and compass insignia'
      ],
      props: [
        'Brass monocular spyglass with collapsible focus barrel and rangefinder reticle',
        'Ornate steam-powered pressure-gauge chronometer worn on leather wrist gauntlet',
        'Brass flintlock-style raygun pistol with glowing vacuum tube capacitors',
        'Collapsible celestial sextant made of polished copper and gears',
        'Hardcover airship navigation ledger containing barometric pressure charts'
      ]
    },
    'Clockwork Engineer': {
      outfits: [
        'Split-cowhide leather mechanic apron bristling with brass rivets and tool loops',
        'Pinstripe work trousers reinforced with heavy canvas knee patches',
        'Rolled-sleeve denim work shirt stained with machine oil and brass polish',
        'Brass multi-lens jeweler goggles mounted on a padded leather headband',
        'Heavy steel-toe boots fitted with miniature pneumatic shock-absorbing soles'
      ],
      props: [
        'Articulated brass prosthetic arm powered by miniature steam pistons and gears',
        'Heavy brass pipe wrench with adjustable worm gear mechanism',
        'Portable miniature coal-fired steam boiler backpack with copper exhaust pipe',
        'Roll of precision watchmaker screwdrivers and gear-cutting pliers',
        'Handheld steam pressure gauge with vibrating red indicator needle'
      ]
    },
    'Gentleman Explorer': {
      outfits: [
        'Khaki expedition safari jacket with brass-buckled belt and epaulets',
        'High-domed Victorian pith helmet wrapped with a silk pugaree scarf',
        'Heavy linen expedition trousers tucked into laced leather knee boots',
        'Tweed waistcoat featuring a watch chain with compass fob',
        'Waxed canvas storm cloak with brass toggle fastenings'
      ],
      props: [
        'Double-barrel big-game elephant rifle with carved walnut stock and brass inlay',
        'Brass pocket barometer for measuring mountain elevation and weather',
        'Detailed leather-bound expedition journal filled with hand-drawn zoological sketches',
        'Folding mahogany tripod camera with bellows and magnesium flash pan',
        'Solid brass canteen wrapped in wool with leather shoulder strap'
      ]
    },
    'Clockwork Automaton': {
      outfits: [
        'Intricate polished brass and copper skeletal chassis with exposed spinning gears',
        'Victorian gentleman tailcoat tailored specifically to fit mechanical frame',
        'Ceramic porcelain faceplate painted with subtle Victorian features and glass eyes',
        'Ribbed rubber steam conduits connecting boiler chest to brass limb joints',
        'Velvet top hat fitted over exposed whirring gear escapement mechanism'
      ],
      props: [
        'Large ornate brass winding key protruding from center of back chassis',
        'Integrated music-box cylinder mechanism inside chest cavity playing waltz tunes',
        'Steam whistle exhaust valve on shoulder that vents excess boiler pressure',
        'Replaceable brass clockwork hand with interchangeable tool attachments',
        'Internal glass water-level gauge showing boiling water level in boiler core'
      ]
    },
    'Sky Pirate': {
      outfits: [
        'Tattered crimson velvet captain frock coat with mismatched brass gears sewn on',
        'High-collared leather flight vest worn over a loose billowy poet shirt',
        'Asymmetrical striped sky-raider trousers tucked into buckled pirate boots',
        'Leather flight helmet with tinted flip-down copper welding goggles',
        'Cross-chest leather harness loaded with grappling hooks and pistol holsters'
      ],
      props: [
        'Steam-assisted pneumatic grappling harpoon launcher with coiled steel cable',
        'Cutlass sword with a brass knuckle-bow basket guard and serrated spine',
        'Triple-barrel rotating flintlock pepperbox pistol with brass barrels',
        'Clockwork mechanical parrot with polished copper feathers perched on shoulder',
        'Stolen aerial shipping ledger stamped with the Royal Air Fleet seal'
      ]
    }
  },
  'Post-Apoc': {
    'Wasteland Scavenger': {
      outfits: [
        'Patchwork trench coat cobbled from distressed leather, denim, and canvas tarps',
        'Industrial rubber gas mask with improvised soda-can charcoal filter canisters',
        'Motorcycle tire tread shoulder pads wired together with rusted coat hanger wire',
        'Layered shredded thermal hoodies beneath a bulletproof vest with missing plates',
        'Combat boots wrapped in duct tape and barbed wire for extra traction'
      ],
      props: [
        'Makeshift bolt-action pipe rifle assembled from plumbing parts and wood stock',
        'Geiger counter in dented metal box with crackling speaker and analog needle',
        'Serrated machete ground down from a rusted vehicle leaf spring',
        'Military canteen wrapped in dirty rags with water purification tablet bottle',
        'Heavy canvas rucksack stuffed with scavenged copper wire and scrap gears'
      ]
    },
    'Road Warlord': {
      outfits: [
        'Massive football shoulder pads encrusted with rusted steel spikes and skulls',
        'Studded black leather battle harness strapped across a heavily scarred torso',
        'Heavy welding mask modified into a menacing war helmet with iron jaw horns',
        'Cracked leather motorcycle pants reinforced with scrap sheet metal plates',
        'Heavy combat boots with steel tire-iron shins'
      ],
      props: [
        'Double-barrel sawed-off shotgun with hand-carved skull stock',
        'Chained industrial circular saw blade mounted on a heavy steel pipe haft',
        'Chrome megaphone with siren toggle for shouting orders over engine roar',
        'Ammunition bandolier loaded with mixed-caliber handcrafted reloaded rounds',
        'Flaming exhaust-pipe spear spitting plumes of black gasoline smoke'
      ]
    },
    'Scrap Mechanic': {
      outfits: [
        'Oil-soaked canvas coveralls with shredded sleeves and multiple tool loops',
        'Welder apron fashioned from heavy rubber conveyor belt material',
        'Split leather work gloves with fingers worn through to bare skin',
        'Adjustable welding goggles with dark green flip-up lenses on forehead',
        'Heavy steel-toe boots with sole treads reinforced with metal screws'
      ],
      props: [
        'Portable oxy-acetylene blowtorch rig mounted in a backpack wire basket',
        'Heavy four-way lug wrench with ground-down chisel end for prying',
        'Canister of volatile ether starting fluid for reviving dead engines',
        'Plastic toolbox filled with rusted metric sockets, zip ties, and duct tape',
        'Car battery with jumper cables connected to a high-voltage cattle prod'
      ]
    },
    'Vault Scholar': {
      outfits: [
        'Pristine royal blue and yellow Vault jumpsuit with numbered yellow back patch',
        'Sterile white laboratory coat with slight yellowing around the hem and cuffs',
        'Fingerless wool typing gloves worn over pristine clean hands',
        'Sturdy rubber-soled utilitarian Vault service shoes',
        'Thick-rimmed retro-futuristic reading glasses with taped bridge'
      ],
      props: [
        'Wrist-mounted Pip-Boy terminal with monochrome green vacuum CRT screen',
        'Leather-bound historical survival logbook filled with meticulous handwriting',
        'Laser-emitter scientific analysis wand with digital radiation scanner',
        'Sterile first aid kit in metal box containing sealed pre-war stimpak syringes',
        'Small 9mm target pistol in pristine unholstered condition'
      ]
    },
    'Mutant Hunter': {
      outfits: [
        'Heavy beast-hide duster coat lined with rad-scorpion chitin plates',
        'Full-face ballistic mask with dual red night-vision sensor ports',
        'Reinforced canvas field trousers with heavy leather knee and shin guards',
        'Cross-chest leather harness loaded with heavy-caliber hunting slugs',
        'Heavy composite stalker boots with silent tread designed for wasteland dunes'
      ],
      props: [
        'Heavy .50 caliber anti-materiel bolt-action rifle with thermal scope',
        'Bear-trap with serrated iron jaws chained to a ground anchor stake',
        'Hunting knife forged from a mutated creature bone with razor serrations',
        'Vial of potent rad-away decontamination serum with syringe',
        'Heavy canvas game bag containing harvested mutant glands and trophies'
      ]
    }
  },
  'Solar Punk': {
    'Vertical Urban Gardener': {
      outfits: [
        'Lightweight breathable hemp and bamboo-fiber work jumpsuit in moss green',
        'Solar-panel-embedded wide-brim sun hat that powers mini ventilation fans',
        'Natural latex-coated gardening gloves with biodegradable seed-planting tips',
        'Upcycled denim utility apron with deep pockets for pruning shears and seed pods',
        'Flexible ergonomic barefoot-style work shoes made of algae-foam'
      ],
      props: [
        'Handheld soil microbiome and moisture moisture sensor with digital leaf readout',
        'Titanium bypass pruning shears with self-sharpening diamond coating',
        'Hydroponic nutrient spray bottle with pressurized hand pump',
        'Heirloom non-GMO seed catalog notebook on recycled sugarcane paper',
        'Transparent seed storage tube containing nitrogen-fixing clover spores'
      ]
    },
    'Clean Renewable Engineer': {
      outfits: [
        'Photovoltaic flexible solar-cell jacket that charges personal mobile devices',
        'Lightweight recycled nylon windbreaker with high-visibility bio-luminescent piping',
        'Breathable organic cotton utility pants with tool loops and magnetic clip points',
        'Ergonomic climbing harness for scaling high vertical wind turbine towers',
        'Composite safety boots made from mycelium leather and recycled rubber soles'
      ],
      props: [
        'Ultrasonic wind turbine blade diagnostic wand with wireless data feed',
        'Solar array efficiency multimeter with color OLED power-generation graph',
        'High-torque electric cordless drill with interchangeable magnetic driver bits',
        'Flexible transparent solar sheet roll that can be deployed on any surface',
        'Insulated high-voltage safety gloves rated for 1000V DC solar arrays'
      ]
    },
    'Living Eco-Architect': {
      outfits: [
        'Minimalist natural-linen kimono-style tunic in unbleached ivory',
        'Flowing bamboo silk trousers with elastic waist and deep hidden pockets',
        'Lightweight woven straw sandals with natural cork footbeds',
        'Biodegradable cellulose rain poncho that decomposes into plant fertilizer',
        'Lightweight mycelium-composite vest with architectural drafting ruler slots'
      ],
      props: [
        'Augmented reality glasses projecting holographic 3D living bio-building models',
        'Laser measuring distance meter that calculates natural sunlight exposure angles',
        'Roll of organic hemp drafting blueprints for passive-cooling vertical forests',
        'Sample box of living bioluminescent moss and self-healing bio-concrete cubes',
        'Precision titanium drafting compass and fountain pen with oak gall ink'
      ]
    },
    'Bio-Reactor Algae Farmer': {
      outfits: [
        'Waterproof bio-plastic waders in vibrant spirulina-green color',
        'UV-filtering long-sleeve compression rashguard made of recycled ocean plastics',
        'Heavy-duty transparent safety goggles with anti-fog ventilation ports',
        'Stain-resistant rubber apron over organic linen utility shorts',
        'Non-slip grip boots designed for wet bio-reactor drainage walkways'
      ],
      props: [
        'Glass sample flask filled with emerald green bubbling bioluminescent algae',
        'Digital pH and dissolved oxygen water tester with LED digital display',
        'Stainless steel algae harvesting mesh scoop with micro-pore filter',
        'Canister of organic mineral nutrient salts for accelerating algae blooms',
        'Handheld refractometer for testing lipid content for bio-fuel production'
      ]
    },
    'Open-Source Bio-Hacker': {
      outfits: [
        'Upcycled techwear hoodie with patchworked solar fabric panels on hood',
        'Organic cotton cargo trousers with modular snap-on pocket modules',
        'Conductive fiber athletic shirt with embedded biometric vital-sign sensors',
        'Lightweight recycled PET wind-runner jacket with breathable underarm vents',
        'High-flexibility street sneakers 3D-printed from zero-waste bio-polymers'
      ],
      props: [
        'Pocket DNA amplifier and mobile electrophoresis gel box scanner',
        'Open-source Linux terminal datapad in a 3D-printed wood-PLA case',
        'Sterile micro-pipette set with disposable filter tips in case',
        'Culture tube rack with glowing engineered fluorescent yeast strains',
        'Universal USB bio-sensor interface connected to plant leaf electrodes'
      ]
    }
  }
};

// Generate full map
const finalDataMap = {};

GENRES.forEach(g => {
  finalDataMap[g] = {};
  
  // If we have explicit data in DATA[g]
  if (DATA[g]) {
    Object.keys(DATA[g]).forEach(roleName => {
      finalDataMap[g][roleName] = DATA[g][roleName];
    });
  }

  // If we have explicit data in OTHER_GENRES_DATA[g]
  if (OTHER_GENRES_DATA[g]) {
    Object.keys(OTHER_GENRES_DATA[g]).forEach(roleName => {
      finalDataMap[g][roleName] = OTHER_GENRES_DATA[g][roleName];
    });
  }

  // If a genre still needs roles to reach 20 complete roles, let's generate authentic, descriptive outfits tailored to that genre!
  // Let's check how many roles we have for genre g:
  const currentRoles = Object.keys(finalDataMap[g]);
  console.log(`Genre ${g} has ${currentRoles.length} explicit roles.`);
});

console.log('Building complete comprehensive data...');
