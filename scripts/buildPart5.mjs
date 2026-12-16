import fs from 'fs';
import { FILE_HEADER } from './dataHeader.mjs';

import './buildPart4.mjs';
const p4 = JSON.parse(fs.readFileSync('./scripts/mapP4.json', 'utf8'));
const map = { ...p4 };

function addRole(g, r, o, p) {
  if (!map[g]) map[g] = {};
  map[g][r] = { outfits: o, props: p };
}

// ==========================================
// 6. WESTERN (20 Roles)
// ==========================================
addRole('Western', 'Gunslinger', [
  'Dust-caked canvas duster coat with wind-torn hem and brass snaps',
  'Low-slung double-loop tooled leather gun belt with tied-down leg holsters',
  'Faded red cotton bandanna knotted around neck to block blowing trail dust',
  'Stiff sweat-stained Stetson cowboy hat with a braided horsehair band',
  'High-heeled cowboy riding boots equipped with five-point silver rowel spurs'
], [
  'Matched pair of Colt Single Action Army .45 Peacemaker revolvers with ivory grips',
  'Winchester Model 1873 lever-action rifle strapped in a saddle scabbard',
  'Leather cartridge belt loaded with forty-four brass centerfire rounds',
  'Silver pocket watch with a cracked crystal given by a deceased mentor',
  'Pouch of Bull Durham smoking tobacco and pack of wheat-straw rolling papers'
]);

addRole('Western', 'Town Sheriff', [
  'Pressed wool frock coat in charcoal with velvet lapel trim',
  'Embossed leather badge vest over a starched bib-front white cotton shirt',
  'Stout leather gun belt with a right-hand high-ride holster',
  'Broad-brimmed black felt boss-of-the-plains hat with clean silver band',
  'Polished black leather riding boots with square toes and quiet spurs'
], [
  'Solid silver six-pointed star sheriff badge pinned over left chest',
  'Colt .45 Single Action Army revolver with walnut grips and blued steel barrel',
  'Double-barrel 12-gauge coach shotgun with twin hammers and walnut stock',
  'Heavy iron ring of county jail cell keys on a steel carabiner',
  'Warrant ledger book with stamped wanted posters and telegraph flimsies'
]);

addRole('Western', 'Bank Robbing Outlaw', [
  'Dark wool serape poncho with southwestern geometric patterns thrown over shoulder',
  'Black silk face bandanna with cut eye slits or pulled high over nose',
  'Distressed cowhide work vest worn over a sun-faded indigo denim work shirt',
  'Reinforced canvas work trousers tucked into scuffed trail boots',
  'Battered slouch hat with bullet-grazed brim and sweat stains'
], [
  'Sticks of DuPont dynamite bundled with friction tape and blasting caps',
  'Heavy canvas bank deposit sack stenciled with "FIRST NATIONAL BANK"',
  'Sawed-off double-barrel 10-gauge shotgun on a leather shoulder sling',
  'Pair of nickel-plated Schofield .45 revolvers with walnut grips',
  'Steel pry bar and heavy cold chisel for busting open town bank safes'
]);

addRole('Western', 'Saloon Showgirl', [
  'Cascading ruffled scarlet satin can-can skirt with layered black lace petticoats',
  'Tight-laced red velvet corset embroidered with golden floral scrolls and beads',
  'Ostrich feather showgirl headdress secured to a sparkling rhinestone headband',
  'Sheer black mesh stockings with back seams and red satin garter bands',
  'High-heeled Victorian lace-up dancing boots made of soft kidskin leather'
], [
  'Miniature twin-barrel .41 caliber Remington Derringer pistol hidden in garter',
  'Folding red silk and sandalwood fan painted with wild roses',
  'Silver powder compact with swan-down puff and strawberry lip rouge pot',
  'Beaded velvet drawstring purse filled with silver half-dollars and tokens',
  'Tall cut-glass champagne flute with bubbling sparkling wine'
]);

