import fs from 'fs';
import './buildPart5.mjs';

const p5 = JSON.parse(fs.readFileSync('./scripts/mapP5.json', 'utf8'));
const map = { ...p5 };

function addRole(g, r, o, p) {
  if (!map[g]) map[g] = {};
  map[g][r] = { outfits: o, props: p };
}

// ==========================================
// 7. CYBERPUNK (20 Roles)
// ==========================================
addRole('Cyberpunk', 'Netrunner Hacker', [
  'Form-fitting liquid-cooled neural compression suit with gold-plated spinal bus sockets',
  'Oversized neon-yellow techwear bomber jacket with conductive fiber lining and LED trim',
  'Reinforced dark drop-crotch cargo joggers with water-sealed magnetic zipper pockets',
  'Reflective holographic visor hood with integrated optical noise-filtering screen',
  'High-top magnetic-latching urban sneakers with illuminated cyan sole strips'
], [
  'Military-grade cyberdeck console with cooling fins and braided neural link cables',
  'Retinal HUD cyber-goggles displaying real-time encryption breaches and code streams',
  'Sub-dermal icebreaker virus data shard in a titanium Faraday carrying case',
  'Compact electromagnetic pulse (EMP) grenade with a 5-second digital timer',
  'Sub-vocal throat comm unit with automatic real-time voice scrambler'
]);

addRole('Cyberpunk', 'Street Samurai Solo', [
  'Matte black carbon-composite ballistic armor plating over aramid muscle suit',
  'Heavy distressed leather motorcycle jacket with reinforced titanium shoulder yokes',
  'Armored tactical combat pants with integrated ceramic knee and shin protectors',
  'High-collar bulletproof trench coat with magnetic quick-draw weapon holsters',
  'Tactical combat boots with reinforced steel toe caps and sound-dampening soles'
], [
  'High-frequency thermal katana with glowing orange monomolecular cutting edge',
  'Smart-linked 12mm heavy submachine gun with digital ammo counter and auto-targeting',
  'Sub-dermal titanium bone lacing visible under scarred chrome skin',
  'Cybernetic crimson targeting eye implant with 50x zoom and infrared thermal overlay',
  'Pocket dermal repair bio-gel injector for rapid mid-combat wound sealing'
]);

addRole('Cyberpunk', 'Back-Alley Ripperdoc', [
  'Stained clear vinyl surgeon apron over a dark sleeveless compression shirt',
  'Reinforced heavy-duty work trousers equipped with magnetic tool-holding strips',
  'Magnifying multi-spectrum surgical loupe headset with adjustable focal lenses',
  'High-grade sterile nitrile gloves with micro-tactile sensor pads in fingertips',
  'Heavy rubber shop clogs with anti-static grounding heel straps'
], [
  'High-speed pneumatic bone saw with interchangeable diamond-carbide rotary blades',
  'Modular cyberware grafting tool with integrated micro-soldering laser and suction',
  'Cooler box containing freshly harvested military cybernetic eyes and optic nerves',
  'Pressurized canister of synthetic nerve-growth booster and local anesthetic',
  'Portable bio-monitor tablet displaying real-time patient heart and neural telemetry'
]);

addRole('Cyberpunk', 'Arasaka Megacorp Agent', [
  'Tailored charcoal Kevlar-weave executive three-piece suit with subtle red pinstripes',
  'Sleek high-collar storm coat crafted from water-repellent ballistic microfiber',
  'Crisp black dress shirt with red silk necktie pinned with a corporate logo clasp',
  'Cut-resistant formal dress slacks with concealed holster gussets along waist',
  'Mirror-polished black leather dress shoes with reinforced carbon-shank soles'
], [
  'Arasaka corporate executive encrypted datapad with biometric self-destruct mechanism',
  'Concealed sub-compact smart pistol with integrated biometric grip recognition',
  'Retinal display contact lenses displaying corporate employee dossier and targets',
  'Titanium briefcase containing encrypted bearer bond chips and corporate contracts',
  'High-frequency corporate comms earpiece connecting directly to orbital headquarters'
]);

addRole('Cyberpunk', 'Tech Decker Engineer', [
  'Heavy multi-pocket technician vest loaded with ribbon cables, chips, and solder reels',
  'Flame-retardant heavy canvas boiler suit with grease stains and tool loops',
  'Conductive fiber-optic work shirt with illuminated wiring diagrams on sleeves',
  'Reinforced work trousers with padded knees and brass-riveted cargo pockets',
  'Steel-toed work boots with electrostatic discharge protection'
], [
  'Multi-spectrum electronic diagnostic multimeter wand with laser soldering tip',
  'Portable hardware hacking console with folding OLED touchscreen display',
  'Spool of flexible shielded superconducting ribbon cable and crimping pliers',
  'Magnetic parts tray containing high-grade processor chips and capacitors',
  'Over-eye holographic magnifying loupe for micro-circuit repair'
]);

