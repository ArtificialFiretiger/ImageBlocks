import fs from 'fs';
import './buildPart8.mjs';

const p8 = JSON.parse(fs.readFileSync('./scripts/mapP8.json', 'utf8'));
const map = { ...p8 };

function addRole(g, r, o, p) {
  if (!map[g]) map[g] = {};
  map[g][r] = { outfits: o, props: p };
}

// ==========================================
// 11. ADVENTURE (20 Roles)
// ==========================================
addRole('Adventure', 'Archeologist Explorer', [
  'Washed khaki expedition safari jacket with four pleated button-flap pockets',
  'Sun-bleached linen field shirt with rolled-up sleeves and buttoned shoulder epaulets',
  'Distressed dark brown leather bomber jacket with brass zippers and flight collar',
  'Rugged khaki twill field trousers with reinforced knees and leather belt',
  'Wide-brimmed brown fur-felt fedora hat with a grooved teardrop crown'
], [
  'Twelve-foot braided kangaroo leather bullwhip with brass-weighted handle',
  'Ancient golden fertility idol artifact wrapped in soft velvet cloth',
  'Leather-bound field diary packed with hand-drawn hieroglyphic sketches and maps',
  'Smith & Wesson .45 caliber revolver in a custom molded leather flap holster',
  'Brass pocket sighting compass with folding prism and hairline wire'
]);

addRole('Adventure', 'Treasure Hunter', [
  'Distressed leather moto jacket with salt-water patina and brass zippers',
  'Quick-dry technical cargo shorts with water-resistant zipper pockets',
  'Fitted moisture-wicking compression top with UV protection fabric',
  'Stout amphibious wading boots with high-traction sticky rubber soles',
  'Wide leather dive belt with quick-release stainless steel buckle'
], [
  'Handheld underwater metal detector with waterproof headphones and pulse induction',
  'Titanium dive knife with serrated rope-cutting spine in a calf sheath',
  'Ancient pirate coin map etched onto cured leather parchment',
  'Gold doubloon dating back to the 1622 Spanish treasure fleet shipwreck',
  'High-lumen waterproof LED diving torch capable of 100-meter depth'
]);

addRole('Adventure', 'Jungle Guide', [
  'Breathable olive-drab ripstop jungle fatigue shirt with vented back panel',
  'Quick-drying nylon safari pants with zip-off legs convertible into shorts',
  'Wide-brimmed Boonie hat with foliage camouflage loops and insect mesh',
  'Heavy jungle boots with vulcanized rubber Panama soles and mesh drain vents',
  'Frayed canvas utility webbing carrying water canteens and machete sheath'
], [
  'Heavy eighteen-inch carbon steel jungle machete with riveted hardwood handle',
  'Military-issue lensatic compass with tritium luminous markings for night nav',
  'Snake-bite venom extractor pump kit and emergency sterile tourniquets',
  'High-frequency predator distress whistle for signaling rescue teams',
  'Waterproof sealed match case with storm matches and magnesium striker'
]);

addRole('Adventure', 'Deep-Sea Salvager', [
  'Heavy commercial neoprene diving drysuit with reinforced Kevlar knee and elbow pads',
  'Stainless steel full-face commercial diving mask with integrated comms microphone',
  'Heavy-duty nylon buoyancy compensator harness with stainless steel D-rings',
  'Heavy rubber dive fins with spring heel straps for powerful propulsion',
  'Thermal insulated fleece under-suit providing warmth in near-freezing ocean depths'
], [
  'Underwater pneumatic cutting torch powered by pressurized oxygen and fuel gas',
  'Heavy hydraulic lift bag with 500-pound underwater salvage lifting capacity',
  'Wrist-mounted multi-gas dive computer calculating real-time decompression stops',
  'Titanium wreck-crowbar for prying open corroded ship strongroom doors',
  'High-definition waterproof inspection video camera with high-output floodlights'
]);

addRole('Adventure', 'Mountain Climber', [
  'Windproof GORE-TEX alpine summit jacket in high-visibility bright orange and blue',
  'Thermal-insulated down summit parka with storm hood and taped baffle seams',
  'Reinforced mountaineering trousers with Schoeller Keprotec crampon kick patches',
  'Rigid mountaineering double boots with step-in crampon attachment bails',
  'High-altitude glacier sunglasses with leather side shields to prevent snow blindness'
], [
  'Forged steel technical ice axe with curved pick, adze, and rubber grip shaft',
  'Pair of ten-point stainless steel climbing crampons with front-point spikes',
  'Sixty-meter dry-treated dynamic climbing rope coiled across shoulder',
  'Harness racked with titanium ice screws, carabiners, and ascender devices',
  'High-altitude pulse oximeter for measuring blood oxygen levels at high camp'
]);

