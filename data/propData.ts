export interface PropCatalogItem {
  label: string;
  text: string;
}

export interface GenrePropCatalog {
  genre: string;
  tagline: string;
  props: PropCatalogItem[];
}

export const PROP_GENRE_CATALOG: GenrePropCatalog[] = [
  {
    genre: 'Action',
    tagline: 'Tactical hardware, espionage cases & high-stakes field gear',
    props: [
      { label: 'Breaching Charge Case', text: 'olive-drab hard-shell breaching case with stenciled serial numbers, brushed aluminum latches, and yellow hazard tape' },
      { label: 'Encrypted Satellite Phone', text: 'ruggedized matte-black encrypted satellite phone with stubby rubberized antenna and cracked tactical screen' },
      { label: 'Titanium Grappling Hook', text: 'folding matte-titanium four-prong grappling hook coiled with braided Kevlar paracord' },
      { label: 'Laser Tripwire Spool', text: 'compact CNC-machined anodized red laser tripwire emitters on a weathered webbing belt clip' },
      { label: 'Ballistic Kevlar Briefcase', text: 'scuffed gunmetal armored courier briefcase fitted with dual combination locks and biometric thumb pad' },
      { label: 'Hydraulic Lockpick Gun', text: 'stainless-steel electromechanical lockpick gun with interchangeable tension wrenches in a canvas roll' },
      { label: 'Military Flare Pistol', text: 'heavy polymer and blued-steel signal flare pistol with brass-rimmed red cartridges' },
      { label: 'Thermal Monocular Scope', text: 'rubber-armored infrared night-vision monocular with amber coated objective lens and rail mount' },
      { label: 'Countdown Timer Detonator', text: 'improvised digital countdown relay wired into a pelleted aluminum housing with exposed red LED digits' },
      { label: 'Armored Flashbang Bandolier', text: 'scuffed matte cylindrical stun canisters strapped inside frayed olive nylon pouches' },
      { label: 'C4 Demolition Block Pack', text: 'twin olive putty charges wrapped in reinforced tape with copper blasting cap leads' },
      { label: 'Tactical Comms Throat Mic', text: 'coiled polyurethane acoustic tube earpiece paired with a scarred push-to-talk shoulder switch' },
      { label: 'Hydraulic Door Ram', text: 'heavy dual-handle black powder-coated steel entry ram with chipped strike face' },
      { label: 'Microfilm Vault Capsule', text: 'waterproof machined brass cylindrical courier capsule sealed with a rubber O-ring' },
      { label: 'Spy Wristwatch Cutter', text: 'chronograph steel diver watch housing a concealed micro-serrated garrote wire bezel' },
      { label: 'Biometric Keycard Rig', text: 'clamshell RFID skimmer tablet wired with copper ribbon cables and alligator clips' },
      { label: 'Carbon Rescue Carabiner', text: 'matte-orange load-rated climbing pulley with scarred steel locking carabiners' },
      { label: 'Smoke Grenade Tri-Pack', text: 'three cylindrical color-coded smoke canisters with pull-ring cotter pins and soot marks' },
      { label: 'Submersible Dive Compass', text: 'oil-filled wrist dive compass and depth gauge in scratched black polymer housing' },
      { label: 'Emergency Med-Trauma Kit', text: 'blood-free crimson ripstop trauma pouch unzipped to show rolled gauze, tourniquet windlass, and trauma shears' },
    ],
  },
  {
    genre: 'Sci-Fi',
    tagline: 'Hard-surface telemetry, cryo hardware & off-world instruments',
    props: [
      { label: 'Cryo-Stasis Sample Vial', text: 'pressurized borosilicate cryo-vial locked in an anodized titanium cage with glowing cyan frost condensation' },
      { label: 'Atmospheric Core Drill', text: 'compact industrial planetary core sampler with fluted tungsten bit and yellow caution stripes' },
      { label: 'Neural Interface Halo', text: 'minimal brushed-white ceramic and copper-trace neural headset with magnetic temple contacts' },
      { label: 'Zero-G Mag Boots Clamp', text: 'articulated electromagnetic boot sole assembly with exposed copper induction coils and scuffed alloy toes' },
      { label: 'Quantum Drive Cell', text: 'hexagonal containment battery cell with amber coolant sight glass and recessed bayonet pins' },
      { label: 'Handheld Bio-Scanner', text: 'slate-grey curved polymer handheld scanner displaying crisp wireframe waveform readouts' },
      { label: 'Holographic Emitter Puck', text: 'machined gunmetal projector disc with faceted quartz lens ring and brushed vent louvers' },
      { label: 'EVA Helmet Sun Visor', text: 'detached gold-vapor-coated polycarbonate EVA helmet faceplate with twin side locking lugs' },
      { label: 'Fusion Torch Welder', text: 'industrial orbital maintenance plasma torch with ceramic nozzle and braided thermal hose' },
      { label: 'Exo-Suit Hydraulic Actuator', text: 'detached titanium hydraulic servo piston stained with hydraulic fluid and laser-etched part numbers' },
      { label: 'Terraforming Soil Probe', text: 'telescoping stainless soil spectrometer spear with ribbed grip and solar trickle strip' },
      { label: 'Data Slate Terminal', text: 'beveled frosted-glass transparent tablet framed in dark gunmetal bumper rails' },
      { label: 'Synthetic Blood Pack', text: 'vacuum-sealed silver foil synthetic plasma IV pouch with barcode telemetry label' },
      { label: 'Subspace Relay Beacon', text: 'fold-out triangular telemetry beacon with spring-loaded whip antennas and strobe dome' },
      { label: 'Ion Thruster Nozzle', text: 'heat-blued titanium micro-thruster bell etched with concentric cooling channels' },
      { label: 'Airlock Override Crank', text: 'heavy knurled red alloy manual airlock wheel wrench stamped EMERGENCY OVERRIDE' },
      { label: 'Stasis Specimen Jar', text: 'thick cylindrical nutrient tank with brass top manifold and suspended translucent bio-sample' },
      { label: 'Radiation Dosimeter Badge', text: 'clipped matte-yellow personal dosimeter strip with analog needle dial and hazard trefoil' },
      { label: 'Modular Oxygen Scrubbers', text: 'twin ribbed carbon-filter canisters linked by a braided stainless pressure regulator' },
      { label: 'Laser Rangefinder Binocs', text: 'angular matte-white orbital survey binoculars with recessed dual optics and digital range dial' },
    ],
  },
  {
    genre: 'Fantasy',
    tagline: 'Forged relics, alchemical vessels & arcane artifacts',
    props: [
      { label: 'Runed Greatsword Hilt', text: 'hand-forged blackened steel crossguard sword hilt wrapped in worn oxblood leather with inlaid silver runes' },
      { label: 'Alchemist Brass Astrolabe', text: 'intricate interlocking tarnished brass astrolabe rings engraved with celestial constellations' },
      { label: 'Wax-Sealed Grimoire', text: 'thick calfskin-bound spellbook secured by rusted iron clasps and three cracked crimson wax seals' },
      { label: 'Dragon-Scale Shield Boss', text: 'dented bronze circular shield center boss hammered with overlapping draconic scale reliefs' },
      { label: 'Crystal Scrying Orb', text: 'flawed smoky quartz sphere resting on a cast-pewter three-clawed tripod stand' },
      { label: 'Apothecary Vial Bandolier', text: 'stitched oiled-leather chest strap holding six corked hand-blown glass potion phials of amber and emerald liquids' },
      { label: 'Elven Silver Horn', text: 'slender spiral-fluted ivory and silver hunting horn carved with delicate leaf filigree' },
      { label: 'Dwarven Runic War-Hammer', text: 'square-faced forged iron warhammer head chased with geometric bronze knotwork on scarred ash haft' },
      { label: 'Enchanted Brass Lantern', text: 'hexagonal wrought-iron storm lantern housing a suspended pale amber ember crystal' },
      { label: 'Crown of Tarnished Gold', text: 'hammered medieval circlet of battered dull gold set with uncut cabochon garnets' },
      { label: 'Cartographer Parchment Tube', text: 'tooled brown leather map cylinder with brass end-caps and protruding deckle-edged vellum scrolls' },
      { label: 'Bone-Handled Ritual Dagger', text: 'wavy Kris-bladed steel ritual knife with yellowed carved antler grip and copper wire wrap' },
      { label: 'Iron Skeleton Key Ring', text: 'heavy forged iron split ring jangling with seven ornate medieval warded dungeon keys' },
      { label: 'Phoenix Feather Quill Set', text: 'faceted pewter inkwell beside a crimson-barbed quill and bronze sealing stamp' },
      { label: 'Stone Hearth Relic Idol', text: 'moss-flecked carved soapstone guardian statuette with chipped nose and soot-darkened base' },
      { label: 'Fletcher Quiver & Arrows', text: 'stiff rawhide cylindrical quiver packed with goose-feather fletched broadhead arrows' },
      { label: 'Guild Signet Ring Box', text: 'velvet-lined walnut keepsake box cradling a heavy engraved gold heraldic signet ring' },
      { label: 'Woodland Druid Staff Head', text: 'gnarled root-twisted rowan wood staff crown bound with copper wire and dried mistletoe' },
      { label: 'Castle Siege Crossbow', text: 'compact steel-prod medieval crossbow with carved walnut tiller and hemp bowstring' },
      { label: 'Holy Thurible Censer', text: 'pierced oxidized bronze incense censer suspended from three blackened iron chains' },
    ],
  },
  {
    genre: 'Horror',
    tagline: 'Uncanny heirlooms, occult tools & analog dread',
    props: [
      { label: 'Cracked Porcelain Doll', text: 'antique bisque porcelain doll head and torso with crazed glaze cracks, missing glass eye, and yellowed lace collar' },
      { label: '16mm Reel Film Projector', text: 'rusted cast-iron vintage home film projector threaded with warped celluloid strip' },
      { label: 'Brass Ouija Planchette', text: 'darkened mahogany heart-shaped planchette with tarnished brass casters and beveled viewing glass' },
      { label: 'Surgical Bone Saw', text: 'antique early-1900s stainless surgical amputation saw with riveted ebony handle and patina stains' },
      { label: 'Reel-to-Reel EVP Tape', text: 'portable scratched leather-cased magnetic tape recorder with dull silver VU needle' },
      { label: 'Asylum Restraint Padlock', text: 'heavy cast-bronze warded institutional padlock stamped with faded ward numbers' },
      { label: 'Melted Black Tallow Candles', text: 'tarnished pewter three-arm candelabrum choked with solidified drips of blackened beeswax' },
      { label: 'Polaroid Evidence Stack', text: 'three faded instant film prints showing warped shadows pinned beneath a rusted paperclip' },
      { label: 'Ritual Goat-Horn Bell', text: 'verdigris bronze handbell with carved bone clapper etched with concentric sigils' },
      { label: 'Vintage Brass Flashlight', text: 'dented ribbed chrome two-cell flashlight throwing a weak warm tungsten beam' },
      { label: 'Apothecary Ether Bottle', text: 'cobalt-blue embossed glass bottle with stained paper apothecary label and ground-glass stopper' },
      { label: 'Rusted Bear Trap', text: 'heavy corroded iron serrated jaw trap crusted with dried clay and dead pine needles' },
      { label: 'Rotary Bakelite Telephone', text: 'cracked black Bakelite desk telephone with frayed cloth-braided receiver cord' },
      { label: 'Taxidermy Crow Specimen', text: 'dusty mounted black raven perched on a split oak plinth under a cloudy glass bell dome' },
      { label: 'Moth-Eaten Velvet Music Box', text: 'inlaid rosewood wind-up music box open to reveal rusted brass comb pins and cracked mirror' },
      { label: 'Iron Branding Stamp', text: 'long soot-blackened wrought-iron rod ending in an archaic circular sigil head' },
      { label: 'Hospital Chart Clipboard', text: 'warped fiberboard medical clipboard holding damp stained intake forms and rusted clip' },
      { label: 'Flesh-Bound Leather Journal', text: 'bloated stitched dark leather notebook sealed with tarnished twine and dried wax drips' },
      { label: 'Broken Pocket Watch', text: 'shattered crystal silver pocket watch stopped at 3:14 with bent brass hands' },
      { label: 'Basement Fuse Box Lever', text: 'oxidized cast-metal ceramic knife-switch breaker panel with frayed cloth wiring' },
    ],
  },
  {
    genre: 'Noir',
    tagline: 'Rain-soaked detectives, brass & mid-century vice',
    props: [
      { label: 'Snub-Nose Detective Case', text: 'felt-lined scratched walnut pistol presentation case holding brass cartridges and oil rag' },
      { label: 'Bakelite Rotary Phone', text: 'gloss-worn black 1940s Bakelite cradle telephone with chrome finger wheel' },
      { label: 'Sterling Cigarette Case', text: 'monogrammed engine-turned sterling silver hinged cigarette case beside a brass trench lighter' },
      { label: 'Cut-Glass Whiskey Decanter', text: 'heavy square crystal bourbon decanter half full of amber spirit with matching tumbler' },
      { label: 'Manual Cast-Iron Typewriter', text: 'black enameled 1940s Underwood typewriter with round glass-rimmed keys and typed ribbon page' },
      { label: 'Fedora Hat & Trench Belt', text: 'rain-damp charcoal wool felt fedora resting beside a folded gabardine trench coat belt' },
      { label: 'Manila Police Case File', text: 'thick dog-eared manila dossier stamped CONFIDENTIAL in faded red ink with mugshot clips' },
      { label: 'Mother-of-Pearl Compact', text: 'art-deco brass powder compact inlaid with cracked mother-of-pearl and lipstick tube' },
      { label: 'Venetian Blind Pull Cord', text: 'dusty brass chain and yellowed cotton pull cord beside a half-empty glass ashtray' },
      { label: 'Press Twin-Lens Camera', text: '1940s Graflex bellows press camera with polished parabolic chrome flashgun reflector' },
      { label: 'Silver Flask & Dice', text: 'dented curved pewter hip flask paired with ivory casino dice and poker chips' },
      { label: 'Diner Porcelain Mug', text: 'thick chipped off-white ceramic diner coffee mug stained with dark espresso ring' },
      { label: 'Brass Banker Desk Lamp', text: 'tarnished brass gooseneck desk lamp with iconic ribbed emerald-green cased glass shade' },
      { label: 'Pearl-Handled Switchblade', text: 'narrow stiletto folding knife with yellowed faux-pearl scales and nickel bolsters' },
      { label: 'Vinyl Jazz 78 RPM Sleeve', text: 'cracked black shellac 78rpm record sliding out of a water-ringed kraft paper sleeve' },
      { label: 'Pawnshop Brass Loupe', text: 'folding brass jeweler loupe resting beside loose pawned gold cufflinks and pawn tickets' },
      { label: 'Train Station Locker Key', text: 'numbered heavy brass luggage tag attached to a worn steel locker key' },
      { label: 'Wiretap Reel Headset', text: 'heavy chrome-banded studio monitoring headphones coiled beside an analog dial meter' },
      { label: 'Velvet Violin Case', text: 'scuffed crocodile-embossed black hard violin case lined in faded burgundy plush velvet' },
      { label: 'Matchbook & Lipstick Glass', text: 'crushed nightclub matchbook tucked beside a crystal rocks glass rimmed with faint crimson' },
    ],
  },
  {
    genre: 'Western',
    tagline: 'Frontier leather, wrought iron & sun-baked dust',
    props: [
      { label: 'Tooled Leather Gun Belt', text: 'hand-carved floral saddle-leather gun belt with brass cartridge loops and tarnished buckle' },
      { label: 'Cast-Iron Branding Iron', text: 'forged iron ranch branding iron dusted in pale alkali trail dirt and soot' },
      { label: 'Battered Tin Coffee Pot', text: 'fire-blackened blue speckled enamel trail coffee pot with bent wire bail handle' },
      { label: 'Brass Telegraph Key', text: 'polished oak-mounted brass Morse telegraph tapper and copper coil sounder' },
      { label: 'Wanted Poster Stack', text: 'creased woodblock-printed broadsheet reward posters curling at the corners in dry twine' },
      { label: 'Brass Prospector Pan', text: 'dented wide copper-rimmed sheet-iron gold panning dish coated in fine river silt' },
      { label: 'Sheriff Five-Point Tin Star', text: 'stamped tarnished nickel five-point marshal badge with bent pin clasp' },
      { label: 'Stag-Horn Bowie Knife', text: 'broad clipped-point forged steel Bowie blade with brass S-guard and scarred stag-antler grip' },
      { label: 'Oiled Canvas Saddlebags', text: 'sun-faded heavy duck-canvas and harness-leather saddlebags with brass roller buckles' },
      { label: 'Kerosene Railroad Lantern', text: 'soot-smoked Dietz wire-cage kerosene storm lantern with thick ribbed clear glass globe' },
      { label: 'Saloon Farrier Card Deck', text: 'dog-eared 1880s pasteboard playing cards beside tarnished silver dollars and bone poker chips' },
      { label: 'Carved Briarswood Pipe', text: 'smoke-darkened carved bent briarwood tobacco pipe beside a stitched leather pouch' },
      { label: 'Double-Bit Timber Axe', text: 'rusted twin-edge iron felling axe head wedged on a sweat-polished hickory handle' },
      { label: 'Wells Fargo Strongbox', text: 'iron-strapped oak stagecoach express strongbox with chipped green paint and brass padlock' },
      { label: 'Rawhide Braided Lasso', text: 'coiled stiff four-plait rawhide lariat rope tied with a weathered honda knot' },
      { label: 'Silver-Inlaid Spurs', text: 'pair of hand-forged blued-steel rowel spurs inlaid with delicate silver scroll overlays' },
      { label: 'Canteen in Wool Blanket', text: 'dented galvanized round trail canteen slung in faded army-surplus wool cover' },
      { label: 'Pocket Watch & Chain', text: 'heavy hunting-case brass railroad pocket watch on a linked vest fob chain' },
      { label: 'Harmonica in Tin Case', text: 'scratched silver-plated brass blues harmonica resting on its lithographed tin box' },
      { label: 'Dynamite Plunger Box', text: 'finger-jointed weathered pine blasting machine box with brass T-handle plunger and binding posts' },
    ],
  },
  {
    genre: 'Cyberpunk',
    tagline: 'Street-tech splices, wet neon chrome & black-market hardware',
    props: [
      { label: 'Scuffed Cyberdeck Slate', text: 'custom sticker-bombed wedge cyberdeck keyboard wired with braided teal fiber-optic umbilical cables' },
      { label: 'Detached Chrome Forearm', text: 'exposed-servo brushed chrome cybernetic prosthetic forearm with scuffed synthetic carbon panels' },
      { label: 'Braindance Optic Wreath', text: 'tactical matte-black neural sensor headband studded with amber optical micro-cameras' },
      { label: 'Subdermal Credit Chips', text: 'clear acrylic organizer tray holding translucent neon-edged biometric credsticks and micro-SIMs' },
      { label: 'Smart-Link Wrist Rig', text: 'ruggedized ballistic-nylon forearm cuff mounting a cracked monochrome OLED telemetry screen' },
      { label: 'Street-Doc Trauma Kit', text: 'stickered white polymer bio-case containing pressurized pneumatic hypospray injectors and sealed vials' },
      { label: 'Monofilament Wire Spool', text: 'compact anodized aluminum thumb-spool dispenser glowing faintly along its tensioned cutting edge' },
      { label: 'Hologram Ramen Sign', text: 'buzzing rain-streaked acrylic neon takeout sign plate mounted on zip-tied PVC tubing' },
      { label: 'Biometric Eye Prosthetic', text: 'detached spherical titanium cyber-eye assembly with red iris aperture and ribbon connector' },
      { label: 'EMP Magnetic Disc', text: 'palm-sized knurled matte-black electromagnetic pulse puck with amber charge ring LED' },
      { label: 'LED Visor Shades', text: 'wrap-around mirror-chromed polycarbonate cyberpunk visor glasses with hairline micro-scratches' },
      { label: 'Black-Market ICE Breaker', text: 'duct-taped Raspberry-like aluminum brute-force dongle wired to a frayed USB-C breakout loom' },
      { label: 'Synthetic Stim Inhaler', text: 'machined gunmetal pocket pressurized asthma-style combat stim inhaler with yellow hazard cap' },
      { label: 'Thermal Katana Hilt', text: 'matte carbon-fiber tactical sword hilt with copper heat-sink fins and recessed battery pack' },
      { label: 'Courier Mag-Lock Satchel', text: 'rain-slicked fluorescent-piped Tyvek messenger pack with magnetic fidlock buckles' },
      { label: 'Micro-Drone Quad Frame', text: 'palm-sized folded carbon-fiber recon micro-drone with chipped tri-blade props and thermal lens' },
      { label: 'Synth-Leather Collar Mic', text: 'studded black faux-leather choker harness fitted with miniature bone-conduction transducers' },
      { label: 'Vending Machine Soda Can', text: 'crushed metallic Japanese-text energy beverage can condensation-beaded under magenta reflections' },
      { label: 'Laser-Etched Data Shard', text: 'beveled smoked-glass crystalline memory blade stamped with corporate barcode serials' },
      { label: 'Voltage Taser Knuckles', text: 'insulated carbon-composite grip frame tipped with dual twin copper arc prongs' },
    ],
  },
  {
    genre: 'Steampunk',
    tagline: 'Clockwork brass, riveted pressure gauges & Victorian craft',
    props: [
      { label: 'Aether Pressure Backpack', text: 'riveted copper cylindrical twin-tank pack fitted with Bourdon brass pressure dials and braided leather straps' },
      { label: 'Clockwork Brass Pocket Owl', text: 'articulated miniature brass mechanical owl with exposed clockwork pinion gears and amber glass eyes' },
      { label: 'Leather Aviator Goggles', text: 'hand-stitched brown leather flight goggles with hinged brass iris-aperture magnifying lenses' },
      { label: 'Steam-Driven Grappling Arm', text: 'heavy cast-bronze and riveted iron pneumatic gauntlet frame with copper exhaust pipe' },
      { label: 'Chronometer Pocket Sextant', text: 'engraved brass folding pocket sextant in a felt-lined mahogany instrument box' },
      { label: 'Tesla Arc Coil Lantern', text: 'hand-turned walnut handle lantern enclosing a blown-glass vacuum bulb and copper induction windings' },
      { label: 'Bellows Brass Spyglass', text: 'three-draw tarnished brass maritime telescope wrapped in cracked Morocco leather' },
      { label: 'Differential Gear Ledger', text: 'brass-cornered leather engineering notebook clipped with mechanical calipers and ink nibs' },
      { label: 'Pneumatic Mail Capsule', text: 'scuffed hammered brass cylindrical pneumatic dispatch tube with worn felt sealing rings' },
      { label: 'Clockwork Pocket Compass', text: 'hinged engraved silver and brass compass featuring exposed escapement wheel behind beveled crystal' },
      { label: 'Alchemical Alembic Still', text: 'spiral copper cooling coil linked to hand-blown amber glass retorts on a cast-iron tripod' },
      { label: 'Victorian Brass Phonograph', text: 'compact field wax-cylinder phonograph with flared beaten-brass acoustic horn' },
      { label: 'Rivet-Plate Diving Helmet', text: 'heavy copper-and-brass Mark V style diving helmet with barred circular glass portholes' },
      { label: 'Spring-Loaded Wrist Crossbow', text: 'etched brass and mahogany miniature forearm dart launcher with tension ratchet wheel' },
      { label: 'Boiler Valve Wrench', text: 'heavy forged bronze crescent valve wheel spanner stamped with foundry pressure marks' },
      { label: 'Brass Telegraph Cryptex', text: 'rotating five-ring stamped brass cylinder puzzle lock with fine knurled rims' },
      { label: 'Velvet Gentleman Cane', text: 'ebony walking stick topped with a heavy unscrewable brass clockwork compass pommel' },
      { label: 'Steam Whistle Manifold', text: 'triple-chime polished brass locomotive whistle mounted on threaded cast-iron elbow pipe' },
      { label: 'Microscope Monocle Loupe', text: 'precision jeweler brass tripod swing-lens loupe mounted over an antique steel headband' },
      { label: 'Copper Boiler Pressure Gauge', text: 'detached 6-inch tarnished brass steam pressure gauge with cracked enamel face and needle' },
    ],
  },
  {
    genre: 'Space Opera',
    tagline: 'Starship relics, royal insignia & gleaming galactic gear',
    props: [
      { label: 'Holographic Star Map Globe', text: 'gold-filigreed bronze armillary ring cradle framing an illuminated translucent star-chart sphere' },
      { label: 'Plasma Saber Hilt', text: 'lathed chrome and brushed-brass tubular energy-blade hilt with ribbed rubber grip and red activation stud' },
      { label: 'Imperial Fleet Signet', text: 'brushed platinum octagonal command signet badge inlaid with black enamel starburst crest' },
      { label: 'Starfighter Flight Recorder', text: 'scuffed bright-orange wedge flight telemetry black box etched with scorch marks' },
      { label: 'Kyber Crystal Reliquary', text: 'ornate brass and obsidian octagonal vault box cradling a faceted glowing azure crystal' },
      { label: 'Smuggler Loaded Dice', text: 'twin heavy gold-plated hexahedral chance cubes linked by a fine delicate chain' },
      { label: 'Galactic Comlink Baton', text: 'slender silver-anodized telescopic communicator wand with copper mesh microphone cap' },
      { label: 'Ambassador Ceremonial Mask', text: 'sculpted ivory-and-gilt filigree half-face diplomatic ceremonial mask on velvet stand' },
      { label: 'Hyperdrive Nav-Computer Core', text: 'cylindrical gold-anodized data core cartridge bristling with optical prism pins' },
      { label: 'Bounty Hunter Thermal Puck', text: 'matte-steel circular bounty hologram puck displaying etched silhouette lines' },
      { label: 'Royal Fleet Dress Epaulette', text: 'metallic gold bullion braided shoulder board pinned with twin enameled star pips' },
      { label: 'Cantina Distiller Flask', text: 'etched cobalt-glass hexagonal spacer canteen wrapped in riveted grey bantha leather' },
      { label: 'Star-Pilot Flight Helmet', text: 'chipped off-white composite open-face starfighter helmet with amber visor and painted squadron stripes' },
      { label: 'Protocol Droid Head Shell', text: 'oxidized champagne-gold humanoid droid skull casing with recessed dark optical lenses' },
      { label: 'Ion Restraint Shackles', text: 'heavy matte-gunmetal magnetic binder cuffs with pulsing amber status pinholes' },
      { label: 'Ancient Jedi-Style Holocron', text: 'faceted brass and smoked-glass glowing cubic puzzle archive resting on stone pedestal' },
      { label: 'Cargo Freighter Manifest', text: 'ruggedized scratched aluminum clipboard screen etched with planetary docking stamps' },
      { label: 'Orbital Beacon Lantern', text: 'ruggedized brass-caged spaceport landing signal lamp with ruby Fresnel glass lens' },
      { label: 'Alien Spice Vault Tin', text: 'engraved brushed-copper octagonal spice canister sealed with iridescent wax strip' },
      { label: 'Starship Bridge Throttle', text: 'twin brushed-steel hyperdrive thrust lever assembly with worn Bakelite grips and notched detents' },
    ],
  },
  {
    genre: 'Post-Apoc',
    tagline: 'Scrapyard ingenuity, rust patina & scavenged survival',
    props: [
      { label: 'Brass Geiger Counter', text: 'battered olive-paint civil-defense radiation survey meter wired to a duct-taped wand probe' },
      { label: 'Salvaged Gas Mask Filter', text: 'cracked rubber dual-eyepiece respirator mask with dented army-green screw-on charcoal canister' },
      { label: 'Saw-Blade Scrap Axe', text: 'improvised splitting hatchet welded from a rusted circular saw blade onto galvanized water pipe' },
      { label: 'Hand-Crank Radio Dynamo', text: 'scuffed yellow plastic emergency shortwave radio patched with electrical tape and wire coat-hanger antenna' },
      { label: 'Railroad Spike Crowbar', text: 'heavy bent rusted iron wrecking bar wrapped at the grip in frayed bicycle inner tube' },
      { label: 'Duct-Taped Solar Charger', text: 'cracked foldable monocrystalline solar panel array stitched onto torn canvas pack flap' },
      { label: 'Tin Can Stove Kettle', text: 'soot-crusted welded soup-can woodgas camp stove beside a dented aluminum canteen' },
      { label: 'Leather-Bound Road Atlas', text: 'duct-taped torn highway road atlas bristling with hand-drawn charcoal hazard annotations' },
      { label: 'Spark-Plug Lighter Bomb', text: 'improvised brass shell-casing trench lighter machined from spent cartridge and flint wheel' },
      { label: 'Bicycle Chain Flail', text: 'welded steel padlock and rusted bicycle sprocket links anchored to a taped ash bat' },
      { label: 'Glass Water Filter Jug', text: 'salvaged cracked mason jar gravity purifier packed with layered sand, gravel, and charcoal' },
      { label: 'Canned Ration Opener Key', text: 'rusted P-38 folding military tin opener strung on tarnished ball-chain dog tags' },
      { label: 'Motorcycle Mirror Shield', text: 'dented salvaged street-sign scrap buckler bolted to leather belt arm straps' },
      { label: 'Bottlecap Currency Pouch', text: 'frayed stitched denim drawstring pouch overflowing with rusted crimped soda bottle caps' },
      { label: 'Scrap Copper Coil Still', text: 'dented aluminum pressure cooker fitted with coiled salvaged refrigerator copper tubing' },
      { label: 'Cracked Welding Mask', text: 'heat-blistered fiberglass welding hood repainted with faded white skull teeth' },
      { label: 'Flare-Tube Signal Tube', text: 'rusted steel flare launcher tube wrapped in faded orange hazard stripes' },
      { label: 'Salvaged Car Battery Bank', text: 'mud-splattered 12-volt lead-acid battery clamped with thick red jumper cables and inverter box' },
      { label: 'Bone & Tin Wind Chime', text: 'strung salvaged spoon handles, bullet brass, and bleached driftwood warning chime' },
      { label: 'Cracked Analog Compass', text: 'bubble-filled liquid lensatic marching compass with chipped olive enamel lid' },
    ],
  },
  {
    genre: 'Adventure',
    tagline: 'Expedition relics, weathered brass & jungle discovery',
    props: [
      { label: 'Braided Bullwhip Coil', text: 'oiled 10-foot kangaroo-hide braided bullwhip coiled cleanly beside a worn leather belt holster' },
      { label: 'Machete in Canvas Sheath', text: 'heavy carbon-steel jungle brush machete with riveted beechwood scales in frayed olive sheath' },
      { label: 'Golden Temple Fertility Idol', text: 'hand-hammered 24k tarnished gold pre-Columbian figurine encrusted with dried cave silt' },
      { label: 'Battered Leather Satchel', text: 'sun-bleached MK VII canvas and leather expedition shoulder bag packed with folded maps' },
      { label: 'Brass Pocket Compass', text: 'scratched hunter-case brass magnetic marching compass with luminous needle points' },
      { label: 'Field Explorer Journal', text: 'swollen water-stained moleskine field diary stuffed with pencil rubbings and pressed fern leaves' },
      { label: 'Sankara Carved Relic Stone', text: 'egg-shaped dark weathered river stone carved with three faint recessed white bands' },
      { label: 'Climbing Piton & Hammer', text: 'forged steel alpine climbing hammer paired with rusted iron rock pitons on hemp sling' },
      { label: 'Corked Expedition Flask', text: 'woven wicker-wrapped flat glass expedition bottle with scarred leather shoulder strap' },
      { label: 'Brass Hurricane Lantern', text: 'salt-pitted ship-grade brass oil storm lantern with protective wire bail cage' },
      { label: 'Clay Seal Cylinder', text: 'ancient baked-terracotta Mesopotamian cylinder seal incised with cuneiform figures' },
      { label: 'Canvas Folding Sextant', text: 'brass expedition vernier sextant cushioned inside a battered dovetailed teak box' },
      { label: 'Pith Helmet & Scarf', text: 'sweat-stained khaki cork pith sun helmet resting atop a folded cotton desert shemagh' },
      { label: 'Diving Bell Brass Torch', text: 'heavy waterproof bronze underwater salvage flashlight with knurled bezel lock' },
      { label: 'Rusted Iron Key to Tomb', text: 'foot-long hand-forged bronze temple key crusted in green malachite verdigris' },
      { label: 'Antique Binoculars', text: 'pebbled black-leather covered 1930s prism binoculars with worn brass focus wheel' },
      { label: 'Jade Scarab Medallion', text: 'hand-carved translucent green nephrite scarab amulet set into beaten gold bezel' },
      { label: 'Hemp Rope Grappling Claw', text: 'rusted three-fluke iron boat grapnel tied onto thick braided manila rope coil' },
      { label: 'Tin First-Aid Expedition Box', text: 'chipped white enamel red-cross expedition tin filled with rolled linen bandages' },
      { label: 'Charcoal Rubbing Kit', text: 'rolled rice paper sheets bound with sticks of vine charcoal and wax pencil' },
    ],
  },
  {
    genre: 'Thriller',
    tagline: 'Surveillance gear, forged documents & forensic tension',
    props: [
      { label: 'Burner Phone Trio', text: 'three cheap prepaid flip phones laid beside snapped SIM cards and handwritten coordinates' },
      { label: 'Forged Passport Stack', text: 'four multi-national biometric passports fanned open under a blue UV inspection pen' },
      { label: 'Parabolic Listening Dish', text: 'clear acrylic directional surveillance dish mounted on matte-black pistol-grip preamp' },
      { label: 'Tamper-Evident Evidence Bag', text: 'heat-sealed clear polyethylene forensics bag containing labeled micro-SD card and brass key' },
      { label: 'Diplomatic Go-Bag Case', text: 'matte-black aluminum Halliburton-style zero-halliburton attache packed with strapped currency bundles' },
      { label: 'Laser Bug Sweeper Wand', text: 'compact RF signal spectrum analyzer with telescoping whip antenna and amber LED bar' },
      { label: 'Encrypted USB Hardware Key', text: 'brushed stainless FIPS-style keypad flash drive sealed with tamper-evident holographic foil' },
      { label: 'Long-Range Telephoto Lens', text: 'matte-black 400mm telephoto surveillance camera lens with scarred rubber focus ring' },
      { label: 'Shredded Document Tray', text: 'half-reassembled cross-cut shredded financial ledger strips taped onto frosted acrylic sheet' },
      { label: 'Hotel Master Keycard Cloner', text: 'pocket magstripe card encoder wired to a battered compact field laptop' },
      { label: 'GPS Magnetic Tracker Puck', text: 'mud-flecked rubberized magnetic under-chassis GPS beacon with blinking pinpoint pinhole' },
      { label: 'Swiss Bank Deposit Key', text: 'numbered polished brass safety-deposit vault key tagged with stiff cream card' },
      { label: 'Micro-Dot Film Slide', text: 'glass microscope slide bearing tiny black film dot beside steel tweezers' },
      { label: 'Blacklight Inspection Torch', text: 'knurled matte aluminum 365nm UV forensic flashlight casting faint violet glow' },
      { label: 'Airline Boarding Pass Scrap', text: 'creased red-eye flight boarding stub marked with hurried red ballpoint circle' },
      { label: 'Voice Scrambler Handset', text: 'matte-grey tactical inline audio scrambler module patched between phone receiver cords' },
      { label: 'Keyhole Borescope Camera', text: 'flexible braided steel fiber-optic endoscope cable leading to small handheld LCD monitor' },
      { label: 'Counterfeit Dye-Pack Brick', text: 'strapped crisp currency bundle hiding recessed micro-sensor and faint magenta dye edge' },
      { label: 'Latex Glove & Fingerprint Brush', text: 'soft squirrel-hair forensic dusting brush beside a jar of black latent print powder' },
      { label: 'One-Time Pad Cipher Book', text: 'palm-sized sewn linen pocket booklet filled with hand-penciled five-digit cipher columns' },
    ],
  },
  {
    genre: 'Historical',
    tagline: 'Museum-grade craftsmanship, iron, parchment & heirloom wood',
    props: [
      { label: 'Roman Legion Gladius', text: 'short broad leaf-bladed bronze-and-iron Roman sword with ribbed bone grip and spherical pommel' },
      { label: 'Wax-Sealed Royal Decree', text: 'deckle-edged sheepskin vellum charter dangling a heavy red beeswax great seal on silk cord' },
      { label: 'Victorian Brass Theodolite', text: 'precision engraved brass surveyor transit level with bubble vials and mahogany tripod crown' },
      { label: 'Flintlock Duel Pistol Pair', text: 'green-baize lined walnut case housing two silver-inlaid octagonal-barrel flintlock pistols' },
      { label: 'Gilded Brass Ship Compass', text: 'gimbaled maritime binnacle oil compass inside a salt-weathered teak box' },
      { label: 'Medieval Plague Doctor Mask', text: 'stitched oiled black calfskin beaked mask fitted with brass-rimmed glass eye lenses' },
      { label: 'Copper Gutenberg Type Block', text: 'ink-blackened hand-cast lead-tin movable printing type locked inside an oak galley chase' },
      { label: 'Renaissance Lute Instrument', text: 'pear-shaped striped rosewood bowl lute with carved parchment rose soundhole and gut strings' },
      { label: 'Viking Ulfberht Sword Hilt', text: 'pattern-welded iron sword hilt inlaid with twisted silver wire along curved guard' },
      { label: 'Antique Apothecary Mortar', text: 'heavy pitted green-veined marble mortar and pestle stained with dried botanical ochre' },
      { label: 'Tudor Hourglass Timer', text: 'turned dark oak four-pillar sandglass filled with pale rose quartz river sand' },
      { label: 'Napoleonic Cavalry Saber', text: 'curved polished steel saber with tarnished three-bar brass knuckle guard and shagreen grip' },
      { label: 'Silver Snuffbox & Monocle', text: 'chased Georgian sterling snuffbox beside a gold-rimmed horn monocle on black ribbon' },
      { label: 'Stoneware Ale Flagon', text: 'salt-glazed brown stoneware medieval tavern jug with hinged pewter thumb-lid' },
      { label: 'Hand-Forged Iron Chainmail', text: 'folded patch of oiled four-in-one riveted iron ring mail resting beside leather armor straps' },
      { label: '18th-Century Doctor Lancet', text: 'tortoiseshell-scaled brass folding fleam lancet nestled in crushed crimson velvet pocket case' },
      { label: 'Ancient Greek Terracotta Amphora', text: 'slender two-handled Attic black-figure clay oil amphora with subtle mineral encrustation' },
      { label: 'Calligraphy Reed & Papyrus', text: 'bundle of cut Nile reed pens beside a carbon ink palette and rolled papyrus scroll' },
      { label: 'Brass Ship Bell', text: 'heavy cast-bronze maritime ship bell hanging from braided tarred-hemp monkey fist lanyard' },
      { label: 'Trench Periscope (1916)', text: 'olive-painted wooden trench box periscope with chipped brass mirror hood' },
    ],
  },
  {
    genre: 'Superhero',
    tagline: 'Iconic emblems, vibranium-grade alloys & gadgetry',
    props: [
      { label: 'Star-Emblem Alloy Shield', text: 'circular brushed concentric-alloy battle shield painted with chipped crimson, silver, and cobalt stripes' },
      { label: 'Scalloped Utility Belt', text: 'matte-gunmetal segmented tactical utility belt studded with brass micro-latch capsules' },
      { label: 'Wrist Web-Shooter Cuff', text: 'compact anodized gunmetal wrist-mounted pressurized micro-spinneret with brass nozzle and cartridge' },
      { label: 'Arc Chest Reactor Core', text: 'circular copper-wound glowing palladium-glass chest power core housed in brushed titanium ring' },
      { label: 'Forged Uru War-Hammer', text: 'chiseled slate-grey metallic square-head hammer with etched Triquetra sigil and leather-wrapped handle' },
      { label: 'Bat-Wing Throwing Shuriken', text: 'razor-edged matte-black high-carbon scalloped throwing emblem resting on dark slate' },
      { label: 'Power Ring & Lantern', text: 'sculpted emerald-green translucent alloy lantern battery beside an engraved metallic signet ring' },
      { label: 'Kinetic Absorption Helmet', text: 'panther-sculpted matte-obsidian and brushed-silver full-head kinetic weave cowl' },
      { label: 'Golden Lasso Coil', text: 'coiled glowing burnished gold braided metallic lariat emitting warm subtle radiance' },
      { label: 'Cryo-Stasis Containment Pod', text: 'transparent polycarbonate transport capsule housing unstable glowing cosmic-blue cube relic' },
      { label: 'Sonic Tuning Spear', text: 'slender matte-gold two-pronged vibration spear etched with sleek geometric wing grooves' },
      { label: 'Grapple Pneumatic Launcher', text: 'compact pistol-grip high-torque pneumatic grapple hook gun with spooled tungsten cable' },
      { label: 'Quantum Shrink Discs', text: 'palm-sized brushed steel circular discs rimmed with glowing cobalt and crimson polarity rings' },
      { label: 'Visor Ruby-Quartz Glasses', text: 'sleek wraparound titanium tactical sunglasses housing thick recessed ruby-quartz beam slit' },
      { label: 'Super-Soldier Serum Vial', text: 'reinforced stainless centrifuge capsule revealing vivid sky-blue luminescent glass ampoule' },
      { label: 'Mystic Brass Sling Ring', text: 'twin-finger hammered antique bronze portal ring carved with angular geometric chevrons' },
      { label: 'Hydro-Kinetic Trident', text: 'five-tined ornate gold-and-steel Atlantean royal trident head with barnacle patina' },
      { label: 'Exo-Wing Folded Pack', text: 'compact carbon-titanium dorsal flight harness showing folded articulated jet-vane wing feathers' },
      { label: 'Meteorite Shield Gauntlet', text: 'overlapping matte-obsidian alloy bracer plates inlaid with faint violet kinetic veins' },
      { label: 'Signal Floodlight Lens', text: 'heavy cast-iron rooftop searchlight glass stencil bearing an iconic nocturnal wing silhouette' },
    ],
  },
  {
    genre: 'War',
    tagline: 'Mud-caked steel, field rations & frontline logistics',
    props: [
      { label: 'Steel Combat Helmet', text: 'dented olive-drab stamped steel M1-style infantry helmet fitted with frayed mesh net and chinstrap' },
      { label: 'Brass Artillery Shell Casing', text: 'polished 105mm spent brass howitzer shell casing etched with date stamps and soot ring' },
      { label: 'Field Crank Telephone', text: 'olive Bakelite EE-8 military field phone in a mud-spattered stitched leather carry box' },
      { label: 'Enigma Rotor Cipher Box', text: 'oak-cased military mechanical rotor cipher machine with three notched brass letter wheels' },
      { label: 'Folding Entrenching Shovel', text: 'olive-painted hinged steel trenching spade stained with dry clay and canvas sheath' },
      { label: 'Stamped Metal Dog Tags', text: 'pair of notched matte stainless identification tags silenced with black rubber rims on ball chain' },
      { label: 'Canvas Map Dispatch Case', text: 'weathered khaki leatherette officer map case folded over grease-pencil marked topo chart' },
      { label: 'Wire Cutters & Pliers', text: 'heavy insulated green-handled barbed-wire nippers scarred from frontline fence clearing' },
      { label: 'Punched Tin Ration Kit', text: 'interlocking aluminum mess tin with folding handle and olive C-ration biscuit cans' },
      { label: 'Artillery Rangefinder Bar', text: 'long olive-painted optical coincidence rangefinder tube with rubber eyecups in wood crate' },
      { label: 'Trench Periscope Tube', text: 'compact cast-aluminum armored vehicle periscope prism housing with scratched olive paint' },
      { label: 'Brass Morse Signal Lamp', text: 'heavy navy shipboard Aldis shuttered signal lantern with pistol grip and rear sight' },
      { label: 'Ammo Belt in Steel Can', text: 'scratched olive-green hinged .50 cal steel ammunition box stenciled in faded yellow ink' },
      { label: 'Canvas Stretcher Pole Fold', text: 'rolled olive canvas field medic litter bound with leather straps and red cross armband' },
      { label: 'Bakelite Compass & Whistle', text: 'brass ACME thunderer trench whistle beside an open bakelite wrist compass' },
      { label: 'Pigeon Message Capsule', text: 'tiny green aluminum carrier-pigeon leg message canister strapped to leather cuff' },
      { label: 'Bayonet & Scabbard', text: 'parkerized steel knife bayonet with grooved walnut grip resting beside olive fiberglass scabbard' },
      { label: 'Jerrycan Fuel Tin', text: 'dented olive stamped steel 20-liter X-embossed jerrycan with chipped paint and cam-lock cap' },
      { label: 'Pilot Kneeboard Clipboard', text: 'aluminum pilot leg strap kneeboard clipped with worn flight checklist and stopwatch' },
      { label: 'Sandbagged Mortar Sight', text: 'precision anodized brass mortar quadrant optical sight cushioned in oiled wood box' },
    ],
  },
  {
    genre: 'Mystery',
    tagline: 'Locked rooms, forensic clues & parlor intrigue',
    props: [
      { label: 'Magnifying Glass & Tweezers', text: 'heavy sterling-rimmed crystal magnifying lens crossed beside fine steel evidence tweezers' },
      { label: 'Sealed Wax Last Will', text: 'cream linen envelope folded into legal triple-wrap with unbroken burgundy family crest wax seal' },
      { label: 'Hollowed-Out Hardcover Book', text: 'leather-spined Victorian encyclopedia opened to reveal velvet-lined hollowed secret recess' },
      { label: 'Clockwork Safe Dial', text: 'removed brushed-brass three-tumbler bank vault combination dial stamped with engraved numerals' },
      { label: 'Shattered Teacup & Spoon', text: 'bone-china floral teacup fractured into sharp shards beside a tarnished silver stirring spoon' },
      { label: 'Cipher Letter & Grille', text: 'faded fountain-pen letter overlaid with a cut black-cardboard Cardan cipher stencil grille' },
      { label: 'Bloodless Brass Candlestick', text: 'heavy weighted Regency solid brass candlestick with subtle edge dent at base collar' },
      { label: 'Stationery Blotter Rocker', text: 'ebony desk ink blotter rocker preserving faint reversed mirror-image signature ink' },
      { label: 'Train Dining Car Menu', text: 'creased Art Deco luxury sleeper-train menu scribbled with margin train departure times' },
      { label: 'Mysterious Skeleton Key', text: 'ornate tarnished silver conservatory gate key tagged with faded inked parchment label' },
      { label: 'Pocket Monogram Handkerchief', text: 'folded crisp white linen handkerchief embroidered with delicate navy initials in one corner' },
      { label: 'Vintage Poison Phial Ring', text: 'antique etched gold ring with hinged bezel lid concealing tiny hollow compartment' },
      { label: 'Micro-Cassette Dictaphone', text: 'brushed-silver 1980s journalist pocket micro-cassette voice recorder with red record button' },
      { label: 'Library Card Catalog Drawer', text: 'solid oak index drawer packed with typed Dewey decimal borrower cards and brass rod' },
      { label: 'Grandfather Clock Weights', text: 'twin heavy polished brass pendulum weights resting beside a winding crank key' },
      { label: 'Locked Jewelry Music Chest', text: 'inlaid burl-walnut keepsake box secured by tiny brass keyhole escutcheon and bent hairpin' },
      { label: 'Hotel Concierge Key Rack Tag', text: 'heavy diamond-shaped red Bakelite hotel room 404 key fob with brass split ring' },
      { label: 'Glass Inkwell & Fountain Pen', text: 'faceted cut-crystal inkwell paired with a marbled celluloid gold-nib fountain pen' },
      { label: 'Torn Theatre Playbill', text: 'creased gold-bordered vintage theatre program with a circled seat number in pencil' },
      { label: 'Antique Spectacles Case', text: 'pebbled leather snap spectacles case holding bent gold-wire pince-nez reading glasses' },
    ],
  },
  {
    genre: 'Musical',
    tagline: 'Stagecraft glamour, vintage acoustics & backstage sparkle',
    props: [
      { label: 'Chrome Art-Deco Ribbon Mic', text: 'polished vintage Shure-style chrome cage ribbon microphone on heavy weighted cast base' },
      { label: 'Sequined Stage Top Hat', text: 'midnight-black satin top hat trimmed with grosgrain ribbon and delicate gold-sequin band' },
      { label: 'Engraved Brass Saxophone', text: 'lacquered vintage alto saxophone resting on velvet stand with mother-of-pearl key inlays' },
      { label: 'Wooden Metronome Pyramid', text: 'mahogany wind-up pyramid metronome with brass sliding tempo weight and clear tick scale' },
      { label: 'Velvet Conductor Baton Box', text: 'slender hinged black leather baton case opening to show ivory-handled white birch baton' },
      { label: 'Marquee Lightbulb Letter', text: 'rusted red sheet-metal Broadway marquee letter M studded with warm glass globe bulbs' },
      { label: 'Hand-Painted Tap Shoes', text: 'pair of glossy patent-leather Oxford tap shoes showing scuffed aluminum toe and heel taps' },
      { label: 'Annotated Sheet Music Binder', text: 'spiral-bound well-thumbed piano-vocal score covered in yellow sticky tabs and pencil cues' },
      { label: 'Dressing Room Mirror Bulbs', text: 'framed backstage vanity tray scattered with greasepaint sticks, powder puff, and brass bobby pins' },
      { label: 'Mother-of-Pearl Accordion', text: 'vintage white-pearlized celluloid 120-bass accordion with pleated black bellows and chrome grille' },
      { label: 'Brass French Gramophone', text: 'oak wind-up gramophone crowned with a fluted morning-glory painted brass horn' },
      { label: 'Gold Record Award Plaque', text: 'framed brushed-gold LP disc plaque mounted over black velvet mat with engraved brass plate' },
      { label: 'Gilded Opera Glasses', text: 'compact mother-of-pearl and gilt-brass folding lorgnette opera binoculars' },
      { label: 'Acoustic Archtop Guitar', text: 'sunburst carved-spruce hollowbody jazz guitar with floating tortoise pickguard and brass tailpiece' },
      { label: 'Vintage Stage Spotlight Can', text: 'black hammered-enamel Fresnel theater spotlight with barn-door shutters and gel frame' },
      { label: 'Red Velvet Rope Stanchion', text: 'polished brass-hooked braided burgundy velvet theater rope coil beside brass ticket punch' },
      { label: 'Tour Trunk Road Case', text: 'sticker-covered anodized aluminum and plywood flight road case with recessed butterfly latches' },
      { label: 'Brass Pocket Trumpet', text: 'compact tarnished brass cornet mouthpiece and valve casing gleaming softly under tungsten light' },
      { label: 'Spinning Disco Mirror Ball', text: 'suspended glass-tile faceted silver mirror ball casting crisp pinprick light flecks' },
      { label: 'Backstage Lanyard Passes', text: 'fan of laminated holographic ALL ACCESS concert tour passes clipped onto braided black lanyard' },
    ],
  },
  {
    genre: 'Samurai',
    tagline: 'Lacquered discipline, folded steel & Edo tea-house quiet',
    props: [
      { label: 'Katana on Lacquer Stand', text: 'hand-forged katana with silk tsuka-ito diamond wrap and iron tsuba resting on black-lacquer katana-kake' },
      { label: 'Woven Bamboo Kasa Hat', text: 'conical tightly woven split-bamboo ronin rain hat with knotted braided chin cords' },
      { label: 'Cast-Iron Menpo Mask', text: 'black-lacquered forged iron samurai half-face war mask sculpted with fierce mustache and red interior' },
      { label: 'Bronze Tsuba Guard Plate', text: 'chiseled shakudo bronze sword handguard inlaid with subtle gold crane and cloud motif' },
      { label: 'Raku Matcha Tea Bowl', text: 'hand-pinched matte charcoal ceramic chawan tea bowl paired with split bamboo chasen whisk' },
      { label: 'Carved Netsuke & Inro Box', text: 'five-tier gold-lacquered belt medicine inro strung with carved boxwood tiger netsuke toggle' },
      { label: 'Calligraphy Suzuri Inkstone', text: 'black slate inkstone block beside a worn pine-soot inkstick and bamboo brush' },
      { label: 'Folding Iron Tessen War Fan', text: 'heavy blackened iron ribbed war fan with painted red sun disc on stiff gold paper' },
      { label: 'Woven Straw Waraji Sandals', text: 'clean pair of hand-braided rice-straw travel sandals with twisted hemp ankle ties' },
      { label: 'Lacquered Wooden Sake Cup', text: 'vermilion-lacquered ceremonial sakazuki saucer set atop a weathered cedar tray' },
      { label: 'Yumi Bamboo Bow & Arrow', text: 'lacquered laminated bamboo longbow grip wrapped in rattan beside a single hawk-feathered arrow' },
      { label: 'Cast-Iron Tetsubin Kettle', text: 'hobnail-textured blackened Nambu cast-iron tea kettle with forged arched handle' },
      { label: 'Clan Mon Lantern', text: 'oiled bamboo-ribbed paper chochin lantern painted in crisp black heraldic clan crest' },
      { label: 'Hanko Ivory Clan Seal', text: 'carved square wooden personal seal stamp resting beside a porcelain vermilion seal-paste box' },
      { label: 'Wooden Bokken Practice Sword', text: 'seasoned red-oak training sword showing compressed grain strike dents along the edge' },
      { label: 'Brass Sword Cleaning Kit', text: 'traditional wooden sword care box holding silk uchiko powder ball, brass awl hammer, and clove oil' },
      { label: 'Saddle Stirrup Abumi', text: 'heavy curved iron Japanese samurai stirrup inlaid with silver floral damascene' },
      { label: 'Bamboo Shakuhachi Flute', text: 'root-end five-hole lacquered madake bamboo vertical end-blown flute' },
      { label: 'Edo Coin String Bundle', text: 'square-hole cast bronze mon coins threaded neatly onto braided blue hemp cord' },
      { label: 'Lacquered Kabuto Crest', text: 'hammered gilt-copper crescent moon helmet maedate crest detached on indigo silk cloth' },
    ],
  },
  {
    genre: 'Cosmic Horror',
    tagline: 'Non-Euclidean geometry, salt-crusted brass & forbidden lore',
    props: [
      { label: 'Soapstone Non-Euclidean Idol', text: 'greasy greenish-black carved steatite winged cyclopean figurine covered in alien bas-relief glyphs' },
      { label: 'Salt-Crusted Brass Diving Compass', text: 'corroded ship compass whose needle points rigidly downward behind cracked cloudy glass' },
      { label: 'Star-Chart Brass Orrery', text: 'warped tarnished brass celestial planetary model featuring seven impossible eccentric rings' },
      { label: 'Obsidian Polyhedron Prism', text: 'matte black volcanic glass seven-sided polyhedron refracting faint oily violet sheen' },
      { label: 'Barnacle-Encrusted Logbook', text: 'waterlogged salt-stiffened ship captain journal bound in cracked oilskin with warped ink' },
      { label: 'Meteoric Nickel-Iron Sphere', text: 'unnaturally cold pitted Widmanstatten meteorite orb split cleanly along hairline seam' },
      { label: 'Victorian Brass Sextant Weird', text: 'antique maritime sextant modified with strange third mirror prism and etched unknown star symbols' },
      { label: 'Pale Amber Specimen Jar', text: 'heavy flint-glass specimen cylinder sealing an unidentifiable multi-jointed pale crustacean' },
      { label: 'Sooty Lighthouse Fresnel Lens', text: 'detached heavy stepped brass-framed bullseye beacon lens prism with chipped edge' },
      { label: 'Cuneiform Clay Tablet', text: 'fractured dark grey baked clay tablet covered in frantic microscopic wedge script' },
      { label: 'Antique Barograph Drum', text: 'brass-and-glass marine barograph recording needle frozen in a vertical ink spike on paper drum' },
      { label: 'Carved Bone Flute', text: 'hollow bleached femur bone whistle pierced with seven asymmetrically spaced finger stops' },
      { label: 'Iridescent Nautilus Relic', text: 'fossilized chambered cephalopod shell sliced open and inlaid with tarnished pewter bands' },
      { label: 'Lead-Lined Obsidian Box', text: 'crude soldered lead reliquary chest embossed with concentric spiral geometry' },
      { label: 'Glass Vacuum Geiger Tube', text: 'early experimental blown-glass ionized gas detection tube mounted on Bakelite base' },
      { label: 'Tarnished Silver Astrolabe', text: 'corroded silver star disc engraved with constellations that match no Earth sky' },
      { label: 'Whaler Bone Scrimshaw Tooth', text: 'yellowed sperm-whale tooth engraved in soot ink with deep-trench abyssal coordinates' },
      { label: 'Seismograph Paper Roll', text: 'brass stylus ink trace spool showing rhythmic uncanny geometric pulses' },
      { label: 'Fungi-Spotted Wax Seal Ring', text: 'heavy tarnished pewter signet ring carved with an inverted seven-pointed star' },
      { label: 'Cracked Telescope Eyepiece', text: 'oxidized copper observatory brass eyepiece tube frosted with cold condensation' },
    ],
  },
  {
    genre: 'Solar Punk',
    tagline: 'Living botanical tech, ceramic solar craft & sunlit repair',
    props: [
      { label: 'Ceramic Solar Tea Kettle', text: 'wheel-thrown matte terracotta kettle fitted with curved blue photovoltaic leaf petals and bamboo handle' },
      { label: 'Living Moss Air Purifier', text: 'sculpted white mycelium-and-glass tabletop dome housing lush cushion moss and quiet copper fan blades' },
      { label: 'Woven Flax Repair Satchel', text: 'natural dyed linen and cork field-mending pack rolled with brass pruning shears and grafted tape' },
      { label: 'Glass Hydroponic Seed Jar', text: 'faceted recycled green-glass nutrient cylinder cradling sprouting seedlings under copper ring light' },
      { label: 'Bamboo E-Bike Battery Pack', text: 'laminated cured bamboo cylindrical utility battery with woven hemp strap and brass charge dial' },
      { label: 'Copper Rainwater Gauge', text: 'hand-hammered copper garden weather station funnel beside etched borosilicate rain tube' },
      { label: 'Foldable Sun-Sail Umbrella', text: 'translucent amber thin-film solar fabric canopy stretched across split bamboo and brass ribs' },
      { label: '3D-Printed Clay Drone Frame', text: 'modular extruded terracotta-and-cork agricultural pollination drone with wooden propellers' },
      { label: 'Seed Vault Porcelain Capsule', text: 'wax-dipped cream stoneware seed archive cylinder stamped with botanical relief illustrations' },
      { label: 'Hand-Crank Kinetic Flashlight', text: 'carved walnut and brushed-brass dynamo hand lantern with warm frosted glass lens' },
      { label: 'Mycelium Acoustic Headphones', text: 'organic tan mushroom-leather earcup headphones arched with steam-bent ash headband' },
      { label: 'Stained-Glass Solar Panel Tile', text: 'hand-leaded emerald and amber translucent photovoltaic window tile gleaming in sunlight' },
      { label: 'Cork & Brass Field Tablet', text: 'repairable modular e-ink slate framed in natural Portuguese cork and visible brass thumbscrews' },
      { label: 'Botanical Pressing Folio', text: 'strapped birchwood herbarium plant press bound in thick unbleached cotton canvas straps' },
      { label: 'Recycled Aluminum Wind Turbine', text: 'compact vertical-axis helical garden wind rotor spun from brushed reclaimed beverage alloy' },
      { label: 'Terracotta Cool-Pot Flask', text: 'double-walled porous evaporative clay water canteen in woven seagrass sling' },
      { label: 'Pollinator Sensor Pendant', text: 'delicate brass-wire insect habitat beacon containing optical pollen counter lens' },
      { label: 'Pressed Wildflower Guidebook', text: 'stitched linen-bound community almanac inked with botanical watercolors and solar tables' },
      { label: 'Biodegradable Bio-Resin Lens', text: 'honey-amber plant-resin hand magnifier set in steam-bent oak collar' },
      { label: 'Communal Tool Library Key', text: 'stamped recycled brass hexagonal guild token strung on braided indigo hemp cord' },
    ],
  },
];

