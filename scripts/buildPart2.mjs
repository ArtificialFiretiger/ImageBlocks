import fs from 'fs';
import { FILE_HEADER } from './dataHeader.mjs';

// Let's create an exhaustive builder with deep descriptive entries for all 20 genres × 20 roles = 400 roles.
import './generateAll20Genres.mjs';

const p1 = JSON.parse(fs.readFileSync('./scripts/mapP1.json', 'utf8'));

// Now let's define the comprehensive dataset for genres 3 to 20
const map = { ...p1 };

function addRole(g, r, o, p) {
  if (!map[g]) map[g] = {};
  map[g][r] = { outfits: o, props: p };
}

// FANTASY (20 Roles)
addRole('Fantasy', 'Archmage', [
  'Deep violet silk robes embroidered with glowing gold celestial runes along the hems',
  'High-collared velvet wizard mantle lined with midnight-blue satin and star constellations',
  'Layered arcane vestments bound with a braided mithril and silk spell-sash',
  'Star-woven hooded cowl woven from gossamer threads that shimmer in dim light',
  'Heavy wool traveling scholar robes with embroidered planetary glyphs on sleeves'
], [
  'Gnarled ancient elderwood staff crowned with a floating glowing crystal orb',
  'Massive leather-bound spell grimoire with brass corner clasps and locked iron chain',
  'Prismatic focusing crystal pendant suspended on a silver torque necklace',
  'Carved dragon-bone wand inscribed with elemental fire runes',
  'Pouch of crushed rare gemstones and iridescent alchemical casting powders'
]);

addRole('Fantasy', 'High Knight', [
  'Mirror-polished engraved mythril full plate armor with gold filigree flourishes',
  'Heraldic crimson and gold tabard displaying a rampant lion kingdom crest',
  'Steel great-helm adorned with cascading swan feathers and gilded visor',
  'Interlocking tempered chainmail hauberk worn over padded leather gambeson',
  'Heavy ermine-trimmed royal knightly mantle fastened with an enamel lion brooch'
], [
  'Masterwork broadsword with a fuller etched in ancient high-realm runes',
  'Tower heater shield painted with the royal heraldic coat of arms',
  'Tourney jousting lance with fluted grip and painted battle pennant',
  'Jeweled crossguard parrying dagger nestled in a velvet-lined scabbard',
  'Enamelled medallion of the Order of the Radiant Sun'
]);

addRole('Fantasy', 'Forest Ranger', [
  'Mottled woodland camouflage cloak woven from autumn leaves and forest moss',
  'Supple deerskin leather archer jerkin with reinforced draw-side shoulder patch',
  'Embossed boiled-leather forearm bracers laced with waxed linen cord',
  'Quiet leaf-patterned moccasin hunting boots designed for silent footsteps',
  'Hooded hunter smock dyed in forest-green and earthy bark tones'
], [
  'Laminated yew recurve longbow with carved horn nocks and silk bowstring',
  'Birchbark quiver holding thirty goose-feather fletched bodkin arrows',
  'Dual hunting knives with stag-horn hilts in shared leather hip sheath',
  'Brass magnetic tracking compass engraved with celestial tree cardinal points',
  'Woven pouch containing dried medicinal forest herbs and poultices'
]);

addRole('Fantasy', 'Holy Paladin', [
  'Gleaming silvered plate armor inlaid with radiant gold sunbursts on breastplate',
  'Snow-white battle cloak with gold-tasselled hem and sun embroidered back',
  'Crusader surcoat emblazoned with a golden sacred cross',
  'Spiked iron shoulder pauldrons engraved with protective liturgical prayers',
  'Sanctified knightly breastplate with polished mirrored finish and prayer scrolls'
], [
  'Massive two-handed blessed steel warhammer with radiant holy runes',
  'Aegis sun shield emitting a subtle golden protective aura',
  'Sacred prayer libram bound in white leather and suspended on a waist chain',
  'Sanctified holy relic vial containing tears of the dawn goddess',
  'Blessed silver holy water flask with sprinkler nozzle'
]);