addRole('Western', 'Gold Prospector', [
  'Heavy duck-canvas overalls encrusted with river silt, mud, and mineral dust',
  'Coarse red wool union suit undershirt with button-down front flap',
  'Crushed felt prospector hat with gold dust settled in the deep crease',
  'Oiled leather miner boots with thick wooden soles and iron toe plates',
  'Frayed suspenders made of heavy woven hemp webbing with leather button tabs'
], [
  'Wide steel gold-panning basin with deep gravity-trap riffles',
  'Forged iron mining pickaxe with a pointed rock-breaking beak',
  'Glass sample vial half-filled with glittering raw gold nuggets and dust',
  'Antique brass balance beam scale for weighing gold ounces against lead weights',
  'Heavy canvas pack saddle loaded on a faithful pack mule'
]);

addRole('Western', 'Cavalry Captain', [
  'Dark navy blue wool cavalry tunic with double rows of eagle brass buttons',
  'Sky-blue wool trousers with a 1.5-inch bright yellow cavalry branch stripe',
  'Heavy forage cap (kepi) with crossed-sabers brass cavalry insignia',
  'Black leather cavalry gauntlets with flared protective cuffs',
  'High black leather cavalry riding boots with brass regulation spurs'
], [
  'Model 1860 light cavalry saber in a polished steel scabbard',
  'Colt Army .44 percussion revolver converted to metallic cartridges',
  'Brass cavalry field bugle with braided yellow cord and tassels',
  'Leather map dispatch case holding military territory reconnaissance charts',
  'High-powered brass three-draw field telescope in leather tube'
]);

addRole('Western', 'Desert Bounty Hunter', [
  'Sun-bleached cowhide duster coat with reinforced leather shoulders',
  'High-collar Mexican buckskin jacket with bone toggle fastenings',
  'Cross-chest twin leather bandoliers loaded with rifle and pistol ammunition',
  'Heavy leather chaps (chaparreras) with brass conchos down outer legs',
  'Wide-brimmed sombrero with horsehair stampede string under chin'
], [
  'Sharps 1874 buffalo rifle with vernier tang sight for extreme long range',
  'Braided rawhide lariat rope coiled on saddle horn',
  'Pair of heavy iron frontier handcuffs with screw-key mechanism',
  'Oilcloth roll of official federal bounty posters marked "DEAD OR ALIVE"',
  'Canteen wrapped in wet burlap to keep desert drinking water cool'
]);

addRole('Western', 'Railroad Baron', [
  'Bespoke three-piece black cashmere suit tailored in Philadelphia',
  'Embroidered gold-silk brocade waistcoat with mother-of-pearl buttons',
  'Stiff white wing-collar shirt with diamond stickpin in silk ascot tie',
  'Floor-length heavy wool overcoat trimmed with Russian sable fur collar',
  'Glossy silk top hat brushed to a deep reflective shine'
], [
  'Solid 18k gold ceremonial railroad spike inscribed with transcontinental date',
  'Engraved gold Elgin pocket watch with heavy double-Albert gold chain',
  'Morocco leather briefcase filled with federal land grant deeds and rail blueprints',
  'Polished malacca walking stick with a 24k gold locomotive engine handle',
  'Fine cedar box of imported Havana Churchill cigars'
]);

addRole('Western', 'Frontier Gambler', [
  'Immaculate black wool frock coat with silk satin shawl lapels',
  'Dazzling white linen ruffled shirt with diamond-faceted onyx studs',
  'Fancy brocade silk vest with delicate floral embroidery in silver thread',
  'Custom-tailored trousers with a discreet interior hideout pocket for cards',
  'High-gloss black leather dress boots with low stacked heels'
], [
  'Deck of vintage Bee poker playing cards with gold foil edge gilding',
  'Spring-loaded brass sleeve holdout apparatus for palming aces',
  'Twin-barrel .41 Derringer pistol tucked inside a vest pocket clip',
  'Stack of carved ivory and clay poker chips in a velvet-lined case',
  'Heavy solid-gold money clip holding a stack of crisp banknotes'
]);

addRole('Western', 'Apache Scout', [
  'Fringed buckskin hunting tunic adorned with traditional glass trade beads',
  'High deerskin moccasin boots reaching to mid-thigh with rawhide soles',
  'Red calico cloth headband holding back thick black hair',
  'Embossed rawhide warrior belt adorned with beaten silver conchos',
  'Wool trade blanket with bold geometric red and black diamond bands'
], [
  'Springfield Model 1873 "Trapdoor" carbine with brass tack decorations',
  'Heavy steel hunting knife with bone hilt in a beaded leather sheath',
  'Sinew-backed osage orange hunting bow and otter-skin arrow quiver',
  'Rawhide tracking canteen wrapped with dried gut string',
  'Pouch of dried pemmican meat and ground mesquite meal'
]);

