import fs from 'fs';
import { FILE_HEADER } from './dataHeader.mjs';

// Load previously compiled genres (Action, Sci-Fi, Fantasy, Horror)
import './buildPart3.mjs';
const p3 = JSON.parse(fs.readFileSync('./scripts/mapP3.json', 'utf8'));
const map = { ...p3 };

function addRole(g, r, o, p) {
  if (!map[g]) map[g] = {};
  map[g][r] = { outfits: o, props: p };
}

// ==========================================
// 5. NOIR (20 Roles)
// ==========================================
addRole('Noir', 'Private Eye', [
  'Wrinkled tan gabardine trench coat with storm flaps, epaulets, and tightened belt',
  'Classic felt fedora with a wide black grosgrain ribbon pulled low over furrowed brow',
  'Faded white Oxford shirt with rolled-up sleeves and loosened dark knit necktie',
  'Charcoal herringbone wool suit trousers with suspenders and deep pockets',
  'Distressed wingtip leather brogues scuffed from late-night stakeouts'
], [
  'Snub-nosed .38 Special revolver in a worn leather shoulder holster',
  'Silver engraved Zippo lighter with satisfying metallic click',
  'Crumpled pack of unfiltered Lucky Strike cigarettes with a few bent sticks',
  'Spiral-bound stenographer notepad filled with suspect alibis and street addresses',
  'Heavy cut-crystal tumbler of rye whiskey sweating on a water-stained desk'
]);

addRole('Noir', 'Femme Fatale', [
  'Backless midnight-black silk satin evening gown with a high leg slit and diamond halter',
  'Floor-length emerald velvet cocktail dress with draped cowl neckline and corseted waist',
  'Dramatic wide-brimmed black straw picture hat paired with a spotted mesh veil',
  'Sheer black silk stockings with dark back seams and garter clips',
  'Opulent silver fox fur stole draped carelessly over bare shoulders'
], [
  'Mother-of-pearl handled pearl-handled .25 ACP pocket pistol hidden in garter',
  'Long black lacquered cigarette holder with gold filigree tip',
  'Vintage crystal atomizer bottle filled with intoxicating French jasmine perfume',
  'Diamond tennis bracelet with a discreet hidden microfilm compartment',
  'Black enamel powder compact with a cracked mirror and secret compartment'
]);

addRole('Noir', 'Crooked Cop', [
  'Wrinkled metropolitan police patrol uniform with tarnished brass buttons and sweat stains',
  'Heavy blue wool police overcoat with department shoulder patches and radio loops',
  'Peaked police visor cap with a scratched silver badge and grease-stained headband',
  'Stiff leather Sam Browne duty belt laden with handcuff case and baton ring',
  'Heavy black leather patrol boots with scuffed steel toes'
], [
  'Heavy 4-inch nickel-plated service revolver with walnut grips',
  'Solid hardwood police nightstick weighted with lead in the tip',
  'Pair of heavy nickel-plated peerless chain handcuffs with universal key',
  'Thick manila envelope bulging with unmarked $100 payoff bills',
  'Pewter pocket hip flask filled with confiscated contraband gin'
]);

addRole('Noir', 'Jazz Singer', [
  'Shimmering midnight-blue sequin mermaid dress that catches the spotlight',
  'Slinky gold lame bias-cut gown with delicate spaghetti straps and low back',
  'Long white satin opera gloves reaching all the way past the elbows',
  'Triple-strand faux pearl choker necklace with a sparkling rhinestone clasp',
  'Glittering open-toe satin heels with ankle strap buckles'
], [
  'Vintage 1940s chrome Shure 55 Unidyne standing microphone on round cast-iron base',
  'Custom velvet-lined case holding hand-annotated sheet music and lyrics',
  'Chiffon handkerchief embroidered with initials and stained with red lipstick',
  'Delicate gold cigarette case engraved with music notes and a personal dedication',
  'Stemmed martini glass with a green olive on a silver toothpick'
]);

