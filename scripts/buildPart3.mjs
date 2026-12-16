import fs from 'fs';
import './buildPart2.mjs';

const p2 = JSON.parse(fs.readFileSync('./scripts/mapP2.json', 'utf8'));
const map = { ...p2 };

function addRole(g, r, o, p) {
  if (!map[g]) map[g] = {};
  map[g][r] = { outfits: o, props: p };
}

// 4. HORROR (20 Roles)
addRole('Horror', 'Vampire Lord', [
  'Midnight black Victorian evening cape lined with blood-red silk satin',
  'High-collared crushed velvet waistcoat with antique ruby-set filigree buttons',
  'Ruffled white silk poet shirt with antique lace cuffs stained at the wrist',
  'Tailored charcoal wool trousers tucked into mirror-shined calfskin riding boots',
  'Embroidered aristocratic cravat pinned with a bat-winged silver cameo brooch'
], [
  'Cut-crystal goblet filled with warm vintage crimson blood',
  'Heirloom silver signet ring bearing an ancient Romanian ancestral crest',
  'Ebony walking cane concealing a 24-inch triangular steel rapier blade',
  'Carved mahogany pocket watch that has stopped permanently at midnight',
  'Brass key to the subterranean family crypt mausoleum'
]);

addRole('Horror', 'Gothic Countess', [
  'Floor-length Victorian mourning gown of layered black lace, taffeta, and jet beads',
  'Tight-laced satin corset with whalebone stays and black velvet ribbon lacing',
  'Draped sheer black spiderweb lace veil cascading over hair and shoulders',
  'Elbow-length scalloped black velvet opera gloves with jet bead trim',
  'Heavy brocade ballgown with a pleated petticoat and stiffened standing collar'
], [
  'Ornate silver-backed vanity hand mirror that shows no reflection',
  'Antique silver poison ring with a concealed hinged gemstone lid',
  'Velvet-lined jewelry casket holding black pearl and garnet chokers',
  'Mother-of-pearl folding mourning fan with lace filigree edges',
  'Dried black rose preserved in a glass specimen bell jar'
]);

addRole('Horror', 'Cursed Werewolf', [
  'Tattered denim jeans shredded at the shins and knees from violent transformation',
  'Torn red plaid flannel work shirt with bloodied claw punctures across chest',
  'Ripped heavy canvas work jacket hanging by frayed threads across shoulders',
  'Weather-beaten leather motorcycle vest with gouged leather claw marks',
  'Frayed canvas hunting overalls splattered with dried swamp mud and blood'
], [
  'Heavy iron restraint collar with broken chain links around neck',
  'Cracked silver locket containing a portrait of a lost human lover',
  'Dent-marked steel wolf-trap with powerful spring jaws',
  'Pocket silver moon-phase calendar card marked with crimson ink',
  'Carved bone talisman on rawhide cord to suppress lunar bloodlust'
]);

addRole('Horror', 'Final Survivor Girl', [
  'Distressed oversized grey college hoodie stained with soot and dried blood',
  'Mud-caked high-waisted denim jeans with torn knees and grass stains',
  'Frayed canvas utility jacket with ripped sleeves used as makeshift bandages',
  'Scuffed white canvas low-top sneakers tied tightly with double knots',
  'Tank top with frayed straps and soot smudges across collarbone'
], [
  'Dented aluminum baseball bat wrapped in barbed wire and electrical tape',
  'Heavy cast-iron flashlight with flickering yellow beam and dented bezel',
  'Blood-smeared polaroid photograph of deceased teenage friends',
  'Set of rusted cabin keys on a broken plastic keychain',
  'Emergency first-aid roll of gauze and a rusty pair of safety scissors'
]);

addRole('Horror', 'Occult Investigator', [
  'Rumpled heavy herringbone tweed trench coat with smoke-stained lapels',
  'Faded charcoal wool vest over a wrinkled cream dress shirt with loosened tie',
  'Waterproof oiled-canvas rain fedora pulled low over tired eyes',
  'Stout leather wingtip shoes with scuffed toes and rubber storm soles',
  'Waxed cotton field jacket loaded with brass findings and note cards'
], [
  'Tarnished brass pocket magnifying glass with high-magnification quartz lens',
  'Leather-bound journal filled with cryptic charcoal sketches of eldritch sigils',
  'Heavy snub-nosed .38 revolver loaded with silver-tipped hollow-point rounds',
  'Pocket UV ultraviolet blacklight torch for detecting invisible ectoplasm',
  'Ancient Babylonian clay warding tablet wrapped in soft chamois cloth'
]);