addRole('Western', 'Stagecoach Driver', [
  'Heavy buffalo-skin winter coat with huge turn-up storm collar',
  'Heavy duck-canvas trousers with reinforced inner legs and seat',
  'Sturdy leather driving coat treated with mutton tallow against rain',
  'Distressed slouch hat tied down around ears with a wool muffler',
  'Thick sheepskin-lined driving mittens with split trigger fingers'
], [
  'Twelve-foot braided leather bullwhip with a hickory grip and silk popper',
  'Short 10-gauge double-barrel Wells Fargo coach gun strapped beside seat',
  'Heavy cast-iron Wells Fargo strongbox with double padlocks',
  'Brass road horn for signaling stage station arrival around blind canyon turns',
  'Kerosene carriage lamps with red and clear glass lenses'
]);

addRole('Western', 'Frontier Blacksmith', [
  'Heavy split cowhide forging apron scarred with glowing iron burns and soot',
  'Heavy blue chambray work shirt with sleeves cut off at the muscular shoulders',
  'Stout canvas work dungarees held up with heavy leather suspenders',
  'Heat-treated heavy leather work boots with thick oak-tanned soles',
  'Black cotton bandanna tied across brow to catch sweat from the forge fire'
], [
  'Heavy eight-pound cross-peen blacksmith hammer with oiled hickory handle',
  'Long curved wolf-jaw tongs for holding red-hot horseshoes in the coals',
  'Set of iron horseshoe blanks and square-headed horseshoe nails',
  'Hardened steel rasp and hoof nippers for shoeing draft horses and mules',
  'Bucket of cold well water for sizzling metal quenching'
]);

addRole('Western', 'Travelling Preacher', [
  'Threadbare black wool frock coat dusted with trail grit and faded by the sun',
  'Stiff white clerical collar worn over a plain black button-down shirt',
  'Wide-brimmed black preacher hat with a plain flat crown',
  'Worn black wool trousers with patched knees from prayer vigils',
  'Dusty black leather walking boots with worn down heels'
], [
  'Heavy brass-clasped King James Bible with ribbon markers and handwritten sermon notes',
  'Portable folding wooden pulpit with carved cross on the front face',
  'Solid silver communion chalice in a protective flannel drawstring bag',
  'Colt .45 Peacemaker revolver concealed beneath the heavy black coat for protection',
  'Tattered hymnal with shape-note gospel music notation'
]);

addRole('Western', 'Saloon Barkeep', [
  'Crisp striped cotton work shirt with red elastic armbands on upper sleeves',
  'Heavy gray woolen vest with a row of small pewter buttons',
  'Long white starched canvas apron reaching from waist down to boot tops',
  'Dark pressed work trousers with deep side pockets for coins',
  'Comfortable flat-soled leather work shoes for long standing shifts'
], [
  'Sawed-off 12-gauge shotgun mounted on hidden spring brackets under bar',
  'Heavy wooden bar bat (bille) weighted with lead shot for brawls',
  'Glass whiskey decanter with etched diamond patterns and lead stopper',
  'Cloth towel for wiping down the beer-splattered mahogany bar top',
  'Heavy brass cash drawer key and cigar box full of silver coins'
]);

addRole('Western', 'Ranch Cattleman', [
  'Heavy split-cowhide riding vest worn over a sturdy plaid twill work shirt',
  'Reinforced heavy-duty denim jeans worn with buckled leather shotgun chaps',
  'Wide-brimmed silver-belly beaver felt cowboy hat with crease',
  'Yellow silk wild rag bandanna knotted in a square buckaroo knot',
  'Handmade tall cowboy riding boots with decorative multi-row top stitching'
], [
  'Forged iron cattle branding iron with the ranch registered cattle mark',
  'Sixty-foot coil of braided rawhide reata rope with leather burner hondoo',
  'Lever-action Winchester Model 1892 carbine in a tooled leather saddle scabbard',
  'Pair of iron five-point star rowel spurs with hand-engraved silver overlay',
  'Tally book with leather cover for counting herd calves and steers'
]);