addRole('Cyberpunk', 'Braindance Editor', [
  'Loose-fitting silk loungewear kimono patterned with abstract optical illusion prints',
  'Soft velvet lounge trousers with elastic waistband and deep pockets',
  'Lightweight breathable techwear hoodie with oversized hood for sensory deprivation',
  'Ultra-soft knit compression shirt with sensory feedback electrode patches',
  'Plush indoor slippers with memory foam soles and slip-resistant grip'
], [
  'High-end Braindance neural recording wreath with gold sensor contacts',
  'Volumetric 3D sensory editing console for scrubbing emotional neural tracks',
  'Encrypted raw sensory shard containing unedited high-adrenaline memories',
  'Neural calibration tuning fork vibrating at precise theta-wave frequencies',
  'Bottle of neural stability focus stimulants and nootropic eye drops'
]);

addRole('Cyberpunk', 'Night City Fixer', [
  'Opulent gold-threaded velvet smoking jacket with silk shawl lapels',
  'Custom tailored silk button-down shirt unbuttoned to reveal gold neck chains',
  'High-waisted pleated dress slacks in royal purple with knife-edge creases',
  'Heavy tailored cashmere topcoat worn draped across shoulders like a cape',
  'Custom crocodile-skin dress loafers with 24k gold snaffle bit hardware'
], [
  'Gold-plated dual-SIM satellite comm-phone with military encryption chip',
  'Thick stack of anonymous electronic credchips loaded with millions in eurodollars',
  'Leather-bound private registry of mercenary solos, hackers, and dirty cops',
  'Heavy solid-gold pinky ring with a concealed high-capacity data storage chip',
  'Fine crystal tumbler filled with synthesized twenty-year-old synthetic whiskey'
]);

addRole('Cyberpunk', 'Chrome Biker Punk', [
  'Heavy black leather motorcycle jacket covered in metal spikes, chains, and gang patches',
  'Torn faded denim vest worn over jacket with hand-painted cyber-skull motif',
  'Tight black leather riding pants with reinforced Kevlar knee and hip padding',
  'Heavy combat boots with steel plate shins and thick tread for gripping bike pegs',
  'Fingerless leather riding gloves with carbon-fiber knuckle guards'
], [
  'Heavy motorized iron chain wrapped around forearm for high-speed highway strikes',
  'Sawed-off double-barrel smart shotgun strapped in a quick-release bike holster',
  'Full-face motorcycle helmet with illuminated skull visor and HUD display',
  'Portable aerosol nitrous-oxide booster canister for supercharging bike engines',
  'Chrome skull-shaped Zippo lighter and a pack of synthetic clove cigarettes'
]);

addRole('Cyberpunk', 'Corporate Executive', [
  'Ultra-luxury nano-tailored platinum silk suit with programmable subtle shimmer effect',
  'High-collar tailored dress shirt crafted from imported organic Egyptian cotton',
  'Bespoke silk tie with microscopic optical circuitry pattern woven into fabric',
  'Double-breasted cashmere overcoat with real mink fur collar and horn buttons',
  'Custom handmade Italian leather oxfords with embedded GPS tracking soles'
], [
  'Transparent sapphire-glass executive tablet with holographic floating projection',
  'Sub-dermal life-insurance beacon communicating directly with Trauma Team platinum unit',
  'Platinum fountain pen with integrated DNA signature verification scanner',
  'Flask of ultra-filtered alpine glacial water imported at astronomical expense',
  'Solid titanium briefcase with biometric vein-pattern lock holding merger documents'
]);

addRole('Cyberpunk', 'Combat Paramedic (Trauma)', [
  'Heavy reinforced Trauma Team white-and-teal ballistic armor suit with level-IV plates',
  'High-visibility tactical jumpsuit with glowing medical cross patches on chest and shoulders',
  'Ballistic combat helmet with integrated gas filtration mask and heads-up patient vitals',
  'Utility trauma vest fitted with rapid-access autoinjectors, shears, and blood packs',
  'Heavy-duty composite tactical boots with puncture-resistant steel shank soles'
], [
  'Rapid-fire pneumatic automated morphine and coagulant injector gun',
  'Military-grade automated defibrillator paddles with adjustable joule power',
  'Submachine gun with smart-link smart targeting for clearing hostile LZ extraction zones',
  'High-capacity trauma jump-kit packed with synthetic blood bags and bio-glue spray',
  'Encrypted medical evacuation transponder beacon for signaling gunship extraction'
]);