addRole('Fantasy', 'Shadow Rogue', [
  'Midnight black velvet hood and cowl that muffles facial features and voice',
  'Flexible oiled leather armor treated with soot to prevent light reflections',
  'Fingerless supple goatskin climbing gloves with sticky tar grip palms',
  'Form-fitting dark linen stalker tunic with concealed dagger pockets',
  'Soft-soled split-toe shadow boots lined with silent shearling wool'
], [
  'Twin serrated poison-grooved daggers coated in paralyzing nightshade extract',
  'Velvet roll holding tempered steel lockpicks, tension wrenches, and skeleton keys',
  'Clay smoke dispersal pellets that create dense clouds of obscuring black mist',
  'Set of six balanced throwing stars held in a quick-draw forearm strap',
  'Silk-cord miniature grappling hook with silent rubber-coated prongs'
]);

addRole('Fantasy', 'High Druid', [
  'Living moss and woven bark robe that blooms with small wild orchids',
  'Antler-crowned ceremonial headdress draped with raven feathers and pine needles',
  'Woven ivy and hemp leaf tunic bound with a braided river-grass belt',
  'Heavy bear-fur traveling mantle with preserved claws acting as shoulder clasps',
  'Twisted willow-bark sandals laced up to the knees'
], [
  'Gnarled staff carved from the heartwood of a thousand-year-old sacred oak',
  'Golden harvesting sickle for cutting sacred mistletoe under the full moon',
  'Bead-strung pouch filled with ancient acorns and enchanted plant seeds',
  'Carved mammoth-bone animal totem that resonates with beast-speech',
  'Pewter scrying bowl filled with mountain spring water and floating lotus petals'
]);

addRole('Fantasy', 'Dread Necromancer', [
  'Tattered obsidian shroud that seems to drink in surrounding candlelight',
  'Bleached human bone shoulder pauldrons linked with tarnished silver wire',
  'Black velvet crypt vestments embroidered with skeletal hand iconography',
  'Deep cowl woven from grave-shrouds that casts face in complete shadow',
  'Corpse-ash dusted mourning tunic with ragged hemlines'
], [
  'Scepter topped with a polished crystal skull with emerald soul-flames in eye sockets',
  'Tome of forbidden resurrections bound in cured humanoid skin and iron hinges',
  'Dark glass phial filled with swirling captured phantom soul essence',
  'Sacrificial curved bone athame dagger with obsidian hilt',
  'Wrought-iron brazier emitting smoldering green brimstone smoke'
]);

addRole('Fantasy', 'Wandering Bard', [
  'Plumed velvet beret adorned with a peacock feather and silver buckle',
  'Crimson doublet with slashed silk sleeves revealing golden satin underneath',
  'Colorful patchwork traveling cape lined with hidden inside coin pockets',
  'High-cuffed soft leather riding boots with decorative brass spurs',
  'Ruffled linen poet shirt with lace-trimmed cuffs and mother-of-pearl buttons'
], [
  'Masterfully carved rosewood lute with intricate mother-of-pearl fret inlays',
  'Handwritten leather songbook of ancient tavern ballads and royal scandals',
  'Slender steel rapier with a gilded swept-hilt basket and ruby pommel',
  'Embossed silver pocket wine flask engraved with a laughing theater mask',
  'Velvet drawstring pouch filled with foreign silver and copper coins'
]);

addRole('Fantasy', 'Temple Cleric', [
  'Pure white linen temple vestments with gold-threaded sanctuary borders',
  'Silk embroidered ceremonial stole depicting the seven virtues of grace',
  'Soft linen prayer hood fastened with a polished silver dove pin',
  'Silver-trimmed anointing tunic with deep water-resistant bell sleeves',
  'Simple woven hemp monk sandals with cork soles'
], [
  'Solid silver ankh talisman radiating warm divine healing energy',
  'Swinging silver incense censer on triple chains emitting frankincense smoke',
  'Illuminated scripture scroll on vellum with gold-leaf lettering',
  'Ceremonial chalice carved from a single piece of milky chalcedony',
  'Set of five crystal phials containing blessed anointing oils'
]);

addRole('Fantasy', 'Berserker Barbarian', [
  'Massive dire-wolf pelt war cape with the taxidermy wolf head draped over shoulder',
  'Studded rawhide battle harness strapped across battle-scarred muscular torso',
  'Bone-spiked boiled-leather forearm bracers with iron edge bindings',
  'Tattered heavy wool tartan kilt with thick leather war belt',
  'Heavy fur-lined mountain boots strapped with rawhide thongs'
], [
  'Colossal two-handed bearded greataxe with notched blood-stained edge',
  'Carved mammoth-ivory war horn with iron reinforcement rings',
  'Spiked oak war club studded with jagged iron railway spikes',
  'Necklace of trophy predator claws and defeated warlord teeth',
  'Coarse volcanic whetstone for sharpening blades before battle'
]);

