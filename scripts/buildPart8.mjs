import fs from 'fs';
import './buildPart7.mjs';

const p7 = JSON.parse(fs.readFileSync('./scripts/mapP7.json', 'utf8'));
const map = { ...p7 };

function addRole(g, r, o, p) {
  if (!map[g]) map[g] = {};
  map[g][r] = { outfits: o, props: p };
}

// ==========================================
// 9. SPACE OPERA (20 Roles)
// ==========================================
addRole('Space Opera', 'Galactic Emperor', [
  'Cascading imperial mantle woven from cloth-of-gold and starlight-spun solar silk',
  'High-collared royal tunic adorned with a chest pectoral of crushed extraterrestrial jewels',
  'Solid platinum imperial crown studded with glowing dark matter core crystals',
  'Flowing ceremonial train carried by royal droids, lined with iridescent nebula velvet',
  'Gilded durasteel ceremonial breastplate etched with the map of ten thousand star systems'
], [
  'Scepter of absolute dominion topped with a pulsing miniature gravitational singularity orb',
  'Imperial decree holographic seal ring that authorizes planetary orbital bombardments',
  'Solid gold ceremonial plasma saber in a jewel-encrusted ceremonial scabbard',
  'Holographic throne datapad providing real-time fleet deployments and tributary taxes',
  'Royal chalice carved from a single crystalline meteorite filled with rare solar wine'
]);

addRole('Space Opera', 'Imperial Admiral', [
  'Immaculate double-breasted white fleet command tunic with crimson piping and gold rank plaques',
  'High-collared charcoal naval bridge coat with heavy durasteel shoulder epaulets',
  'Tailored command trousers with gold blood-stripes down outer seams over high-gloss boots',
  'Imperial naval peaked officer cap with polished silver starfleet crest on the crown',
  'Ceremonial admiral cape in midnight black with white satin lining'
], [
  'Master fleet battle-grid holographic projector projecting full 3D starfleet tactical arrays',
  'Standard-issue heavy imperial laser sidearm in a polished white molded holster',
  'Quantum command cipher cylinder authorizing flagship dreadnought superlaser firing',
  'High-magnification sub-space orbital binoculars with target lock-on telemetry',
  'Calfskin-bound fleet logbook stamped with the imperial high command wax seal'
]);

addRole('Space Opera', 'Alien Princess', [
  'Gown woven from flowing gossamer nebular silk that shifts color with ambient planetary lighting',
  'Ornate silver filigree tiara inset with glowing bioluminescent alien gemstones',
  'High-collared royal court cape draped over delicate ceremonial shoulder bracers',
  'Intricate body jewelry of articulated platinum chains framing waist and collarbone',
  'Silk court slippers embroidered with microscopic constellation star maps'
], [
  'Ancient royal heirloom crystal that resonates telepathically with planetary wildlife',
  'Diplomatic holographic treaty datapad containing peace accords with rival star systems',
  'Concealed energy-deflecting personal shield generator disguised as a royal brooch',
  'Slender silver ceremonial vibro-dagger nestled in an ornate thigh sheath',
  'Delicate courtly fan made of iridescent crystalline feathers from an extinct space creature'
]);

addRole('Space Opera', 'Smuggler Pilot', [
  'Distressed brown bantha-hide leather flight jacket with heavy zip pockets and rolled cuffs',
  'Low-slung leather gun belt with tied-down quick-draw blaster holster on right thigh',
  'Comfortable dark thermal undershirt under an open-collar cream pilot tunic',
  'Durable cargo trousers with deep smuggling pockets and red Corellian bloodstripes',
  'Scuffed tall leather spaceflight boots with hidden holdout knife sockets in heels'
], [
  'Modified heavy DL-44 blaster pistol with custom flash suppressor and optical scope',
  'Pair of golden interstellar chance dice on a chain for lucky hyperdrive jumps',
  'Handheld sensor scanner and ship diagnostic datapad with bypass wire attachments',
  'Forged cargo manifest transponder cylinder for tricking imperial sector checkpoints',
  'Pocket hydrospanner wrench for emergency cockpit hyperdrive repairs mid-flight'
]);

addRole('Space Opera', 'Jedi Knight Paragon', [
  'Traditional layered earth-tone tunic and tabards made of coarse unbleached desert cotton',
  'Wide brown leather utility belt with brass cover-tec lightsaber clip and pouch modules',
  'Flowing hooded wool traveling cloak in deep charcoal brown that billows during movement',
  'Supple brown leather Jedi boots with knee-high wrap straps and silent soles',
  'Simple linen undershirt providing full range of acrobatic lightsaber combat motion'
], [
  'Single-bladed energy lightsaber with a brilliant cobalt blue plasma blade and silver hilt',
  'Rebreather capsule cylinder allowing survival in toxic atmospheres and deep underwater',
  'Holographic Jedi Holocron cube glowing with ancient recorded force master teachings',
  'Concealed magnetic grappling hook with high-tensile liquid cable line',
  'Pouch of field food ration capsules and water purification tablets'
]);

