import fs from 'fs';
import './buildPart12.mjs';

const p12 = JSON.parse(fs.readFileSync('./scripts/mapP12.json', 'utf8'));
const map = { ...p12 };

function addRole(g, r, o, p) {
  if (!map[g]) map[g] = {};
  map[g][r] = { outfits: o, props: p };
}

// ==========================================
// 15. WAR (20 Roles)
// ==========================================
addRole('War', 'WWII Infantry Sergeant', [
  'Olive drab M1943 herringbone twill field jacket with 3rd Infantry Division patch',
  'M1 steel helmet with textured cork anti-glare finish and cotton netting band',
  'Wool service trousers tucked into canvas gaiters and rough-out brown leather service shoes',
  'M1928 canvas haversack pack and canteen pouch strapped across shoulders',
  'Three-stripe sergeant rank chevrons hand-sewn on both upper sleeves'
], [
  'M1 Garand .30-06 semi-automatic rifle with web sling and en-bloc clip pouch',
  'M1905 bayonet in a green fiberglass scabbard mounted on belt',
  'M1911A1 .45 ACP pistol in a brown leather flap holster on the right hip',
  'Olive drab metal canteen in a felt-lined canvas pouch with cup',
  'Stamped military steel dog tags on a ball chain around neck'
]);

addRole('War', 'Frontline Combat Medic', [
  'Olive drab field jacket with large white squares and painted red medical crosses on sleeves',
  'M1 steel helmet painted with bold red crosses on white circle discs on all four sides',
  'Dual canvas medical aid pouches worn suspended across chest and hips from suspenders',
  'Wool trousers reinforced at knees with canvas patches from treating fallen troops in mud',
  'Brown leather combat boots with heavy rubber soles and speed-lacing hooks'
], [
  'Unit 1 canvas medical jump-kit packed with morphine syrettes, sulfa powder, and bandages',
  'Carlisle model first-aid dressing pouches on belt ready for immediate wound packing',
  'Stainless steel surgical trauma shears and curved Kelly hemostatic artery forceps',
  'Canvas stretcher folding poles and litter straps for carrying wounded off fire lines',
  'Red cross arm brassard pinned securely to left sleeve with safety pins'
]);

addRole('War', 'Sniper Scout', [
  'Multi-layered burlap and jute ghillie cape blending with dead grass, mud, and pine needles',
  'Olive drab combat smock with padded elbows and non-slip rubber shoulder patch',
  'Camouflage face veil netting draped over helmet and shoulders to break human silhouette',
  'Reinforced field trousers with waterproof knee padding for twenty-hour crawl stalks',
  'Soft-soled stalking boots wrapped in burlap strips to eliminate sound and tracks'
], [
  'Springfield M1903A4 sniper rifle equipped with a 2.5x M73B1 telescopic sight',
  'Canvas cheek rest pad laced to the rifle buttstock for consistent sight alignment',
  'Handheld spotter monocular telescope with range-estimating mil-dot reticle',
  'Sniper data logbook with handwritten wind drift tables, bullet drops, and elevation charts',
  'Camo paint stick in olive green and loam brown for breaking facial symmetry'
]);

addRole('War', 'Panzer Tank Commander', [
  'Double-breasted black wool Panzer wrapper jacket with pink branch piping on collar',
  'Black wool officer field cap (Schiffchen) with cockade and silver bullion eagle',
  'High-collared gray officer shirt with dark necktie tucked into jacket',
  'Black wool trousers tailored to fit comfortably inside the cramped tank turret',
  'Polished black leather tank officer ankle boots with elastic side gussets'
], [
  'Throat microphone and rubber-cushioned intercom headphones with tank radio plug',
  'High-magnification 7x50 armored binoculars on a leather neck strap',
  'Walther P38 9mm pistol in a hard-shell molded black leather holster',
  'Armor battle grid map of the Eastern Front marked with grease pencil attack arrows',
  'Silver Tank Battle Badge (Panzerkampfabzeichen) pinned proudly over left breast'
]);

addRole('War', 'Airborne Paratrooper', [
  'Reinforced M42 paratrooper jump jacket with slanted bellows pockets and waist belt',
  'M1C paratrooper helmet with leather chin cup and foam interior brow liner',
  'M42 jump trousers with cavernous thigh cargo pockets tied down with canvas leg straps',
  'Iconic tall brown leather jump boots (Corcorans) shined to a spit-shine polish',
  'Canvas main parachute harness with quick-release chest chest box and reserve tray'
], [
  'M1A1 paratrooper carbine with folding wire stock in a padded canvas jump scabbard',
  'M2 jump knife with orange plastic grip housed in a zippered knife pocket on jacket collar',
  'Cricket signaling clicker ("one click, two clicks") for night drop recognition',
  'Leg jump bag tied to the ankle holding demolition charges, landmines, and extra ammo',
  'Silk escape and evasion map of Western Europe sewn inside jump jacket lining'
]);