addRole('Fantasy', 'Grand Alchemist', [
  'Acid-resistant thick cowhide leather apron stained with sulfur and copper salts',
  'Multi-pocketed alchemical scholar frock coat with reinforced vial loops',
  'Brass-rimmed magnifying goggles with swappable colored polarizing lenses',
  'Heavy split-leather heat-resistant smelting gloves up to the elbow',
  'Heavy linen work trousers with reinforced double knees and tool loops'
], [
  'Bubbling glass Florence retort flask filled with luminescent cyan liquid',
  'Solid nephrite jade mortar and pestle for grinding mineral reagents',
  'Alchemical laboratory ledger filled with cryptic transmutation formulas',
  'Set of phosphorus striking flints and brass spirit lamp burner',
  'Reinforced lead flask containing volatile liquid alchemist fire'
]);

addRole('Fantasy', 'Coven Witch', [
  'Wide-brimmed pointed black wool witching hat adorned with dried nightshade',
  'Layered pleated black and purple velvet skirt with frayed petticoat trim',
  'Crow-feather trimmed shoulder shawl pinned with a silver crescent brooch',
  'Patchwork linen herb-gathering apron with deep pockets for roots',
  'Fitted velvet bodice laced with black satin cord over a billowy blouse'
], [
  'Cast-iron miniature cauldron with tripod legs and swinging iron handle',
  'Hand-carved willow wand tipped with a raw unpolished moonstone',
  'Bundle of dried sage, rosemary, and mugwort herbs tied with twine',
  'Black obsidian scrying mirror framed in blackened twisted silver',
  'Deck of hand-painted parchment divination tarot cards'
]);

addRole('Fantasy', 'High King', [
  'Royal ermine fur-lined crimson velvet mantle cascading in heavy royal folds',
  'Gold-brocade court tunic woven with heraldic dragons and golden thread',
  'High imperial robe trimmed with gold bullion lace and seed pearls',
  'Imperial crown crafted of solid 24-karat gold set with rubies and sapphires',
  'Embroidered royal silk sash displaying dynastic battle honors'
], [
  'Golden scepter of sovereign dominion topped with a massive cut diamond',
  'Heavy gold sovereign signet ring engraved with the royal realm seal',
  'Ceremonial jewel-encrusted coronation sword in gold scabbard',
  'Royal seal stamp carved from royal bloodstone with ivory handle',
  'Illuminated royal parchment charter decree bearing the realm wax seal'
]);

addRole('Fantasy', 'Sovereign Queen', [
  'Cascading sapphire silk court gown with a five-foot embroidered train',
  'Diamond-encrusted royal diadem crown resting on styled regal hair',
  'Heavy midnight-blue velvet royal robe lined with white winter fox fur',
  'Intricate lace-trimmed corset embroidered with silver filigree flowers',
  'Gilded courtly stole woven with cloth-of-gold and bordered with seed pearls'
], [
  'Jeweled sovereign orb of pure gold topped with a gem-set cross',
  'Slender silver filigree scepter topped with a carved crystal lily',
  'Heirloom star-sapphire pendant necklace on triple platinum chains',
  'Handheld folding court fan made of silver lace and mother-of-pearl ribs',
  'Vellum scroll of royal diplomatic treaties with foreign empires'
]);

addRole('Fantasy', 'Ascetic Monk', [
  'Simple unbleached saffron wool cassock tied with a braided hemp rope',
  'Sleeveless prayer tunic with patches worn at the elbows and knees',
  'Monastery linen hakama trousers bound at the shins with cotton wraps',
  'Wide conical straw traveling hat (kasa) shielding against sun and rain',
  'Simple wooden geta sandals with cloth straps'
], [
  'Heavy iron Zen Buddhist monk staff (khakkhara) with six ringing brass rings',
  'Carved wooden alms bowl with a warm oiled patina from years of use',
  'Strand of 108 polished bodhi-seed prayer beads wrapped around wrist',
  'Woven straw meditation mat rolled up and strapped to back',
  'Handheld bronze singing bowl with wooden friction mallet'
]);

