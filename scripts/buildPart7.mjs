import fs from 'fs';
import './buildPart6.mjs';

const p6 = JSON.parse(fs.readFileSync('./scripts/mapP6.json', 'utf8'));
const map = { ...p6 };

function addRole(g, r, o, p) {
  if (!map[g]) map[g] = {};
  map[g][r] = { outfits: o, props: p };
}

// ==========================================
// 8. STEAMPUNK (20 Roles)
// ==========================================
addRole('Steampunk', 'Airship Captain', [
  'Heavy double-breasted navy blue bridge coat with polished brass gear-stamped buttons',
  'Gold-braided naval officer peaked cap with brass compass insignia on front',
  'Tailored officer trousers tucked into knee-high polished oxblood leather riding boots',
  'Embossed leather sky-harness with brass buckles and carabiner tether clips',
  'Ruffled silk cravat pinned with a miniature functioning clockwork gear brooch'
], [
  'Brass-barreled three-draw collapsible spyglass with distance calculation reticle',
  'Gimballed brass aerial compass and altimeter in a fitted mahogany deck case',
  'Twin-barrel brass flintlock pistol converted to fire compressed steam-propelled pellets',
  'Leather-bound airship flight logbook filled with barometric pressure readings and maps',
  'Heavy brass speaking trumpet (megaphone) for bellowing orders through storm squalls'
]);

addRole('Steampunk', 'Clockwork Engineer', [
  'Heavy split-cowhide workshop apron fitted with leather loops holding miniature gears and files',
  'Pinstriped flannel work trousers with reinforced knees and oil-stained hems',
  'Brass-framed multi-lens magnifying goggles with swappable colored polarizing filters',
  'Linen work shirt with rolled-up sleeves revealing forearm burns from steam valves',
  'Stout leather work boots with thick wooden soles to insulate against hot workshop floors'
], [
  'Brass clockwork winding key with interchangeable square and hexagonal drive heads',
  'Precision spring-loaded brass calipers and micrometer measurement tools in velvet case',
  'Miniature steam-powered soldering iron connected to a small kerosene burner',
  'Heavy iron wrench with an adjustable geared jaw for tightening steam pipe couplings',
  'Small tin of clockwork lubrication oil scented with refined whale oil and lavender'
]);

addRole('Steampunk', 'Gentleman Explorer', [
  'Pressed khaki drill safari jacket with four pleated bellows pockets and belt',
  'Pith sun helmet crafted from compressed cork wrapped with a silk puggaree band',
  'Tailored wool riding breeches with reinforced suede inner-thigh friction patches',
  'Stout leather lace-up expedition boots with brass speed hooks and gaiters',
  'Fine linen ascot tie tucked neatly into a buttoned collar shirt'
], [
  'Heavy double-barrel .577 Nitro Express hunting rifle with engraved elephant motif',
  'Brass-cased pocket aneroid barometer and compass on a heavy watch chain',
  'Leather-bound field journal filled with detailed botanical sketches and insect pressings',
  'Folding camp stool crafted from polished mahogany and heavy canvas',
  'Fine silver hip flask engraved with the Royal Geographical Society crest'
]);

addRole('Steampunk', 'Clockwork Automaton', [
  'Polished brass and riveted copper chest plate with exposed whirring gear train in abdomen',
  'Articulated steel and bronze limb armature with hydraulic piston-driven joints',
  'Porcelain enamelled face mask with delicate painted lips and glowing glass oculars',
  'Formal Victorian butler tailcoat custom tailored to fit over robotic dorsal steam vents',
  'Striped formal trousers tailored with side slits to accommodate mechanical hip joints'
], [
  'Internal miniature coal-fired boiler humming with pressurized steam pressure',
  'Spring-loaded winding arbor socket located between shoulder blades',
  'Extendable brass finger tools including scissors, key, and precision screwdriver',
  'Pewter oil can with long gooseneck spout for self-lubricating joint bearings',
  'Mechanical music cylinder in chest playing a delicate tinkling waltz melody'
]);

addRole('Steampunk', 'Sky Pirate Raider', [
  'Tattered leather longcoat adorned with brass buckle straps and mismatched epaulets',
  'Striped cotton deckhand shirt unbuttoned to chest with a rough linen sash belt',
  'Wide leather baldric worn diagonally across chest holding multiple pistol holsters',
  'Distressed leather breeches tucked into high buckled pirate boots with wide folded cuffs',
  'Battered leather tricorn hat decorated with gear-wheel pins and crow feathers'
], [
  'Brass four-barrel pepperbox pistol with rotating cylinder and engraved grip',
  'Curved steel cutlass with a heavy brass basket hilt shaped like a spinning turbine',
  'Pneumatic grappling hook launcher powered by a pressurized CO2 gas canister',
  'Heavy leather boarding harness with spring-loaded brass carabiner snaps',
  'Brass-framed aviator goggles with tinted smoked lenses for high-altitude sun glare'
]);