addRole('Noir', 'Hardboiled Detective', [
  'Heavy charcoal wool double-breasted suit worn without an ironed press',
  'Stout waterproof macintosh raincoat with deep cavernous pockets for evidence',
  'Grey wool fedora with a notched brim and rain-drenched crease',
  'Dark burgundy silk tie stained with faint coffee spots',
  'Scuffed black leather bluchers with worn down heels'
], [
  'Heavy Colt .45 semi-automatic pistol in molded leather cross-draw holster',
  'Brass pocket magnifying glass with 10x ground optical lens',
  'Official stamped police homicide detective shield in flip-open leather wallet',
  'Brass flask of high-proof bourbon with dented metal cup',
  'Crushed pack of Chesterfield cigarettes and wooden sulfur matchbook'
]);

addRole('Noir', 'Mob Boss', [
  'Tailored double-breasted chalk-stripe charcoal Italian wool suit with peak lapels',
  'Silk paisley necktie pinned with a genuine solitaire diamond stickpin',
  'Immaculate camel-hair polo overcoat with broad lapels and horn buttons',
  'Crisp white pocket square folded in a precise presidential fold',
  'Custom two-tone wingtip spectator oxfords shined to a mirror gloss'
], [
  'Heavy gold pinky ring set with a black onyx stone and carved initial',
  'Gold-plated 1928 Thompson submachine gun with a 50-round drum magazine',
  'Fine Cuban cigar with gold paper band in a cedar-lined leather case',
  'Solid 18k gold Dunhill rollagas lighter with custom guilloche engraving',
  'Hand-carved polished malacca walking cane with solid silver bulldog handle'
]);

addRole('Noir', 'Speakeasy Bartender', [
  'Crisp white collared shirt with vintage striped elastic sleeve garters on upper arms',
  'Pinstripe gray waistcoat worn unbuttoned at the lowest button',
  'Heavy starched white canvas bistro apron tied snugly around waist',
  'Dark pressed trousers with sharp creases and coin pocket',
  'Comfortable black leather service oxfords with non-slip rubber soles'
], [
  'Vintage three-piece stainless steel cocktail shaker with built-in strainer',
  'Heavy wooden bar muddler and twisted-stem silver bar mixing spoon',
  'Sawed-off double-barrel 12-gauge shotgun mounted beneath the bar counter',
  'Glass bottle of house-made aromatic Angostura bitters with cork dropper',
  'Brass bar bell and key to the hidden basement booze trapdoor'
]);

addRole('Noir', 'Newspaper Reporter', [
  'Rumpled brown tweed three-piece suit with ink-stained right cuff',
  'Classic newsman fedora with a white laminated "PRESS" card tucked in the hatband',
  'Loose-fitting wool trench coat with deep pockets full of pencils and paper rolls',
  'Faded blue chambray shirt open at the collar with crooked necktie',
  'Durable leather walking shoes with road-tested soles'
], [
  'Vintage Speed Graphic press camera with big round flashbulb reflector hood',
  'Reporter flip-top notepad stuffed with handwritten lead notes and quotes',
  'Black enamel Parker 51 fountain pen with gold nib and permanent black ink',
  'Press pass badge stamped by the Daily Chronicle police beat desk',
  'Box of unused magnesium blue flashbulbs in cardboard sleeves'
]);

addRole('Noir', 'Corrupt Politician', [
  'Bespoke three-piece dark navy wool suit tailored by high-end master tailors',
  'Hand-sewn French-cuff dress shirt with heavy gold monogrammed cufflinks',
  'Opulent silk foulard necktie in deep presidential burgundy',
  'Tailored wool cashmere overcoat with black velvet top collar',
  'Handmade calfskin Oxford dress shoes with Goodyear welted leather soles'
], [
  'Fine leather briefcase with double combination locks holding hush-money ledgers',
  'Gold-plated fountain pen used for signing city construction contracts',
  'Engraved gold pocket watch on a heavy gold Albert chain across vest',
  'Official engraved city council seal and mayoral ribbon badge',
  'Crystal decanter of 25-year aged Scotch whiskey on mahogany tray'
]);