addRole('Cyberpunk', 'Rogue AI Construct', [
  'Shifting holographic projection suit of flowing digital code lines and wireframe patterns',
  'Sleek humanoid android chassis made of matte white ceramic plates and gold conduits',
  'Translucent optical polymer skin revealing pulsating blue neural core within',
  'High-fashion architectural coat composed of floating magnetic black shards',
  'Seamless metallic bodysuit with glowing turquoise circuitry veins along limbs'
], [
  'Floating quantum processing core humming with impossible computing power',
  'Holographic data tendrils extending from fingertips to interface with electronics',
  'Encrypted sub-net reality distortion beacon capable of overriding city lights',
  'Micro-storage crystalline matrix containing millions of human memories',
  'Digital voice modulator capable of mimicking any living human vocal frequency'
]);

addRole('Cyberpunk', 'Sub-Level Smuggler', [
  'Waterproof grimy techwear parka with oversized cargo pockets and drainage grommets',
  'Heavy-duty waterproof cargo trousers with sealed magnetic pockets for contraband',
  'Thermal insulated undershirt with hidden sewn-in data shard channels',
  'Neoprene half-face respirator mask protecting against toxic industrial smog',
  'Heavy rubber drainage boots with oil-resistant non-slip tread'
], [
  'Lead-lined Faraday contraband transport case impervious to corporate scanners',
  'Handheld sonar tunnel scanner for navigating abandoned sewer transit lines',
  'Suppressed compact submachine gun with laser sight and collapsible stock',
  'Forged corporate transit clearance passes and counterfeit biometric tokens',
  'Heavy crowbar and hydraulic bolt cutters for breaching subway grates'
]);

addRole('Cyberpunk', 'Neon Street Courier', [
  'Aerodynamic bright neon windbreaker shell with reflective geometric safety stripes',
  'Ultra-stretch urban cycling cargo tights with padded seat and reinforced knees',
  'Lightweight techwear chest rig with magnetic clip-points for package tubes',
  'Fingerless cycling gloves with gel-padded palms and touchscreen-conductive tips',
  'Low-profile carbon-soled clip-in cycling sneakers with reflective heel tabs'
], [
  'Reinforced carbon-fiber courier backpack with biometric locking roll-top seal',
  'Fixed-gear track bicycle with aero carbon wheels and integrated GPS handlebar computer',
  'Smart HUD cycling glasses displaying real-time traffic, police drones, and optimal routes',
  'Extendable steel defense baton mounted on shoulder strap for warding off gang attacks',
  'Quick-charging portable battery power bank with magnetic induction pad'
]);

addRole('Cyberpunk', 'Cyber-Psychosis Hunter', [
  'Heavy blast-resistant heavy armor exoskeleton reinforced with carbon-boron plating',
  'Flame-retardant dark jumpsuit covered with reinforced ceramic trauma plates',
  'Enclosed ballistic helmet with full-spectrum night vision, thermal, and EMP shielding',
  'Heavy-duty combat load-bearing vest bristling with high-caliber ammunition pouches',
  'Hydraulic-assisted combat boots providing shock absorption from high-altitude jumps'
], [
  'Heavy anti-materiel smart rifle chambered in .50 caliber high-explosive armor-piercing rounds',
  'Pneumatic tranquilizer cannon loaded with neuro-paralytic chemical darts',
  'Heavy electromagnetic net launcher for immobilizing augmented rampaging cyborgs',
  'High-potency dopamine-suppressing neural dampener injector on tactical sling',
  'Digital cyberware scanner displaying target cybernetic enhancement percentage'
]);

addRole('Cyberpunk', 'Augmented Gunsmith', [
  'Heavy split-leather workshop apron with brass grommets and magnetic tool holders',
  'Sleeveless work shirt revealing full-chrome cybernetic arms with built-in screwdrivers',
  'Sturdy dark canvas work trousers with reinforced double knees and oil stains',
  'Magnifying safety goggles with swappable colored lenses and laser aiming sight',
  'Steel-toed heavy shop boots with oil-resistant vulcanized rubber soles'
], [
  'Custom-built heavy smart pistol with gold-inlaid dragon engraving and thermal heatsinks',
  'Pneumatic precision torque wrench with digital micro-adjustment readout',
  'Laser bore-sighting tool for calibrating smart-gun trajectory computers',
  'Fitted velvet-lined aluminum case containing precision gunsmithing files and taps',
  'Bottle of synthetic gun lubricating oil with high-temperature resistance'
]);