addRole('Steampunk', 'Victorian Detective', [
  'Classic houndstooth tweed Inverness cape coat with detachable shoulder storm flap',
  'Matching tweed deerstalker cap with ear flaps tied up with grosgrain ribbon',
  'Fine tailored charcoal wool waistcoat with small horn buttons and watch pocket',
  'Pressed dark wool trousers with neat turn-ups over polished leather balmoral boots',
  'Crisp white wing-collar shirt with a black silk four-in-hand necktie'
], [
  'Heavy brass magnifying glass with 4-inch precision ground glass lens',
  'Curved briarwood tobacco pipe with carved horn stem emitting fragrant cherry smoke',
  'Leather-bound forensic notebook filled with suspect timelines, footprints, and deductions',
  'Snub-nosed Webley .455 British service revolver in a tailored pocket holster',
  'Velvet-lined field kit containing fingerprint dusting powders and tweezers'
]);

addRole('Steampunk', 'Steam-Gatling Gunner', [
  'Reinforced heavy-duty iron-plated blast apron with heavy brass rivet reinforcements',
  'Heavy asbestos and leather gauntlets extending all the way up to the elbows',
  'Protective iron face mask with narrow horizontal vision slits and breathing grill',
  'Heavy-duty canvas boiler suit reinforced with leather knee and elbow patches',
  'Steel-toed heavy combat boots with thick lead soles for stability under recoil'
], [
  'Hand-cranked six-barrel rotating steam-gatling cannon mounted on a swivel harness',
  'Pressurized backpack steam boiler connected to the weapon by reinforced copper hoses',
  'Continuous link ammunition belt fed from a hopper box containing 500 brass cartridges',
  'Heavy brass steam pressure gauge mounted on weapon receiver with red danger needle',
  'Iron spanner wrench for clearing weapon chamber jams during continuous firing'
]);

addRole('Steampunk', 'Aether Alchemist', [
  'Deep purple velvet scholar frock coat embroidered with glowing alchemical transmutation symbols',
  'Heavy leather bandolier holding ten glass phials of glowing luminescent aether reagents',
  'Brass-framed spectacles with triple flip-down polarizing colored lenses',
  'Stained leather chemist gloves resistant to corrosive acids and aetheric burns',
  'Tailored dark trousers tucked into high buttoned leather gaiters'
], [
  'Bubbling glass Leyden jar containing charged blue electrical aether fluid',
  'Portable brass alchemical alembic distillation apparatus with copper cooling coil',
  'Leather-bound grimoire of thermodynamic element transmutations and vapor formulas',
  'Pair of brass crucible tongs with insulated wooden grip handles',
  'Small spirit burner with adjustable wick for heating chemical reagents'
]);

addRole('Steampunk', 'Locomotive Machinist', [
  'Heavy blue-and-white hickory-striped denim engineer overalls with brass buckle fasteners',
  'Matching striped rail engineer cap with stiff rounded visor',
  'Heavy red cotton bandanna knotted around neck to wipe sweat and coal dust',
  'Heavy cowhide engineer gloves blackened with grease and soot',
  'Stout iron-toed work boots with thick oil-resistant wooden soles'
], [
  'Heavy long-spouted brass locomotive oiler can with thumb-pump lever',
  'Massive 24-inch cast-iron locomotive monkey wrench with geared adjustment',
  'Heavy iron coal shovel with polished ash-wood D-handle grip',
  'Engineers pocket watch with bold locomotive dial numbers and heavy silver chain',
  'Brass steam pressure release valve key on a stout leather thong'
]);

addRole('Steampunk', 'Deep-Sea Diver', [
  'Heavy vulcanized rubberized canvas diving suit with reinforced seams and brass collar ring',
  'Massive spherical copper and brass diving helmet with three circular glass viewports',
  'Heavy lead-weighted chest and back ballast plates suspended on leather harness straps',
  'Massive lead-soled brass-toed diving boots weighing thirty pounds each',
  'Reinforced rubber umbilical hose providing continuous air from surface steam pumps'
], [
  'Heavy brass diving knife with double-edged spear-point blade in a threaded brass sheath',
  'Submersible battery-powered brass search lantern with heavy bullseye glass lens',
  'Handheld underwater pneumatic speargun powered by compressed air canister',
  'Brass diver slate board with lead pencil on chain for underwater communication',
  'Emergency air reserve tank mounted on back with dual brass pressure gauges'
]);