export const PROP_MATERIALS: PropCatalogItem[] = [
  { label: 'Brushed Steel & Titanium', text: 'brushed stainless steel and matte anodized titanium' },
  { label: 'Aged Brass & Verdigris', text: 'tarnished cast brass with subtle green verdigris patina' },
  { label: 'Hand-Stitched Leather', text: 'oiled full-grain saddle leather with waxed linen stitching' },
  { label: 'Weathered Oak & Walnut', text: 'hand-rubbed weathered hardwood with open grain texture' },
  { label: 'Forged Hammered Iron', text: 'blackened hand-forged iron with subtle hammer marks' },
  { label: 'Blown Glass & Quartz', text: 'thick hand-blown borosilicate glass and natural quartz' },
  { label: 'Bakelite & Enamel', text: 'molded vintage Bakelite and chipped porcelain enamel' },
  { label: 'Carbon Fiber & Polymer', text: 'matte woven carbon fiber and tactical glass-filled polymer' },
  { label: 'Ceramic & Terracotta', text: 'wheel-thrown matte stoneware ceramic and raw terracotta' },
  { label: 'Lacquered Silk & Wood', text: 'gloss-worn urushi lacquer over carved wood and woven silk cord' },
];

export const PROP_CONDITIONS: PropCatalogItem[] = [
  { label: 'Real Film Prop Craft', text: 'physically built hero film prop, tactile real-world weight and seam construction' },
  { label: 'Edge Wear & Scuffs', text: 'authentic edge wear, micro-scratches, chipped finish on high-touch corners' },
  { label: 'Dusty Archive Patina', text: 'fine dust settled into recessed crevices, natural oxidized patina' },
  { label: 'Oil & Soot Residue', text: 'faint machine oil sheen and subtle soot darkening around joints' },
  { label: 'Rain-Slicked Damp', text: 'fine water droplets and damp darkened surface patina' },
  { label: 'Mint Studio Prototype', text: 'clean pristine fabrication, crisp tolerances, sharp machined edges' },
  { label: 'Battle-Dented Relic', text: 'deep impact dings, repaired rivets, and generations of handling polish' },
];