addRole('Cyberpunk', 'Drone Controller', [
  'Lightweight techwear hoodie with built-in antenna loops woven into the hood fabric',
  'Multi-pocket pilot cargo pants loaded with drone battery packs and spare props',
  'Ergonomic flight harness distributing weight of control consoles and transmitters',
  'Thin synthetic gloves with conductive fingertip pads for multi-touch glass controls',
  'Comfortable cushioned urban sneakers with high-traction rubber outsoles'
], [
  'Dual-joystick drone control console with high-definition low-latency video feed',
  'Swarm of three micro-recon quadcopters docked in shoulder-mounted transport tubes',
  'Heavy attack drone hovering overhead equipped with dual suppressed machine guns',
  'High-gain directional satellite antenna mounted on a folding tripod base',
  'Spare lithium-graphene drone batteries with rapid-swap magnetic terminals'
]);

addRole('Cyberpunk', 'Sub-Dermal Tattooist', [
  'Sleeveless black denim vest over arms covered in glowing bioluminescent cyber-ink',
  'Fitted black tank top showing intricate circuitry tattoos pulsing with colored light',
  'Tight black jeans with heavy brass zippers and utility pocket for ink vials',
  'Clear protective nitrile gloves with textured grip pads on fingertips',
  'Distressed black leather combat boots with heavy chrome buckles'
], [
  'Precision electromagnetic cyber-tattoo rotary machine with pneumatic needle drive',
  'Assorted glass vials of conductive optical-ink and luminescent nano-pigments',
  'Digital design tablet loaded with hundreds of animated holographic tattoo stencils',
  'Antiseptic bio-wash spray bottle and soothing regenerative aloe vera skin gel',
  'UV curing lamp wand for setting sub-dermal glowing pigment layers'
]);

addRole('Cyberpunk', 'Black-Market Shard Dealer', [
  'Oversized dark trench coat lined with dozens of velvet interior pockets holding data chips',
  'High-collar techwear windbreaker with concealed zip pockets along inner sleeves',
  'Dark baggy cargo pants with hidden ankle compartments for illicit software',
  'Discreet charcoal beanie pulled low over forehead to obscure facial scans',
  'Low-profile running shoes for fast getaways through crowded neon markets'
], [
  'Velvet-lined display case containing rare military software chips and cracked games',
  'Handheld data shard validator device for proving authentic cracked software code',
  'Signal-blocking Faraday pouch holding high-value stolen corporate blueprints',
  'Encrypted burner comm-device for arranging anonymous dead-drop deliveries',
  'Pocket stun taser with high-voltage discharge for personal defense'
]);

addRole('Cyberpunk', 'Corporate Bodyguard', [
  'Tailored black cut-resistant executive suit with concealed Level-IIIA ballistic vest',
  'Crisp white dress shirt with magnetic collar stays and clip-on safety necktie',
  'Tailored dress trousers with reinforced waistband for concealed holster draw',
  'Dark sunglasses with integrated biometric facial-recognition HUD overlay',
  'High-gloss black leather dress shoes with steel toe caps and shank support'
], [
  'Acoustic coiled earpiece connecting directly to executive protection detail',
  'Subcompact 9mm smart-pistol with biometric palm-recognition grip in shoulder holster',
  'Deployable carbon-composite ballistic briefcase that unfolds into a full-height shield',
  'High-intensity strobe tactical flashlight with integrated 50,000-volt stun contact bezel',
  'Gold-embossed corporate VIP security pass card on a retractable lanyard'
]);

addRole('Cyberpunk', 'Slum Scavenger', [
  'Patchwork weather-beaten jacket cobbled together from discarded tarps and techwear scraps',
  'Layered ragged thermal shirts with frayed cuffs and grease-stained collars',
  'Heavy salvaged cargo trousers with reinforced knees held up by electrical wire',
  'Makeshift filter respirator mask crafted from a soda can and carbon filter pads',
  'Scuffed oversized combat boots found in industrial scrap heaps'
], [
  'Handheld scrap-metal detector and electronic component signal sniffer',
  'Heavy wire-stripping multi-tool and rusty diagonal cutting pliers',
  'Heavy canvas sack filled with salvaged processor chips, copper coils, and battery cells',
  'Makeshift stun prod made from a car battery capacitor and steel pipe',
  'Dent-marked aluminum water canteen with makeshift filter charcoal insert'
]);

console.log('Cyberpunk loaded.');

// Export checkpoint
fs.writeFileSync('./scripts/mapP6.json', JSON.stringify(map, null, 2));