addRole('Adventure', 'Desert Nomad', [
  'Flowing indigo-dyed Tuareg tagelmust headwrap and veil shielding face from sandstorms',
  'Layered airy linen gandora robes dyed in rich azure and desert sand hues',
  'Wide camel-leather belt embroidered with geometric desert clan patterns',
  'Loose-fitting linen trousers allowing complete air circulation in desert heat',
  'Soft-soled leather desert sandals handmade from cured camel hide'
], [
  'Traditional silver-hilted curved Koummya dagger in an engraved scabbard',
  'Hand-hammered brass desert tea kettle with small painted glass tea tumblers',
  'Cured goatskin water bag (gerba) keeping drinking water chilled by evaporation',
  'Detailed celestial night-sky star chart for navigating shifting desert dunes',
  'Pouch of dried date fruits, roasted almonds, and green mint tea leaves'
]);

addRole('Adventure', 'Arctic Expedition Lead', [
  'Heavy sub-zero expedition parka filled with 800-fill goose down with coyote fur ruff',
  'Insulated polar bib pants with full-length side zippers and knee-reinforcement',
  'Fleece-lined balaclava face mask with breathable neoprene nose and mouth vent',
  'Heavy polar mittens with removable insulated liners and wrist retention cords',
  'Extreme cold weather polar boots rated for negative seventy degrees Fahrenheit'
], [
  'Heavy steel ice core drill auger with extendable aluminum shaft rods',
  'Emergency satellite distress locator beacon with fold-out high-gain antenna',
  'Precision optical snow-crystal loupe and snow-density measurement grid',
  'Heavy stainless steel vacuum flask containing piping-hot pemmican broth',
  'Folding lightweight aluminum avalanche snow shovel with telescoping handle'
]);

addRole('Adventure', 'Ancient Crypt Looter', [
  'Dark charcoal covert softshell jacket with quiet zippers and low-profile pockets',
  'Flexible ripstop tactical pants with reinforced seat and stealth silent pockets',
  'Supple goatskin rappelling gloves with reinforced friction palm patches',
  'Lightweight high-traction approach shoes with sticky climbing rubber toes',
  'Black balaclava face mask rolled up on brow ready to conceal identity'
], [
  'Compact handheld ground-penetrating radar for detecting hollow hidden crypt walls',
  'Set of titanium archaeological excavation picks, chisels, and dusting brushes',
  'High-intensity compact LED torch with adjustable focus beam and magnetic base',
  'Velvet-lined artifact transport case with custom cut-to-fit pick-and-pluck foam',
  'Coil of ultralight Spectra climbing cord with a micro folding grappling hook'
]);

addRole('Adventure', 'Bush Pilot', [
  'Distressed goatskin leather A-2 aviator jacket with squadron patches and knit waist',
  'Comfortable washed denim button-down shirt with roll-up sleeve tabs',
  'Rugged duck-canvas utility work trousers with reinforced double knees',
  'Classic aviator sunglasses with polarized teardrop lenses and gold wire frames',
  'Stout leather work boots with oil-resistant non-marking rubber soles'
], [
  'Sectional aeronautical navigation chart showing remote gravel bush runways',
  'Handheld aviation VHF radio transceiver for contacting emergency flight services',
  'Heavy-duty tie-down aircraft straps and steel ground anchor augers',
  'Compact aviation multi-tool with wire cutters, screwdrivers, and pliers',
  'Emergency wilderness survival kit containing fishing line, flints, and signal flare'
]);

addRole('Adventure', 'Volcano Researcher', [
  'Heat-reflective aluminized proximity furnace suit with high-temperature hood',
  'Gold-coated heat-shield face visor reflecting radiant thermal volcanic energy',
  'Insulated thermal boots with thick heat-resistant soles and steel toe caps',
  'Heavy-duty volcanic gas sampling respirator with acid-gas filtration cartridges',
  'Heavy split-leather smelting gloves with heat-resistant aluminized backing'
], [
  'High-temperature thermocouple thermometer probe capable of reading 1200 degrees Celsius',
  'Titanium lava sampling rod with collection crucible cup for liquid magma',
  'Infrared thermal imaging camera displaying active lava tube thermal contours',
  'Evacuated glass sampling flask for collecting volcanic sulfur and chlorine gas emissions',
  'Heavy steel geological rock hammer for breaking fresh volcanic basalt crusts'
]);

