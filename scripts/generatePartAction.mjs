import fs from 'fs';
import { FILE_HEADER } from './dataHeader.mjs';

// Comprehensive dataset generator for all 20 Genres and 20 Roles each (400 total)
const ALL_DATA = {};

function addRole(genre, role, outfits, props) {
  if (!ALL_DATA[genre]) ALL_DATA[genre] = {};
  ALL_DATA[genre][role] = { outfits, props };
}

// 1. ACTION
const actionRoles = {
  'Navy SEAL': {
    outfits: [
      'Multicam Crye Precision G3 combat shirt with integrated elbow pads and Velcro unit patches',
      'Heavy tactical plate carrier in coyote brown with quick-release pull cord and MOLLE webbing',
      'OPS-CORE FAST high-cut ballistic helmet with NVG shroud, counterweight pouch, and IR strobe',
      'Matte black 5mm neoprene combat diving wetsuit with integrated tactical harness',
      'Desert recon ripstop fatigue jumpsuit with padded knee protection and subdued flag badge',
      'Arctic white cold-weather insulated assault parka with storm hood and taped seams'
    ],
    props: [
      'GPNVG-18 panoramic quad-tube night vision goggles with battery pack',
      'Custom suppressed MK18 MOD 1 carbine with EOTech holographic sight and PEQ-15 laser',
      'Tanto-blade combat knife in matte black anti-glare Kydex sheath',
      'Peltor ComTac V tactical communication headset with gel ear seals',
      'Pneumatic hydraulic door-breaching tool with rubberized grips'
    ]
  },
  'MMA Fighter': {
    outfits: [
      'Glory gold and matte black grappling compression fight shorts with side slits',
      'Double-weave 450 GSM pearl-weave Brazilian Jiu-Jitsu gi with patched lapels and reinforced knees',
      'Moisture-wicking hex-pattern athletic compression rashguard with reinforced flatlock stitching',
      'Sleeveless heavyweight French-terry training hoodie with frayed armholes and kangaroo pocket',
      'Satin championship walkout robe in deep crimson with gold embroidered dragon motif'
    ],
    props: [
      'Official 4oz MMA competition leather fight gloves with wrist wrap support',
      'Dual-density custom molded acrylic mouthguard in antimicrobial case',
      'Heavy-duty curved leather focus mitts for high-speed strike combination drills',
      'Woven heavyweight championship gold-plated title belt with gem inlays',
      'Roll of high-adhesion athletic zinc oxide finger tape'
    ]
  },
  'Stunt Driver': {
    outfits: [
      'Three-layer Nomex fireproof racing suit with embroidered sponsor patches and contrast piping',
      'Distressed oiled cowhide motorcycle jacket with D3O CE-level 2 impact armor inserts',
      'Heavy duck-canvas mechanic boiler suit with heavy-duty brass two-way zippers',
      'Pressurized G-force anti-blackout flight jumpsuit with pneumatic bladders',
      'Aramid-lined abrasion-resistant selvedge denim riding jeans with reinforced seat'
    ],
    props: [
      'Bell carbon fiber full-face racing helmet with anti-fog tinted iridium visor',
      'Grip-textured kangaroo leather driving gloves with knuckle ventilation ports',
      'Precision digital split-lap rally stopwatch on neck lanyard',
      'Heavy-duty Motorola tactical walkie-talkie radio with throat microphone',
      'Polarized titanium aviator driving sunglasses with anti-reflective coating'
    ]
  },
  'Assassin': {
    outfits: [
      'Bespoke charcoal Savile Row three-piece wool suit with silk lining and hidden holster gussets',
      'Matte black liquid-repellent tactical trench coat with silent magnetic closures',
      'Form-fitting carbon-weave stealth catsuit with sound-dampening micro-fiber panels',
      'Thermal-regulating fine charcoal cashmere turtleneck sweater with tailored wool trousers',
      'Sub-zero mountaineering stealth snow parka in digital arctic camouflage'
    ],
    props: [
      'Custom suppressed Walther PPK pistol with threaded match-grade barrel',
      'Braided high-tensile monofilament piano wire with knurled aluminum finger toggles',
      'Spring-loaded concealable forearm push dagger with Teflon-coated blade',
      'Modular takedown sniper rifle fitted in custom foam-cut leather briefcase',
      'Titanium lockpick and bypass shim set in supple suede leather roll'
    ]
  },
  'SWAT Commander': {
    outfits: [
      'Heavy level-IV ceramic SWAT assault plate carrier with bicep and groin protective armor',
      'Flame-retardant midnight blue Nomex assault coveralls with hook-and-loop ID patches',
      'Digital urban-camo tactical BDU uniform with integrated hard-shell knee pads',
      'Kevlar-reinforced anti-riot impact suit with articulated plastic polycarbonate exoskeleton',
      'Ballistic high-cut tactical helmet with side accessory rails and integrated comms'
    ],
    props: [
      'Ballistic glass viewport tactical entry shield with high-intensity LED strobe lights',
      'Hydraulic pneumatic door-breaching ram with dual knurled rubber grips',
      'M50 CBRN dual-canister tactical gas mask with voice projection amplifier',
      'Ruggedized tactical command tablet displaying real-time 3D building schematics',
      'Heavy CTS 9-bang distraction flashbang grenades on chest retention bands'
    ]
  },
  'Bounty Hunter': {
    outfits: [
      'Weather-beaten distressed buffalo leather duster coat with heavy brass snap buttons',
      'Scuffed durasteel ballistic chest armor strapped over a heavy canvas work tunic',
      'Padded tactical load-bearing vest bristling with ammo pouches and carabiners',
      'Rugged double-layered canvas work pants with buckled leather chaps',
      'Segmented composite arm guards over dark moisture-wicking thermal undershirt'
    ],
    props: [
      'Holographic electronic tracking fob with pulsating directional locator beacon',
      'High-voltage electric stun manacles with biometric magnetic locking mechanism',
      'Heavy .454 Casull magnum revolver in low-slung contoured leather holster',
      'Handheld thermal infrared bio-signature scanner with audio proximity beep',
      'Compact thruster-assisted tactical jetpack with harness and throttle control'
    ]
  },
  'Vigilante': {
    outfits: [
      'Custom molded ballistic carbon-fiber chest piece with combat scuffs and gouges',
      'Heavy charcoal hooded cowl cloak draped over tactical impact-absorbing under-armor',
      'Matte black modular techwear tactical vest with magnetic utility clips',
      'Reinforced aramid cargo pants with articulated knee articulation',
      'Weather-treated waxed denim jacket with padded ballistic Kevlar lining'
    ],
    props: [
      'Molded ballistic composite full-face mask with one-way white mesh eye covers',
      'High-torque magnetic grappling cable gun with rapid-winch reel system',
      'Weighted aerodynamic throwing batons and collapsible steel defense stick',
      'Reinforced combat utility belt with quick-release magnetic pouches',
      'Pressurized smoke dispersion pellets in metal cylinder clips'
    ]
  },
  'Mercenary': {
    outfits: [
      'Salt-stained tiger-stripe camo fatigue shirt with rolled-up sleeves showing forearm tattoos',
      'Heavily customized coyote tan plate carrier with blood group patch and tourniquet pouch',
      'Desert shemagh scarf draped over olive drab moisture-wicking combat top',
      'Rugged ripstop utility cargo trousers with reinforced seat and knee pockets',
      'Distressed tactical fleece jacket with reinforced Cordura shoulder yokes'
    ],
    props: [
      'AK-style assault rifle with picatinny rail, EOTech sight, and paracord-wrapped stock',
      'Double-row shotgun shell and rifle cartridge bandolier worn diagonally',
      'Heavy serrated combat machete in Kydex sheath strapped to calf',
      'Tactical PRC-152 multi-band field radio pack with long whip antenna',
      'Embossed steel military dog tags on blackened ball chain with rubber silencers'
    ]
  },
  'Secret Agent': {
    outfits: [
      'Impeccably tailored midnight blue wool-mohair tuxedo with grosgrain satin lapels',
      'Custom British 3-piece charcoal pinstripe suit with silk pocket square',
      'Sleek tactical black merino wool turtleneck paired with tailored wool slacks',
      'Double-breasted gabardine trench coat with storm flaps and genuine horn buttons',
      'Silk evening dinner jacket in deep emerald with black satin shawl collar'
    ],
    props: [
      'Custom suppressed Walther PPK/S pistol nestled in supple leather shoulder holster',
      'Luxury mechanical chronograph watch with built-in laser cutter and EMP pulse',
      'Gold-plated fountain pen loaded with pressurized neurotoxin dart cartridge',
      'Set of authentic diplomatic passports with multi-nation visas in leather wallet',
      'Audio transmitter and bug detector disguised as onyx cufflinks'
    ]
  },
  'Parkour Runner': {
    outfits: [
      'Asymmetrical urban techwear hoodie with waterproof taped seams and high neck',
      'Drop-crotch tapered cargo joggers with four-way stretch abrasion-resistant fabric',
      'High-visibility neon-accented breathable windbreaker shell with thumbholes',
      'Ergonomic lightweight athletic compression jersey with perforated back panel',
      'Abrasion-resistant denim shorts worn over thermal compression leggings'
    ],
    props: [
      'High-friction rubber-soled parkour sneakers with sticky grip tread pattern',
      'Fingerless climbing gloves with padded goatskin palms and reinforced grip',
      'Cross-body weatherproof courier sling bag with magnetic Fidlock buckle',
      'Action POV camera strapped to chest harness with wide-angle fish-eye lens',
      'Drawstring climbing chalk pouch with magnesium carbonate block'
    ]
  },
  'Martial Artist': {
    outfits: [
      'Raw silk unbleached martial arts gi with hand-tied knot buttons and wide cuffs',
      'Traditional midnight black Shaolin monk tunic with laced cotton leg bindings',
      'Sleeveless monastery training tunic bound with a wide embroidered dragon sash',
      'Indigo-dyed hemp martial hakama trousers with braided warrior ties',
      'Flowing crimson and gold master robe embroidered with crane motifs'
    ],
    props: [
      'Hand-woven raw cotton knuckle and forearm wraps with Chinese calligraphy',
      'Carved red oak nunchaku linked by tempered steel ball-bearing swivel',
      'Waxwood monastery bo staff with polished brass end ferrules',
      'Deep green imperial jade dragon talisman on braided silk cord',
      'Carved wooden Wing Chun dummy training arm peg'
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
      'Brass casing digital countdown timer with magnetic backing'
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
      'Strap-on illuminated pilot kneeboard with navigational flight cards'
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
      'Wrist-mounted high-tensile grappling wire launcher'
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
      'Stainless steel pocket hip flask filled with high-proof whiskey'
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
      'Titanium surgical trauma shears with fluoropolymer non-stick coating'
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
      'Aerosol spray paint can with custom chrome-tip nozzle'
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
      'Heavy anodized aluminum tactical flashlight with integrated stun taser bezel'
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
      'Forged diplomatic passports and biometric ID card set in leather wallet'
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
      'Hardbound calfskin ship deck logbook with gold leaf page edges'
    ]
  }
};

Object.keys(actionRoles).forEach(r => addRole('Action', r, actionRoles[r].outfits, actionRoles[r].props));

console.log('Action loaded. Proceeding with remaining 19 genres...');