addRole('War', 'Trench Warfare Doughboy', [
  'Heavy olive drab wool tunic with standing collar and bronze US collar discs',
  'British-pattern Brodie steel helmet ("doughboy helmet") with textured khaki paint',
  'Wool service breeches worn with spiral woolen puttees wrapped neatly from ankle to knee',
  'Heavy hobnailed leather trench boots treated with dubbin oil against trench foot',
  'Heavy woolen winter overcoat reaching past the knees with wooden buttons'
], [
  'M1917 Enfield .30-06 bolt-action rifle with sixteen-inch sword bayonet attached',
  'M1918 trench knife with cast-brass knuckle duster handle and triangular spike blade',
  'French-made Chauchat light machine gun canvas magazine carrier pouches on chest',
  'Small box respirator gas mask in a canvas chest-pack ready for mustard gas alarm',
  'Solid brass trench whistle on a lanyard for blowing the signal to go "over the top"'
]);

addRole('War', 'Field Artillery Gunner', [
  'Heavy canvas gunner work smock with grease and cordite powder stains',
  'Steel helmet with ear protection flap cutouts for dampening concussive cannon blast waves',
  'Reinforced work trousers with double canvas knees and tool loops',
  'Heavy split-leather work gloves protecting hands from red-hot ejected brass shell casings',
  'Stout leather artillery boots with thick rubber soles to absorb ground vibration'
], [
  'Brass artillery quadrant level instrument for calculating precise gun barrel elevation',
  'Heavy steel shell-rammer staff with copper head for seating artillery rounds in the breech',
  'Lanyard cord with wooden T-handle used for pulling the cannon firing trigger from a distance',
  'Artillery firing table booklet containing azimuth, propellant charge, and range calculations',
  'Heavy brass shell casing measuring gauge and primer pocket cleanout tool'
]);

addRole('War', 'Combat Engineer Sapper', [
  'Olive drab herringbone utility uniform with reinforced cargo pockets for tools and fuses',
  'M1 steel helmet with painted white engineer castle insignia on front',
  'Heavy canvas load-bearing vest equipped with satchel charge loops and wire cutter sheath',
  'Reinforced field trousers with heavy leather knee patches for crawling on minefields',
  'Steel-toed combat boots designed for heavy bridge construction and demolition work'
], [
  'M1A1 Bangalore torpedo explosive tube section for blowing pathways through barbed wire',
  'Non-magnetic brass mine-probing rod with calibrated depth lines for locating landmines',
  'Heavy-duty insulated wire cutters with high-leverage handles for cutting security fences',
  'Canvas satchel charge filled with twenty pounds of composition-C high explosives',
  'Blasting machine detonator with T-handle plunger and spool of two-conductor firing wire'
]);

addRole('War', 'Radio Communications Officer', [
  'Standard field combat uniform with signal corps orange-and-white shoulder tab',
  'Steel helmet with communication headset integrated beneath the suspension web',
  'Canvas equipment harness rigged to support the heavy backpack field radio transceiver',
  'Reinforced trousers with waterproof notebook pocket on the right thigh',
  'Comfortable leather combat boots built for long marching with heavy radio weight'
], [
  'SCR-300 backpack FM radio transceiver ("walkie-talkie") with flexible whip antenna',
  'Handheld radio handset with push-to-talk button on a coiled rubber cord',
  'Signal operating instructions (SOI) codebook with daily authentication tables',
  'Hand-cranked generator for recharging field radio nickel-cadmium batteries',
  'Spool of telephone wire and field line-tapping telephone handset with alligator clips'
]);

addRole('War', 'Prisoner of War Officer', [
  'Faded and patched officer service uniform with removed rank insignia and tarnished buttons',
  'Threadbare wool sweater with hand-darned elbows worn beneath jacket for warmth',
  'Worn wool trousers with prison camp registration number stenciled on the right leg',
  'Scuffed service shoes with thin worn-through soles stuffed with cardboard',
  'Knit wool watch cap made from unravelled Red Cross relief blanket yarn'
], [
  'Handmade compass concealed inside an empty tin of shoe polish for escape attempts',
  'Forged German identity papers drawn by hand with soot ink and stolen stamps',
  'Handmade wire picks and brass key blanks filed down to fit prison gate padlocks',
  'Tin can converted into a makeshift tunnel-digging scoop with wire handle',
  'Red Cross parcel carton filled with hoarded chocolate bars and tobacco for bribing guards'
]);

