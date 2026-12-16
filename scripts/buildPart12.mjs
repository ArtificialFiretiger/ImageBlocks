import fs from 'fs';
import './buildPart11.mjs';

const p11 = JSON.parse(fs.readFileSync('./scripts/mapP11.json', 'utf8'));
const map = { ...p11 };

function addRole(g, r, o, p) {
  if (!map[g]) map[g] = {};
  map[g][r] = { outfits: o, props: p };
}

// ==========================================
// 14. SUPERHERO (20 Roles)
// ==========================================
addRole('Superhero', 'Armored High-Tech Vigilante', [
  'Custom-molded titanium-gold alloy powered exoskeleton suit with internal cooling circulation',
  'Micro-repulsor combat helmet with holographic heads-up tactical targeting display',
  'Articulated flight thrusters integrated into the backplate and boots for supersonic flight',
  'Electromagnetic shock-absorbing undersuit woven from high-tensile carbon nanotubes',
  'Retractable shoulder-mounted micro-missile launcher pods with auto-targeting sensors'
], [
  'Chest-mounted miniature arc reactor core glowing with brilliant blue-white energy',
  'Repulsor energy beam emitters integrated into the palms of both armored gauntlets',
  'High-speed AI assistant communication earpiece providing real-time combat analytics',
  'Deployable energy-shield hard-light projector mounted on the left forearm',
  'Nano-assembly canister capable of repairing structural armor breaches mid-combat'
]);

addRole('Superhero', 'Alien Super-Hero (Man of Steel)', [
  'Skin-tight solar-absorption bodysuit woven from extraterrestrial chain-mail fibers',
  'Flowing crimson ceremonial cape fastened to the collarbone with golden crest fasteners',
  'Bold iconic family crest emblazoned across the chest in vivid crimson and gold',
  'Form-fitting blue muscle suit with no seams, impervious to bullets, fire, and blades',
  'High crimson boots crafted from flexible alien alloy that resists extreme friction'
], [
  'Extraterrestrial crystalline memory key that activates the Arctic Fortress of Solitude',
  'Lead-lined containment cylinder for safely handling radioactive Kryptonite fragments',
  'Solar energy storage cells in the body radiating invisible bio-electric aura',
  'Crystal hologram projector displaying the recorded memories of birth parents',
  'Interstellar navigation beacon linking to distant star systems across the galaxy'
]);

addRole('Superhero', 'Web-Slinging Wall Crawler', [
  'Classic two-tone red and blue elastane suit with web-pattern stitching and chest spider emblem',
  'Full-face fabric mask with expressive two-way white mesh eye lenses and wide peripheral vision',
  'Concealed wrist-mounted web-shooter units with pressure-activated palm trigger studs',
  'Flexible high-grip climbing slippers integrated directly into the suit feet',
  'Reinforced Kevlar inner lining at high-friction zones around elbows and knees'
], [
  'Twin pneumatic wrist web-shooters loaded with high-tensile synthetic fluid cartridges',
  'Belt of spare fluid cartridges and magnetic spider-signal projector buckle',
  'Spider-Sense neural bio-feedback tingling sensation warning of incoming danger',
  'Miniature magnetic spider-tracer tracking bugs for tagging fleeing villain getaway cars',
  'Waterproof camera clamped to building wall with a web-line for taking action photos'
]);

addRole('Superhero', 'Amazonian Warrior Princess', [
  'Hand-forged golden eagle breastplate with red enamel inlays and leather backing',
  'Pleated blue leather battle skirt with gold star studs and protective pteruges strips',
  'Indestructible silver-alloy Bracelets of Submission worn on both forearms',
  'Gleaming golden tiara with an eight-pointed red star worn across the forehead',
  'High crimson leather warrior boots with gold knee greaves and reinforced toe caps'
], [
  'Lasso of Truth forged by Hephaestus glowing with unbreakable golden divine light',
  'Razor-sharp magical Amazonian broadsword capable of cutting atomic bonds',
  'Mirror-polished round shield capable of deflecting high-caliber artillery and energy blasts',
  'Golden eagle-wing glider cape for soaring across battlefields and mountains',
  'Ceremonial Amazonian battle horn carved from the horn of a mythical Minotaur'
]);

