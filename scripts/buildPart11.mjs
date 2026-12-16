import fs from 'fs';
import './buildPart10.mjs';

const p10 = JSON.parse(fs.readFileSync('./scripts/mapP10.json', 'utf8'));
const map = { ...p10 };

function addRole(g, r, o, p) {
  if (!map[g]) map[g] = {};
  map[g][r] = { outfits: o, props: p };
}

// ==========================================
// 13. HISTORICAL (20 Roles)
// ==========================================
addRole('Historical', 'Roman Centurion', [
  'Lorica segmentata iron plate body armor over a dyed red woolen legionary tunic',
  'Galea iron helmet adorned with a transverse transverse red horsehair crest (crista transversa)',
  'Embossed brass pteruges leather skirt strips protecting upper thighs and shoulders',
  'Heavy leather military sandals (caligae) studded with thick iron hobnails',
  'Heavy red woolen military cloak (sagum) pinned with a bronze fibula brooch'
], [
  'Gladius hispaniensis double-edged short sword in a brass-fitted scabbard on the left hip',
  'Pugio sidearm dagger in an engraved iron scabbard on the right hip',
  'Curved rectangular plywood scutum shield painted with golden Jupiter thunderbolts',
  'Centurion vine staff of authority (vitis) carved from seasoned grapevine wood',
  'Set of bronze phalerae military award medallions worn over chest armor straps'
]);

addRole('Historical', 'Spartan Hoplite', [
  'Hammered bronze muscled cuirass (thorakes) shaped to the anatomy of the torso',
  'Corinthian bronze helmet with high horsehair crest covering entire face with eye slits',
  'Short crimson woolen tunic (chiton) worn beneath the bronze armor',
  'Hammered bronze greaves (knemides) molded to the shins and held by leg tension',
  'Heavy crimson Spartan war cloak (phoinikis) draped over the left shoulder'
], [
  'Eight-foot ash-wood dory thrusting spear with a leaf-shaped iron spearhead and bronze butt-spike',
  'Three-foot circular wooden hoplon shield overlaid with bronze and painted with the Greek Lambda',
  'Curved iron xiphos short sword in a wood-and-leather shoulder scabbard',
  'Woven straw water flask with leather strap for long campaign marches',
  'Bronze sacrificial libation bowl (phiale) used for pre-battle offerings to Ares'
]);

addRole('Historical', 'Gladiator Champion', [
  'Heavy bronze Thraex helmet adorned with a fierce griffin crest and slotted eye grill',
  'Single segmented metal arm guard (manica) protecting the weapon arm from wrist to shoulder',
  'Thick quilted linen loincloth (subligaculum) bound with a wide studded bronze belt (balteus)',
  'Two tall bronze greaves protecting both shins over thick woolen padding',
  'Bare muscular torso glistening with olive oil and scarred by arena combat'
], [
  'Curved iron sica sword designed to strike behind opponent shields',
  'Small rectangular wooden parma shield bound with heavy bronze rim edging',
  'Heavy trident with three barbed forged-steel tines for catching gladiators in nets',
  'Weighted hemp retiary net with lead weights woven into the outer perimeter',
  'Wooden training gladius (rudis) symbolizing the hard-won gift of Roman freedom'
]);

addRole('Historical', 'Egyptian Pharaoh', [
  'Royal pleated shendyt kilt woven from translucent white linen and cloth-of-gold',
  'Opulent gold and lapis lazuli wesekh broad collar covering the chest and collarbones',
  'Nemes striped blue-and-gold royal headcloth topped with the rearing Uraeus cobra crest',
  'Ceremonial braided false beard of pure lapis lazuli strapped under the chin with gold wire',
  'Pure gold sandals with soles embossed with the faces of traditional conquered enemies'
], [
  'Golden Heka crook and Nekhakha flail held crossed over the royal chest',
  'Khepresh blue war crown made of molded leather studded with golden discs',
  'Solid gold ceremonial khopesh sickle-sword engraved with sacred hieroglyphs of Ra',
  'Carved alabaster unguent jar filled with rare kyphi incense and fragrant myrrh',
  'Papyrus royal decree scroll stamped with the pharaoh cartouche royal seal'
]);

addRole('Historical', 'Cleopatra Sovereign', [
  'Cascading pleated Egyptian kalasiris dress of sheer royal white linen embroidered with gold thread',
  'Heavy vulture headdress of solid gold with wings framing the face and holding the solar disc',
  'Multi-strand collar necklace of emeralds, carnelian, and turquoise beads',
  'Gilded leather sandals tied with purple silk cords wrapped around ankles',
  'Royal purple silk mantle draped across shoulders and trailing three feet behind'
], [
  'Solid gold signet ring engraved with the royal cartouche of the Ptolemaic dynasty',
  'Small carved ivory cosmetics box filled with natural black galena kohl for eye makeup',
  'Silver mirror with a carved lotus-flower handle of cast bronze',
  'Ceremonial golden sistrum rattle used in sacred temple ceremonies for the goddess Isis',
  'Small terracotta jar containing the venom of an Egyptian sacred asp'
]);