export const PROP_PRESENTATIONS: PropCatalogItem[] = [
  { label: 'Hero Tabletop Frame', text: 'centered hero prop still life, three-quarter angle showing silhouette and surface craft' },
  { label: '3-View Turnaround Sheet', text: 'three equal panels side by side showing FRONT, SIDE, and BACK orthographic views of the same prop at identical scale' },
  { label: 'Exploded Assembly View', text: 'clean technical knolling layout with key components neatly aligned and spaced on flat surface' },
  { label: 'Extreme Macro Detail', text: 'tight close-up macro study emphasizing engraving, fasteners, weave, and surface patina' },
  { label: 'Catalogue Plate Straight-On', text: 'dead-center eye-level museum catalog photograph with balanced breathing room around edges' },
];

export const PROP_BACKDROPS: PropCatalogItem[] = [
  { label: 'Plain Neutral Grey Sweep', text: 'plain empty matte neutral grey seamless studio background' },
  { label: 'Dark Slate Concrete', text: 'raw dark slate concrete slab surface with soft horizon falloff' },
  { label: 'Aged Timber Workbench', text: 'worn dark oak prop-maker workbench with subtle tool marks' },
  { label: 'Museum Velvet Plinth', text: 'matte charcoal velvet archival display plinth' },
  { label: 'Technical Grid Mat', text: 'neutral faded architectural drafting surface without readable text' },
  { label: 'Rain-Wet Dark Asphalt', text: 'damp dark stone surface with soft muted ambient bounce' },
];