addRole('Superhero', 'Lightning Speedster', [
  'Aerodynamic friction-resistant crimson compression suit with gold lightning bolt piping',
  'Form-fitting cowl hood with golden lightning ear-wings acting as sonic receivers',
  'Thermal-dissipating speed boots with gold lightning heel tabs and reinforced tread',
  'Lightweight carbon-fiber chest emblem depicting a yellow lightning bolt on white circle',
  'Micro-fiber speedster gloves with conductive fingertip pads for touchscreen electronics'
], [
  'Speed-Force tachyon accelerator ring with a spring-loaded secret suit storage compartment',
  'High-calorie glucose energy bar ration packs for sustaining ultra-fast metabolism',
  'Wrist-mounted velocity tracking chronometer measuring Mach numbers and relativistic speeds',
  'Friction-dampening bio-electric aura shielding clothes and passengers from air friction',
  'Cosmic treadmill calibration key for navigating the temporal multiverse slipstream'
]);

addRole('Superhero', 'Dark Night Vigilante Detective', [
  'Matte black Kevlar-titanium reinforced tactical bat-suit with scalloped cape',
  'Molded ballistic cowl helmet with built-in night vision, sonar, and radio antenna ears',
  'Heavy gold-anodized tactical utility belt packed with specialized crime-fighting gadgets',
  'Reinforced gauntlets with three scalloped forearm blades for deflecting swords',
  'High-durability combat assault boots with integrated magnetic sole clamps'
], [
  'High-torque grapnel gun with 500-foot liquid-cable line and motorized rapid winch',
  'Aerodynamic folding steel Batarangs stored in quick-draw magnetic belt pouches',
  'High-output smoke pellets and flashbang distraction charges in cylinder clips',
  'Encrypted police scanner and criminal database transceiver linked to Batcomputer',
  'Miniature laser-cutting torch and electronic lock bypass cryptographic sequencer'
]);

addRole('Superhero', 'Cosmic Energy Champion', [
  'Iridescent crystalline bodysuit that channels cosmic energy across glowing constellations',
  'Flowing star-matter energy cape that fades into pure starlight at the edges',
  'Golden shoulder pauldrons and collar forged from the heart of a dying star',
  'High-collar celestial command tunic that floats slightly off the body surface',
  'Seamless metallic greaves that leave glowing energy footprints on the ground'
], [
  'Cosmic energy absorption gauntlets capable of channeling stellar supernovas',
  'Universal translation crystal floating beside the head for communicating with all species',
  'Stellar compass mapping dimensional rifts and hyperspace cosmic highways',
  'Floating energy orb that can project solar heat beams and tractor fields',
  'Astral projection medallion allowing the consciousness to travel across galaxies'
]);

addRole('Superhero', 'Mutant Feral Brawler', [
  'Distressed yellow and blue Kevlar combat suit with black tiger-stripe accents',
  'Iconic horned cowl mask framing fierce snarling eyes and side-swept hair',
  'Heavy leather utility belt with an X-Men brass buckle and field ration pouches',
  'Reinforced combat boots with steel toe caps and shock-absorbing heel wedges',
  'Sleeveless tactical top revealing muscled hairy arms and scarred shoulders'
], [
  'Six retractable 12-inch Adamantium claws extending from between the knuckles',
  'Superhuman accelerated cellular healing factor regenerating all physical injuries',
  'Dog tag necklace made of stamped military steel with Canadian Armed Forces serial number',
  'Thick Havana cigar clamped in teeth with a silver flip-top lighter',
  'Reinforced motorcycle helmet with scratch-resistant shield for long highway rides'
]);

addRole('Superhero', 'Master Sorcerer Supreme', [
  'Layered mystic blue robes tied with a woven ceremonial sash and spell charms',
  'High-collared Cloak of Levitation in deep crimson with gold embroidered trim',
  'Silk kimono vestments embroidered with protective geometric mandala wards',
  'Leather monk boots laced with consecrated cords for walking in astral planes',
  'Mystic fabric wraps bound around trembling, surgically scarred hands'
], [
  'Eye of Agamotto talisman housing the glowing green Time Infinity Stone on chest',
  'Two-finger brass Sling Ring used for opening interdimensional fiery portals',
  'Book of the Vishanti grimoire containing white magic protective spells and counter-curses',
  'Wand of Watoomb capable of absorbing and amplifying mystical energy blasts',
  'Astral projection mirror allowing the spirit to leave the physical sleeping body'
]);

addRole('Superhero', 'Shape-Shifting Alien Hero', [
  'Living bio-organic membrane suit that morphs and changes texture instantly on command',
  'Minimalist green and black unitard that shifts form to match any physical transformation',
  'Flexible chameleon skin suit capable of replicating any fabric, armor, or texture',
  'Translucent energy sash that ripples with extraterrestrial genetic DNA sequences',
  'Dynamic foot coverings that adapt into claws, fins, or boots depending on terrain'
], [
  'Extraterrestrial Omnitrix wrist gauntlet containing DNA samples of a thousand alien species',
  'Holographic alien DNA encyclopedia display displaying alien powers and weaknesses',
  'Bio-resonance scanner verifying genetic purity of alien lifeforms',
  'Sub-space homing beacon calling down alien starships in planetary emergencies',
  'Emergency genetic stabilization injection pen preventing permanent shape-shift lock'
]);