addRole('War', 'Guerrilla Resistance Fighter', [
  'Civilian charcoal wool flat cap and mismatched tweed jacket with concealed inner pockets',
  'French tricolor or national resistance armband (FFI) pinned to the left sleeve',
  'Faded corduroy trousers tucked into scuffed civilian work boots',
  'Thick woolen scarf wrapped around neck to conceal face during sabotage missions',
  'Heavy wool overcoat with deep pockets for carrying concealed submachine guns'
], [
  'British-supplied 9mm Sten submachine gun with skeleton wire stock and side magazine',
  'Gammon anti-tank grenade with plastic explosive inside an elasticized cloth bag',
  'Underground newspaper printing sheets reporting Allied advance news to citizens',
  'Miniature fountain-pen spy camera for photographing railway supply manifests',
  'Small glass vial of potassium cyanide suicide pill carried for capture scenarios'
]);

addRole('War', 'Military Police Officer', [
  'Immaculate olive drab service uniform with crisp white lanyard cord and MP brassard',
  'White-painted M1 steel helmet with bold black "MP" letters across the front',
  'High-gloss white leather Sam Browne duty belt with cross-strap and magazine pouch',
  'Pressed wool trousers with sharp razor creases over mirror-shined jump boots',
  'White canvas leggings (spats) buckled tightly around lower legs'
], [
  'Solid hardwood police baton with turned grip and leather wrist retention thong',
  'Colt M1911A1 .45 ACP pistol in a white leather military police holster',
  'Pair of chrome-plated military handcuffs with stamped property markings',
  'Traffic-control white signal baton and red-lens inspection flashlight',
  'Traffic citation book and clipboard with military curfew patrol log sheets'
]);

addRole('War', 'Naval Battleship Gunner', [
  'Dark blue chambray sailor work shirt with open collar and stencil name on chest',
  'Heavy blue denim bell-bottom dungarees designed to be quickly kicked off in water',
  'White canvas Dixie cup sailor cover or talker helmet over sound-powered phones',
  'Kapok-filled high-visibility life vest with emergency whistle and strobe light attached',
  'Black leather work shoes with oil-resistant non-slip deck soles'
], [
  'Sound-powered telephone headset and chest breastplate microphone for fire control lines',
  'Heavy brass artillery fuse-setting wrench for configuring anti-aircraft flak rounds',
  'Heavy leather flash-proof hood and gloves protecting against gun-muzzle backfires',
  'Anti-aircraft gun sight optical reticle for tracking incoming torpedo bombers',
  'Heavy stainless steel naval deck knife with marlinspike in a leather sheath'
]);

addRole('War', 'Dogfight Ace Fighter', [
  'B-3 sheepskin leather flight jacket lined with thick natural shearling wool',
  'A-4 sage green summer flight suit with zipped pockets and squadron leather patch',
  'Type A-11 leather flying helmet fitted with built-in earphones and oxygen mask snaps',
  'B-8 aviator goggles with polarized anti-fog lenses for scanning bright cloud horizons',
  'High shearling-lined flying boots with ankle cinch straps and rubber soles'
], [
  'A-14 oxygen mask with built-in microphone and rubber breathing hose connector',
  'Pilot seat-pack parachute with quick-release chest buckle harness assembly',
  'Navigation kneeboard with aerial dogfight coordinate cards and fuel consumption curves',
  'Victory tally sheet recording five confirmed enemy aircraft shoot-downs in dogfights',
  'Classic gold-frame teardrop aviator sunglasses with green tinted glass lenses'
]);

addRole('War', 'Combat Diver Frogman', [
  'Heavy black vulcanized rubber Pirelli diving wetsuit with back zipper and rubber hood',
  'Custom-molded full-face diving mask with purge valve and wide glass viewport',
  'Heavy lead diving weight belt with stainless steel quick-release lever buckle',
  'Large rubber frogman swim fins with stiff propulsion blades for long ocean swims',
  'Wrist-mounted underwater compass and luminescent depth gauge'
], [
  'Underwater closed-circuit oxygen rebreather system that produces zero surface bubbles',
  'Magnetic limpet mine with clockwork delay timer for attaching to enemy warship hulls',
  'Heavy non-magnetic titanium combat dive knife in a hard plastic leg sheath',
  'Underwater speargun weapon powered by heavy rubber surgical tubing bands',
  'Waterproof plasticized map of enemy harbor boom defenses and anti-submarine nets'
]);