addRole('Noir', 'Getaway Driver', [
  'Distressed dark brown goatskin leather flight jacket with ribbed wool cuffs',
  'Heavy black crew-neck thermal sweater over dark denim work jeans',
  'Driving flat cap made of wool tweed pulled down tight over forehead',
  'Reinforced dark leather driving gloves with knuckle ventilation cutouts',
  'Low-profile black leather track shoes for precise pedal feel'
], [
  'Keyring with ignition keys and bypass jumper wires for multiple sedan models',
  'Folded city street map with handwritten red escape routes and roadblock notes',
  'High-precision Swiss stopwatch for timing traffic light cycles',
  'Heavy tire iron and hydraulic scissor jack in trunk bag',
  'Subcompact .32 ACP pistol tucked snugly in waistband'
]);

addRole('Noir', 'Nightclub Owner', [
  'Midnight-blue tuxedo with wide silk satin shawl lapels and silk bow tie',
  'Pleated Marcella front tuxedo shirt with black mother-of-pearl studs',
  'Satin cummerbund fitting snugly over tailored formal dress trousers',
  'Floor-sweeping dark cashmere coat lined with purple silk satin',
  'Patent leather formal opera pumps with grosgrain ribbon bows'
], [
  'Heavy brass key ring holding keys to the VIP private card rooms and office safe',
  'Thick roll of hundred-dollar bills bound with a silver dollar clip',
  'Gold-plated table lighter sitting on a polished marble desk',
  'Leather-bound reservation ledger listing city elite and underworld figures',
  'Crystal coupe glass filled with chilled vintage French champagne'
]);

addRole('Noir', 'Police Captain', [
  'Crisp tailored navy blue officer dress uniform with gold braid on visor brim',
  'Heavy wool command trench coat with brass star buttons on epaulets',
  'Starch-collared blue uniform shirt with gold shield badge on left breast',
  'Polished black leather dress duty belt with high-gloss finish',
  'Mirror-polished black leather military-style parade boots'
], [
  'Engraved gold police captain badge inside a bi-fold leather credential case',
  'Colt Official Police .38 Special revolver with genuine stag horn grips',
  'Desk cigar humidor containing imported Havana cigars',
  'City crime precinct district map with red pushpins marking active crime scenes',
  'Sturdy black wooden desk gavel for keeping precinct order'
]);

addRole('Noir', 'Shady Pawnbroker', [
  'Stained wool cardigan sweater with leather elbow patches and sagging pockets',
  'Faded striped work shirt with frayed collar and no necktie',
  'Heavy denim shop apron loaded with jewelers loupes, files, and scales',
  'Baggy dark trousers held up by wide canvas suspenders',
  'Worn leather slippers with scuffed toes and rubber heel caps'
], [
  '10x triplet jeweler loupe on a blackened brass wire neck cord',
  'Precision balance beam gold scale with brass gram weights in velvet box',
  'Acid testing stone and bottle of nitric acid for testing gold purity',
  'Heavy steel ledger book containing pawn tickets and serial numbers',
  'Short-barreled shotgun mounted beneath the reinforced pawnshop counter'
]);

addRole('Noir', 'Underground Boxer', [
  'Frayed satin fighting trunks with blood-stained white side stripes',
  'Heavy grey fleece zip hoodie with the sleeves roughly cut off at the shoulders',
  'High-top leather boxing boots with scuffed toes and tight white laces',
  'Distressed wool peacoat thrown over shoulders between illegal fights',
  'Raw cotton hand wraps stiffened with dried sweat and tape'
], [
  'Worn 16oz leather training gloves with split padding and cracked leather',
  'Molded rubber mouthguard stored in a dented tin case',
  'Heavy iron skipping rope with wooden ball-bearing handles',
  'Roll of athletic zinc oxide tape and bottle of smelling salts',
  'Small brown envelope of crumpled cash won from an underground bout'
]);

addRole('Noir', 'Forensic Doctor', [
  'Heavy brown tweed jacket smelling of formaldehyde and pipe tobacco',
  'Rubberized black laboratory apron worn over a white physician smock',
  'Thick tortoiseshell reading spectacles hanging from a black cord',
  'Charcoal wool trousers with cuffs turned up against morgue floor fluids',
  'Stout leather clinical shoes with non-slip thick crepe soles'
], [
  'Stainless steel forensic pathology autopsy tool roll with scalpels and probes',
  'Vintage glass jar containing preserved crime evidence tissue in formalin',
  'Leather-bound autopsy report ledger with anatomical drawings and bullet trajectories',
  'Heavy brass monocular microscope in a fitted mahogany carrying box',
  'Glass dropper bottle of Luminol solution for revealing invisible blood traces'
]);