export const PROP_LIGHTING: PropCatalogItem[] = [
  { label: 'Soft Flat Diffuse Studio', text: 'soft even flat diffuse studio lighting with clean readable shadows' },
  { label: 'Raking Side Key Light', text: 'directional raking side light sculpting surface grain, dents, and bevels' },
  { label: 'Warm Tungsten Practical', text: 'warm tungsten key light balanced with cool ambient shadow fill' },
  { label: 'Overcast Natural Window', text: 'soft directional overcast daylight from upper left' },
  { label: 'Dramatic Rim Spotlight', text: 'crisp low-key spotlight with subtle silver rim separation against dark ground' },
];

export const PROP_STYLES: PropCatalogItem[] = [
  { label: '35mm Prop Reference Photo', text: 'real physical photograph shot on 35mm film, fine natural grain, no CGI, no 3D render' },
  { label: 'Archival Museum Plate', text: 'medium-format archival catalog photograph, tack-sharp micro-contrast, true-to-life color' },
  { label: 'Cinema Art-Dept Proof', text: 'Hollywood property-department continuity photograph, authentic practical craft' },
  { label: 'Product Macro Studio', text: 'crisp 90mm macro lens commercial still life, shallow focus falloff on rear edge' },
];

export const ISOLATED_PROP_CLAUSE =
  'isolated physical prop only, no hands, no people, no characters, no logos, no lettering, no watermark text';