addRole('Superhero', 'Titan Super-Villain', [
  'Massive heavy gold-and-black cosmic battle armor with broad flared shoulder pauldrons',
  'Ceremonial royal conqueror tunic made of thick alien dragon-hide leather',
  'Heavy armored war skirt with gold-trimmed pteruges strips protecting the thighs',
  'Massive durasteel combat boots that shake the ground with every heavy step',
  'Imposing warlord helmet with gold brow horns and protective cheek guards'
], [
  'Golden Infinity Gauntlet fitted with six glowing Infinity Stones controlling the universe',
  'Double-bladed massive titan battle sword capable of spinning through starship hulls',
  'Holographic orbital command console for directing planetary invasion armadas',
  'Floating throne platform powered by dark matter anti-gravity repulsors',
  'Chalice of cosmic nectar distilled from the rings of Saturn'
]);

addRole('Superhero', 'Mastermind Archenemy', [
  'Impeccably tailored three-piece dark purple wool suit with silk lapel facing',
  'Green velvet smoking jacket with black silk shawl collar and gold monogram',
  'Crisp white French-cuff dress shirt with heavy gold skull cufflinks',
  'Tailored formal trousers with sharp knife-edge creases over custom leather oxfords',
  'Floor-length black cashmere opera cape lined with emerald green satin'
], [
  'Laser-guided orbital death ray remote control console in a polished mahogany case',
  'Gold-plated walking cane concealing a high-voltage stun prod and gas dispenser',
  'High-resolution holographic blueprints of the world banking gold reserves',
  'Solid gold fountain pen with a radioactive isotope ink capsule for assassinations',
  'Crystal snifter filled with fifty-year-old vintage cognac on a silver tray'
]);

addRole('Superhero', 'Telepathic Mutant Leader', [
  'Tailored navy blue executive three-piece wool suit with silk pocket square',
  'High-collared white dress shirt with silk necktie pinned with a silver "X" clasp',
  'Heavy wool blanket draped over the knees while seated in a motorized hover-chair',
  'Mirror-polished black leather dress shoes with quiet rubber soles',
  'Immaculate dark gray overcoat with velvet collar for outdoor campus strolls'
], [
  'Cerebro telepathic amplification helmet made of polished silver neural conduits',
  'High-tech motorized yellow hover-chair with gyroscopic stabilization and flight controls',
  'Leather-bound ledger containing enrollment records for gifted mutant students',
  'Silver fountain pen used for signing mutant civil rights charters at the United Nations',
  'Chess set with carved wooden pieces used for intellectual games with old rivals'
]);

addRole('Superhero', 'Underwater Atlantean King', [
  'Gleaming gold scale-mail body armor molded to the torso and shoulders',
  'Deep emerald green pressure-resistant swimming pants with gold fin trim on calves',
  'Ceremonial royal sea mantle woven from iridescent golden kelp fibers and pearls',
  'Gold finned crown resting on head adorned with black pearls from the ocean abyss',
  'Gold-plated aquatic gauntlets with serrated defensive fins along the forearms'
], [
  'Magical five-pronged golden Trident of Neptune capable of commanding storms and tidal waves',
  'Conch shell horn that summons giant prehistoric sea creatures from the ocean trench',
  'Aura of hydrokinetic energy allowing breathing underwater and withstanding extreme deep pressure',
  'Carved mother-of-pearl royal seal cylinder authorizing Atlantean war fleets',
  'Glowing vial of enchanted bioluminescent abyssal nectar for night vision'
]);

addRole('Superhero', 'Cybernetic Cyborg Titan', [
  'Gleaming chrome-and-white armor plating fused seamlessly with dark organic musculature',
  'Promethium chassis chest plate with an integrated red targeting ocular over the left eye',
  'Exposed mechanical bionic limbs with pulsing blue energy conduits along veins',
  'Reinforced carbon-fiber combat torso housing a high-output nuclear reactor core',
  'Heavy titanium combat boots with hydraulic jump-assist shock absorbers'
], [
  'Arm-cannon weapon that morphs into a high-powered sonic disruptor or plasma blaster',
  'Internal mother box alien computer providing instant worldwide internet data hacking',
  'Holographic grid projector displaying schematics of hostile alien machines',
  'Retractable rocket thruster boots allowing supersonic flight through Earth atmosphere',
  'Universal interface cable extending from fingertips for tapping directly into mainframes'
]);