addRole('Horror', 'Mad Asylum Doctor', [
  'Stiff white physician lab coat stained with yellow formalin and dried blood',
  'Heavy rubberized surgical apron buckled over a dark tweed waistcoat',
  'High-collared Victorian physician frock coat with deep scalpel pockets',
  'Stained leather restraint straps worn across chest as improvised harness',
  'Formal dark trousers tucked into high waterproof rubber autopsy boots'
], [
  'Heavy brass-and-glass hypodermic syringe loaded with glowing green sedative',
  'Vintage steel bone saw with interchangeable serrated amputation blades',
  'Electro-shock headpiece harness with copper sponge electrode pads',
  'Leather-bound psychiatric patient casebook with mad handwriting and stains',
  'Stainless steel trepanning skull drill with T-handle grip'
]);

addRole('Horror', 'Possessed Nun', [
  'Floor-length black wool monastic habit stained with tears and charcoal ash',
  'Torn white linen wimple and veil revealing wildly unkempt dark hair',
  'Bleached linen scapular embroidered with an inverted crucifix',
  'Tattered prayer shawl with frayed edges and smoldering burn holes',
  'Simple black leather convent shoes with worn thin soles'
], [
  'Heavy wooden rosary with blackened silver crucifix clutched in white knuckles',
  'Latin Bible with furiously scribbled demonic glossolalia margins and torn pages',
  'Brass holy water vial with corroded stopper and sulfurous residue',
  'Smoldering tallow candle that burns with an eerie guttering blue flame',
  'Iron key to the sealed convent bell tower and crypt door'
]);

addRole('Horror', 'Plague Doctor', [
  'Waxed heavy black leather greatcoat treated with pitch and aromatic oils',
  'Iconic curved leather beaked mask with round dark glass viewing lenses',
  'Wide-brimmed black leather physician hat identifying professional medical standing',
  'Elbow-length oiled goatskin gloves ensuring zero skin contact with patients',
  'Floor-sweeping linen cowl protecting neck and shoulders from miasma vapors'
], [
  'Long wooden examination cane with bronze tip for examining infected bodies without touch',
  'Beak chamber filled with fragrant dried lavender, cloves, camphor, and myrrh',
  'Brass-handled surgical lancet for lancing infected black buboes',
  'Tarnished brass fumigation incense burner on a swinging chain',
  'Leather pouch containing dried leeches in damp moss'
]);

addRole('Horror', 'Haunted Dollmaster', [
  'Faded Victorian velvet frock coat with porcelain doll buttons down front',
  'Tailored pinstripe waistcoat over ruffled shirt with frayed antique lace cuffs',
  'Stained leather watchmaker apron fitted with miniature chisel and needle slots',
  'Round brass-rimmed spectacles with multiple swing-down magnifying loupes',
  'Dark wool trousers with patched knees from working on low workshop benches'
], [
  'Vintage porcelain ball-jointed doll with glass eyes that track movement',
  'Box of assorted glass prosthetic doll eyes sorted by human iris colors',
  'Miniature curved surgical needles threaded with real human hair',
  'Carved wooden doll head armature with realistic moving jaw mechanism',
  'Antique winding key for clockwork mechanical porcelain automatons'
]);

addRole('Horror', 'Chainsaw Slasher', [
  'Bloody butcher apron made of heavy rubberized canvas over grease-stained overalls',
  'Crude mask stitched together from cured animal leather and burlap twine',
  'Distressed denim work shirt with torn collar and jagged bloodstains',
  'Heavy steel-toed logging boots caked in thick dried mud and bone fragments',
  'Thick split-cowhide lumberjack work gloves stiffened with grime'
], [
  'Rusted two-stroke gas chainsaw with roaring pull-cord engine and tooth blade',
  'Heavy industrial iron meat hook suspended on a rusty meat-rail chain',
  'Five-gallon dented red jerrycan of high-octane gasoline fuel',
  'Blacksmith forge hammer with heavy square steel head and hickory handle',
  'Sturdy braided hemp hanging noose with thirteen coiled wraps'
]);