addRole('Fantasy', 'Viking Warlord', [
  'Interlocking iron ringmail war hauberk reaching down to mid-thigh',
  'Thick brown bear-pelt war cape fastened with a heavy silver annular brooch',
  'Spangenhelm spectacle helmet with iron nose guard and chainmail aventail',
  'Cross-gartered wool trousers wrapped tightly with leather binding strips',
  'Boiled leather wrist bracers engraved with dragon-knotwork patterns'
], [
  'Broad bearded battleaxe with an ash wood haft and patterned steel bit',
  'Round wooden oak shield with heavy iron center boss and rawhide rim',
  'Long single-edged iron seax fighting knife in horizontal back sheath',
  'Carved drinking horn of spiced honey-mead with silver rim and chain',
  'Leather drawstring pouch filled with carved bone rune divination stones'
]);

addRole('Fantasy', 'Blade Master Samurai', [
  'Lacquered crimson and gold O-yoroi samurai armor with silk cord lacing',
  'Indigo-dyed pleated silk hakama trousers over a patterned crest kimono',
  'Crested Kabuto battle helmet with a crescent moon brass maedate crest',
  'Fierce demon Oni iron face mask (mempo) with horsehair mustache',
  'Traditional straw war sandals (waraji) bound over indigo tabi socks'
], [
  'Masterwork Tamahagane folded-steel katana with ray-skin handle and gold menuki',
  'Companion wakizashi short sword in matching black lacquer scabbard',
  'Braided silk sageo sword cord tied in an intricate warrior knot',
  'Heavy wooden practice bokken made of polished white oak',
  'Hand-brushed calligraphy scroll declaring the samurai Bushido oath'
]);

addRole('Fantasy', 'Master Blacksmith', [
  'Heavy split-bison hide forging apron blackened with soot and slag marks',
  'Soot-covered heavy linen tunic with rolled-up sleeves exposing scarred forearms',
  'Heavy canvas work trousers reinforced with steel rivets at stress points',
  'Thick heat-treated moose-hide smelting gloves with long protective gauntlets',
  'Steel-toed heavy foundry boots with thick wooden heat-shield soles'
], [
  'Heavy eight-pound cross-peen forging sledgehammer with hickory handle',
  'Long curved iron wolf-jaw tongs for gripping red-hot sword blanks',
  'Hardened steel cold chisel and drift punch set in a leather roll',
  'Brass flask of herbal quenching oil for tempering exotic metals',
  'Raw glowing billet of folded Damascus steel displaying wavy grain patterns'
]);

addRole('Fantasy', 'Elite Assassin', [
  'Form-fitting shadow-leather bodysuit tailored for absolute zero noise',
  'Muffled black velvet hood and face-wrap leaving only the cold eyes visible',
  'Adaptive dark camouflage cloak that shifts tone between shadow and moonlight',
  'Concealed leather harness loaded with hidden sheath sockets across chest and thighs',
  'Soft suede shin-high stalker boots with silent gum-rubber soles'
], [
  'Set of twelve silver throwing needles coated in concentrated blue krait venom',
  'Spring-loaded retractable forearm blade with pneumatic quick-release',
  'Dark crystal vial of rare black lotus paralytic venom with dropper',
  'Pouch of four-pointed steel caltrops for deterring pursuing guards',
  'Braided black silk garrote wire with knurled steel finger rings'
]);

addRole('Fantasy', 'Dragon Rider', [
  'Fireproof iridescent dragon-scale armor molded to chest and shoulders',
  'Heavy leather aviator flight helmet with amber glass tinted goggles',
  'Reinforced saddle-leather riding breeches with inner-thigh friction patches',
  'Thermal-insulated shearling flight cloak with wind-buckled chest straps',
  'Spurred dragonback riding boots with stirrup-locking brass heels'
], [
  'Dragon-guiding reins crafted from braided titanium wire and padded leather',
  'Twelve-foot dragon lance with a barbed tip for aerial combat',
  'High-pitched carved bone whistle for calling dragon mount from the clouds',
  'Heavy canvas satchel filled with cured volcanic meat treats for dragon training',
  'Detailed parchment map of high-altitude sky currents and floating islands'
]);

console.log('Action, Sci-Fi, Fantasy loaded.');

fs.writeFileSync('./scripts/mapP2.json', JSON.stringify(map, null, 2));