addRole('Noir', 'Cigar-Smoking Informant', [
  'Moth-eaten wool newsboy cap pulled low to obscure facial features',
  'Oversized rumpled tweed overcoat with mismatched plastic and bone buttons',
  'Faded thermal waffle-knit undershirt beneath a grease-stained work shirt',
  'Scuffed corduroy trousers with worn knees and fraying hems',
  'Beaten leather work boots tied with frayed yellow boot laces'
], [
  'Cheap half-smoked cigar stub clamped perpetually in corner of mouth',
  'Box of wooden Ohio Blue Tip kitchen matches for lighting cigars',
  'Crumpled slip of paper with a scribbled pier warehouse address and time',
  'Brass subway tokens and nickels jingling loosely in coat pocket',
  'Pocket transistor radio tuned to local police scanner dispatch frequencies'
]);

addRole('Noir', 'Cab Driver', [
  'Distressed brown leather bomber jacket with faux-shearling fleece collar',
  'Checkered cabbie flat cap with a stiff visor and union membership badge',
  'Heavy flannel plaid work shirt over a white ribbed tank top',
  'Rugged denim trousers with reinforced pockets for coin changers',
  'Comfortable leather driving shoes with worn rubber grip soles'
], [
  'Mechanical four-barrel coin changer dispenser clipped to waist belt',
  'Detailed city street atlas book with torn edges and marked detour routes',
  'Tire thumper wooden club stored beside the driver seat for defense',
  'Heavy brass cab medallion plate bolted to dashboard',
  'Thermos flask of black coffee and a box of stale glazed donuts'
]);

addRole('Noir', 'Safe Cracker', [
  'Tight-fitting black cashmere turtleneck sweater designed for silent movement',
  'Tailored dark charcoal wool trousers with hidden interior tool pockets',
  'Thin leather gloves made of supple kidskin for maximum tactile fingertip feel',
  'Dark trench coat with sound-dampening silk lining to conceal heavy tools',
  'Soft rubber-soled sneak shoes designed to leave minimal footprint traces'
], [
  'Medical-grade acoustic stethoscope with brass bell for listening to tumblers',
  'Custom high-torque electric safe drill with diamond-tipped core bits',
  'Set of precision steel dial manipulators and feeler gauges in suede roll',
  'Vial of liquid nitroglycerin wrapped in shock-absorbing felt padding',
  'Miniature battery-powered inspection mirror with flexible neck'
]);

addRole('Noir', 'District Attorney', [
  'Tailored three-piece navy blue pinstripe suit with sharp razor-edge creases',
  'Starched white collar shirt with gold collar bar and conservative silk tie',
  'Heavy camel-hair overcoat draped across shoulders with dignity',
  'Gold pocket watch with fob chain looping across vest pocket',
  'Hand-burnished dark oxblood leather Oxford dress shoes'
], [
  'Heavy leather courtroom briefcase packed with Grand Jury indictment files',
  'Gold-plated Parker fountain pen filled with permanent legal blue-black ink',
  'Framed law degree certificate from Columbia Law School',
  'Wooden presentation gavel given upon election to the District Attorney office',
  'Set of typed grand jury subpoenas stamped with red official wax seal'
]);

addRole('Noir', 'Hotel Detective', [
  'Faded brown houndstooth sports coat with leather elbow patches',
  'Neutral gray dress shirt with button-down collar and loosened brown tie',
  'Classic felt fedora with a sweat-stained inner leather band',
  'Sturdy dark slacks with extra room in the waistband for a concealed firearm',
  'Crepe-soled black leather shoes for silent patrols through hotel hallways'
], [
  'Master brass passkey ring granting entry to all 400 luxury hotel guest rooms',
  'Snub-nosed .32 caliber revolver resting inside a lightweight canvas shoulder rig',
  'Pocket guest register notebook detailing suspicious visitors and room numbers',
  'Silver hotel security badge pinned inside the breast pocket of coat',
  'Pack of mint chewing gum and a small box of safety matches'
]);

console.log('Noir added.');

// Exporting progress
fs.writeFileSync('./scripts/mapP4.json', JSON.stringify(map, null, 2));
