import fs from 'fs';
import './buildPart13.mjs';

const p13 = JSON.parse(fs.readFileSync('./scripts/mapP13.json', 'utf8'));
const map = { ...p13 };

function addRole(g, r, o, p) {
  if (!map[g]) map[g] = {};
  map[g][r] = { outfits: o, props: p };
}

// ==========================================
// 16. MYSTERY (20 Roles)
// ==========================================
addRole('Mystery', 'Consulting Detective', [
  'Houndstooth tweed Inverness cape coat with detachable shoulder storm flap',
  'Matching tweed deerstalker cap with earflaps tied up with grosgrain ribbon',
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

addRole('Mystery', 'Forensic Pathologist', [
  'Crisp white laboratory coat with embroidered coroner department badge on breast',
  'Sterile surgical scrub suit in hospital blue with breathable short sleeves',
  'Waterproof rubber autopsy apron strapped securely over scrubs',
  'Heavy-duty nitrile surgical gloves resistant to biological fluids and cuts',
  'Anti-static closed-toe medical clogs with non-slip tread for tile floors'
], [
  'Stainless steel bone saw and set of calibrated surgical autopsy scalpels',
  'Digital dictaphone voice recorder for recording real-time post-mortem anatomical findings',
  'Precision electronic organ scale for weighing hearts, lungs, and toxicology samples',
  'Ultraviolet forensic alternate light source lamp for revealing hidden biological fluids',
  'Stainless steel toe tag clips and manila post-mortem autopsy report folders'
]);

addRole('Mystery', 'Paranormal Investigator', [
  'Heavy charcoal canvas field jacket with multiple battery and antenna pockets',
  'Thermal long-sleeve waffle shirt under an adjustable nylon technician vest',
  'Rugged dark cargo pants with reinforced knee pockets for crawling in attics',
  'Stout waterproof hiking boots with quiet rubber soles for night investigations',
  'Fingerless fleece gloves allowing tactile operation of sensitive audio equipment'
], [
  'Electromagnetic field (EMF) meter with five-level LED display and audible chime',
  'Full-spectrum infrared night-vision camcorder mounted on a handheld stabilizer rig',
  'Spirit box radio scanner rapidly sweeping radio frequencies for EVP voice responses',
  'Digital thermal imaging camera displaying real-time cold spots and temperature anomalies',
  'Solid copper dowsing rods and protective pouch of consecrated blessed salt'
]);

addRole('Mystery', 'Private Eye Investigator', [
  'Classic rumpled khaki gabardine trench coat with storm flaps and belted waist',
  'Felt fedora hat tilted forward to cast a dramatic shadow over the upper face',
  'Loose-fitting white dress shirt with unbuttoned top collar and loosened striped necktie',
  'Faded gray wool trousers with belt holster loops over scuffed wingtip shoes',
  'Charcoal wool single-breasted suit jacket worn unbuttoned for quick weapon draw'
], [
  'Smith & Wesson .38 Special snub-nose revolver in a molded leather shoulder holster',
  'Pocket spiral notepad filled with suspect alibis, license plate numbers, and addresses',
  'Miniature Minox spy camera capable of taking 50 photos on subminiature film',
  'Silver hip flask filled with cheap rye whiskey for long cold night stakeouts',
  'Engraved silver Zippo lighter and a crumpled pack of Lucky Strike cigarettes'
]);

addRole('Mystery', 'True Crime Podcaster', [
  'Oversized vintage chunky knit cardigan sweater with tortoiseshell buttons',
  'Comfortable dark stretch denim jeans with stylish cuffed hems',
  'Graphic t-shirt featuring the name of a famous unsolved cold case',
  'Comfortable retro suede sneakers designed for long days walking crime scenes',
  'Stylish oversized tortoiseshell reading glasses with anti-blue-light coating'
], [
  'Broadcast-quality portable podcast microphone with foam windscreen on a desktop stand',
  'Studio monitoring headphones with cushioned earcups and coiled audio cable',
  'High-capacity digital audio recorder with dual XLR inputs and SD card slot',
  'Large cork evidence bulletin board covered in red yarn connecting suspect photos',
  'Thermal insulated travel coffee mug covered in true-crime podcast stickers'
]);

addRole('Mystery', 'Cryptic Librarian', [
  'Floor-length dark emerald velvet cardigan sweater over a high-collared lace blouse',
  'Long pleated wool ankle skirt in deep charcoal with deep hidden side pockets',
  'Tortoiseshell reading spectacles worn on a delicate antique silver neck chain',
  'Soft velvet indoor slippers with quiet leather soles for silent library aisles',
  'Silver chatelaine hanging from the waist carrying keys, scissors, and a magnifying loupe'
], [
  'Heavy iron skeleton key ring granting access to the locked rare manuscripts vault',
  'Ancient leather-bound book of forgotten genealogies and local town murder secrets',
  'Feather duster with a carved ebony handle for cleaning historic parchment archives',
  'Brass magnifying reading glass with 5x magnification and LED rim lighting',
  'Wooden card-catalog drawer pulled from the library filing cabinet filled with cryptic notes'
]);

addRole('Mystery', 'Cold Case Detective', [
  'Faded brown corduroy sport coat with suede elbow patches and notched lapels',
  'Classic Oxford cloth button-down shirt in faded blue with a knit wool necktie',
  'Pleated khaki chinos with tailored cuffs over comfortable brown leather loafers',
  'Worn leather belt with a clip-on gold detective shield badge on the right hip',
  'Heavy wool car coat in deep navy for searching remote wooded burial sites'
], [
  'Thick weathered cardboard cold-case evidence box labeled with a twenty-year-old date',
  'Magnifying loupe and cotton evidence gloves for examining yellowed newspaper clippings',
  'Micro-cassette dictaphone containing the recorded final interview of a missing witness',
  'Glock 19 9mm service pistol in a leather pancake holster',
  'Manila folders containing faded black-and-white crime scene polaroid photographs'
]);

addRole('Mystery', 'Art Forger Appraiser', [
  'Bespoke charcoal wool turtleneck sweater under a tailored black velvet jacket',
  'Tailored dark dress trousers with sharp creases over polished black chelsea boots',
  'Fine silk pocket square tucked neatly into the breast pocket with an artistic flair',
  'Lightweight titanium-framed round designer spectacles with high-clarity lenses',
  'Soft white cotton conservation gloves for handling priceless historical oil paintings'
], [
  'High-powered UV fluorescence flashlight for detecting modern paint repairs on old canvases',
  'Portable X-ray spectrometer for identifying ancient mineral pigments and binding oils',
  'Precision stereomicroscope with digital camera attachment for analyzing brush strokes',
  'Fine sable-hair paintbrush and palette of hand-ground historical pigments in linseed oil',
  'Certificate of authenticity document printed on handmade parchment with wax seal'
]);

addRole('Mystery', 'Gothic Manor Heiress', [
  'Victorian-inspired black mourning gown of heavy silk taffeta with black jet beadwork',
  'High-collared black lace bodice with mother-of-pearl buttons running up the spine',
  'Flowing silk velvet evening cloak lined with dark blood-red silk satin',
  'Antique mourning ring set with black onyx and containing a lock of ancestor hair',
  'Delicate black kidskin gloves buttoned at the wrist with tiny pearl buttons'
], [
  'Heavy forged-iron key to the locked east-wing attic where the family curse originated',
  'Silver-plated hand candlestick holder with a flickering white beeswax candle',
  'Torn handwritten letter revealing an illegitimate sibling and altered family will',
  'Small crystal vial of sweet-smelling almond-scented arsenic poison',
  'Handheld carved ivory fan with black lace trim used to conceal whispered reactions'
]);

addRole('Mystery', 'Cemetery Groundskeeper', [
  'Heavy waxed-cotton barn coat with mud-stained hems and flannel lining',
  'Sturdy dark duck-canvas work dungarees reinforced with double front knees',
  'Heavy distressed leather work boots with deep lugged mud-shedding rubber soles',
  'Battered tweed flat cap pulled low over brow against cold graveyard mists',
  'Heavy cowhide gardening gloves caked with cemetery loam and graveyard soil'
], [
  'Heavy forged-steel trenching spade with sharpened blade and ash-wood D-handle',
  'Heavy brass hurricane lantern with cracked glass chimney burning kerosene oil',
  'Heavy iron key ring with massive keys to Victorian mausoleum wrought-iron gates',
  'Handheld brass wire brush for scraping green moss and lichen off weathered headstones',
  'Leather-bound cemetery burial plot ledger dating back to the eighteenth century'
]);

addRole('Mystery', 'Blackmail Victim', [
  'Tailored bespoke navy executive suit showing signs of nervous sweat and dishevelment',
  'High-end French-cuff dress shirt with top button undone and loosened silk tie',
  'Tailored wool trousers with hands buried deep in pockets clutching secret letters',
  'Mirror-shined Italian leather oxfords tapping nervously on hardwood floors',
  'Luxury gold wristwatch constantly checked every thirty seconds against deadlines'
], [
  'Plain brown envelope containing incriminating photographs and blackmail demand letters',
  'Duffel bag stuffed with five hundred thousand dollars in unmarked twenty-dollar bills',
  'Prepaid burner mobile phone vibrating with ominous anonymous text messages',
  'Gold Montblanc pen with trembling ink strokes on a handwritten confession letter',
  'Small snub-nosed revolver purchased illegally for desperate personal protection'
]);

addRole('Mystery', 'Cryptographer Hacker', [
  'Oversized black fleece hoodie with oversized hood shielding face from overhead cameras',
  'Dark technical cargo joggers with water-resistant zipper pockets for hardware keys',
  'Anti-glare computer glasses with matte black frames and blue-light blocking lenses',
  'Comfortable cushioned skate sneakers designed for twelve-hour terminal sessions',
  'Lightweight compression fingerless gloves for rapid high-speed keyboard typing'
], [
  'Encrypted ruggedized Linux laptop running custom brute-force cipher-cracking scripts',
  'Hardware YubiKey authentication token on a coiled paracord lanyard',
  'Rubber Ducky automated USB keystroke injection tool in a titanium case',
  'High-gain directional Wi-Fi antenna with suction mount for wardriving from cars',
  'Notebook filled with hand-solved mathematical substitution ciphers and frequency charts'
]);

addRole('Mystery', 'Antique Bookstore Owner', [
  'Vintage brown tweed waistcoat with brass buttons over an unbleached linen shirt',
  'Faded forest-green corduroy trousers with leather suspenders and deep pockets',
  'Round tortoiseshell reading spectacles perched at the tip of the nose',
  'Comfortable suede chukka boots with quiet crepe rubber soles for wooden floorboards',
  'Soft wool cardigan with pockets stuffed with bookmarks, receipts, and pencils'
], [
  'Rare seventeenth-century occult grimoire bound in strange leather with iron clasps',
  'Brass paper-knife letter opener shaped like a medieval dagger with engraved runes',
  'Small wooden step-stool with cast-iron brackets for reaching high dusty bookshelves',
  'Magnifying glass with a carved staghorn handle for inspecting bookmaker watermarks',
  'Pewter teapot and cup of Earl Grey tea steaming on a cluttered oak reading desk'
]);

addRole('Mystery', 'Undercover Journalist', [
  'Casual olive-drab utility jacket with concealed hidden interior camera pockets',
  'Comfortable dark wash denim jeans with reinforced pockets for voice recorders',
  'Plain neutral crewneck sweater worn over a concealed lightweight body wire',
  'Low-profile black leather walking shoes designed for fast quiet foot pursuit',
  'Classic newsboy cap pulled down low to obscure facial features in crowds'
], [
  'Miniature audio voice recorder sewn into the interior lining of the jacket cuff',
  'Concealed buttonhole spy camera linked wirelessly to a smartphone in pocket',
  'Press credentials press card from a major metropolitan daily newspaper',
  'Spiral-bound reporter steno notebook filled with rapid shorthand interviews and clues',
  'Encrypted flash drive containing leaked whistleblower financial documents'
]);

addRole('Mystery', 'Suspicious Butler', [
  'Impeccable black formal butler tailcoat tailored with precision and silk lapel facing',
  'High-collared starched white shirt with stiff wing collar and black bow tie',
  'Striped morning dress trousers with razor-sharp creases over polished black dress pumps',
  'White cotton service gloves worn at all times while serving meals and opening doors',
  'Black formal waistcoat with silver pocket watch chain looped across the buttons'
], [
  'Polished heavy silver serving tray with a domed cloche concealing a hidden weapon',
  'Master key ring granting silent access to every locked room in the grand manor',
  'Small glass bottle of bitter almond extract (cyanide) concealed in a waistcoat pocket',
  'Linen service napkin folded precisely over the left forearm',
  'Handwritten guest arrival and departure timetable with exact timestamps'
]);

addRole('Mystery', 'Psychic Medium Charlatan', [
  'Floor-sweeping bohemian dress of layered velvet, silk, and purple chiffon scarves',
  'Turban headdress wrapped in gold lame fabric and pinned with a sparkling glass amethyst',
  'Layered necklaces of faux pearls, glass crystals, and antique brass occult medallions',
  'Wide embroidered silk shawl with beaded fringe draped dramatically over shoulders',
  'Soft velvet slippers embroidered with silver stars and crescent moons'
], [
  'Flawless crystal gazing ball resting on an ornate three-legged brass griffin stand',
  'Concealed pneumatic foot-pump bulb under the carpet for shaking the seance table',
  'Deck of vintage Tarot cards with aged edges and mysterious hand-painted illustrations',
  'Small tin of phosphorus flash powder that ignites in bright smoke with a spark',
  'Secret dossier binder containing biographical notes gathered on wealthy seance clients'
]);

addRole('Mystery', 'Museum Curator', [
  'Tailored dark wool blazer with discreet institutional lapel pin of the museum crest',
  'Crisp light blue Oxford button-down shirt with a silk tie in geometric antique patterns',
  'Pleated charcoal wool trousers with tailored cuffs over polished wingtip shoes',
  'White archival cotton handling gloves for inspecting delicate ancient relics',
  'Fine gold-rimmed reading glasses for examining microscopic artifact inscriptions'
], [
  'Master museum security keycard granting override access to the ancient Egyptian gallery',
  'High-intensity fiber-optic inspection wand for examining hollow bronze antiquities',
  'Museum acquisition register ledger documenting provenance and purchase records',
  'Solid brass magnifying glass with 10x achromatic optical doublet lens',
  'Discreet panic button fob connecting directly to the museum armed security desk'
]);

addRole('Mystery', 'Escaped Convict Sleuth', [
  'Stolen civilian oversized gray raincoat worn over a ripped orange prison jumpsuit',
  'Faded denim work trousers scavenged from a clothesline with muddy frayed cuffs',
  'Worn thermal shirt with soot smudges covering the faded prison stencil numbers',
  'Scuffed oversized work boots with mismatched laces found in an abandoned barn',
  'Dark woolen beanie pulled low over shaved head and scarred brow'
], [
  'Heavy iron crowbar used for breaking into the old warehouse where the real killer hid',
  'Yellowed newspaper clipping detailing the murder for which he was wrongfully convicted',
  'Rusty wire coat hanger bent into a lock-picking bypass tool for padlocks',
  'Half-empty box of matches and a candle stub found in an abandoned railroad boxcar',
  'Handwritten list of three corrupt witnesses who gave false testimony at his trial'
]);

addRole('Mystery', 'Enigmatic Magician', [
  'Immaculate satin-lined black tuxedo with satin peak lapels and tailored tails',
  'Silk top hat with a hidden collapsible spring-loaded false bottom compartment',
  'Starched white pique shirt with pearl studs and matching white pique bow tie',
  'Tailored black trousers with silk satin side braids over patent leather dress shoes',
  'Black velvet cape lined with brilliant scarlet silk that swirls dramatically during turns'
], [
  'Carved ebony wand with solid ivory tips containing a hidden spring-loaded flash sparker',
  'Deck of customized trick playing cards with invisible markings on the card backs',
  'Set of solid chrome linking rings that appear to pass seamlessly through solid metal',
  'Pair of trick handcuffs with a secret magnetic release mechanism in the keyway',
  'Lockbox containing blueprints for an impossible locked-room murder illusion'
]);

addRole('Mystery', 'Crime Scene Cleaner', [
  'Bright yellow heavy-duty Hazmat containment suit with sealed waterproof seams',
  'Full-face respirator mask with dual organic vapor and particulate filter cartridges',
  'Heavy puncture-resistant chemical safety gloves sealed to sleeves with duct tape',
  'Industrial rubber overboots with non-slip aggressive tread for wet bloody tile floors',
  'Heavy-duty nylon equipment belt holding spray bottles, scrapers, and disposal bags'
], [
  'Industrial-strength enzyme biohazard cleaning chemical sprayer with high-pressure nozzle',
  'High-intensity ultraviolet blacklight lamp for revealing cleaned blood splatter patterns',
  'Heavy-duty red biohazard containment bags for disposing of contaminated carpet and clothing',
  'Stainless steel floor scraper for removing dried bodily fluid evidence from floors',
  'Digital camera for documenting cleaned crime scenes before insurance sign-off'
]);

console.log('Mystery loaded.');

// ==========================================
// 17. MUSICAL (20 Roles)
// ==========================================
addRole('Musical', 'Broadway Lead Diva', [
  'Dazzling floor-length evening gown encrusted with five thousand hand-sewn Swarovski crystals',
  'High-slit silk satin gown that catches stage spotlights with an iridescent shimmer',
  'Sparkling rhinestone tiara pinned into a high-glamour theatrical updo hairstyle',
  'Nude mesh character fishnet tights with reinforced heels for dynamic stage choreography',
  'Custom metallic gold leather T-strap character dancing heels with sound-tapping taps'
], [
  'Wireless theatrical head-worn micro-lavalier microphone with flesh-toned skin clip',
  'Hardcover sheet music vocal score marked with personal pencil dynamic notations',
  'Bouquet of two dozen long-stem red roses presented at the final curtain call',
  'Delicate feather boa made of fluffy white ostrich plumes that swirl during dance turns',
  'Silver vanity mirror illuminated with stage bulbs surrounded by theatrical makeup pots'
]);

addRole('Musical', 'Tap Dance Virtuoso', [
  'Two-tone black-and-white pinstriped jazz waistcoat over a crisp white dress shirt',
  'High-waisted tailored tap trousers with suspenders and wide legs for foot visibility',
  'Silk bow tie in bright cherry red matching a vibrant pocket square in the vest',
  'Polished custom black-and-white wingtip tap shoes with aluminum sound-resonation plates',
  'Fitted fedora hat tilted with style, used as a dynamic prop during turning combos'
], [
  'Pair of custom-fitted Capezio tap shoes with steel tele-tone taps for loud rhythms',
  'Can of tap shoe floor wax and fine steel wool for polishing aluminum tap plates',
  'Polished malacca wood cane with a brass knob used for intricate cane-spinning dance routines',
  'Wooden metronome with swinging pendulum for practicing complex syncopated sixteenth notes',
  'Towel embroidered with Broadway theatre logo for wiping sweat between fast dance numbers'
]);

addRole('Musical', 'Opera Maestro Conductor', [
  'Immaculate bespoke black formal tails suit with satin peak lapels and silk lining',
  'High-collared pique formal shirt with starched wing collar and white pique bow tie',
  'Tailored formal black trousers with satin side stripes over mirror-polished dress pumps',
  'Floor-length black velvet opera cape with silver lion-head chain clasp across the neck',
  'White pique formal waistcoat with mother-of-pearl buttons and tailored pocket'
], [
  'Fourteen-inch balance-weighted conductor baton crafted from tapered white birch wood',
  'Massive leather-bound full orchestral conductor score of a four-act grand opera',
  'Gold-plated tuning fork vibrating at precisely 440 Hz for concert pitch tuning',
  'Tortoiseshell spectacles used for reading complex multi-instrument orchestral staves',
  'Fine leather baton case lined with crushed royal purple velvet for storing prized batons'
]);

addRole('Musical', 'Phantom of the Opera', [
  'Iconic sculpted half-face mask of porcelain white covering the right side of the face',
  'Floor-sweeping midnight black wool opera cape lined with shimmering crimson silk',
  'Victorian formal tailcoat of deep black velvet with jet-black satin lapel facings',
  'Starched white dress shirt with ruffled lace cuffs and high standing collar',
  'Polished black leather dress shoes with silent rubber soles for prowling catacombs'
], [
  'Single long-stem red rose tied with a black silk ribbon left in the prima donna dressing room',
  'Original handwritten musical manuscript score of the masterwork "Don Juan Triumphant"',
  'Heavy forged-iron skull cane with a concealed steel rapier blade inside the shaft',
  'Carved mahogany pipe organ console keys played with virtuoso Gothic passion',
  'Heavy rope lasso (Punjab lasso) used for silent strangulation from stage catwalks'
]);

addRole('Musical', 'Cabaret Emcee Host', [
  'Form-fitting cropped tuxedo jacket with velvet lapels and glitter-dusted shoulder seams',
  'High-waisted suspender pants with red satin tuxedo stripes and tight fit',
  'Dramatic painted theatrical makeup: pale white face, arched eyebrows, and dark red lips',
  'Distressed black leather bowler hat worn tilted at an impish, theatrical angle',
  'White bow tie unbuttoned to hang casually around an open-collar collarless shirt'
], [
  'Vintage 1930s chrome broadcast microphone on a telescoping stage floor stand',
  'Carved wooden swagger stick with a polished brass head for pointing at audience members',
  'Stage confetti cannon canister that fires glittering silver foil over the front row',
  'Pair of white cabaret gloves with dramatic elongated fingers for theatrical gestures',
  'Wooden stage gavel used for announcing shocking new cabaret acts from behind the velvet curtain'
]);

addRole('Musical', 'Rock Opera Rebel', [
  'Studded black leather biker jacket covered in safety pins, band patches, and chrome studs',
  'Torn fishnet tank top worn beneath a distressed denim battle vest with frayed armholes',
  'Skin-tight black leather pants with heavy brass zippers down the thighs and knees',
  'Heavy platform combat boots with four chrome buckles and steel-reinforced toe caps',
  'Spiked leather wrist cuffs and heavy silver chain necklaces with padlock pendants'
], [
  'Custom distressed electric guitar with custom humbucker pickups and skull volume knobs',
  'Heavy-duty woven guitar strap studded with chrome pyramid spikes',
  'Wireless guitar transmitter pack strapped to the rear of the guitar strap',
  'Can of black aerosol hairspray and silver face glitter for glam rock stage performances',
  'Distorted overdrive fuzz distortion pedal in a rugged die-cast aluminum stompbox'
]);

addRole('Musical', 'Golden Age Chorus Line Dancer', [
  'Sparkling sequined leotard in royal blue with gold metallic trim along the sweetheart neckline',
  'High-waisted dance shorts with tiered fringe that shimmers with high-kick choreography',
  'Sheer high-gloss flesh-toned theatrical tights designed to withstand athletic leaps',
  'Feathered showgirl headpiece towering two feet high with dyed ostrich and peacock plumes',
  'Custom tan leather chorus character shoes with 2.5-inch heels and reinforced arch support'
], [
  'Giant feathered hand fans made of five-foot dyed pink ostrich plumes on celluloid frames',
  'Sparkling top hat adorned with a silver sequin band used for precision hat-trick routines',
  'Silver-tipped dance cane used for synchronization routines across a forty-person chorus line',
  'Stage dressing room makeup kit containing false eyelashes, spirit gum, and rouge pots',
  'Roll of pink rosin for rubbing on shoe soles to prevent slipping on slick stage floors'
]);

addRole('Musical', 'Street Corner Busker', [
  'Washed vintage denim jacket with worn corduroy collar and rolled-up cuffs',
  'Comfortable faded flannel button-down shirt worn open over a neutral cotton t-shirt',
  'Distressed slim-fit jeans with authentic knee fraying and guitar-pick pocket wear',
  'Worn leather work boots with broken-in soles and scuffed toe caps',
  'Slouchy knit wool beanie cap pulled down comfortably over tousled hair'
], [
  'Acoustic dreadnought guitar with weathered spruce top and authentic pickguard wear',
  'Open hard-shell guitar case lined with crushed blue velvet filled with dollar bills and coins',
  'Harmonica neck holder frame loaded with an A-major diatonic ten-hole harmonica',
  'Spring-loaded quick-change guitar capo clamped securely to the guitar headstock',
  'Small battery-powered portable street amplifier with microphone and aux inputs'
]);

addRole('Musical', 'Grand Prima Ballerina', [
  'Classic stiff pancake tutu crafted from twelve layers of pleated white netting and silk',
  'Fitted silk bodice embroidered with silver bullion thread, crystal beads, and pearls',
  'Sheer pale pink ballet tights fitting flawlessly from waist to toe with no wrinkles',
  'Satin pointe shoes in pale ballet pink with hand-stitched leather soles and satin ribbons',
  'Delicate feathered swan crown headdress pinned securely to an immaculate high ballet bun'
], [
  'Block of solid pine rosin in a wooden tray for crushing and coating pointe shoe tips',
  'Spool of pink satin ribbon, heavy-duty thread, and curved needle for sewing shoe ribbons',
  'Pair of lambswool toe pads and medical silicone tape for protecting blistered toes',
  'Leg warmers knitted from soft pale gray wool for keeping muscles warm between acts',
  'Bouquet of fresh white lilies presented on stage during solo curtain calls'
]);

addRole('Musical', 'Jazz Age Trumpeter', [
  'Sharp two-piece chocolate brown wool suit with wide peak lapels and padded shoulders',
  'Crisp cream silk shirt with gold collar bar and wide geometric-pattern silk tie',
  'Pleated high-waisted trousers with wide cuffs draping over two-tone spectator shoes',
  'Classic wool snap-brim fedora hat cocked to the side over smoky jazz club lighting',
  'Silk pocket square in burnt orange blooming neatly from the breast pocket'
], [
  'Vintage lacquered brass trumpet with mother-of-pearl valve buttons and custom mouthpiece',
  'Straight mute and cup mute made of spun aluminum for moody smoky club solos',
  'Leather gig bag lined with plush sheepskin holding valve oil and cleaning snakes',
  'Folded sheet music manuscript of a new bebop jazz composition written in pencil',
  'Glass tumbler of Kentucky bourbon whiskey resting atop the stage piano lid'
]);

addRole('Musical', 'French Revolution Rebel Singer', [
  'Tattered red revolutionary wool liberty cap (bonnet rouge) with French tricolor cockade',
  'Loose-fitting coarse linen peasant shirt unbuttoned at the chest with rolled-up sleeves',
  'Striped cotton trousers (sans-culottes) held up by rough hemp rope suspenders',
  'Heavy leather blacksmith apron worn over shirt as makeshift street barricade armor',
  'Heavy wooden clogs (sabots) or worn scuffed leather ankle boots with iron nails'
], [
  'Massive red silk revolutionary battle flag mounted on a heavy wooden pike staff',
  'Single-shot French flintlock pistol tucked securely into the waistband sash',
  'Bundle of printed revolutionary song leaflets with lyrics to "La Marseillaise"',
  'Heavy iron crowbar for tearing up cobblestone streets to construct street barricades',
  'Wooden wine canteen filled with rough red table wine for sustaining street fighters'
]);

addRole('Musical', 'Gospel Choir Director', [
  'Vibrant floor-length choir robe of royal purple satin with gold stole and cuffs',
  'Embroidered gold cross emblem emblazoned across the chest stole of the robe',
  'Crisp white dress shirt with starched collar and gold cufflinks worn beneath robe',
  'Tailored black trousers and mirror-polished black dress oxfords that step to the rhythm',
  'Immaculate white dress gloves worn for directing dynamic vocal entrances and cutoffs'
], [
  'Tuning pipe with chromatic pitch selector for setting starting keys for the choir',
  'Leather-bound gospel hymnal filled with handwritten four-part vocal arrangements',
  'Small wooden director podium with brass sheet music holder and microphone mount',
  'Embroidered handkerchief used for wiping brow during energetic shouting songs',
  'Wireless lapel microphone transmitting powerful spoken exhortations to the congregation'
]);

addRole('Musical', 'Tango Virtuoso Dancer', [
  'Sleek backless midnight black silk evening gown with a dangerous thigh-high slit',
  'Bodice embellished with intricate black lace overlay and glittering jet crystals',
  'Delicate red silk rose pinned into sleek swept-back dark hair',
  'Sheer black seam back tights emphasizing graceful long leg lines during kicks',
  'Professional Argentine tango shoes in red patent leather with 3.5-inch stiletto heels'
], [
  'Antique hand-painted silk fan that snaps open with a sharp, dramatic sound',
  'Pair of castanets made of polished granadillo hardwood for rhythmic hand clapping',
  'Red silk dance scarf that flows through dramatic partner spins and lunges',
  'Small bottle of shoe sole grip lotion to provide traction on slick wooden dance floors',
  'Stemmed crystal glass filled with dark Argentine Malbec wine'
]);

addRole('Musical', 'Ragtime Honky-Tonk Pianist', [
  'Vertical red-and-white striped bartender vest with polished brass sleeve garters',
  'Crisp white shirt with rolled-up sleeves showing forearm tattoos and wrist mobility',
  'Dark trousers held up by wide black suspenders over scuffed leather work oxfords',
  'Green translucent celluloid visor cap worn tilted to block bright saloon glare',
  'Black bow tie tied loosely around an unbuttoned stiff collar'
], [
  'Upright honky-tonk piano with exposed hammers and tack-modified bright steel sound',
  'Stack of original ragtime piano sheet music by Scott Joplin with colorful litho covers',
  'Brass tip jar filled with crumpled dollar bills, coins, and poker chips',
  'Heavy mug of draft beer with thick white foam resting on the piano casing',
  'Cast-iron piano tuning wrench and rubber mute wedges for tuning saloon pianos'
]);

addRole('Musical', 'Flamenco Soul Bailaora', [
  'Traditional tiered ruffled flamenco dress (traje de flamenca) in fiery crimson and black',
  'Form-fitting bodice that hugs the torso before exploding into voluminous ruffled skirts',
  'Heavy silk Manila shawl (mantón de Manila) embroidered with giant red roses and long fringe',
  'Hair pulled into a severe sleek chignon bun pinned with a high tortoiseshell peineta comb',
  'Sturdy black leather flamenco shoes with dozens of tiny nails embedded in toe and heel'
], [
  'Pair of concert-grade wooden castanets (castañuelas) tuned to high and low pitches',
  'Large hand-held wooden abanico fan with black lace trim that snaps open dramatically',
  'Box of replacement shoemaker nail pins and small cobbler hammer for shoe maintenance',
  'Handmade Spanish acoustic classical flamenco guitar played by accompanying partner',
  'Pouch of crushed chalk for dusting hands before intricate rhythmic finger-snapping'
]);

addRole('Musical', 'Goth-Rock Frontman', [
  'Floor-length velvet Victorian coat in deep raven black with silver spiderweb buttons',
  'Distressed black mesh shirt worn over pale skin adorned with dark symbolic tattoos',
  'Skin-tight black leather jeans laced with silver eyelets and leather cords down the sides',
  'Towering knee-high platform combat boots with eight chrome buckle straps',
  'Dramatic makeup: heavy black kohl eyeliner, pale white foundation, and black lipstick'
], [
  'Vintage Shure 55SH chrome "Elvis-style" microphone on a heavy cast-iron round base',
  'Heavy silver pendant shaped like an intricate Gothic cathedral rose window',
  'Fog machine remote control toggle for enveloping the stage in thick white mist',
  'Custom black velvet microphone cable coiled with dramatic flair on the stage floor',
  'Silver flask engraved with Gothic script filled with clove-infused spiced rum'
]);

addRole('Musical', 'Carnival Accordionist', [
  'Colorful patchwork carnival waistcoat adorned with mismatched brass and mother-of-pearl buttons',
  'Loose-fitting cream linen poet shirt with billowy sleeves tied at the wrists with ribbon',
  'Striped cotton trousers tucked into soft brown leather ankle boots with bells',
  'Felt bowler hat decorated with playing cards, rooster feathers, and shiny gears',
  'Red-and-white polka dot silk scarf knotted playfully around the neck'
], [
  'Chromatic piano accordion with polished red pearloid casing and hand-painted floral bellows',
  'Leather accordion shoulder harness straps with padded velvet backing',
  'Tambourine with natural goatskin head and brass jingles played with the foot',
  'Woven wicker collection basket decorated with colorful ribbons for audience tips',
  'Set of harmonica reeds and pitch pipes in a fitted wooden carrying case'
]);

addRole('Musical', 'Medieval Court Minstrel', [
  'Bi-colored parti-colored wool doublet in saffron yellow and deep forest green',
  'Fitted wool hose in contrasting red and green tucked into soft leather turnshoes',
  'Velvet minstrel cap cocked to the side and adorned with a long silver pheasant feather',
  'Supple deerskin belt with a brass buckle holding a leather pouch and dagger',
  'Linen under-tunic with scalloped dagged hem visible beneath the wool doublet'
], [
  'Eight-course Renaissance lute crafted from maple wood with an intricate carved rosette',
  'Carved wooden recorder flute made of polished boxwood producing sweet melodic tones',
  'Leather-bound illuminated songbook containing handwritten courtly love ballads',
  'Pair of brass finger cymbals and a small wooden tabor drum with stick',
  'Velvet pouch filled with silver coins presented by generous royal court nobles'
]);

addRole('Musical', 'Reggae Roots Singer', [
  'Bright red, gold, and green knitted wool Tam hat gathering long, majestic dreadlocks',
  'Comfortable military fatigue field shirt with embroidered Lion of Judah patch on chest',
  'Distressed faded denim jeans with colorful fabric patches sewn over knees',
  'Comfortable brown leather desert boots with quiet crepe rubber soles',
  'Beaded Rastafarian wristbands and carved wooden peace medallion on a leather cord'
], [
  'Vintage ribbon vocal microphone delivering warm, soulful acoustic vocal tones',
  'Carved Nyabinghi wooden funde drum with natural animal hide head and rope lacing',
  'Heavy bass guitar with flat-wound strings for deep, resonant dub basslines',
  'Smoldering stick of fragrant frankincense incense resting in a brass bowl',
  'Wooden walking staff carved with biblical verses and African spiritual symbols'
]);

addRole('Musical', 'Synthwave Pop Star', [
  'Futuristic oversized holographic metallic jacket with illuminated cyan neon trim',
  'Glossy black vinyl leggings that reflect vibrant stage lasers and LED screens',
  'High-top retro sneakers with glowing LED light-up translucent soles',
  'Geometric visor sunglasses with animated programmable pixel LED displays',
  'Cropped metallic silver crop top with reflective prism coating'
], [
  'Custom keytar synthesizer with shoulder strap and touch-sensitive pitch ribbon',
  'Wireless in-ear monitor receiver pack clipped securely to the waistband',
  'Rack of analog polyphonic synthesizers glowing with retro-futuristic arcade LEDs',
  'Handheld retro boombox with dual cassette decks and chrome graphic equalizers',
  'Neon pink drumsticks with built-in motion sensors that trigger synth drums in air'
]);

console.log('Musical loaded.');

// ==========================================
// 18. SAMURAI (20 Roles)
// ==========================================
addRole('Samurai', 'Feudal Daimyo Lord', [
  'Magnificent lacquered samurai armor (O-yoroi) laced with gold and royal blue silk cords',
  'Imposing kabuto helmet adorned with a massive gilded crescent moon crest (maedate)',
  'Opulent silk brocade haori coat emblazoned with the family clan mon crest on the back',
  'Lacquered iron shoulder guards (sode) and thigh guards (haidate) trimmed with gold leaf',
  'Bear-fur samurai war boots (tsuranuki) designed for mounted cavalry warfare'
], [
  'Masterpiece ancestral katana sword forged by Masamune in a gold-lacquered scabbard',
  'Solid iron war fan (tessen) used for signaling troop maneuvers on the battlefield',
  'Commander baton (saihai) made of lacquered wood with strips of white horsehair',
  'Detailed topographic folding map of feudal Japanese provinces and mountain castles',
  'Gold-lacquered sake cup (sakazuki) used for swearing pre-battle oaths of loyalty'
]);

addRole('Samurai', 'Ronin Wanderer', [
  'Threadbare indigo-dyed cotton kimono (kosode) with frayed hems and patched shoulders',
  'Woven straw conical hat (sandogasa) worn low to obscure facial features from pursuers',
  'Faded black hakama trousers tied with a simple woven cotton obi sash',
  'Traditional woven straw sandals (waraji) bound tightly to bare feet with rice straw cords',
  'Weathered wool traveling cape (manto) worn against biting mountain winds'
], [
  'Battle-tested steel katana and companion wakizashi sword (daisho) thrust through the obi',
  'Hollowed bamboo walking staff with a concealed razor-sharp steel spearhead inside',
  'Cured bamboo water flask (hyotan gourd) filled with rough country sake',
  'Leather coin pouch containing only three copper mon coins and a pair of dice',
  'Whetstone sharpening stone and clove oil bottle for maintaining sword edges in camp'
]);

addRole('Samurai', 'Kunoichi Shadow Assassin', [
  'Form-fitting dark indigo shinobi-shozoku outfit designed for silent nocturnal movement',
  'Black cloth face mask (zukin) leaving only sharp, discerning eyes exposed',
  'Lightweight blackened chainmail (kusari) vest concealed invisibly beneath tunic',
  'Flexible split-toe ninja footwear (jikatabi) with silent rubber-coated soles',
  'Concealed wrist wraps holding slim throwing darts and poison-coated needles'
], [
  'Pair of blackened steel kunai knives used as climbing pitons, prying tools, and weapons',
  'Set of eight-pointed steel throwing stars (shuriken) in a silent canvas pouch',
  'Ceramic smoke bomb that detonates in a thick cloud of sulfurous blinding smoke',
  'Spool of high-tensile black silk wire with a weighted steel hook for scaling castle walls',
  'Small porcelain vial of lethal nightshade poison for coating blade tips'
]);

addRole('Samurai', 'Onna-Bugeisha Heroine', [
  'Elegant yet practical crimson and white silk warrior kimono with shortened sleeves',
  'Lacquered leather chest cuirass (do) molded to allow swift spear-handling thrusts',
  'Pleated black hakama trousers tied high to prevent tripping during rapid footwork',
  'Reinforced silk wrist guards (kote) bound with waxed cords to shield forearms',
  'Traditional straw waraji sandals laced securely over white split-toe tabi socks'
], [
  'Six-foot curved naginata polearm with a gleaming high-carbon steel blade and silk tassel',
  'Concealed kaiken dagger nestled inside the kimono breast fold for self-defense',
  'Small lacquered folding fan adorned with red plum blossoms and steel inner ribs',
  'Ancestral white silk headband (hachimaki) inscribed with the kanji for "indomitable"',
  'Porcelain cosmetics dish filled with traditional crimson safflower lip pigment'
]);

addRole('Samurai', 'Zen Archer (Kyudo Master)', [
  'Pure white cotton kyudo gi top with clean open collar and wide shooting sleeves',
  'Midnight black pleated hakama trousers tied with traditional four-fold obi cords',
  'Supple deerskin three-finger archery shooting glove (yugake) with hardened resin thumb',
  'White cotton split-toe tabi socks worn on polished wooden dojo training floors',
  'Simple cotton headband keeping focused eyes clear of sweat during meditation'
], [
  'Seven-foot asymmetric bamboo and mulberry wood longbow (yumi) treated with natural lacquer',
  'Woven bamboo quiver (yazutsu) holding ten feather-fletched bamboo arrows (ya)',
  'Traditional white target paper (mato) marked with concentric black aiming rings',
  'Block of natural tree rosin and hemp bowstring conditioning wax',
  'Stick of burning sandalwood incense used for timing breathing meditation before release'
]);

addRole('Samurai', 'Shinobi Infiltrator', [
  'Reversible dark blue and autumn leaf camouflage stealth tunic with silent seams',
  'Lightweight blackened steel forearm bracers (kote) equipped with concealed wire reels',
  'Reinforced climbing trousers with hidden thigh pockets for lock picks and caltrops',
  'Split-toe climbing boots with woven straw soles for noiseless walking across nightingale floors',
  'Dark linen hood wrapping head and lower jaw against recognition and night chill'
], [
  'Straight-bladed ninjato short sword with a square iron guard used as a climbing foothold',
  'Forged steel grappling hook (kaginawa) with thirty feet of braided horsehair climbing rope',
  'Pouch of sharp four-pointed steel caltrops (tetsubishi) dropped to puncture pursuer feet',
  'Brass hollow-pipe blowgun (fukiya) loaded with paralyzing poison-tipped paper darts',
  'Handheld bamboo water-pipe snorkel (mizugumo) for breathing underwater in castle moats'
]);

addRole('Samurai', 'Master Swordsmith', [
  'Heavy white cotton smithing tunic stained with charcoal dust and red forge sparks',
  'Heavy indigo-dyed work apron tied tightly around waist with thick rope cord',
  'Traditional eboshi hat worn during sacred ritual metal smelting and quenching',
  'Split-cowhide blacksmith arm guards protecting forearms from molten slag',
  'Stout wooden geta clogs elevating feet off hot forge slag and charcoal floors'
], [
  'Heavy steel forging hammer with balanced wooden handle for folding tamahagane steel',
  'Clay-coated katana blade blank ready for the differential heat-treating quench (yaki-ire)',
  'Sacred shimenawa rice-straw rope with hanging white paper zigzags (shide) over the forge',
  'Pine-charcoal bin filled with selected high-grade tamahagane jewel-steel ore chunks',
  'Water trough filled with mountain spring water for quenching red-hot sword blades'
]);

addRole('Samurai', 'Yamabushi Mountain Monk', [
  'Heavy coarse hemp monk robe in saffron yellow worn over white travel undergarments',
  'Distinctive small black pillbox hat (tokin) strapped to the forehead with cord',
  'Padded vest adorned with six large fluffy woolen pom-poms (yuigesa) across chest',
  'Heavy straw sandals reinforced with deerskin for traversing treacherous mountain trails',
  'Beaded rosary necklace made of 108 polished mountain peach pit beads'
], [
  'Conch shell trumpet (horagai) fitted with a bronze mouthpiece for blowing mountain signals',
  'Six-foot iron-ringed monk staff (shakujo) with jangling brass rings that ward off predators',
  'Curved mountain sickle-sword (naginata) used for defense against mountain bandits',
  'Wooden travel altar box containing consecrated esoteric Buddhist sutra scrolls',
  'Gourd canteen filled with pure glacier meltwater from sacred mountain summits'
]);

addRole('Samurai', 'Sohei Warrior Monk', [
  'Pure white linen cowl wrapped completely around head and neck leaving only eyes visible',
  'Heavy iron-scale armor (haramaki) worn beneath flowing saffron and white monastic robes',
  'Layered pleated black hakama trousers tucked into high white canvas shin wraps',
  'Heavy wooden geta sandals or reinforced waraji straw sandals for charging into battle',
  'Wide braided rope sash tied around waist holding prayer beads and sidearm blade'
], [
  'Massive eight-foot naginata polearm with an eighteen-inch curved razor-sharp blade',
  'Heavy iron monk club (kanabo) studded with blunt iron knobs for crushing enemy armor',
  'Beaded prayer rosary carved from sacred bodhi tree seeds wrapped around weapon wrist',
  'Temple battle banner mounted on a back pole bearing sacred Buddhist battle mantras',
  'Bronze temple bell striker mallet used for summoning warrior monks to the front gate'
]);

addRole('Samurai', 'Edo City Guard Officer', [
  'Crisp dark blue uniform haori coat featuring the official Tokugawa shogunate crest',
  'Reinforced chainmail-lined vest (kusari katabira) worn beneath outer uniform',
  'Dark cotton hakama trousers with tailored pleats over clean white split-toe tabi',
  'Lacquered straw patrol hat (jingasa) with the gold shogunate crest painted on front',
  'Leather duty belt with dedicated holsters for non-lethal apprehension tools'
], [
  'T-shaped iron truncheon (jutte) with a defensive sword-hook prong for trapping katana blades',
  'Two-pronged man-catcher pole (sasumata) for pinning dangerous armed suspects to walls',
  'Long-handled sleeve-entangler pole (sodegarami) covered in barbed iron hooks',
  'Paper lantern mounted on a bamboo pole with the district police precinct crest',
  'Official wooden arrest warrant wooden tablet stamped with the Shogunate official seal'
]);

addRole('Samurai', 'Tea Ceremony Master', [
  'Immaculate silk montsuki kimono in muted charcoal gray adorned with five family mon crests',
  'Formal striped silk hakama trousers pressed with razor-sharp ceremonial pleats',
  'Fine white silk under-kimono with pristine white collar framing the neck',
  'Clean white split-toe tabi socks worn for walking softly on natural tatami mats',
  'Simple folded silk fan (sensu) held discreetly in the right hand during formal greetings'
], [
  'Ancient raku tea bowl (chawan) crafted with intentional wabi-sabi imperfect beauty',
  'Finely carved single-joint bamboo tea scoop (chashaku) for measuring powdered matcha',
  'Delicate split-bamboo tea whisk (chasen) with eighty curved fine bamboo tines',
  'Cast-iron kettle (tetsubin) whistling softly atop a bed of glowing white charcoal ash',
  'Lacquered tea caddy (natsume) holding premium stone-ground Uji green tea powder'
]);

addRole('Samurai', 'Duelist Master of the Blade', [
  'Simple undyed linen kimono showing sweat stains from ten thousand hours of practice',
  'Faded dark hakama trousers tied with a weathered raw silk obi belt',
  'Straw sandals bound with hemp cords worn smooth at the ball of the foot from pivot turns',
  'White cotton cloth headband (hachimaki) tied tightly around brow to capture sweat',
  'Sleeves tied back with a purple cord (tasuki) to free the arms for lightning-fast draws'
], [
  'Hand-forged steel katana with a pristine mirror-polished edge and subtle hamon wave line',
  'Solid red-oak wooden training sword (bokken) balanced perfectly for full-contact kata',
  'Silk sword-cleaning cloth and container of fine uchiko polishing powder',
  'Wooden scabbard (saya) finished with traditional matte black roiro lacquer',
  'Small ceramic flask of fragrant camellia oil for rust-proofing high-carbon steel'
]);

addRole('Samurai', 'Castle Siege Commander', [
  'Heavy red-lacquered iron plate armor (tosei-gusoku) with bullet-resistant breastplate',
  'Magnificent kabuto helmet crowned with golden dragon horns and red yak-hair fringe',
  'Heavy silk commander surcoat (jinbaori) with gold brocade dragon motifs on the back',
  'Segmented iron arm guards and thigh plates designed to withstand artillery shrapnel',
  'Heavy leather riding boots reinforced with riveted brass studs on the shins'
], [
  'Matchlock arquebus musket (tanegashima) with brass serpentine firing lock mechanism',
  'Lacquered wooden powder flask with brass measuring spout for quick reloading',
  'Detailed castle architectural blueprint showing moats, gatehouses, and blind spots',
  'Brass signaling trumpet for coordinating siege cannon bombardments across castle walls',
  'Heavy iron war fan inscribed with tactical Sun Tzu military stratagems'
]);

addRole('Samurai', 'Yakuza Syndicate Boss', [
  'Bespoke silk kimono worn loosely to reveal full-body irezumi dragon and koi tattoos',
  'Heavy black silk haori coat lined with a hidden hand-painted painting of a fierce tiger',
  'Fine striped silk hakama trousers over polished wooden two-tooth geta clogs',
  'Wide gold-threaded obi sash wrapped tightly around the waist',
  'Gold signet ring worn on the pinky finger (or missing pinky finger from yubitsume ritual)'
], [
  'Short concealed wakizashi sword hidden inside a carved natural bamboo cane (shikomizue)',
  'Pair of bone gambling dice and a lacquer cup used for high-stakes cho-han games',
  'Wooden gambling account ledger recording loans, territories, and syndicate tributes',
  'Thick stack of gold ryo coins tied in an embroidered silk money pouch',
  'Porcelain sake decanter and small cups for conducting sakazuki brotherhood ceremonies'
]);

addRole('Samurai', 'Shinto Shrine Priestess', [
  'Pure white kimono top (kosode) symbolizing spiritual purity and dedication to the kami',
  'Bright scarlet red pleated hakama trousers (hibakama) reaching down to the ankles',
  'Hair gathered in a long low ponytail bound with traditional white washi paper cords',
  'Clean white split-toe tabi socks worn for walking softly on polished cedar floorboards',
  'Delicate floral hair ornaments crafted from silver wire, pearls, and red silk ribbons'
], [
  'Ceremonial Kagura bell wand (suzu) with three tiers of brass bells and five-colored ribbons',
  'Purification wand (haraegushi) made of a wooden staff with streaming white paper zigzags',
  'Wooden sacred bow (azusa yumi) used for shooting spiritual arrows to banish demons',
  'Porcelain offering dish filled with polished white rice, pure salt, and sacred water',
  'Lacquered wooden box containing wooden fortune slips (omikuji) and protective amulets'
]);

addRole('Samurai', 'Kabuki Theatrical Actor', [
  'Towering multi-layered silk kimono with padded hems and gold bullion dragon embroidery',
  'Dramatic kumadori stage makeup: stark white base with bold red and black warrior lines',
  'Massive flowing theatrical lion wig of pure white or scarlet horsehair reaching to the knees',
  'Wide gold-brocade obi sash tied in an enormous dramatic bow at the back',
  'High black-lacquered platform geta clogs designed to accentuate grand stage poses (mie)'
], [
  'Pair of large stage folding fans painted with dramatic rising suns and cherry blossoms',
  'Wooden stage clappers (hyoshigi) struck together rapidly to signal dramatic climaxes',
  'Props sword with an oversized wooden blade and gold foil fittings for stage combat',
  'Intricately carved Noh demon mask (hannya) expressing terrifying theatrical rage',
  'Makeup mirror kit containing traditional rice powder, vermilion pigment, and makeup brushes'
]);

addRole('Samurai', 'Blind Swordsman Masseuse', [
  'Simple indigo-dyed hemp traveling kimono with worn sleeves and patched knees',
  'Woven bamboo hat tied with a faded cloth cord worn tilted to shade sightless eyes',
  'Plain dark cotton hakama tied with a simple woven sash',
  'Sturdy straw waraji sandals worn over bare feet coated with road dust',
  'Simple cotton shoulder pack holding massage oils, acupuncture needles, and rice cakes'
], [
  'Cane sword (shikomizue) with a natural bamboo exterior hiding a razor-sharp inverted blade',
  'Set of silver acupuncture needles in a velvet roll used for healing and tactical pressure points',
  'Pair of weighted gambling dice for detecting cheating dice-rollers in gambling dens',
  'Clay bottle of soothing herbal massage oil used for legitimate masseuse trade',
  'Small wooden massage tapping hammer used for relieving stiff shoulder muscles'
]);

addRole('Samurai', 'Nightingale Floor Architect', [
  'Practical navy blue carpenter jacket (happi) with carpentry guild crest on back',
  'Durable cotton work trousers with reinforced double knees for kneeling on floor joists',
  'Cotton split-toe worker boots (jikatabi) with rubber soles for gripping timber frames',
  'Wide leather tool belt fitted with specialized chisels, gauges, and marking pens',
  'Indigo sweatband tied tightly around forehead to keep sawdust out of eyes'
], [
  'Set of Japanese pull saws (nokogiri) with razor-sharp hardened steel teeth',
  'Precision ink marking line (sumitsubo) carved from wood shaped like a turtle',
  'Forged steel mortise chisels (oiri nomi) with white oak handles and steel striking hoops',
  'Architectural scroll blueprints detailing secret acoustic squeaking floor clamps',
  'Wooden pitch box containing dried pine resin and iron clamps for tuning floor squeaks'
]);

addRole('Samurai', 'Falconer to the Shogun', [
  'Fine green and brown silk hunting kimono tailored for outdoor equestrian pursuits',
  'Heavy leather hawking gauntlet worn on the left arm to protect from razor-sharp bird talons',
  'Tailored riding hakama trousers designed for mounting spirited Japanese horses',
  'High leather falconry boots with reinforced toe caps and supple ankle flex',
  'Silk hunting jacket embroidered with the three-hollyhock mon crest of the Shogun'
], [
  'Trained Japanese mountain hawk-eagle perched proudly upon the heavy leather gauntlet',
  'Intricately dyed leather falconry hood (zukin) adorned with tiny silk pompoms',
  'Small silver falconry bells (suzu) attached to the bird tail feathers with leather bewits',
  'Lacquered wooden falconry lure (hadori) shaped like a bird with real pheasant wings',
  'Pouch of fresh quail meat strips used for rewarding successful high-altitude strikes'
]);

addRole('Samurai', 'Fallen Samurai (Akunin)', [
  'Scarred and broken black armor plates laced with frayed and bloodstained red cords',
  'Battered kabuto helmet missing its crest with deep sword gouges in the iron bowl',
  'Dark tattered kimono with burned edges worn beneath rusted chainmail',
  'Mismatched armor greaves tied with rough hemp rope around bruised shins',
  'Heavy war boots caked with ash and mud from burned mountain villages'
], [
  'Heavy notched katana sword with dried blood in the fuller and a worn cord grip',
  'Heavy two-handed war cleaver forged from broken naginata blades',
  'Pouch of stolen gold koban coins taken from ambushed merchant caravans',
  'Terrifying broken half-mask (mempo) painted with a jagged demon grin',
  'Flask of fiery distilled liquor used for dulling pain and celebrating cruel victories'
]);

console.log('Samurai loaded.');

// Export checkpoint
fs.writeFileSync('./scripts/mapP14.json', JSON.stringify(map, null, 2));