addRole('Space Opera', 'Sith Dark Inquisitor', [
  'Imposing matte black armor composed of articulated durasteel and cut-resistant carbon weave',
  'Floor-sweeping tattered black cloak with deep menacing shadow hood',
  'Form-fitting ribbed combat flight suit with reinforced shoulder pauldrons',
  'Reinforced dark leather gauntlets with silver-tipped claw extensions on fingers',
  'Heavy combat boots with steel shin guards and red accent trim'
], [
  'Double-bladed spinning crimson red plasma lightsaber with circular ring hilt',
  'Pyramid-shaped dark side Sith Holocron glowing with sinister crimson internal light',
  'Interrogation probe droid floating nearby equipped with needle injectors and scanners',
  'Sub-space homing beacon tracker calibrated to detect Jedi force sensitivity',
  'Heavy ceremonial Sith dagger inscribed with ancient dark glyphs on the blade'
]);

addRole('Space Opera', 'Starship Chief Engineer', [
  'Grease-stained heavy-duty utility jumpsuit with tool pouches and magnetic bit holders',
  'Protective heat-resistant split-leather work apron over heavy flame-retardant shirt',
  'Multi-spectrum magnifying visor with flip-down thermal and plasma spectrum lenses',
  'Reinforced work trousers with knee pads and brass-buckled tool harness straps',
  'Heavy steel-toed magnetic boots for walking along the exterior hull in zero-gravity'
], [
  'Pneumatic plasma torch capable of cutting through three-inch starship blast doors',
  'Heavy-duty magnetic hydrospanner wrench for tightening antimatter conduit fittings',
  'Portable warp core diagnostic console displaying magnetic containment field stability',
  'Spool of flexible superconducting hyperdrive cabling and wire strippers',
  'Emergency radiation injector pen loaded with rad-blocker antitoxin serum'
]);

addRole('Space Opera', 'Wookiee Warrior', [
  'Cross-body heavy leather bandolier studded with large explosive bowcaster ammunition',
  'Thick shaggy brown fur coat adorned with woven warrior beads and braided plaits',
  'Hand-carved Kashyyyk hardwood shoulder guard bound with braided vine cords',
  'Heavy brass wrist vambraces engraved with ancestral clan battle honors',
  'Raw leather belt adorned with hunting trophies and defeated trandoshan claws'
], [
  'Heavy magnetic-accelerator bowcaster rifle with dual polarizing energy orbs',
  'Massive carved ryyk blade battle sword with heavy curved steel cutting edge',
  'Shoulder-mounted satchel filled with spare bowcaster quarrel bolts and tools',
  'Detailed star map of the Kashyyyk shadowlands etched on a thin wooden bark tablet',
  'Heavy braided leather climbing rope with forged iron tree-grappling hook'
]);

addRole('Space Opera', 'Interstellar Bounty Hunter', [
  'Custom-fitted battle-scarred Mandalorian-style durasteel armor in matte green and orange',
  'Full-face T-visor ballistic helmet equipped with 360-degree HUD, rangefinder, and night vision',
  'Flame-retardant flight suit underneath with reinforced ballistic Kevlar panels',
  'Heavy leather combat harness bristling with tracking fob holders and ammo bands',
  'Armored combat boots with integrated rocket-dart launchers in the toe caps'
], [
  'Wrist gauntlet equipped with a flamethrower, whistling bird micro-missiles, and whipcord',
  'Disruptor rifle with long sniper barrel and shoulder stock for vaporizing targets',
  'Compact thruster-assisted jetpack with top-mounted anti-vehicle rocket missile',
  'Holographic tracking fob pulsing with rapid blue beeps indicating bounty proximity',
  'Carbonite freezing chamber remote control unit for preserving live bounties'
]);