addRole('Historical', 'Medieval Crusader Knight', [
  'Interlocking riveted steel chainmail hauberk covering body from head to knees',
  'White linen surcoat worn over armor emblazoned with a bold red crusader cross',
  'Steel great-helm with narrow horizontal vision slits and breathing ventilation holes',
  'Padded linen gambeson worn beneath mail to cushion heavy concussive strikes',
  'Heavy leather sword belt with forged steel buckle and pendant cross strap'
], [
  'Two-handed cruciform knightly broadsword with a fuller engraved with religious prayers',
  'Wood-and-leather kite shield painted with the red crusader cross of St. George',
  'Pouch of holy soil gathered from the sacred pilgrimage sites of Jerusalem',
  'Solid silver reliquary pendant containing a splinter of the True Cross',
  'Leather-bound Latin prayer missal with illuminated gold-leaf capital letters'
]);

addRole('Historical', 'Renaissance Polymath', [
  'High-collared Italian velvet doublet in deep forest green with slashed silk sleeves',
  'Matching velvet beret adorned with a gold buckle and a white swan feather',
  'Pleated fine linen chemise with delicate lace trim at collar and cuffs',
  'Tailored wool hose tucked into soft leather square-toed turnshoes',
  'Heavy wool traveling mantle lined with soft squirrel fur'
], [
  'Leather-bound notebook filled with backwards mirror-script anatomy and flying machine sketches',
  'Solid brass drafting dividers and proportional compass in a fitted leather sleeve',
  'Handheld glass magnifying lens in an engraved silver frame',
  'Set of fine horsehair paintbrushes and small jars of natural earth pigments in linseed oil',
  'Miniature working wooden gear model of an aerial screw helicopter mechanism'
]);

addRole('Historical', 'Tudor King', [
  'Opulent ermine-lined velvet gown with broad padded shoulders and gold bullion embroidery',
  'Cloth-of-gold doublet studded with rubies, diamonds, and natural baroque pearls',
  'Flat velvet Tudor cap cocked to one side and pinned with an enormous jewel brooch',
  'Padded white silk hose tied with jeweled garter bands at the knees',
  'Square-toed velvet duckbill shoes adorned with diamond rosettes'
], [
  'Heavy gold Great Collar of the Order of the Garter with St. George pendant',
  'Solid gold sovereign orb topped with an emerald-and-diamond cross',
  'Jewel-encrusted royal scepter of state topped with the Tudor rose emblem',
  'Royal Great Seal stamp carved from solid brass used for signing royal executions',
  'Fine leather-bound manuscript of courtly love songs composed by the royal hand'
]);

addRole('Historical', 'French Musketeer', [
  'Tabard of royal blue velvet emblazoned with the silver fleur-de-lis and silver cross',
  'Wide-brimmed felt hat swept up on one side with a cascading white ostrich plume',
  'Fine white linen poet shirt with ruffled lace collar and billowy sleeves',
  'Soft buckskin doublet worn beneath the tabard with brass hook-and-eye closures',
  'High soft leather riding boots with wide turned-down cuffs and silver spurs'
], [
  'Slender steel rapier with an intricate swept-hilt basket and mother-of-pearl pommel',
  'Heavy matchlock musket with carved walnut stock and serpentine lock mechanism',
  'Leather bandolier across chest holding twelve wooden powder charges ("Twelve Apostles")',
  'Small horn flask of fine priming gunpowder with a brass spring-loaded measuring spout',
  'Engraved silver pocket watch given as a personal token of royal favor by the Queen'
]);

addRole('Historical', 'Napoleonic General', [
  'Double-breasted dark blue wool uniform coatee with gold oak-leaf bullion embroidery on collar',
  'High-collared red velvet facings with gold lace trim and heavy gold epaulets on shoulders',
  'Iconic black felt bicorne hat worn sideways (en bataille) with French tricolor cockade',
  'White buckskin riding breeches worn skin-tight over high polished cavalry boots',
  'Heavy crimson silk command sash tied around the waist with gold tassels'
], [
  'Curved Mameluke cavalry saber with an ivory hilt in a gilded brass scabbard',
  'High-powered brass three-draw field telescope in a fitted leather shoulder case',
  'Detailed topographic battle map of the European campaign with handwritten pencil notes',
  'Gold pocket watch with repeating chime for timing coordinated artillery bombardments',
  'Pair of silver-mounted flintlock dueling pistols in a velvet-lined mahogany case'
]);