addRole('Adventure', 'Cave Spelunker', [
  'Heavy-duty abrasion-resistant Cordura caving suit with water-repellent coating',
  'Rigid climbing helmet equipped with dual ultra-bright LED headlamps and battery pack',
  'Neoprene elbow and knee protectors strapped over the exterior of caving suit',
  'Heavy waterproof rubber wellington boots with deep mud-gripping tread',
  'Chest harness rigged with specialized Speleo ascenders and descender racks'
], [
  'Mechanical caving descender and chest ascender system for single rope technique (SRT)',
  'Laser cave-surveying disto meter with digital 3D cave-mapping memory',
  'Sealed waterproof cave bag containing emergency thermal bivy sack and food',
  'Handheld carbide lamp with flint striker for backup cave lighting and warmth',
  'Spool of high-visibility yellow cave-surveying tape and reflective markers'
]);

addRole('Adventure', 'Big Game Safari Lead', [
  'Traditional khaki safari bush jacket with four box-pleated pockets and waist belt',
  'Khaki cotton drill shorts worn with wool knee-high turn-down safari socks',
  'Wide-brimmed felt safari hat with leopard-print or snake-skin hatband',
  'Classic leather safari veldskoen desert chukka boots with crepe rubber soles',
  'Olive drab cotton silk scarf knotted loosely around neck to catch sweat'
], [
  'Double-barrel .470 Nitro Express dangerous game rifle with walnut stock',
  'High-magnification roof-prism 10x42 safari binoculars with multicoated optics',
  'Leather cartridge belt holding ten massive brass big-game rifle cartridges',
  'Handheld wind-direction powder bottle containing fine talcum powder',
  'Detailed field guide book to African mammals, birds, and tracking spoor'
]);

addRole('Adventure', 'Lost City Cartographer', [
  'Weathered brown leather waistcoat loaded with pencil pockets and compass loops',
  'Lightweight khaki field shirt with buttoned collar and roll-up sleeve straps',
  'Heavy cotton canvas field breeches tucked into high lace-up leather boots',
  'Wide leather map case strap worn diagonally across the shoulder',
  'Felt sun hat with wide brim providing shade for precision outdoor sketching'
], [
  'Solid brass prismatic surveyor transit theodolite mounted on a folding tripod',
  'Roll of heavy linen drafting vellum covered in meticulously hand-inked terrain maps',
  'Set of drafting instruments including brass dividers, ruling pens, and scales',
  'Precision aneroid altimeter barometer for measuring elevation above sea level',
  'Bottle of waterproof India ink and assortment of fine steel dip pen nibs'
]);

addRole('Adventure', 'Submarine Explorer', [
  'High-tech maritime softshell fleece jacket with marine research team logo on chest',
  'Comfortable dark stretch cargo trousers with quick-access technical pockets',
  'Ergonomic deck sneakers with non-slip siped rubber soles for wet surfaces',
  'Lightweight wool beanie cap keeping head warm inside chilly submarine hull',
  'Digital dive-master wristwatch with integrated depth gauge and barometer'
], [
  'Submersible manipulator arm dual-joystick controller console with haptic feedback',
  'High-resolution deep-sea 4K underwater camera monitor displaying deep ocean trenches',
  'Hydrophone acoustic receiver listening to deep-sea hydrothermal vent rumble',
  'Glass collection cylinder containing mysterious deep-sea bioluminescent siphonophores',
  'Detailed bathymetric 3D topographical map of the Mariana Trench abyss'
]);

addRole('Adventure', 'Ruins Trapsmith', [
  'Reinforced dark leather vest equipped with dozens of slim probe and gauge slots',
  'Stout canvas exploration trousers with reinforced leather knee padding',
  'Supple leather mechanics gloves offering dexterity while disarming tripwires',
  'Lightweight low-profile climbing shoes with sticky rubber edge soles',
  'Durable leather tool belt slung with counterweights, chalk, and inspection mirrors'
], [
  'Set of precision spring-steel trap-disarming shims, wedges, and wire clamps',
  'Extendable telescoping inspection mirror with integrated high-output micro-LED',
  'Bag of fine white powder for revealing invisible laser and optical tripwire beams',
  'Spring-loaded counterweight test probe for simulating pressure plate weights',
  'Heavy bronze crowbar for jamming ancient stone tooth-gears and pendulum blades'
]);