addRole('Space Opera', 'Cyborg Diplomat', [
  'Flowing diplomatic robe crafted from synthetic iridescent gossamer and gold leaf',
  'Polished chrome cybernetic faceplate replacing the left half of head with glowing blue ocular',
  'High-collared formal ambassadorial coat with gold-trimmed sash representing thirty planets',
  'Formal dark trousers with integrated cooling conduits for internal cyberware systems',
  'Tailored calfskin dress shoes with silent electromagnetic dampeners'
], [
  'Interstellar translation matrix datapad capable of translating six million languages',
  'Holographic planetary treaty projector presenting signed intergalactic peace charters',
  'Concealed energy shield projector built directly into the palm of the cybernetic hand',
  'Gold-plated diplomatic immunity credentials cylinder stamped by the Galactic Senate',
  'Crystal vial of rare diplomatic cordial distilled on the resort planet of Chandrila'
]);

addRole('Space Opera', 'Rebel Alliance Leader', [
  'Practical sage-green flight commander vest over a comfortable desert-tan work tunic',
  'Tailored olive combat trousers tucked into durable brown leather scout boots',
  'Heavy canvas field parka with hood for enduring harsh climates on remote base worlds',
  'Leather holster belt carrying a sleek sporting blaster on the left hip',
  'Discreet silver rebel starbird insignia pin fastened inside jacket lapel'
], [
  'Tactical holographic battle-planning projector displaying the Death Star weakness thermal exhaust port',
  'Encrypted tactical comms transceiver for coordinating starfighter squadron attacks',
  'Model DH-17 blaster pistol with polished chrome receiver and black composite grip',
  'Strap-on pilot navigation kneeboard with hyperspace jump coordinate punch cards',
  'Ceremonial Medal of Bravery on a heavy gold-plated ribbon band'
]);

addRole('Space Opera', 'Space Station Overseer', [
  'Crisp charcoal station administrator uniform with gold collar tabs and station logo',
  'Floor-length formal administrative coat lined with thermal climate-regulating silk',
  'Pressed officer trousers with clean razor creases over polished black station boots',
  'Sleek executive tunic with magnetic closures and integrated life-support sensor pin',
  'Comfortable cushioned uniform shoes designed for walking endless metal station corridors'
], [
  'Master station override datapad controlling airlocks, life support, and defense turrets',
  'Station communication headset with direct channels to docking bays and merchant decks',
  'Heavy brass station master key cylinder granting access to emergency reactor hatches',
  'Handheld biometric scanner for verifying incoming freighter crew IDs',
  'Fine glass decanter of imported Alderaanian wine on an executive desk tray'
]);

addRole('Space Opera', 'Cosmic Oracle', [
  'Flowing celestial robes woven from dark blue velvet embroidered with swirling galactic nebulae',
  'Translucent gossamer veil covering eyes, leaving only prophetic lips visible',
  'Layered necklaces of polished asteroid meteorites and singing crystal shards',
  'Floor-sweeping silk mantle that ripples with faint bioluminescent constellations',
  'Bare feet with silver starlight glyphs painted across insteps and toes'
], [
  'Floating glowing crystalline orb that reveals visions of future starfleet clashes',
  'Deck of celestial star-tarot cards painted with ancient astrological constellations',
  'Silver bowl filled with liquid mercury for scrying distant planetary invasions',
  'Carved comet-iron tuning fork that vibrates in harmony with the cosmic background hum',
  'Ancient parchment scroll containing forgotten prophecies of the Galactic Chosen One'
]);

addRole('Space Opera', 'Planetary Governor', [
  'Opulent gold-brocade governor tunic featuring broad shoulders and imperial crest',
  'Heavy velvet cape in imperial crimson lined with white ermine fur from a snow planet',
  'Tailored formal trousers with gold bullion embroidery along outer leg seams',
  'Sash of planetary honor adorned with military campaign medals and star awards',
  'High-gloss black leather dress boots with gold spur attachments'
], [
  'Planetary command scepter topped with an uncut raw sapphire the size of a fist',
  'Engraved gold seal stamp used for signing planetary martial law executive orders',
  'Solid gold ceremonial blaster pistol resting in a velvet-lined rosewood display box',
  'Holographic planetary globe projector displaying major mining cities and shield generators',
  'Fine crystal goblet filled with sparkling imported vintage champagne'
]);

addRole('Space Opera', 'Quantum Scientist', [
  'Sterile cleanroom lab coat constructed from anti-static conductive silver threads',
  'Ergonomic charcoal research tunic with integrated holographic display projector on forearm',
  'Comfortable research trousers with magnetic pockets for memory chips and laser pens',
  'Multi-lens protective eye visor with heads-up quantum wave-particle display',
  'Anti-static grounding shoes with conductive carbon-fiber sole inserts'
], [
  'Handheld sub-atomic particle scanner displaying real-time quantum entanglement metrics',
  'Miniature magnetic containment bottle housing a stable anti-matter particle',
  'Transparent folding glass datapad filled with complex tachyon field equations',
  'Laser calibration emitter wand for aligning hyperdrive tachyon emitters',
  'Encrypted research memory crystal containing the formula for artificial wormholes'
]);