addRole('Western', 'Borden Town Marshall', [
  'High-grade black broadcloth Prince Albert coat with silk lapel facing',
  'Double-breasted gray wool vest pinned with a silver star-in-a-circle badge',
  'Crisp white dress shirt with stand-up collar and black silk bow tie',
  'Fine black wool dress trousers with tailored creases over boot tops',
  'Mirror-polished black leather dress boots with silver-tipped toes'
], [
  'Nickel-plated Colt .45 Single Action Army revolver with carved eagle grips',
  'Marlin Model 1894 lever-action rifle chambered in .44-40 Winchester',
  'Pair of nickel-plated peerless handcuffs with stamped federal serial numbers',
  'Official town ordinance legal charter book and business tax ledger',
  'Pocket silver tobacco box and gold watch with horse-fob charm'
]);

addRole('Western', 'Mexican Bandito', [
  'Black wool bolero jacket lavishly embroidered with silver thread (charro style)',
  'Tight charro trousers adorned with silver conchos linked down outer seams',
  'Wide-brimmed felt sombrero with ornate silver cord embroidery on brim',
  'Bright red silk sash wound tightly around the waist',
  'Double cross-chest leather bandoliers brimming with high-caliber rifle cartridges'
], [
  'Twin nickel-plated Colt Single Action Army revolvers with carved bone grips',
  'Winchester 1873 rifle with brass tack decorations along the walnut stock',
  'Heavy serrated fighting machete in an embossed leather scabbard',
  'Braided rawhide lasso coiled and tied to saddle flank',
  'Clay jug of authentic Mexican mezcal sealed with beeswax'
]);

addRole('Western', 'Frontier Schoolmarm', [
  'High-necked calico cotton prairie dress with modest white lace collar and cuffs',
  'Crisp white linen apron with deep pockets for chalk and reading spectacles',
  'Knitted wool shoulder shawl in muted forest green pinned with a cameo',
  'Practical lace-up leather ankle boots with sturdy walking heels',
  'Fitted bonnet with stiff brim to shield face from harsh prairie sun'
], [
  'Handheld cast-bronze school bell with turned oak wooden handle',
  'Set of slate boards with soapstone chalk pencils for student spelling lessons',
  'Hardbound copy of McGuffey Fifth Eclectic Reader textbook',
  'Slender hickory pointer rod used for chalkboard geography maps',
  'Woven wicker basket containing fresh apples and paper homework rolls'
]);

addRole('Western', 'Hanging Judge', [
  'Heavy black wool judicial robe worn over a formal three-piece charcoal suit',
  'Starched white wing-collar shirt with a black silk ascot tie and pearl pin',
  'Stout black beaver felt top hat with a wide black grosgrain band',
  'Dark pressed trousers tucked into polished knee-high judicial riding boots',
  'Heavy wool winter greatcoat with silver fox fur collar and horn toggles'
], [
  'Heavy walnut gavel with brass presentation band on striking head',
  'Leather-bound territorial statute law book and federal penal code volume',
  'Official death warrant legal scroll with blank line for governor signature',
  'Twin-barrel .45-70 derringer pistol kept hidden beneath the judge bench',
  'Heavy brass spectacles in a velvet-lined silver-plated case'
]);

addRole('Western', 'Telegraph Operator', [
  'Lightweight green cotton work smock over a striped collarless shirt',
  'Translucent green celluloid eye-shade visor shielding eyes from glare',
  'Black sleeve garters on upper arms to prevent ink stains on cuffs',
  'Comfortable brown wool trousers with suspenders and pocket watch loop',
  'Soft leather low-top shoes suitable for long sedentary shifts'
], [
  'Brass Western Union Morse code telegraph sending key with marble base',
  'Sounder resonator box amplifying incoming rhythmic electrical clicks',
  'Pad of yellow telegraph flimsy paper message forms and carbon paper',
  'Steel fountain pen and bottle of quick-drying black waterproof ink',
  'Roll of Morse code translation punch tape and battery voltage tester'
]);

console.log('Western loaded.');

// Export checkpoint
fs.writeFileSync('./scripts/mapP5.json', JSON.stringify(map, null, 2));