addRole('War', 'Heavy Machine Gunner', [
  'Olive drab herringbone twill uniform with padded right shoulder to cushion heavy weapon tripods',
  'M1 steel helmet with cork-textured finish and camouflage foliage bands',
  'Reinforced field trousers with heavy leather knee patches for kneeling in foxholes',
  'Heavy asbestos and leather barrel-changing mitt for handling glowing machine gun barrels',
  'High-laced combat boots with heavy rubber tread for digging into trench mud'
], [
  'Browning M1919A4 .30 caliber air-cooled machine gun with tripod and pintle mount',
  'Steel ammunition can holding 250 rounds of linked .30-06 ball and tracer ammunition',
  'Spare barrel carrying case made of heavy olive drab canvas with shoulder strap',
  'Cleaning rod kit with brass bore brushes and can of military gun bore solvent',
  'Entrenching shovel for rapidly digging a protective machine gun fighting pit'
]);

addRole('War', 'Forward Air Controller', [
  'Tiger-stripe camouflage combat jungle jacket with subdued tactical name tapes',
  'Lightweight tropical boonie hat with insect netting and camouflage loops',
  'Ripstop combat cargo pants with reinforced seat and map pockets on thighs',
  'Tactical load-bearing vest equipped with smoke grenade loops and radio pouches',
  'Jungle combat boots with canvas panels and drain holes for river crossings'
], [
  'PRC-77 tactical VHF radio with long whip antenna for calling in close air support',
  'High-powered laser target designator for guiding laser-guided smart bombs to targets',
  'Canisters of colored smoke grenades (violet, red, green) for marking friendly positions',
  'Topographic air-support map overlaid with target grids and artillery safe zones',
  'Handheld signal mirror with aiming hole for signaling overhead fighter-bomber pilots'
]);

addRole('War', 'Supply Logistics Officer', [
  'Clean pressed service uniform with quartermaster branch insignia pinned to collar',
  'Khaki officer garrison cap with officer gold-and-black piping along curtain',
  'Pressed wool trousers with neat knife-edge creases over mirror-shined dress shoes',
  'Tailored officer trench coat in deep taupe with brass eagle buttons',
  'Leather clipboard holder with spring-loaded brass clip and pencil loop'
], [
  'Master supply manifest ledger detailing ammunition, fuel, and ration tonnages',
  'Mechanical adding machine for calculating divisional caloric and fuel requirements',
  'Set of rubber inspection stamps: "APPROVED", "REQUISITIONED", and "PRIORITY 1"',
  'Keys to the forward ammunition supply depot and fuel tanker truck fleet',
  'Fine fountain pen with permanent blue-black ink for signing supply requisitions'
]);

addRole('War', 'Military Chaplain', [
  'Standard field combat uniform with silver Latin Cross insignia pinned to shirt collar',
  'M1 steel helmet with a painted white cross on the front face instead of rank marks',
  'Heavy wool prayer stole in purple and white worn around neck during field services',
  'Durable field trousers with patched knees from offering last rites in foxholes',
  'Stout leather service shoes with water-resistant dubbin wax coating'
], [
  'Portable folding wooden field altar kit with brass crucifix and candle holders',
  'Pocket New Testament Bible with gold-embossed steel front cover shielding from bullets',
  'Small silver vial containing consecrated holy anointing oil for extreme unction rites',
  'Package of communion wafers and a small silver chalice in a velvet drawstring pouch',
  'Soft linen handkerchief for wiping the brow of wounded and dying soldiers'
]);

addRole('War', 'Decorated Five-Star General', [
  'Impeccable custom-tailored dark olive four-pocket service coat with gold bullion buttons',
  'Five silver stars pinned in a circle on each shoulder epaulet representing highest rank',
  'Multiple rows of campaign service ribbons, medals, and foreign honors across left breast',
  'Flared officer riding breeches worn with mirror-polished custom leather cavalry boots',
  'Heavy officers trench coat in forest green with beaver fur collar'
], [
  'Custom nickel-plated Colt Single Action Army revolver with carved ivory steer-head grips',
  'Carved mahogany field baton topped with a solid gold eagle emblem',
  'Master theater war strategy map of the entire continent with operational divisions',
  'Solid gold cigarette case engraved with battle honors and signatures of Allied leaders',
  'Personal letter of direct orders signed by the Commander-in-Chief President'
]);

console.log('War loaded.');

// Export checkpoint
fs.writeFileSync('./scripts/mapP13.json', JSON.stringify(map, null, 2));