addRole('Space Opera', 'Hyper-Drive Mechanic', [
  'Grease-caked orange boiler suit with reinforced kneepads and reflective high-vis bands',
  'Heavy leather tool belt slung low around hips with quick-release hydrospanner clips',
  'Flame-retardant thermal undershirt with sleeves pushed up past muscled forearms',
  'Heavy-duty magnetic boots for standing on curved engine cowlings in zero gravity',
  'Torn bandana tied around brow to keep sweat and hydraulic fluid out of eyes'
], [
  'Heavy pneumatic impact hydro-wrench for torquing hyperdrive motivator bolts',
  'Laser alignment sensor rod for checking tachyon injector manifold symmetry',
  'Pressurized canister of liquid hyper-coolant with dual pressure release valves',
  'Box of replacement hyperdrive fuse plugs and copper grounding washers',
  'Dented steel mug filled with bitter piping-hot caf coffee'
]);

addRole('Space Opera', 'Star Fighter Ace', [
  'Pressurized orange starfighter flight suit with high-altitude G-suit compression bladders',
  'Chest-mounted life support control box with dual ribbed oxygen and comms hoses',
  'White ballistic pilot helmet with custom painted predatory bird eyes and tinted blast visor',
  'Reinforced leather pilot gloves with touchscreen-sensitive fingertip inserts',
  'High-traction pilot boots with integrated parachute harness ankle clips'
], [
  'Custom-calibrated flight control joystick with integrated twin laser trigger buttons',
  'Sidearm emergency blaster pistol in a molded flight harness shoulder holster',
  'Strap-on illuminated pilot kneeboard displaying starfighter squadron tactical calls',
  'Emergency survival beacon with 100-light-year sub-space distress transmitter',
  'Lucky charm talisman carved from a fragment of the pilot first destroyed enemy fighter'
]);

addRole('Space Opera', 'Imperial Grand Moff', [
  'Impeccable olive-gray imperial high command uniform with stiff stand-up collar',
  'Rank insignia plaque displaying twelve colored rank squares on the left chest',
  'Dual silver code cylinders tucked neatly into dedicated upper breast pocket slots',
  'Flared imperial riding breeches worn with mirror-shined knee-high black leather boots',
  'Heavy wool officer greatcoat draped across shoulders with formidable authority'
], [
  'Master superlaser ignition authorization key cylinder with unique biometric coding',
  'Official command briefing datapad containing troop movements across an entire sector',
  'Concealed holdout blaster pistol hidden within an inner tunic pocket',
  'High-resolution sector star-chart projector for planning system-wide blockades',
  'Engraved silver pocket watch keeping synchronized Imperial Standard Coruscant time'
]);

addRole('Space Opera', 'Alien Cantina Musician', [
  'Colorful asymmetrical silk tunic with billowing balloon sleeves and vibrant dye patterns',
  'Layered multicolored sashes tied around waist with brass jingle bells and charms',
  'Fitted velvet leggings with bright contrasting stripes down the sides',
  'Pointed soft leather dancing slippers with upturned curling toes',
  'Exotic multi-layered feathered headwrap that frames unique alien head tendrils'
], [
  'Double-belled brass Kloo horn capable of playing complex alien modal scales',
  'Curved omni-box synthesizer instrument that responds to subtle hand wave gestures',
  'Leather-bound collection of handwritten popular cantina songs and dance rhythms',
  'Flask of intoxicating Corellian spiced rum shared among band members',
  'Velvet pouch filled with assorted metal coins tipped by grateful cantina patrons'
]);

addRole('Space Opera', 'Astro-Archaeologist', [
  'Khaki expedition flight suit with reinforced Cordura elbow and knee patches',
  'Heavy leather field duster coat with deep pockets for specimen brushes and artifacts',
  'Wide-brimmed sun hat with solar charging rim and UV protective neck flap',
  'Rugged all-terrain hiking boots with heavy lugged tread for exploring alien ruins',
  'Heavy leather tool belt loaded with specimen vials, brushes, and excavation tools'
], [
  'Handheld ground-penetrating sonic radar scanner for mapping buried alien temples',
  'Ancient alien artifact relic covered in glowing precursor hieroglyphic symbols',
  'Laser excavation scalpel for carefully cutting away million-year-old rock strata',
  'Field notebook filled with hand-drawn sketches of forgotten alien civilization glyphs',
  'Specimen case containing sealed vials of alien soil, fossilized spores, and crystals'
]);