addRole('Superhero', 'Shadow Assassin Antihero', [
  'Form-fitting matte black carbon-weave bodysuit designed for absolute zero radar reflection',
  'Molded ballistic cowl hood with one-way white mesh eye lenses and voice scrambler',
  'Tactical load-bearing harness equipped with throw-blade holsters and smoke canisters',
  'Reinforced dark cargo pants with sound-dampening micro-fiber padding at the joints',
  'Soft-soled split-toe shadow combat boots with sticky grip climbing rubber'
], [
  'Twin custom suppressed 9mm pistols with custom compensators and red-dot sights',
  'High-carbon steel combat katana with blackened anti-glare blade and cord-wrapped hilt',
  'Set of ten aerodynamic titanium throwing shurikens with razor-sharp edges',
  'Pneumatic grappling hook gun with 300-foot micro-filament steel wire line',
  'Capsule of concentrated darkness smoke that blocks all thermal and infrared sensors'
]);

addRole('Superhero', 'Elemental Ice Hero', [
  'Translucent crystalline ice armor that continuously generates cold mist from shoulders',
  'Form-fitting deep blue thermal compression suit with white frosted geometric trim',
  'Reinforced frost-resistant boots with integrated ice-skating blades for rapid ice-sliding',
  'Glacier-blue cowl mask with reflective polarized snow goggles protecting from ice glare',
  'Thermal regulating gloves with conductive palms for projecting sub-zero freeze beams'
], [
  'Continuous ice-slide ramp created beneath feet for high-speed urban travel',
  'Cryogenic freeze beam emitted from hands capable of freezing steel in seconds',
  'Sharp ice-javelin thrown with pinpoint accuracy at distant villain vehicles',
  'Protective dome shield formed of twelve-inch thick solid glacier ice',
  'Insulated thermos filled with steaming hot chocolate to warm up after major battles'
]);

addRole('Superhero', 'Solar Powered Paragon', [
  'Brilliant white and gold solar-weave uniform that glows with the intensity of daylight',
  'Flowing gold-lined white cape that gathers and stores ambient solar radiation',
  'Golden sunburst chest emblem radiating warm benevolent light to inspire citizens',
  'Reinforced gold leather boots with solar flight thrusters built into the soles',
  'Gold-leaf wrist gauntlets that focus solar heat energy into concentrated beams'
], [
  'Solar energy blast emitted from hands capable of melting heavy armor plate',
  'Aura of solar flight lifting the hero into the stratosphere with zero sound',
  'Solar healing touch that cleanses toxins and accelerates cellular repair in injured allies',
  'Golden solar compass calibrated to track the sun position and solar flare activity',
  'Solar crystal amulet that stores emergency sunlight for battles in deep subterranean caverns'
]);

addRole('Superhero', 'Acrobatic Archer Hero', [
  'Sleeveless purple and black Kevlar tactical tunic offering complete shoulder mobility',
  'Padded archery forearm guard on the left arm preventing bowstring slap during rapid fire',
  'Reinforced tactical cargo trousers with dedicated arrow shaft clips along the thighs',
  'Low-profile black combat boots with flexible arches for roof-running and acrobatic flips',
  'Tactical quiver harness worn diagonally across the back with rapid-selection arrow dial'
], [
  'Custom collapsible composite recurve bow with laser sight and stabilizer rod',
  'High-tech quiver loaded with trick arrows: explosive, EMP, grappling hook, acid, and net',
  'Multi-spectrum sunglasses with target trajectory wind calculation reticle HUD',
  'Pair of heavy hunting combat knives in cross-draw sheaths on the lower back',
  'Wrist-mounted mini-crossbow for emergency close-quarters surprise shots'
]);

addRole('Superhero', 'Symbiote Anti-Hero', [
  'Living liquid-black alien symbiote suit that ripples, teeth-gnashes, and flows over skin',
  'Terrifying white spider-like emblem stretching across broad muscular chest and back',
  'Massive gaping maw of razor-sharp white teeth with a long prehensile dripping tongue',
  'Clawed black alien hands with white patches capable of firing organic webbing strands',
  'Towering muscular silhouette with tendrils whipping outward from shoulders and spine'
], [
  'Tendril-whipping organic web lines shot from the back of the hands for swinging across towers',
  'Razor-sharp shapeshifting symbiote axe and blade weapons formed directly from limbs',
  'Complete immunity to Spider-Sense, allowing undetected stealth ambushes',
  'Organic camouflage skin that can replicate standard civilian clothing in a split second',
  'Sensory weakness tuning fork kept in a lead box for emergency symbiote pacification'
]);

console.log('Superhero loaded.');

// Export checkpoint
fs.writeFileSync('./scripts/mapP12.json', JSON.stringify(map, null, 2));