addRole('Steampunk', 'Gilded Aristocrat', [
  'Bespoke three-piece silk velvet tailcoat in royal burgundy with gold embroidery along lapels',
  'High-collared silk shirt with starched lace jabot pinned with a sapphire stickpin',
  'Cloth-of-gold waistcoat featuring custom miniature working clockwork movement under glass',
  'Tailored black wool dress trousers with gold piping along the outer side seams',
  'Mirror-shined patent leather dress pumps with diamond-cut brass buckles'
], [
  'Gold-plated walking cane with an integrated miniature steam-whistle handle',
  'Solid 24-karat gold mechanical pocket watch with moon-phase and tourbillon movement',
  'Handheld brass opera glasses with carved mother-of-pearl focusing barrels',
  'Heavy gold sovereign case spring-loaded with freshly minted gold coins',
  'Fine silver snuff box engraved with ancestral coat of arms and filled with aromatic tobacco'
]);

addRole('Steampunk', 'Chimney Sweep', [
  'Soot-caked ragged wool waistcoat worn over a patched collarless gray work shirt',
  'Frayed corduroy work trousers tied at the knees with string to keep soot from shins',
  'Battered flat cap caked with black soot dust and pulled down over smudged face',
  'Worn leather work boots with cracked uppers and exposed stitching',
  'Ragged wool muffler wrapped around neck to protect against drafty flues'
], [
  'Sectional jointed bamboo sweeping rods with round stiff wire bristle brush head',
  'Heavy iron scrapers for chipping away hardened creosote from chimney walls',
  'Coarse burlap sack filled with gathered chimney soot for selling to fertilizer mills',
  'Small tin lantern with candle stub for illuminating pitch-black chimney shafts',
  'Brass sweep whistle for calling up to partners waiting on the rooftop'
]);

addRole('Steampunk', 'Aeronaut Balloonist', [
  'Thermal-lined sheepskin aviator flight jacket with wide fleece collar and brass buckles',
  'Padded canvas high-altitude flight trousers with fleece-lined interior pockets',
  'Fitted leather flight helmet with ear flaps and integrated acoustic communication tube',
  'Brass aviator goggles with polarized amber lenses to cut through high-altitude clouds',
  'High shearling-lined flying boots with thick rubber traction soles'
], [
  'Precision recording barograph instrument in a brass case with rotating paper drum',
  'Brass gas burner control valve handle for regulating hydrogen balloon ascent',
  'Sandbag ballast drop hook and quick-release hemp cord pull toggle',
  'Silk pilot parachute packed in a compact backpack canvas harness',
  'Detailed navigational sky-chart detailing prevailing upper-atmosphere wind jet streams'
]);

addRole('Steampunk', 'Royal Society Scholar', [
  'Dark olive wool academic frock coat with satin lapels and velvet trim',
  'Double-breasted brown tweed waistcoat with brass buttons etched with planetary orbits',
  'High-collared starched white shirt with silk ascot tie held by a gold gear pin',
  'Pressed charcoal wool trousers with neat creases over polished leather oxford shoes',
  'Tortoiseshell reading spectacles perched on nose with a delicate gold neck chain'
], [
  'Brass mechanical slide-rule calculator with sliding vernier scales',
  'Hardbound leather research ledger filled with handwritten differential calculus theorems',
  'Miniature brass armillary sphere displaying planetary celestial mechanics',
  'Folding brass pocket sundial with magnetic compass in a fitted mahogany case',
  'Fountain pen with solid 14k gold nib and bottle of permanent sepia ink'
]);

addRole('Steampunk', 'Guild Blacksmith', [
  'Heavy split-bison leather blacksmith apron studded with heavy brass rivets',
  'Coarse linen work tunic with rolled-up sleeves exposing muscled soot-stained forearms',
  'Heavy duck-canvas work trousers reinforced with leather thigh patches',
  'Thick heat-resistant elk-hide smelting gloves with extended protective cuffs',
  'Steel-toed heavy foundry boots with wooden soles to insulate from hot slag'
], [
  'Ten-pound cross-peen forging sledgehammer with smooth oil-rubbed hickory handle',
  'Pair of long curved iron wolf-jaw tongs holding a red-hot mechanical gear blank',
  'Set of hardened steel cold chisels, center punches, and gear-cutting broaches',
  'Brass oiling flask of herbal quench fluid for tempering gear teeth',
  'Heavy cast-iron anvil with polished horn and pristine flat striking face'
]);