console.log('Space Opera loaded.');

// ==========================================
// 10. POST-APOC (20 Roles)
// ==========================================
addRole('Post-Apoc', 'Wasteland Scavenger', [
  'Patchwork trench coat cobbled from multiple leather jackets, canvas tarps, and duct tape',
  'Torn thermal waffle-knit undershirt worn beneath a scuffed tire-tread armor vest',
  'Heavy canvas cargo trousers reinforced with riveted sheet-metal knee guards',
  'Makeshift full-face respirator mask crafted from a soda can and activated charcoal pads',
  'Mismatched steel-toed combat boots wrapped with barbed wire for close-quarters kicking'
], [
  'Handmade bolt-action pipe rifle chambered in salvaged .308 hunting rounds',
  'Rusted serrated machete ground from an automobile leaf-spring with leather grip',
  'Analog Geiger counter with crackling speaker and swinging needle dosage meter',
  'Dented military aluminum canteen with a built-in charcoal filtration straw',
  'Heavy burlap sack filled with salvaged copper wire, spark plugs, and clean water bottles'
]);

addRole('Post-Apoc', 'Road Warlord Raider', [
  'Heavy leather biker jacket stripped of sleeves and studded with hundreds of iron spikes',
  'Car-tire shoulder pauldrons bolted together with rusty heavy-duty carriage bolts',
  'Football chest armor painted with a terrifying white skull motif and blood splatters',
  'Black leather riding pants reinforced with heavy steel road-plate knee protectors',
  'Heavy iron-heeled combat boots with razor-sharp road spurs on heels'
], [
  'V8-engine chainsaw weapon with double-row sharpened teeth and roar exhaust',
  'Heavy iron war hammer made from a concrete-filled vehicle differential housing',
  'Sawed-off double-barrel 12-gauge shotgun strapped in a quick-draw leather scabbard',
  'Megaphone painted with flame decals for screaming battle cries during high-speed chases',
  'Necklace of spark plugs and defeated rival raider ignition keys'
]);

addRole('Post-Apoc', 'Scrap Metal Mechanic', [
  'Heavy split-leather welder apron scarred with slag burns and grease stains',
  'Soot-blackened canvas work jumpsuit with sleeves cut off to expose scarred arms',
  'Flip-down welder helmet with tinted green glass viewing lens and skull decals',
  'Thick cowhide work gloves stiffened by engine grease and battery acid',
  'Steel-toed heavy work boots with lead-weighted soles for workshop stability'
], [
  'Portable oxy-acetylene cutting torch rig mounted in a backpack frame with twin tanks',
  'Massive 18-inch adjustable pipe wrench with sharpened biting jaw teeth',
  'Handheld battery load tester and jumper cable clamps with copper alligator jaws',
  'Grease-stained tool roll packed with metric wrenches, sockets, and wire strippers',
  'Quart of precious refined engine oil in a sealed glass Mason jar'
]);

addRole('Post-Apoc', 'Vault Overseer Scholar', [
  'Immaculate bright blue and gold vinyl vault jumpsuit with the number "101" on back',
  'Heavy white lab coat with multiple pen slots and sterile clipboard pocket',
  'Wrist-mounted green monochrome cathode-ray terminal computer (Pip-Boy) with rotary dials',
  'Pressed vault trousers with clean seams over pristine black leather service shoes',
  'Clear plastic safety spectacles with shatterproof polycarbonate lenses'
], [
  'Master vault security terminal override holotape with administrator password',
  'Standard-issue 10mm semi-automatic pistol in a clean molded plastic holster',
  'Automated medical stimpak autoinjector loaded with restorative bio-solution',
  'Vault experimental operational logbook detailing confidential social tests',
  'Heavy steel keycard granting access to the underground water purification reactor'
]);

addRole('Post-Apoc', 'Mutant Beast Hunter', [
  'Heavy armor fashioned from the thick scaly hide of a mutated two-headed rad-crocodile',
  'Giant mutated bear-pelt war cloak with skull and claws forming the shoulder hood',
  'Cross-chest leather harness carrying twelve heavy elephant-gun ammunition shells',
  'Reinforced canvas hunting trousers with inner-leg leather friction patches',
  'High-top hunting boots made of cured reptile leather with quiet crepe soles'
], [
  'Massive .50 caliber heavy anti-materiel bolt-action rifle with night-vision scope',
  'Heavy steel spring-loaded bear trap with razor-sharp teeth for catching mutant beasts',
  'Eight-inch gutting knife with bone handle in a thick leather thigh sheath',
  'Jar of mutated predator musk used as scent bait for luring prey into ambushes',
  'Pouch of dried jerky strips cured with wasteland salt and irradiated spices'
]);