addRole('Horror', 'Crypt Gravedigger', [
  'Mud-caked heavy canvas trench coat with patched elbows and fraying hem',
  'Soil-stained corduroy work trousers tied at waist with rough hemp rope',
  'Distressed knit wool watchman cap pulled low over weathered ears',
  'Heavy oiled-leather work boots with iron hobnails in soles',
  'Ragged flannel work shirt with rolled sleeves exposing dirt-ingrained skin'
], [
  'Long-handled iron cemetery shovel with sharpened digging spade blade',
  'Rusted iron crowbar for prying open sealed stone crypt sarcophagi',
  'Smoky kerosene hurricane storm lantern with soot-blackened glass globe',
  'Heavy bundle of rusted wrought-iron graveyard gate skeleton keys',
  'Tattered map of the parish cemetery showing unmarked family plots'
]);

addRole('Horror', 'Voodoo Priestess', [
  'Flowing white and crimson ceremonial robe tied with a bright yellow silk sash',
  'Towering headwrap (tignon) adorned with colorful parrot and rooster feathers',
  'Layered necklaces of polished alligator teeth, snake vertebrae, and glass beads',
  'Embroidered linen skirt dyed in mystical indigo and adorned with cowrie shells',
  'Barefoot with white chalk veve symbols painted across ankles and insteps'
], [
  'Carved wooden staff topped with a dried ram skull and ringing brass bells',
  'Handcrafted burlap poppet voodoo doll pierced with long iron needles',
  'Terracotta bowl filled with dried graveyard dirt and sulfur powder',
  'Bottle of spiced rum infused with fiery habanero peppers and snake venom',
  'Cast-iron ritual machete with blade inscribed with sacred Loa sigils'
]);

addRole('Horror', 'Sewer Ghoul', [
  'Tattered remnants of a decayed funeral suit covered in damp sewer grime',
  'Shredded moldering trench coat encrusted with moss and dried sludge',
  'Frayed burlap sacking wrapped tightly around shoulders and torso',
  'Rotted canvas rags bound around rotting feet and calves with wire',
  'Tattered burial shroud hanging in strips from emaciated limbs'
], [
  'Jagged fractured human femur bone sharpened into a crude stabbing spear',
  'Serrated rusted iron sewer grate bar used as a heavy bludgeon',
  'Rusted tin can filled with collected human teeth and shiny trinkets',
  'Broken water-meter brass gauge repurposed as a knuckle weapon',
  'Burlap scavenger sack filled with gnawed bone marrow fragments'
]);

addRole('Horror', 'Cult High Priest', [
  'Deep crimson and black velvet ceremonial cowl robe embroidered with golden occult eyes',
  'Heavy gold pectoral necklace depicting an ancient cosmic deity with tentacles',
  'Stiff silk chasuble embroidered with eldritch runes that seem to writhe in candlelight',
  'Concealing gold-leaf ceremonial mask with no mouth opening and narrow slit eyes',
  'Floor-length black satin cassock tied with a braided blood-red cord'
], [
  'Wavy-bladed sacrificial ceremonial kris dagger with gold filigree hilt',
  'Ancient vellum tome of unholy invocations bound in black leather with brass clasps',
  'Heavy gold chalice engraved with writhing tentacles for ritual blood libations',
  'Smoking bronze thurible censer emitting intoxicating hallucinogenic blue smoke',
  'Black obsidian altar stone etched with non-Euclidean geometric warding seals'
]);

addRole('Horror', 'Wandering Ghost', [
  'Ethereal translucent Victorian bridal gown that floats and ripples without wind',
  'Tattered chiffon burial shroud trailing wisps of pale glowing mist',
  'Spectral lace veil drifting around hollow eyes and frozen expression',
  'Shredded antique linen nightdress stained with faint ghostly bloodstains',
  'Floating gossamer mourning cape that dissipates into cold vapor at edges'
], [
  'Spectral antique silver locket that opens to reveal a fading ghostly miniature',
  'Chilling cold-spot aura thermometer dropping ambient temperature by 30 degrees',
  'Ghostly music box playing a slow distorted nursery lullaby in the dark',
  'Heavy antique iron door lock that clicks and unlocks on its own',
  'Ethereal white wedding bouquet of perpetually wilting spectral lilies'
]);