addRole('Steampunk', 'Clocktower Keeper', [
  'Heavy wool work smock over a durable gray flannel button-down work shirt',
  'Sturdy dark moleskin trousers with reinforced double knees for climbing gears',
  'Brass-buckled leather utility belt with loops for various winding cranks and oil cans',
  'Knitted wool watchman cap pulled snug against high clocktower wind drafts',
  'Heavy leather climbing boots with deep lugged rubber tread for bell tower stairs'
], [
  'Massive three-foot steel clockwork winding crank with wooden revolving handle',
  'Large brass long-necked oiling can for lubricating fifteen-foot pendulum escapements',
  'Heavy brass master clock key ring with keys to all city municipal bell towers',
  'Portable brass bullseye lantern with adjustable shutter for inspecting dark gear trains',
  'Detailed astronomical timing ledger recording Greenwich Mean Time synchronizations'
]);

addRole('Steampunk', 'Steam Automaton Maid', [
  'Starched white lace apron over a high-collared black Victorian parlour maid dress',
  'Polished brass and porcelain mechanical body armature visible at neck and wrists',
  'Ornate white lace maid cap covering polished copper cranial access hatch',
  'Black pleated skirt with side slits for articulated brass knee joint movement',
  'Polished black kidskin button-up ankle boots with quiet rubber-tipped heels'
], [
  'Polished silver tea service tray with steaming bone china teapot and teacups',
  'Feather duster with a carved mahogany handle and ostrich plume head',
  'Internal miniature steam kettle whistling gently through a concealed throat valve',
  'Set of polished brass skeleton keys to the manor private drawing rooms',
  'Silver calling-card tray for presenting visitor announcements to the lord of the manor'
]);

addRole('Steampunk', 'Brass Inventor', [
  'Eccentric velvet frock coat with mismatched pockets holding gears, springs, and coils',
  'Pinstriped work waistcoat bristling with slide rules and miniature screwdrivers in pockets',
  'Adjustable brass spectacle frame fitted with four swappable rotating magnifying loupes',
  'Linen work shirt with ink and acid stains across chest and collar',
  'Comfortable leather work slippers suitable for late-night laboratory tinkering'
], [
  'Miniature prototype clockwork automaton bird that chirps and flaps mechanical wings',
  'Handheld steam-powered galvanic battery pack with glowing vacuum tube displays',
  'Drafting roll of blueprints on blue vellum showing intricate patent schematics',
  'Brass drafting compass and parallel ruler in a fitted rosewood presentation case',
  'Solid copper winding key for priming experimental clockwork mechanisms'
]);

addRole('Steampunk', 'Tesla Coil Electrician', [
  'Heavy rubberized dielectric insulating suit with high-voltage warning labels',
  'Thick vulcanized rubber gloves tested to withstand 50,000 volts of alternating current',
  'Protective brass mesh Faraday cage hood shielding head from electric arc discharge',
  'Heavy canvas work overalls with rubber-lined tool pockets and grounding straps',
  'Heavy rubber work boots with three-inch insulating soles and copper grounding chains'
], [
  'Handheld lightning discharge wand capable of directing high-frequency electrical arcs',
  'Backpack galvanic accumulator battery with glowing glass vacuum rectifier tubes',
  'Brass-cased electrostatic voltmeter with needle indicating kilovolt potential',
  'Insulated grounding rod with heavy braided copper cable and earth spike',
  'Set of neon test bulbs that glow brightly in the presence of strong electromagnetic fields'
]);

addRole('Steampunk', 'Submersible Captain', [
  'Heavy double-breasted navy wool peacoat with anchor-and-turbine brass buttons',
  'High-collared waterproof knit wool turtleneck sweater in dark charcoal gray',
  'Stout waterproof canvas deck trousers tucked into rubber sea boots',
  'Naval officer peaked cap with brass submarine silhouette badge on band',
  'Gimballed brass depth gauge worn as an oversized wrist instrument'
], [
  'Collapsible brass nautical periscope with dual illuminated viewing reticles',
  'Detailed oceanographic bathymetric contour chart of undersea trenches and volcanic vents',
  'Brass-cased pneumatic harpoon rifle powered by pressurized steam cartridges',
  'Submersible emergency breathing apparatus with brass oxygen canister and rubber mouthpiece',
  'Heavy brass wheel key for manually opening and sealing high-pressure submarine hatchways'
]);

console.log('Steampunk loaded.');

// Export checkpoint
fs.writeFileSync('./scripts/mapP7.json', JSON.stringify(map, null, 2));