addRole('Post-Apoc', 'Radiation Shaman', [
  'Tattered green hazard suit adorned with rattling animal bones and glowing neon tubes',
  'Cowl hood fashioned from a scorched lead apron embroidered with radioactive trefoils',
  'Layered necklaces of glowing green uranium glass beads and spent fuel rods',
  'Ragged linen wraps bound tightly around radioactive scarred limbs',
  'Bare feet painted with glowing phosphorescent green radioactive paste'
], [
  'Staff topped with a glowing fuel rod encased in a rusted iron wire cage',
  'Ceremonial bowl made from a hollowed-out concrete core sample filled with glowing water',
  'Rattle made of a dried turtle shell filled with lead buckshot and glowing stones',
  'Ancient pre-war physics textbook treated as a sacred divine scripture',
  'Pouch of RadAway serum bottles and potassium iodide anti-radiation pills'
]);

addRole('Post-Apoc', 'Nomadic Water Trader', [
  'Sun-bleached multi-layered desert robes shielding body from blistering solar radiation',
  'Wide-brimmed woven straw hat draped with a damp cotton cooling veil over face',
  'Heavy leather harness supporting multiple five-gallon sealed water jugs across back',
  'Dust-resistant canvas cargo trousers tucked into high desert wrap boots',
  'Heavy polarized amber sunglasses protecting against blinding salt-flat glare'
], [
  'Precision digital water purity tester with TDS and radiation parts-per-million display',
  'Lever-action .357 magnum rifle strapped to the water caravan lead camel saddle',
  'Set of calibrated brass measuring cups for dispensing precious drinking ounces',
  'Thick stack of stamped wasteland bottle caps used as universal currency',
  'Handheld solar-powered water condensation still kit for extracting moisture from desert air'
]);

addRole('Post-Apoc', 'Dome Enforcer', [
  'Heavy black riot-control ballistic armor with white stenciled sector authority emblems',
  'Full-face polycarbonate riot helmet with integrated voice amplifier and tinted visor',
  'Flame-retardant dark blue tactical coveralls with reinforced elbow and knee pads',
  'Stout leather duty belt equipped with taser holster, baton ring, and flex-cuffs',
  'Heavy-duty tactical combat boots with puncture-resistant steel soles'
], [
  'High-voltage electric riot baton capable of delivering 100,000-volt incapacitating shocks',
  'Transparent polycarbonate ballistic riot shield with integrated high-lumen strobe light',
  'Tactical pump-action 12-gauge shotgun loaded with non-lethal beanbag rounds',
  'Bundle of heavy-duty nylon flex-cuffs for mass detainments during ration riots',
  'Laminated Sector Security badge on a retractable steel wire lanyard'
]);

addRole('Post-Apoc', 'Bio-Dome Botanist', [
  'Clean green linen lab smock over a breathable moisture-wicking agricultural jumpsuit',
  'Heavy rubber gardening clogs with comfortable cork insoles for greenhouse floors',
  'Breathable cotton sun hat with wide brim for shielding under high-intensity grow lamps',
  'Leather tool apron fitted with pruners, seed packets, and soil test tubes',
  'Lightweight nitrile-dipped garden work gloves with reinforced fingertips'
], [
  'Heirloom seed vault canister containing non-irradiated pre-war crop seeds in nitrogen',
  'Handheld soil pH and radiation sensor with digital readout and LED status lights',
  'Titanium bypass pruning shears for harvesting fast-growing mutated hydroponic vines',
  'Glass spray bottle of organic bio-pesticide formulated from crushed desert beetles',
  'Detailed botanical growth ledger tracking harvest yields and genetic mutations'
]);

addRole('Post-Apoc', 'Cybernetic Wastelander', [
  'Scorched leather duster coat cut away on the right side to display crude bionic arm',
  'Torn graphic t-shirt over scarred chest featuring a crude mechanical pacemaker box',
  'Reinforced denim jeans with exposed hydraulic leg piston bolted directly to knee joint',
  'Mismatched goggles with one glass lens and one glowing red infrared camera sensor',
  'Heavy combat boot on left foot and steel peg-leg attachment on right leg'
], [
  'Bionic right arm equipped with a motorized circular saw blade and welder tip',
  'Solar charging battery backpack connected to cybernetic implants with coiled cords',
  'Heavy 12mm revolver with laser sight wired directly into bionic targeting sensor',
  'Can of WD-40 lubricant and wire brush for scrubbing rust off mechanical joints',
  'Spare replacement hydraulic fluid canister with flexible nozzle'
]);