export interface PropFormState {
  genre: string;
  heroProps: string;
  materials: string;
  condition: string;
  presentation: string;
  backdrop: string;
  lighting: string;
  style: string;
  isolatedProp: boolean;
}

export const createDefaultPropState = (): PropFormState => ({
  genre: '',
  heroProps: '',
  materials: '',
  condition: '',
  presentation: '',
  backdrop: '',
  lighting: '',
  style: '',
  isolatedProp: true,
});

const clean = (v: string) => v.replace(/\s+/g, ' ').trim();

export const buildPropPrompt = (
  state: PropFormState,
  format: 'text' | 'json' = 'text'
): string => {
  const genre = clean(state.genre);
  const heroProps = clean(state.heroProps);
  const materials = clean(state.materials);
  const condition = clean(state.condition);
  const presentation = clean(state.presentation);
  const backdrop = clean(state.backdrop);
  const lighting = clean(state.lighting);
  const style = clean(state.style);

  const hasAnyField = Boolean(
    genre || heroProps || materials || condition || presentation || backdrop || lighting || style
  );
  if (!hasAnyField) return '';

  if (format === 'json') {
    const payload: Record<string, unknown> = {
      genre: genre || undefined,
      props: heroProps
        ? heroProps.split(',').map((s) => s.trim()).filter(Boolean)
        : undefined,
      materials: materials
        ? materials.split(',').map((s) => s.trim()).filter(Boolean)
        : undefined,
      condition: condition || undefined,
      presentation: presentation || undefined,
      backdrop: backdrop || undefined,
      lighting: lighting || undefined,
      photography_style: style || undefined,
      isolation_constraints: state.isolatedProp ? ISOLATED_PROP_CLAUSE : undefined,
    };
    Object.keys(payload).forEach((k) => {
      if (payload[k] === undefined) delete payload[k];
    });
    return JSON.stringify(
      {
        prop_sheet: payload,
        metadata: {
          engine: 'PersonaForge Props',
          format: 'json_schema',
          schema_version: '1.0.0',
        },
      },
      null,
      2
    );
  }

  const lines: string[] = [];

  if (presentation) {
    lines.push(`${presentation}${genre ? ` of a ${genre} film hero prop` : ''}.`);
  } else if (genre) {
    lines.push(`Practical ${genre} film hero prop reference photograph.`);
  }

  if (heroProps) {
    lines.push(`Prop: ${heroProps}.`);
  }

  if (materials) {
    lines.push(`Materials & construction: ${materials}.`);
  }

  if (condition) {
    lines.push(`Condition & surface wear: ${condition}.`);
  }

  if (backdrop) {
    lines.push(`Surface & background: ${backdrop}.`);
  }

  if (lighting) {
    lines.push(`Lighting: ${lighting}.`);
  }

  if (style) {
    lines.push(`Style: ${style}.`);
  }

  if (state.isolatedProp) {
    lines.push(`Framing rule: ${ISOLATED_PROP_CLAUSE}.`);
  }

  return lines.join('\n').trim();
};