addRole('Historical', 'Ottoman Janissary', [
  'Iconic tall white felt headdress (bork) with a long flap cascading down the back to the waist',
  'Deep crimson silk caftan robe with gold frogging closures worn over loose linen trousers',
  'Wide leather belt (kuşak) crammed with daggers, powder horns, and priming flasks',
  'Heavy wool vest embroidered with gold thread and the crest of the Janissary orta regiment',
  'Soft yellow leather boots with upturned toes and quiet thin soles'
], [
  'Curved Ottoman yatagan sword with an eared bone hilt and gold-inlaid Quranic verses on blade',
  'Long-barreled Ottoman miquelet flintlock musket with brass wire inlays in the walnut stock',
  'Silver-mounted powder horn carved from the polished horn of an Anatolian water buffalo',
  'Small brass coffee grinder and copper cezve pot for brewing Turkish coffee in camp',
  'Regimental copper soup cauldron spoon (kaşık) worn proudly stuck in the front of the bork hat'
]);

addRole('Historical', 'Victorian Gentleman', [
  'Bespoke three-piece black wool morning coat tailored to perfection with satin lapels',
  'High-collared starched white wing-collar shirt with a silk ascot tie and pearl stickpin',
  'Immaculate silk top hat brushed to a deep reflective shine and stored in a leather box',
  'Tailored striped gray wool trousers with sharp creases over polished black dress oxfords',
  'Double-breasted dove-gray waistcoat with mother-of-pearl buttons and pocket watch chain'
], [
  'Solid gold mechanical pocket watch on a heavy gold Albert chain across the waistcoat',
  'Polished malacca wood walking cane with a solid 24k gold handle shaped like a lion',
  'Pair of soft kidskin dress gloves in pale yellow carried loosely in the left hand',
  'Fine silver cigarette case engraved with family crest containing Turkish tobacco cigarettes',
  'Handmade silk umbrella with carved ebony handle and gold presentation collar band'
]);

addRole('Historical', '1920s Flapper Dancer', [
  'Sleeveless dropped-waist shift dress made of black chiffon covered in shimmering glass bugle beads',
  'Layered tiered silk fringe around the hemline that sways and spins during the Charleston dance',
  'Sparkling rhinestone headband worn low across the forehead adorned with an ostrich feather',
  'Sheer flesh-toned silk stockings rolled down just above the knee with decorative garter bands',
  'Low-heeled T-strap leather dancing shoes with rhinestone buckles on the strap'
], [
  'Long black lacquered cigarette holder with a gold tip holding a lit cigarette',
  'Ornate silver and enamel compact with mirror, powder puff, and cherry-red lipstick pot',
  'Long string of knotted faux pearls swinging dramatically down to the waistline',
  'Delicate beaded evening purse containing a ticket stub to an illegal speakeasy',
  'Stemmed champagne coupe glass bubbling with bootlegged French vintage champagne'
]);

addRole('Historical', 'Ancient Greek Philosopher', [
  'Simple unbleached natural wool himation mantle draped gracefully over the left shoulder',
  'Lightweight linen chiton tunic worn beneath the mantle and reaching to the knees',
  'Simple woven leather sandals with thong straps bound around the ankles',
  'Long untrimmed gray beard and hair symbolizing devotion to wisdom over vanity',
  'Plain wooden walking staff worn smooth by decades of strolling the Athenian agora'
], [
  'Papyrus scroll inscribed with philosophical dialogues on ethics, justice, and the soul',
  'Bronze stylus and a wax-coated wooden diptych tablet for recording fleeting thoughts',
  'Simple clay oil lamp for studying texts deep into the midnight hours',
  'Terracotta drinking cup (kylix) for diluted wine during intellectual symposia discussions',
  'Carved bone compass and straightedge used for geometric proofs in the sand'
]);

addRole('Historical', 'Mayan High Priest', [
  'Towering headdress fashioned from iridescent green quetzal feathers and carved jade plaques',
  'Heavy jaguar-pelt ceremonial cape with the taxidermy head resting on the chest',
  'Intricate jade pectoral necklace with carved serpent and rain god relief medallions',
  'Cotton loincloth (ex) embroidered with sacred geometric glyphs and dyed with cochineal red',
  'High deer-hide sandals with protective heel guards adorned with jade beads'
], [
  'Curved sacrificial obsidian knife with a razor-sharp volcanic glass cutting edge',
  'Ceremonial pottery incensario burner emitting fragrant clouds of burning copal resin',
  'Bark-paper codex folding book painted with astronomical calendar charts and eclipses',
  'Polished black obsidian scrying mirror used for divining the will of the sun god Kinich Ahau',
  'Conch-shell war horn carved with relief glyphs used for summoning the city to eclipse rituals'
]);