addRole('Post-Apoc', 'Bunker Survivalist', [
  'Olive-drab military surplus M-65 field jacket with quilt liner and hood',
  'Rugged ripstop BDU cargo pants stuffed with survival tins, matches, and wire',
  'M40 military CBRN gas mask with twin screw-on chemical filter canisters',
  'Heavy tactical load-bearing vest with magazine pouches and first-aid pack',
  'Gore-Tex all-weather combat boots with speed-lacing eyelets and thick tread'
], [
  'Custom AR-15 rifle with ACOG optical scope, weapon light, and paracord sling',
  'Heavy stainless steel survival knife with hollow handle containing matches and compass',
  'Hand-crank emergency shortwave radio with built-in solar panel and flashlight',
  'Heavy-duty Faraday box protecting essential electronics from electromagnetic pulses',
  'Case of military MRE meal rations with flameless chemical ration heaters'
]);

addRole('Post-Apoc', 'Crossbow Stalker', [
  'Ghillie cloak made of shredded burlap strips, desert scrub twigs, and dust camouflage',
  'Form-fitting dark leather hunting tunic designed for complete silent movement',
  'Supple deerskin forearm guards laced with waxed cord to protect from bowstring slap',
  'Soft-soled leather stalking moccasins designed to leave zero distinct footprint',
  'Dark canvas face wrap leaving only sharp, observant eyes visible'
], [
  'Heavy compound hunting crossbow with 200-pound draw weight and 4x illuminated scope',
  'Backpack quiver holding twenty carbon-fiber bolts tipped with razor broadheads',
  'Vial of paralyzing neurotoxin distilled from desert rattlesnakes for coating bolt tips',
  'Handheld laser rangefinder for measuring precise wind drift and distance',
  'Coil of 100-foot green 550-paracord with a compact folding steel grappling hook'
]);

addRole('Post-Apoc', 'War-Rig Driver', [
  'Heavy grease-stained leather driving coat with reinforced elbow and shoulder pads',
  'Distressed welder goggles with dark tinted lenses pulled up on forehead',
  'Heavy denim overalls worn over a soot-blackened thermal long-sleeve shirt',
  'Thick cowhide driving gloves with reinforced palms for gripping giant steering wheels',
  'Heavy steel-toed boots with thick rubber soles for operating industrial pedals'
], [
  'Heavy double-barrel shotgun mounted in a spring-loaded quick-draw dashboard bracket',
  'Pneumatic air horn lever mounted on ceiling for blasting deafening convoy signals',
  'Nitrous oxide booster switch with red toggle safety cap on gear shift knob',
  'Heavy tire thumper iron bar and industrial tire pressure gauge',
  'Custom brass steering wheel lock key and ignition jumper toggle unit'
]);

addRole('Post-Apoc', 'Cannibal Chieftain', [
  'Macabre cape constructed of stitched human skulls, ribcages, and cured pelts',
  'War kilt made of tattered pre-war flags stiffened with dried blood and mud',
  'Towering headdress fashioned from animal antlers and bleached human jawbones',
  'Heavy rawhide battle harness studded with sharpened iron nails and bone plates',
  'Heavy combat boots adorned with rattling human finger-bone necklaces'
], [
  'Colossal two-handed cleaver fashioned from a sharpened industrial road grader blade',
  'Carved human skull drinking bowl with silver rim for ritual blood feasts',
  'Heavy iron meat hook on a ten-foot rusty logging chain for dragging victims',
  'Tribal war horn fashioned from a hollowed mammoth tusk with deafening low pitch',
  'Pouch of hallucinogenic dried desert mushrooms used before tribal raids'
]);

addRole('Post-Apoc', 'Tribal Beastmaster', [
  'Cured pelt of a two-headed mutated desert wolf worn draped over shoulders and back',
  'Rawhide hunting tunic adorned with feathers, teeth, and painted spiral tribal totems',
  'Supple deerskin leggings cross-gartered with braided sinew cord',
  'Heavy bone-spiked leather wrist gauntlets used for parrying animal bites',
  'Soft-soled moccasin hunting boots lined with warm rabbit fur'
], [
  'Six-foot carved ash-wood hunting spear with a serrated obsidian stone blade',
  'High-frequency bone whistle capable of directing trained mutant attack hounds',
  'Rawhide training whip with weighted leather popper for beast discipline',
  'Heavy woven leather sack filled with fresh blood-scented meat chunks for training',
  'Carved wooden animal spirit totem charged with protective tribal blessings'
]);