addRole('Horror', 'Demonic Summoner', [
  'Tattered black leather duster coat etched with glowing sulfurous sigils along seams',
  'Charred linen tunic with sleeves burned away to reveal scarred forearm runes',
  'Reinforced dark cargo pants fitted with multiple chalk and salt pouch loops',
  'Fingerless leather ritual gloves with brass pentagram studs across knuckles',
  'Heavy combat boots laced with red paracord and stained with ritual ashes'
], [
  'Curved obsidian ritual dagger with goat-horn hilt and blood channel groove',
  'Chunk of red volcanic chalk for drawing the demon-trapping summoning circle',
  'Pouch of sanctified ritual salt mixed with crushed black tourmaline powder',
  'Brass brazier burning sulfur, frankincense, and dried nightshade leaves',
  'Iron-bound grimoire containing true names and bindings of the 72 Goetic demons'
]);

addRole('Horror', 'Forensic Mortician', [
  'Heavy waterproof green rubber autopsy apron worn over clinical blue scrubs',
  'High-collar white lab coat with chemical-resistant cuffs and pen slots',
  'Clear polycarbonate full-face splatter shield with adjustable headband',
  'Heavy-duty nitrile surgical gloves with textured non-slip fingertips',
  'Stout waterproof leather surgical clog shoes with slip-resistant soles'
], [
  'Stainless steel electric oscillating bone autopsy saw with vacuum hood',
  'Roll of surgical stainless scalpels, rib shears, and double-ended aneurysm needles',
  'Mortuary clipboard with cold autopsy case reports and anatomical sketch diagrams',
  'Bottle of commercial formalin embalming fluid with pump infusion cannula',
  'Steel toe-tag punch and roll of numbered forensic morgue identification tags'
]);

addRole('Horror', 'Swamp Creature', [
  'Living shroud of dripping Spanish moss, duckweed, and knotted mangrove roots',
  'Thick slimy amphibious hide covered in mottled olive and swamp-green scales',
  'Decayed remnants of a sunken riverboat captain uniform fused with marsh vegetation',
  'Webbed clawed hands and feet with razor-sharp aquatic talon nails',
  'Glistening bioluminescent fungal patches clinging to broad shoulders and back'
], [
  'Massive rusted ship anchor chain wrapped around massive mossy torso',
  'Petrified cypress wood club encrusted with razor-sharp freshwater clams',
  'Old cracked brass diving helmet encrusted with barnacles and river weeds',
  'Sunken paddle-steamer brass compass caked in dried river silt',
  'Glowing swamp gas will-o\'-the-wisp hovering in a faint ghostly sphere'
]);

addRole('Horror', 'Exorcist Priest', [
  'Classic tailored black wool cassock with thirty-three cloth-covered front buttons',
  'Heavy purple liturgical stole embroidered with golden crosses worn around neck',
  'Dark charcoal wool clerical overcoat with storm collar turned up against rain',
  'Polished black leather oxfords with water-resistant rubber sole inserts',
  'Simple black leather belt buckled with a plain silver-plated tongue'
], [
  'Heavy solid silver crucifix containing a certified first-class holy relic',
  'Latin Rituale Romanum exorcism book with red leather cover and gold ribbon markers',
  'Silver sprinkler (aspergillum) filled with holy water and blessed salt',
  'Concealed audio tape recorder for capturing paranormal EVP voices and growls',
  'Leather-bound kit containing blessed chrism oils and purple prayer ribbons'
]);

addRole('Horror', 'Mummy Sovereign', [
  'Layered linen wrappings soaked in aromatic cedar resin, natron salt, and spices',
  'Gilded pharaonic collar pectoral (wesekh) inlaid with lapis lazuli and carnelian',
  'Golden ceremonial nemes headcloth adorned with the uraeus cobra crest',
  'Tattered royal linen kilt woven with gold leaf threads and sacred hieroglyphs',
  'Golden sandal plates tied with braided papyrus thongs'
], [
  'Crook and flail scepter of divine pharaonic sovereign dominion',
  'Carved alabaster canopic jar topped with the jackal head of Duamutef',
  'Solid gold burial scarab amulet placed over the preserved mummified heart',
  'Papyrus Book of the Dead scroll inscribed with spells for passing the underworld',
  'Carved obsidian khopesh sickle-sword with gold hieroglyphic engravings'
]);

console.log('Horror loaded. Saving checkpoint...');
fs.writeFileSync('./scripts/mapP3.json', JSON.stringify(map, null, 2));