addRole('Adventure', 'Tribal Liaison', [
  'Tailored khaki bush shirt adorned with traditional hand-woven indigenous beadwork',
  'Durable canvas expedition cargo pants tucked into soft leather ankle boots',
  'Hand-woven cotton shoulder sash representing local tribal diplomatic neutrality',
  'Wide-brimmed felt sun hat pinned with an eagle feather presented by clan elders',
  'Layered necklaces of hand-carved polished river stones and trade glass beads'
], [
  'Ceremonial peace pipe carved from red pipestone with beaded wooden stem',
  'Leather-bound dictionary of remote indigenous dialects and sign-language glossaries',
  'Velvet pouch filled with traditional trade gifts including tea, tobacco, and brass wire',
  'Hand-carved wooden message stick inscribed with sacred safe-passage clan symbols',
  'Small tape recorder for documenting and preserving endangered tribal oral histories'
]);

addRole('Adventure', 'Hot-Air Balloonist', [
  'Thermal shearling flight jacket with wide fleece collar and brass buckle throat latch',
  'Heavy canvas flight trousers with insulated fleece lining and windproof shell',
  'Leather aviator flight cap with sheepskin ear flaps and brass goggle clips',
  'Vintage aviator goggles with polarized tinted lenses for high-altitude sunlight',
  'High lace-up leather flying boots with warm sheepskin fleece insoles'
], [
  'Brass propane burner control valve grip with spring-loaded blast lever',
  'Aneroid flight altimeter and rate-of-climb variometer in a fitted wood casing',
  'Detailed wind trajectory chart showing upper-level steering currents and jet streams',
  'Heavy-duty sandbag ballast release toggle line with quick-release bronze snap',
  'Brass signaling horn for warning other aircraft when drifting through clouds'
]);

addRole('Adventure', 'Shipwreck Diver', [
  'Commercial black and yellow neoprene diving wetsuit with reinforced knee pads',
  'Vintage brass double-hose scuba regulator connected to twin steel air tanks',
  'Heavy rubber diving belt loaded with twenty pounds of molded lead dive weights',
  'Large rubber diving fins with stainless steel spring straps for fast kicking',
  'Wrist-mounted analog depth gauge and waterproof dive watch with rotating bezel'
], [
  'Heavy bronze-handled diving knife in a brass leg scabbard with rubber straps',
  'Sealed underwater search lantern with a heavy cast-aluminum housing',
  'Pneumatic underwater lift bag with hand-operated air inflation valve',
  'Rusted iron hull-scraping chisel for removing thick barnacles from wreck nameplates',
  'Heavy mesh collection bag filled with encrusted historic silver coins and artifacts'
]);

addRole('Adventure', 'Botanical Hunter', [
  'Breathable olive-green field smock with deep bellows pockets for plant specimens',
  'Durable quick-dry safari trousers with reinforced knee and seat panels',
  'Wide-brimmed canvas sun hat with protective insect netting draped around neck',
  'Stout leather hiking boots with Gore-Tex waterproof breathable membrane',
  'Leather collecting belt fitted with shears, trowel, and specimen box loops'
], [
  'Traditional wooden plant press with corrugated ventilators and cardboard blotters',
  'Folding magnifying hand lens with 20x optical triplet glass for examining flowers',
  'Handheld botanical trowel forged from high-carbon steel with measurement gradations',
  'Hardbound leather field notebook filled with delicate watercolor botanical paintings',
  'Insulated seed collection tubes filled with rare orchid and medicinal plant seeds'
]);

addRole('Adventure', 'Survival Instructor', [
  'Heavy-duty tactical flannel shirt with reinforced elbow patches and hidden pockets',
  'Rugged ripstop utility cargo pants treated with water-resistant beeswax coating',
  'Full-grain oiled leather bushcraft boots with Goodyear welt and Vibram lug soles',
  'Heavy buffalo-leather belt with forged steel buckle and multi-tool sheath',
  'Faded military boonie hat with paracord band and fishhook safety pin'
], [
  'Full-tang high-carbon steel bushcraft knife with Scandinavian grind and birch handle',
  'Large Swedish ferrocerium firesteel rod capable of throwing 3,000-degree sparks',
  'Heavy single-walled stainless steel bush pot with bail handle for boiling water',
  'Compact 10x10 foot silnylon tarp with 100 feet of 550-pound paracord for shelters',
  'Emergency surgical trauma first-aid kit in a waterproof orange Cordura pouch'
]);

console.log('Adventure loaded.');

// Export checkpoint
fs.writeFileSync('./scripts/mapP9.json', JSON.stringify(map, null, 2));