addRole('Historical', 'Byzantine Emperor', [
  'Imperial purple silk stola robe woven with pure gold thread and bordered with seed pearls',
  'Elaborate loros ceremonial scarf heavily encrusted with sapphires, rubies, and gold plaques',
  'Imperial crown (stemma) adorned with pendilia pearl strands hanging down past the ears',
  'Red silk boots embroidered with golden double-headed eagles on the insteps',
  'Heavy gold collar pectoral depicting Christ Pantocrator in vibrant cloisonné enamel'
], [
  'Gold imperial scepter topped with a jeweled cross and pearls representing divine rule',
  'Solid gold sovereign globus cruciger orb held in the left hand during court audiences',
  'Byzantine imperial chrysobull document sealed with a heavy solid gold bulla seal',
  'Ceremonial sword in a gold scabbard inlaid with cloisonné enamel saints and crosses',
  'Gold chalice of sweet sacramental wine flavored with cinnamon and mastic resin'
]);

addRole('Historical', 'Chinese Han Dynasty Officer', [
  'Layered dark silk robe (shenyi) crossing right over left with gold cloud patterns along hems',
  'Lacquered leather and iron scale lamellar armor vest bound with red silk cord lacing',
  'Tall official Guan headdress made of stiff black horsehair indicating military rank',
  'Wide embroidered silk sash tied with an intricate knot and holding a jade belt hook',
  'Square-toed black silk boots with thick white wooden soles'
], [
  'Double-edged Han Dynasty straight sword (jian) with an engraved bronze guard and jade pommel',
  'Heavy composite recurve horn bow stored in an embroidered silk bow case',
  'Bamboo slip scroll linked with hemp cords containing Sun Tzu Art of War military strategies',
  'Carved mutton-fat nephrite jade tiger tally used for mobilizing imperial garrison troops',
  'Bronze crossbow mechanism with precision investment-cast trigger and sighting notch'
]);

addRole('Historical', 'Highland Scottish Chieftain', [
  'Nine-yard wool great kilt (feileadh mòr) woven in ancestral clan tartan and pinned at shoulder',
  'Fine linen léine shirt with billowy sleeves and open collar laced with leather thong',
  'Heavy silver annular shoulder brooch set with a massive faceted Cairngorm smoky quartz',
  'Supple deerskin sporran pouch with silver cantle and three horsehair tassels',
  'High-laced ghillie brogues made of untreated cowhide with drainage holes in the soles'
], [
  'Six-foot two-handed highland claymore sword with distinctive quatrefoil crossguard ends',
  'Highland broadsword with a polished steel basket hilt lined with red wool felt',
  'Carved wooden targe round shield studded with brass nails and fitted with a center steel spike',
  'Traditional Scottish dirk dagger with bog-oak handle carved with Celtic knotwork',
  'Highland great bagpipes with tartan bag cover and carved blackwood drones'
]);

addRole('Historical', 'Prussian Hussar', [
  'Fitted black wool attila jacket adorned with five rows of heavy silver braided cord frogging',
  'Pelisse short jacket trimmed with black wolf fur slung dashingly over the left shoulder',
  'Tall black beaver felt shako headdress adorned with a silver Totenkopf skull-and-crossbones badge',
  'Tight-fitting black riding breeches with silver braided Hungarian knot piping on the thighs',
  'High polished black leather riding boots with steel cavalry spurs on the stacked heels'
], [
  'Curved steel light cavalry saber in a polished steel scabbard with double suspension rings',
  'Short cavalry carbine rifle strapped in a quick-draw leather shoulder sling',
  'Embossed leather sabretache document pouch hanging from the sword belt with royal cipher',
  'Silver-mounted cavalry pistol in a pommel holster on the horse saddle',
  'Engraved silver pocket hip flask filled with high-proof cherry schnapps'
]);

addRole('Historical', 'Aztec Eagle Warrior', [
  'Body-suit armor (tlahuiztli) fashioned from eagle feathers and padded quilted brine-cured cotton',
  'Magnificent wooden eagle helmet with wide open beak forming the face opening',
  'Feathered war skirt (cuauhpilolli) with hanging golden bell trinkets',
  'Deerskin warrior sandals with high protective heel guards and colored leather straps',
  'Layered necklaces of polished jade beads, turquoise mosaic tiles, and jaguar teeth'
], [
  'Macuahuitl wooden war club edged with rows of razor-sharp volcanic obsidian prismatic blades',
  'Round wooden chimalli shield decorated with magnificent quetzal feather mosaics',
  'Atlatl spearthrower carved with serpent heads for launching heavy dart javelins',
  'Carved bone death whistle that produces a terrifying human screaming sound when blown',
  'Pouch of roasted amaranth cakes mixed with honey for endurance during campaign marches'
]);

console.log('Historical loaded.');

// Export checkpoint
fs.writeFileSync('./scripts/mapP11.json', JSON.stringify(map, null, 2));