addRole('Post-Apoc', 'EMP Specialist', [
  'Lead-lined heavy blast suit with grounded copper grounding mesh woven into seams',
  'Full-face electrical shielding mask with gold-tinted Faraday visor screen',
  'High-voltage lineman rubber gloves capable of handling energized high-amp cables',
  'Reinforced technician overalls with dedicated insulated tool and capacitor loops',
  'Thick vulcanized rubber safety boots with copper grounding chains dragging on ground'
], [
  'Handheld directional electromagnetic pulse (EMP) cannon with capacitor bank',
  'Portable flux-compression EMP grenade with magnetic surface-mounting base',
  'High-voltage capacitor charging bank mounted in a backpack steel housing',
  'Digital oscilloscope and signal frequency scanner with shielded casing',
  'Set of insulated ceramic pliers, wire cutters, and high-voltage discharge wands'
]);

addRole('Post-Apoc', 'Wasteland Doctor', [
  'Faded white lab coat stained with blood, iodine, and soot, with frayed collar',
  'Heavy rubberized surgeon apron buckled over worn canvas work trousers',
  'Cracked vintage reading spectacles taped at the bridge with black electrical tape',
  'Stout leather physician bag strapped over shoulder with heavy brass clasp',
  'Durable leather work boots with non-slip soles for bloody operating floor tents'
], [
  'Vintage military field surgery kit with bone saws, scalpels, and artery forceps',
  'Glass Mason jar of medical maggots used for cleaning infected necrotic wounds',
  'Bottle of homemade moonshine grain alcohol used as antiseptic and anesthetic',
  'Automated blood pressure cuff with hand squeeze bulb and mercury manometer',
  'Box of pre-war penicillin ampoules stored in an insulated cool box'
]);

addRole('Post-Apoc', 'Scrap Armor Blacksmith', [
  'Heavy split-cowhide blacksmith apron scarred by glowing iron embers and sparks',
  'Soot-coated heavy linen tunic with sleeves rolled high over scarred muscled arms',
  'Heavy duck-canvas work dungarees reinforced with riveted car-body sheet metal',
  'Thick heat-resistant elk-hide smelting gloves with long protective gauntlets',
  'Steel-toed heavy foundry boots with wooden soles to insulate against hot scrap slag'
], [
  'Heavy eight-pound cross-peen forging hammer with charred hickory handle',
  'Pair of long curved iron tongs holding a red-hot vehicle leaf-spring blank',
  'Portable hand-cranked forge blower mounted on an iron tripod barrel base',
  'Anvil fashioned from a thirty-pound section of salvaged railroad track',
  'Bucket of murky river water for sizzling metal quenching'
]);

addRole('Post-Apoc', 'Radio Tower Operator', [
  'Heavy woolen watchman sweater with leather elbow patches and high zip neck',
  'Faded corduroy trousers with suspenders and deep pockets for vacuum tubes',
  'Thermal insulated flight parka with faux-fur hood for freezing high-altitude winds',
  'Fingerless wool gloves allowing dexterity for tuning delicate radio dials',
  'Heavy fleece-lined work boots for climbing icy transmission tower ladders'
], [
  'Shortwave vacuum-tube radio transceiver with glowing orange tubes and tuning knobs',
  'Pair of heavy vintage headphones with padded earcups and coiled spring wire',
  'Logbook containing transcribed radio distress broadcasts and Morse code signals',
  'Handheld signal strength meter and directional antenna wand for tracking broadcasts',
  'Thermos of hot chicory coffee and an old harmonica for passing lonely midnight hours'
]);

addRole('Post-Apoc', 'Solar Caravaner', [
  'Lightweight reflective white desert robes shielding against blistering wasteland sun',
  'Wide-brimmed hat lined with flexible photovoltaic solar cells powering a small neck fan',
  'Breathable cotton face shemagh scarf wrapped around nose and mouth against dust',
  'Loose-fitting linen trousers tucked into soft leather desert wrap boots',
  'Dark polarized UV-blocking sunglasses with leather side shields'
], [
  'Rollable 100-watt flexible solar charging blanket with USB and 12V output ports',
  'Heavy-duty lithium-iron-phosphate portable power station in a ruggedized yellow case',
  'Electric cargo tricycle equipped with dual rear solar panels and cargo trailer',
  'Water purification UV sterilization wand powered directly by solar batteries',
  'Digital battery health multimeter and solar angle alignment compass'
]);

console.log('Post-Apoc loaded.');

// Export checkpoint
fs.writeFileSync('./scripts/mapP8.json', JSON.stringify(map, null, 2));
