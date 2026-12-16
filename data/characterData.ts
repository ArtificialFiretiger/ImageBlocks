import { CharacterSubBlock } from '../types';

export interface RoleData {
  outfits: string[];
  props: string[];
}

export const DEFAULT_STYLES = [
  {
    "label": "Cinematic",
    "icon": "Clapperboard",
    "text": "cinematic film still, 35mm lens, shallow depth of field, dramatic lighting, high production value, professional color grading"
  },
  {
    "label": "Animation",
    "icon": "Video",
    "text": "high-quality 3d animation, pixar style, vibrant colors, expressive character features, soft global illumination, clean textures"
  },
  {
    "label": "TV",
    "icon": "Tv",
    "text": "high-definition television broadcast style, multi-cam setup, natural studio lighting, 16:9 aspect ratio look, clear details"
  },
  {
    "label": "Documentary",
    "icon": "Camera",
    "text": "verite documentary photography, handheld camera feel, natural lighting, raw and authentic, candid moment, grainy texture"
  },
  {
    "label": "Videogame",
    "icon": "Gamepad2",
    "text": "unreal engine 5 render, high fidelity game asset, ray-traced shadows, 4k textures, intricate character mesh, immersive environment"
  }
];

export const DEFAULT_GENRES: Omit<CharacterSubBlock, 'id'>[] = [
  { type: 'genre', label: 'Action', text: 'Action' },
  { type: 'genre', label: 'Sci-Fi', text: 'Sci-Fi' },
  { type: 'genre', label: 'Fantasy', text: 'Fantasy' },
  { type: 'genre', label: 'Horror', text: 'Horror' },
  { type: 'genre', label: 'Noir', text: 'Noir' },
  { type: 'genre', label: 'Western', text: 'Western' },
  { type: 'genre', label: 'Cyberpunk', text: 'Cyberpunk' },
  { type: 'genre', label: 'Steampunk', text: 'Steampunk' },
  { type: 'genre', label: 'Space Opera', text: 'Space Opera' },
  { type: 'genre', label: 'Post-Apoc', text: 'Post-Apoc' },
  { type: 'genre', label: 'Adventure', text: 'Adventure' },
  { type: 'genre', label: 'Thriller', text: 'Thriller' },
  { type: 'genre', label: 'Historical', text: 'Historical' },
  { type: 'genre', label: 'Superhero', text: 'Superhero' },
  { type: 'genre', label: 'War', text: 'War' },
  { type: 'genre', label: 'Mystery', text: 'Mystery' },
  { type: 'genre', label: 'Musical', text: 'Musical' },
  { type: 'genre', label: 'Samurai', text: 'Samurai' },
  { type: 'genre', label: 'Cosmic Horror', text: 'Cosmic Horror' },
  { type: 'genre', label: 'Solar Punk', text: 'Solar Punk' }
];

export const DEFAULT_TRAITS: Omit<CharacterSubBlock, 'id'>[] = [
  // 1. Ethnic / Ancestral Background
  { type: 'traits', label: 'West African', text: 'of West African descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'East African', text: 'of East African descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'North African', text: 'of North African descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Southern African', text: 'of Southern African descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Afro-Caribbean', text: 'of Afro-Caribbean descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'African American', text: 'of African American descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Northern European', text: 'of Northern European descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Southern European', text: 'of Southern European descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Eastern European', text: 'of Eastern European descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Middle Eastern', text: 'of Middle Eastern descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Central Asian', text: 'of Central Asian descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'South Asian', text: 'of South Asian descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Southeast Asian', text: 'of Southeast Asian descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'East Asian', text: 'of East Asian descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Pacific Islander', text: 'of Pacific Islander descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Indigenous North American', text: 'of Indigenous North American descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Indigenous South American', text: 'of Indigenous South American descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Mestizo / Latin American', text: 'of Mestizo / Latin American descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Mediterranean', text: 'of Mediterranean descent', category: 'Ethnic / Ancestral Background' },
  { type: 'traits', label: 'Mixed Heritage', text: 'of mixed heritage', category: 'Ethnic / Ancestral Background' },

  // 2. Age
  { type: 'traits', label: 'Child', text: 'a child', category: 'Age' },
  { type: 'traits', label: 'Teen', text: 'a teenager', category: 'Age' },
  { type: 'traits', label: 'Young Adult', text: 'a young adult', category: 'Age' },
  { type: 'traits', label: 'Adult', text: 'an adult', category: 'Age' },
  { type: 'traits', label: 'Middle-aged', text: 'middle-aged', category: 'Age' },
  { type: 'traits', label: 'Elder', text: 'an elder', category: 'Age' },

  // 3. Height
  { type: 'traits', label: 'Very short', text: 'very short stature', category: 'Height' },
  { type: 'traits', label: 'Short', text: 'short stature', category: 'Height' },
  { type: 'traits', label: 'Below average height', text: 'below average height', category: 'Height' },
  { type: 'traits', label: 'Average height', text: 'average height', category: 'Height' },
  { type: 'traits', label: 'Above average height', text: 'above average height', category: 'Height' },
  { type: 'traits', label: 'Tall', text: 'tall stature', category: 'Height' },
  { type: 'traits', label: 'Very tall', text: 'very tall stature', category: 'Height' },

  // 4. Body Build
  { type: 'traits', label: 'Frail', text: 'frail physique', category: 'Body Build' },
  { type: 'traits', label: 'Slender', text: 'slender build', category: 'Body Build' },
  { type: 'traits', label: 'Lean', text: 'lean build', category: 'Body Build' },
  { type: 'traits', label: 'Athletic', text: 'athletic build', category: 'Body Build' },
  { type: 'traits', label: 'Muscular', text: 'muscular build', category: 'Body Build' },
  { type: 'traits', label: 'Broad-shouldered', text: 'broad-shouldered', category: 'Body Build' },
  { type: 'traits', label: 'Stocky', text: 'stocky build', category: 'Body Build' },
  { type: 'traits', label: 'Thickset', text: 'thickset build', category: 'Body Build' },
  { type: 'traits', label: 'Heavyset', text: 'heavyset build', category: 'Body Build' },
  { type: 'traits', label: 'Curvy', text: 'curvy build', category: 'Body Build' },
  { type: 'traits', label: 'Voluptuous', text: 'voluptuous build', category: 'Body Build' },
  { type: 'traits', label: 'Petite', text: 'petite build', category: 'Body Build' },
  { type: 'traits', label: 'Lanky', text: 'lanky build', category: 'Body Build' },
  { type: 'traits', label: 'Compact', text: 'compact build', category: 'Body Build' },
  { type: 'traits', label: 'Rugged', text: 'rugged physique', category: 'Body Build' },
  { type: 'traits', label: 'Soft-built', text: 'soft-built', category: 'Body Build' },

  // 5. Skin Tone
  { type: 'traits', label: 'Very pale', text: 'very pale skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Pale', text: 'pale skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Light', text: 'light skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Light-medium', text: 'light-medium skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Medium', text: 'medium skin tone', category: 'Skin Tone' },
  { type: 'traits', label: 'Medium-dark', text: 'medium-dark skin tone', category: 'Skin Tone' },
  { type: 'traits', label: 'Dark', text: 'dark skin tone', category: 'Skin Tone' },
  { type: 'traits', label: 'Deep', text: 'deep skin tone', category: 'Skin Tone' },
  { type: 'traits', label: 'Ebony', text: 'ebony skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Olive', text: 'olive skin', category: 'Skin Tone' },

  // 6. Hair Texture
  { type: 'traits', label: 'Straight hair', text: 'straight hair', category: 'Hair Texture' },
  { type: 'traits', label: 'Wavy hair', text: 'wavy hair', category: 'Hair Texture' },
  { type: 'traits', label: 'Curly hair', text: 'curly hair', category: 'Hair Texture' },
  { type: 'traits', label: 'Coily hair', text: 'coily hair', category: 'Hair Texture' },
  { type: 'traits', label: 'Kinky hair', text: 'kinky hair', category: 'Hair Texture' },

  // 7. Hair Length
  { type: 'traits', label: 'Shaved', text: 'shaved head', category: 'Hair Length' },
  { type: 'traits', label: 'Very short hair', text: 'very short hair', category: 'Hair Length' },
  { type: 'traits', label: 'Short hair', text: 'short hair', category: 'Hair Length' },
  { type: 'traits', label: 'Medium hair', text: 'medium-length hair', category: 'Hair Length' },
  { type: 'traits', label: 'Long hair', text: 'long hair', category: 'Hair Length' },
  { type: 'traits', label: 'Very long hair', text: 'very long hair', category: 'Hair Length' },

  // 8. Hair Color
  { type: 'traits', label: 'Black hair', text: 'black hair', category: 'Hair Color' },
  { type: 'traits', label: 'Dark brown hair', text: 'dark brown hair', category: 'Hair Color' },
  { type: 'traits', label: 'Brown hair', text: 'brown hair', category: 'Hair Color' },
  { type: 'traits', label: 'Light brown hair', text: 'light brown hair', category: 'Hair Color' },
  { type: 'traits', label: 'Blonde hair', text: 'blonde hair', category: 'Hair Color' },
  { type: 'traits', label: 'Platinum hair', text: 'platinum hair', category: 'Hair Color' },
  { type: 'traits', label: 'Auburn hair', text: 'auburn hair', category: 'Hair Color' },
  { type: 'traits', label: 'Red hair', text: 'red hair', category: 'Hair Color' },
  { type: 'traits', label: 'Grey hair', text: 'grey hair', category: 'Hair Color' },
  { type: 'traits', label: 'White hair', text: 'white hair', category: 'Hair Color' },
  { type: 'traits', label: 'Dyed hair', text: 'dyed, unnatural hair color', category: 'Hair Color' },

  // 9. Eye Color
  { type: 'traits', label: 'Dark brown eyes', text: 'dark brown eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Brown eyes', text: 'brown eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Hazel eyes', text: 'hazel eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Green eyes', text: 'green eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Blue eyes', text: 'blue eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Grey eyes', text: 'grey eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Amber eyes', text: 'amber eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Heterochromia', text: 'heterochromia eyes', category: 'Eye Color' },

  // 10. Facial Structure
  { type: 'traits', label: 'Round face', text: 'round face', category: 'Facial Structure' },
  { type: 'traits', label: 'Oval face', text: 'oval face', category: 'Facial Structure' },
  { type: 'traits', label: 'Square face', text: 'square face', category: 'Facial Structure' },
  { type: 'traits', label: 'Heart-shaped face', text: 'heart-shaped face', category: 'Facial Structure' },
  { type: 'traits', label: 'Diamond face', text: 'diamond face shape', category: 'Facial Structure' },
  { type: 'traits', label: 'Long face', text: 'long face structure', category: 'Facial Structure' },
  { type: 'traits', label: 'Angular face', text: 'angular face', category: 'Facial Structure' },
  { type: 'traits', label: 'Soft face', text: 'soft facial features', category: 'Facial Structure' },

  // 11. Distinct Facial Features
  { type: 'traits', label: 'High cheekbones', text: 'high cheekbones', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Wide nose', text: 'wide nose', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Narrow nose', text: 'narrow nose', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Full lips', text: 'full lips', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Thin lips', text: 'thin lips', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Strong jaw', text: 'strong jawline', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Soft jaw', text: 'soft jawline', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Prominent brow', text: 'prominent brow', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Dimpled cheeks', text: 'dimpled cheeks', category: 'Distinct Facial Features' },
  { type: 'traits', label: 'Freckles (face)', text: 'freckled face', category: 'Distinct Facial Features' },

  // 12. Facial Hair
  { type: 'traits', label: 'Clean-shaven', text: 'clean-shaven face', category: 'Facial Hair' },
  { type: 'traits', label: 'Light stubble', text: 'light stubble', category: 'Facial Hair' },
  { type: 'traits', label: 'Heavy stubble', text: 'heavy stubble', category: 'Facial Hair' },
  { type: 'traits', label: 'Short beard', text: 'short beard', category: 'Facial Hair' },
  { type: 'traits', label: 'Full beard', text: 'full beard', category: 'Facial Hair' },
  { type: 'traits', label: 'Goatee', text: 'goatee', category: 'Facial Hair' },
  { type: 'traits', label: 'Moustache', text: 'moustache', category: 'Facial Hair' },
  { type: 'traits', label: 'Patchy facial hair', text: 'patchy facial hair growth', category: 'Facial Hair' },

  // 13. Physical Markings
  { type: 'traits', label: 'Minor scar', text: 'a minor scar', category: 'Physical Markings' },
  { type: 'traits', label: 'Major scar', text: 'a prominent major scar', category: 'Physical Markings' },
  { type: 'traits', label: 'Birthmark', text: 'a visible birthmark', category: 'Physical Markings' },
  { type: 'traits', label: 'Freckles (body)', text: 'covered in freckles', category: 'Physical Markings' },
  { type: 'traits', label: 'Moles', text: 'distinctive moles', category: 'Physical Markings' },
  { type: 'traits', label: 'Tattoos', text: 'visible tattoos', category: 'Physical Markings' },
  { type: 'traits', label: 'Ritual markings', text: 'ritual markings', category: 'Physical Markings' },
  { type: 'traits', label: 'Stretch marks', text: 'visible stretch marks', category: 'Physical Markings' },
  { type: 'traits', label: 'Burn marks', text: 'visible burn marks', category: 'Physical Markings' },
  { type: 'traits', label: 'Missing digit', text: 'a missing digit', category: 'Physical Markings' },

  // 14. Posture & Movement
  { type: 'traits', label: 'Upright posture', text: 'upright posture', category: 'Posture & Movement' },
  { type: 'traits', label: 'Relaxed posture', text: 'relaxed posture', category: 'Posture & Movement' },
  { type: 'traits', label: 'Slouched posture', text: 'slouched posture', category: 'Posture & Movement' },
  { type: 'traits', label: 'Stiff posture', text: 'stiff posture', category: 'Posture & Movement' },
  { type: 'traits', label: 'Graceful movement', text: 'graceful movements', category: 'Posture & Movement' },
  { type: 'traits', label: 'Heavy-footed', text: 'heavy-footed gait', category: 'Posture & Movement' },
  { type: 'traits', label: 'Quick and light', text: 'quick and light on their feet', category: 'Posture & Movement' },
  { type: 'traits', label: 'Slow and deliberate', text: 'slow and deliberate movement', category: 'Posture & Movement' },

  // 15. Overall Appearance
  { type: 'traits', label: 'Well-groomed', text: 'well-groomed appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Rough appearance', text: 'rough appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Weathered appearance', text: 'weathered appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Youthful', text: 'youthful appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Aged', text: 'aged appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Intimidating', text: 'intimidating presence', category: 'Overall Appearance' },
  { type: 'traits', label: 'Approachable', text: 'approachable appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Unremarkable', text: 'unremarkable appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Striking', text: 'striking appearance', category: 'Overall Appearance' },
  { type: 'traits', label: 'Unusual', text: 'unusual appearance', category: 'Overall Appearance' },

  // 16. Alien & Extraterrestrial Anatomy
  { type: 'traits', label: 'Translucent Bioluminescent Skin', text: 'translucent bioluminescent glowing skin', category: 'Alien & Extraterrestrial Anatomy' },
  { type: 'traits', label: 'Iridescent Reptilian Scales', text: 'iridescent emerald and obsidian reptilian scales', category: 'Alien & Extraterrestrial Anatomy' },
  { type: 'traits', label: 'Elongated Alien Cranium', text: 'elongated xenomorphic alien cranium', category: 'Alien & Extraterrestrial Anatomy' },
  { type: 'traits', label: 'Almond Obsidian Eyes', text: 'large almond-shaped glossy obsidian black eyes', category: 'Alien & Extraterrestrial Anatomy' },
  { type: 'traits', label: 'Compound Insectoid Eyes', text: 'multi-faceted compound insectoid eyes', category: 'Alien & Extraterrestrial Anatomy' },
  { type: 'traits', label: 'Prehensile Neural Tentacles', text: 'prehensile neural sensory tentacles', category: 'Alien & Extraterrestrial Anatomy' },
  { type: 'traits', label: 'Chitinous Carapace', text: 'segmented chitinous armored exoskeleton carapace', category: 'Alien & Extraterrestrial Anatomy' },
  { type: 'traits', label: 'Bioluminescent Pulse Bands', text: 'pulsating neon bioluminescent skin stripes', category: 'Alien & Extraterrestrial Anatomy' },
  { type: 'traits', label: 'Crystalline Mineral Skin', text: 'refractive quartz crystalline growths along skin', category: 'Alien & Extraterrestrial Anatomy' },
  { type: 'traits', label: 'Quad-Optic Array', text: 'four glowing ocular sensor eyes in a vertical array', category: 'Alien & Extraterrestrial Anatomy' },
  { type: 'traits', label: 'Amphibious Gill Slits', text: 'aquatic shimmering neck gills and webbed digits', category: 'Alien & Extraterrestrial Anatomy' },
  { type: 'traits', label: 'Secondary Pharyngeal Jaw', text: 'internal secondary telescopic pharyngeal jaw', category: 'Alien & Extraterrestrial Anatomy' },
  { type: 'traits', label: 'Feathered Seraphic Wings', text: 'luminescent iridescent feathered wings', category: 'Alien & Extraterrestrial Anatomy' },
  { type: 'traits', label: 'Hovering Plasma Aura', text: 'crackling ion plasma energy aura enveloping body', category: 'Alien & Extraterrestrial Anatomy' },
  { type: 'traits', label: 'Silvery Grey Exoskin', text: 'slender frame with smooth metallic grey skin', category: 'Alien & Extraterrestrial Anatomy' },
  { type: 'traits', label: 'Subdermal Cyber-Optics', text: 'glowing fiber-optic neural lines under translucent skin', category: 'Alien & Extraterrestrial Anatomy' }
];

export const GENRE_DATA_MAP: Record<string, Record<string, RoleData>> = {
  "Action": {
    "Navy SEAL": {
      "outfits": [
        "Multicam Crye Precision G3 combat shirt with integrated elbow pads and Velcro unit patches",
        "Heavy tactical plate carrier in coyote brown with quick-release pull cord and MOLLE webbing",
        "OPS-CORE FAST high-cut ballistic helmet with NVG shroud, counterweight pouch, and IR strobe",
        "Matte black 5mm neoprene combat diving wetsuit with integrated tactical harness",
        "Desert recon ripstop fatigue jumpsuit with padded knee protection and subdued flag badge",
        "Arctic white cold-weather insulated assault parka with storm hood and taped seams"
      ],
      "props": [
        "GPNVG-18 panoramic quad-tube night vision goggles with battery pack",
        "Custom suppressed MK18 MOD 1 carbine with EOTech holographic sight and PEQ-15 laser",
        "Tanto-blade combat knife in matte black anti-glare Kydex sheath",
        "Peltor ComTac V tactical communication headset with gel ear seals",
        "Pneumatic hydraulic door-breaching tool with rubberized grips"
      ]
    },
    "MMA Fighter": {
      "outfits": [
        "Glory gold and matte black grappling compression fight shorts with side slits",
        "Double-weave 450 GSM pearl-weave Brazilian Jiu-Jitsu gi with patched lapels and reinforced knees",
        "Moisture-wicking hex-pattern athletic compression rashguard with reinforced flatlock stitching",
        "Sleeveless heavyweight French-terry training hoodie with frayed armholes and kangaroo pocket",
        "Satin championship walkout robe in deep crimson with gold embroidered dragon motif"
      ],
      "props": [
        "Official 4oz MMA competition leather fight gloves with wrist wrap support",
        "Dual-density custom molded acrylic mouthguard in antimicrobial case",
        "Heavy-duty curved leather focus mitts for high-speed strike combination drills",
        "Woven heavyweight championship gold-plated title belt with gem inlays",
        "Roll of high-adhesion athletic zinc oxide finger tape"
      ]
    },
    "Stunt Driver": {
      "outfits": [
        "Three-layer Nomex fireproof racing suit with embroidered sponsor patches and contrast piping",
        "Distressed oiled cowhide motorcycle jacket with D3O CE-level 2 impact armor inserts",
        "Heavy duck-canvas mechanic boiler suit with heavy-duty brass two-way zippers",
        "Pressurized G-force anti-blackout flight jumpsuit with pneumatic bladders",
        "Aramid-lined abrasion-resistant selvedge denim riding jeans with reinforced seat"
      ],
      "props": [
        "Bell carbon fiber full-face racing helmet with anti-fog tinted iridium visor",
        "Grip-textured kangaroo leather driving gloves with knuckle ventilation ports",
        "Precision digital split-lap rally stopwatch on neck lanyard",
        "Heavy-duty Motorola tactical walkie-talkie radio with throat microphone",
        "Polarized titanium aviator driving sunglasses with anti-reflective coating"
      ]
    },
    "Assassin": {
      "outfits": [
        "Bespoke charcoal Savile Row three-piece wool suit with silk lining and hidden holster gussets",
        "Matte black liquid-repellent tactical trench coat with silent magnetic closures",
        "Form-fitting carbon-weave stealth catsuit with sound-dampening micro-fiber panels",
        "Thermal-regulating fine charcoal cashmere turtleneck sweater with tailored wool trousers",
        "Sub-zero mountaineering stealth snow parka in digital arctic camouflage"
      ],
      "props": [
        "Custom suppressed Walther PPK pistol with threaded match-grade barrel",
        "Braided high-tensile monofilament piano wire with knurled aluminum finger toggles",
        "Spring-loaded concealable forearm push dagger with Teflon-coated blade",
        "Modular takedown sniper rifle fitted in custom foam-cut leather briefcase",
        "Titanium lockpick and bypass shim set in supple suede leather roll"
      ]
    },
    "SWAT Commander": {
      "outfits": [
        "Heavy level-IV ceramic SWAT assault plate carrier with bicep and groin protective armor",
        "Flame-retardant midnight blue Nomex assault coveralls with hook-and-loop ID patches",
        "Digital urban-camo tactical BDU uniform with integrated hard-shell knee pads",
        "Kevlar-reinforced anti-riot impact suit with articulated plastic polycarbonate exoskeleton",
        "Ballistic high-cut tactical helmet with side accessory rails and integrated comms"
      ],
      "props": [
        "Ballistic glass viewport tactical entry shield with high-intensity LED strobe lights",
        "Hydraulic pneumatic door-breaching ram with dual knurled rubber grips",
        "M50 CBRN dual-canister tactical gas mask with voice projection amplifier",
        "Ruggedized tactical command tablet displaying real-time 3D building schematics",
        "Heavy CTS 9-bang distraction flashbang grenades on chest retention bands"
      ]
    },
    "Bounty Hunter": {
      "outfits": [
        "Weather-beaten distressed buffalo leather duster coat with heavy brass snap buttons",
        "Scuffed durasteel ballistic chest armor strapped over a heavy canvas work tunic",
        "Padded tactical load-bearing vest bristling with ammo pouches and carabiners",
        "Rugged double-layered canvas work pants with buckled leather chaps",
        "Segmented composite arm guards over dark moisture-wicking thermal undershirt"
      ],
      "props": [
        "Holographic electronic tracking fob with pulsating directional locator beacon",
        "High-voltage electric stun manacles with biometric magnetic locking mechanism",
        "Heavy .454 Casull magnum revolver in low-slung contoured leather holster",
        "Handheld thermal infrared bio-signature scanner with audio proximity beep",
        "Compact thruster-assisted tactical jetpack with harness and throttle control"
      ]
    },
    "Vigilante": {
      "outfits": [
        "Custom molded ballistic carbon-fiber chest piece with combat scuffs and gouges",
        "Heavy charcoal hooded cowl cloak draped over tactical impact-absorbing under-armor",
        "Matte black modular techwear tactical vest with magnetic utility clips",
        "Reinforced aramid cargo pants with articulated knee articulation",
        "Weather-treated waxed denim jacket with padded ballistic Kevlar lining"
      ],
      "props": [
        "Molded ballistic composite full-face mask with one-way white mesh eye covers",
        "High-torque magnetic grappling cable gun with rapid-winch reel system",
        "Weighted aerodynamic throwing batons and collapsible steel defense stick",
        "Reinforced combat utility belt with quick-release magnetic pouches",
        "Pressurized smoke dispersion pellets in metal cylinder clips"
      ]
    },
    "Mercenary": {
      "outfits": [
        "Salt-stained tiger-stripe camo fatigue shirt with rolled-up sleeves showing forearm tattoos",
        "Heavily customized coyote tan plate carrier with blood group patch and tourniquet pouch",
        "Desert shemagh scarf draped over olive drab moisture-wicking combat top",
        "Rugged ripstop utility cargo trousers with reinforced seat and knee pockets",
        "Distressed tactical fleece jacket with reinforced Cordura shoulder yokes"
      ],
      "props": [
        "AK-style assault rifle with picatinny rail, EOTech sight, and paracord-wrapped stock",
        "Double-row shotgun shell and rifle cartridge bandolier worn diagonally",
        "Heavy serrated combat machete in Kydex sheath strapped to calf",
        "Tactical PRC-152 multi-band field radio pack with long whip antenna",
        "Embossed steel military dog tags on blackened ball chain with rubber silencers"
      ]
    },
    "Secret Agent": {
      "outfits": [
        "Impeccably tailored midnight blue wool-mohair tuxedo with grosgrain satin lapels",
        "Custom British 3-piece charcoal pinstripe suit with silk pocket square",
        "Sleek tactical black merino wool turtleneck paired with tailored wool slacks",
        "Double-breasted gabardine trench coat with storm flaps and genuine horn buttons",
        "Silk evening dinner jacket in deep emerald with black satin shawl collar"
      ],
      "props": [
        "Custom suppressed Walther PPK/S pistol nestled in supple leather shoulder holster",
        "Luxury mechanical chronograph watch with built-in laser cutter and EMP pulse",
        "Gold-plated fountain pen loaded with pressurized neurotoxin dart cartridge",
        "Set of authentic diplomatic passports with multi-nation visas in leather wallet",
        "Audio transmitter and bug detector disguised as onyx cufflinks"
      ]
    },
    "Parkour Runner": {
      "outfits": [
        "Asymmetrical urban techwear hoodie with waterproof taped seams and high neck",
        "Drop-crotch tapered cargo joggers with four-way stretch abrasion-resistant fabric",
        "High-visibility neon-accented breathable windbreaker shell with thumbholes",
        "Ergonomic lightweight athletic compression jersey with perforated back panel",
        "Abrasion-resistant denim shorts worn over thermal compression leggings"
      ],
      "props": [
        "High-friction rubber-soled parkour sneakers with sticky grip tread pattern",
        "Fingerless climbing gloves with padded goatskin palms and reinforced grip",
        "Cross-body weatherproof courier sling bag with magnetic Fidlock buckle",
        "Action POV camera strapped to chest harness with wide-angle fish-eye lens",
        "Drawstring climbing chalk pouch with magnesium carbonate block"
      ]
    },
    "Martial Artist": {
      "outfits": [
        "Raw silk unbleached martial arts gi with hand-tied knot buttons and wide cuffs",
        "Traditional midnight black Shaolin monk tunic with laced cotton leg bindings",
        "Sleeveless monastery training tunic bound with a wide embroidered dragon sash",
        "Indigo-dyed hemp martial hakama trousers with braided warrior ties",
        "Flowing crimson and gold master robe embroidered with crane motifs"
      ],
      "props": [
        "Hand-woven raw cotton knuckle and forearm wraps with Chinese calligraphy",
        "Carved red oak nunchaku linked by tempered steel ball-bearing swivel",
        "Waxwood monastery bo staff with polished brass end ferrules",
        "Deep green imperial jade dragon talisman on braided silk cord",
        "Carved wooden Wing Chun dummy training arm peg"
      ]
    },
    "Demolitionist": {
      "outfits": [
        "Heavy blast-resistant EOD bomb suit with thick ballistic collar and polycarbonate visor",
        "Heat-deflecting aluminized proximity furnace suit with insulated boots",
        "Heavy-duty split cowhide leather welder apron over canvas work shirt",
        "High-visibility hazard orange blast vest with multiple fuse and wire pouches",
        "Flame-retardant Nomex boiler suit with reflective safety stripes across torso"
      ],
      "props": [
        "Ruggedized wireless digital radio detonator with flip-cover safety switch",
        "M112 C4 explosive demolition block with military lot number markings",
        "Heavy ballistic fragmentation face shield with polycarbonate visor",
        "Insulated precision wire strippers and crimping multi-pliers",
        "Brass casing digital countdown timer with magnetic backing"
      ]
    },
    "Fighter Pilot": {
      "outfits": [
        "Pressurized high-altitude G-suit with pneumatic bladders and oxygen hose connectors",
        "Sage green Nomex flight suit adorned with squadron, carrier, and callsign patches",
        "Desert tan flight coveralls with dual zipper chest pockets and pen slots",
        "Thermal-lined fleece flight deck jacket with fur-trimmed collar",
        "Integrated parachute harness with quick-eject chest clip assembly"
      ],
      "props": [
        "HGU-55/P flight helmet with high-contrast tinted visor and oxygen mask",
        "Aviator chronograph wrist watch with rotating slide-rule bezel",
        "Titanium drop-point aircrew survival knife in sheath",
        "Phosphor emergency signal flare gun with waterproof cartridges",
        "Strap-on illuminated pilot kneeboard with navigational flight cards"
      ]
    },
    "Samurai Agent": {
      "outfits": [
        "Matte black bulletproof woven aramid modern kimono with folded lapels",
        "Carbon-fiber articulated cybernetic armor over pleated dark hakama trousers",
        "Stealth shinobi split-toe tabi tunic with concealed shoulder blade sheaths",
        "Indigo dyed high-density canvas tunic with leather shoulder pauldrons",
        "Neon-trimmed urban street gi with magnetic belt clasp"
      ],
      "props": [
        "Folded Tamahagane steel high-frequency vibrating katana in lacquer saya",
        "Matching tanto companion blade with ray-skin handle wrap",
        "Carbon-weave cybernetic Oni demon face mask with voice synthesizer",
        "Hand-braided silk sageo cord with weighted throwing spikes (bo-shuriken)",
        "Wrist-mounted high-tensile grappling wire launcher"
      ]
    },
    "Underground Pit Fighter": {
      "outfits": [
        "Distressed denim vest covered in metal studs and hardcore band patches",
        "Blood-splattered heavy satin fight trunks with gold fringe trim",
        "Cross-chest studded leather harness over scarred bare torso",
        "Frayed sleeveless graphic tee paired with oil-stained cargo pants",
        "Heavy steel-toe combat boots laced with thick paracord"
      ],
      "props": [
        "Cast-iron spiked knuckle dusters with blood patina",
        "Heavy industrial steel chain wrapped around forearm for striking",
        "Blood-crusted raw linen knuckle and wrist bandages",
        "Dual-colored molded mouthguard in cracked plastic case",
        "Stainless steel pocket hip flask filled with high-proof whiskey"
      ]
    },
    "Special Forces Medic": {
      "outfits": [
        "Olive drab tactical combat shirt with Red Cross velcro arm badge",
        "Trauma medic load-bearing plate carrier with dedicated shears holster",
        "Ripstop field paramedic uniform with reinforced seat and knee pockets",
        "Sanitized weatherproof hazardous-material tactical hooded jacket",
        "Coyote tan cargo pants loaded with tourniquets and sterile bandage packs"
      ],
      "props": [
        "Trauma jump-bag backpack packed with blood bags and IV infusion lines",
        "Automated portable defibrillator unit with voice prompts",
        "Windlass CAT combat application tourniquets in rapid-deploy loops",
        "Subcutaneous automated morphine auto-injector pens",
        "Titanium surgical trauma shears with fluoropolymer non-stick coating"
      ]
    },
    "Street Racer": {
      "outfits": [
        "Custom embroidered leather racing jacket with sponsor badges and speed stripes",
        "Distressed slim-fit raw selvedge denim jeans with turn-up cuffs",
        "Heavyweight mechanic hoodie with bold garage typography on back",
        "Flame-resistant DuPont Nomex track pants with zipped ankle cuffs",
        "Wind-resistant satin souvenir jacket with embroidered tiger motif"
      ],
      "props": [
        "Perforated calfskin and carbon fiber fingerless driving gloves",
        "Nitrous oxide (NOS) electronic solenoid activation button fob",
        "Heavy keyring with high-performance car keys and intake manifold charm",
        "Digital tire pressure gauge with illuminated LCD readout",
        "Aerosol spray paint can with custom chrome-tip nozzle"
      ]
    },
    "Bodyguard": {
      "outfits": [
        "Tailored charcoal two-piece security suit made of cut-resistant fabric",
        "Concealed level-IIIA ballistic vest hidden beneath a crisp white dress shirt",
        "Heavy wool executive trench coat with reinforced shoulder structure",
        "Tactical security blazer with concealed holster gussets and radio routing",
        "Formal dark waist-coat over moisture-wicking stretch dress shirt"
      ],
      "props": [
        "Clear acoustic coiled surveillance earpiece with collar clip microphone",
        "Sub-compact 9mm semi-automatic pistol in custom molded IWB Kydex holster",
        "Deployable Kevlar ballistic briefcase that unfolds into a full body shield",
        "Laminated VIP all-access holographic security pass badge on lanyard",
        "Heavy anodized aluminum tactical flashlight with integrated stun taser bezel"
      ]
    },
    "Rogue Spy": {
      "outfits": [
        "Liquid-crystal adaptive camouflage windbreaker with chameleon weave",
        "Matte black supple calfskin infiltration jacket with quiet zippers",
        "Thermal-mapped charcoal knit turtleneck with articulated elbow patches",
        "DWR-treated urban tactical raincoat with magnetic hidden inner pockets",
        "Reinforced ripstop covert pants with concealed shiv waistband"
      ],
      "props": [
        "Sub-vocal throat microphone with active voice modulation chip",
        "Laser-cut titanium keycard bypass shim and RFID cloner device",
        "Micro-surveillance drone disguised as an insect with HD camera",
        "Compact suction glass-cutter with circular diamond scoring arm",
        "Forged diplomatic passports and biometric ID card set in leather wallet"
      ]
    },
    "Navy Captain": {
      "outfits": [
        "Immaculate white ceremonial dress uniform with gold epaulets and service ribbons",
        "Heavy double-breasted navy blue wool bridge coat with anchor-embossed brass buttons",
        "Ceremonial dress tunic featuring ornate gold oak leaf embroidery on cuffs and collar",
        "Gore-Tex foul-weather storm parka with reflective high-seas marine tape",
        "Tailored tropical service khaki shirt and trousers with command insignia pin"
      ],
      "props": [
        "Gold-trimmed navy officer peaked visor cap (scrambled eggs embroidery)",
        "Ceremonial naval officer saber with gilt-brass guard and engraved blade",
        "Heirloom brass nautical sextant housed in fitted polished mahogany case",
        "High-magnification nitrogen-purged rubber-armored marine binoculars",
        "Hardbound calfskin ship deck logbook with gold leaf page edges"
      ]
    }
  },
  "Sci-Fi": {
    "Starship Captain": {
      "outfits": [
        "High-collar midnight blue fleet command tunic with gold rank braids on wrists",
        "Sub-orbital ceremonial dress coat crafted from dark iridescent nanoweave fabric",
        "Zero-G tailored bridge jacket with integrated magnetic boots and life-support seals",
        "Fleet admiral velvet dress cape with silver star-constellation embroidery",
        "Insulated command flight jumpsuit with pressurized neck ring and comms badge",
        "Matte charcoal tactical bridge uniform with reinforced Kevlar-polymer shoulders"
      ],
      "props": [
        "Holographic fleet command insignia comms badge on left chest",
        "Standard issue sidearm pulse-laser pistol with charge indicator LEDs",
        "Dual-fold transparent graphene datapad with real-time star-system readout",
        "Desktop 3D holographic star-chart projector sphere",
        "Quantum-encrypted command override keycard with glowing microchips"
      ]
    },
    "Grey Alien Infiltrator": {
      "outfits": [
        "Translucent bioluminescent bio-suit pulsing with cyan lymphatic nodes",
        "Holographic disguise matrix cloak projecting human civilian clothes",
        "Second-skin grey silicone exomembrane with atmospheric filtration ports",
        "Zero-mass liquid metallic tunic that shifts color according to mood",
        "Shimmering silver telepathic resonance robes with hooded cowl"
      ],
      "props": [
        "Telepathic resonance psi-node floating crystal orb",
        "Anti-gravity levitation stasis wand with pulsing indigo beam tip",
        "Neural memory-eraser flash device with multifaceted crystal lens",
        "Crystalline star-chart sphere containing mapped wormhole vectors",
        "Sub-harmonic vocal translator disk adhered to throat"
      ]
    },
    "Xenomorph Hive Queen": {
      "outfits": [
        "Towering biomechanical chitinous carapace with obsidian gloss sheen",
        "Segmented dorsal armor plates flaring into elongated spine crowns",
        "Hardened acid-proof obsidian exoskeleton shell with ribcage vents",
        "Crown-shaped flared cranial headcrest with deep ribbed skeletal ridges",
        "Thick subterranean resin-crusted hide with bio-luminescent mucus sheen"
      ],
      "props": [
        "Secondary extendable telescopic pharyngeal jaw dripping with viscous slime",
        "Prehensile 12-foot blade-tipped tail with razor serrations",
        "Translucent resin egg sac attachment dripping with enzymatic fluids",
        "Four-inch curved obsidian biomechanical talons and claws",
        "Dorsal atmospheric filtration tubes emitting pressurized hissing vapor"
      ]
    },
    "Reptilian Ambassador": {
      "outfits": [
        "Ceremonial imperial Draco sash draped across iridescent emerald scale armor",
        "Gold-threaded diplomatic solar silk cloak with heavy jewel-encrusted collar",
        "Climate-regulated velvet tunic designed to sustain cold-blooded physiology",
        "High-collar imperial ambassadorial robe with embroidered serpentine sigils",
        "Intricate filigree chest pectoral made of polished meteorite bronze"
      ],
      "props": [
        "Gilded ceremonial plasma blade scepter with pulsating garnet focus stone",
        "Holographic interstellar peace treaty scroll projector",
        "Bifocal thermal-spectrum viewing monocle with reptilian eye housing",
        "Miniature atmospheric humidity humidifier dispenser on belt",
        "Universal multi-frequency vocal translator collar with golden speaker grill"
      ]
    },
    "Insectoid Swarm Commander": {
      "outfits": [
        "Hardened amber resin thorax armor with interlocking chitin segments",
        "Iridescent membranous wing-casing cape that shimmers under ultraviolet light",
        "Bio-synthetic exoskeleton harness with neural feedback conduits",
        "Fibrous hive-woven organic silk mantle with spiked shoulder carapaces",
        "Dense black chitin greaves and arm bracers with barbed edges"
      ],
      "props": [
        "Bio-plasma stinger cannon attached directly to forearm carapace",
        "Pheromone communication antenna array emitting violet scent-vapors",
        "Serrated organic chitin sickles grown from wrists",
        "Hive-mind resonance crystalline orb humming at 400Hz",
        "Gestation pod cylinder housing dormant bio-engineered swarm larvae"
      ]
    },
    "Bioluminescent Cephalopod Alien": {
      "outfits": [
        "Fluidic chromatophore mantle shifting in mesmerizing rainbow color waves",
        "Pressurized aqueous gel-filled environmental containment suit",
        "Aqua-atmospheric membrane suit with transparent hydrodynamic cowl",
        "Flexible cartilage body harness with magnetic suction clamp points",
        "Phosphorescent organic silk sash woven from deep-ocean kelp fibers"
      ],
      "props": [
        "Eight prehensile bioluminescent tentacles equipped with tactile sensor pods",
        "Hydro-jet omnidirectional propulsion siphon backpack",
        "Neural-disruptive luminescent ink cloud dispenser nozzle",
        "Sub-aquatic compressed plasma harpoon pistol",
        "Glass sample flask containing shimmering phosphorescent photophores"
      ]
    },
    "Silicon Crystalline Nomad": {
      "outfits": [
        "Fractal amethyst and quartz geode armor plates bound by magnetic forces",
        "Prismatic mineral shard mantle that refracts light into vivid spectrums",
        "Molten core heat-sink harness made of basalt and tungsten filament",
        "Magnetic levitation tunic composed of floating interlocking crystal rings",
        "Durable silicate fiber robe with embedded glowing fiber optic veins"
      ],
      "props": [
        "Piezo-electric resonance staff that channels high-frequency sound waves",
        "Handheld geological seismic wave scanner with crystalline LCD needle",
        "Floating crystal monolith drone orbiting the user with defensive energy",
        "Laser-focusing faceted diamond lens mounted on brass articulated arm",
        "Terraforming geological sonic spike for breaking mineral crusts"
      ]
    },
    "Cybernetic Extraterrestrial": {
      "outfits": [
        "Mirror-polished chrome and titanium armor plates fused to alien organic sinew",
        "Sub-dermal optic fiber weave glowing through translucent cyber-skin",
        "Exo-atmospheric vacuum assault suit with integrated micro-thrusters",
        "Heavy reinforced bionic chassis with exposed glowing heat-pipe radiators",
        "Matte carbon-fiber cybernetic tunic with quick-access modular ports"
      ],
      "props": [
        "Integrated forearm Gauss particle accelerator with optical HUD reticle",
        "Multi-lens bionic ocular cyber-eye with 100x zoom and infrared thermal overlay",
        "High-density nanite regeneration canister connected to bloodstream ports",
        "High-frequency plasma arc welding claw replacing left hand",
        "Overclocked quantum logic processor core pulsing with cobalt blue light"
      ]
    },
    "Plasma Energy Entity": {
      "outfits": [
        "Magnetic confinement containment suit with glowing energy bleed vents",
        "Luminous solar flare aura lattice stabilized by gyroscopic superconducting rings",
        "Particle-accelerating mesh tunic that retains coherent humanoid shape",
        "Heavy lead-lined containment armor with glowing golden visor slit",
        "Superheated ionic plasma cloak floating suspended above the shoulders"
      ],
      "props": [
        "Floating zero-point energy core orb contained in magnetic field lines",
        "Fusion discharge scepter with electromagnetic induction coils",
        "High-voltage arc discharge gauntlets with insulated rubber handles",
        "Anti-matter particle containment flask with emergency jettison valve",
        "Cosmic gamma radiation sensor with analog dosage meter needle"
      ]
    },
    "Martian Terraform Pioneer": {
      "outfits": [
        "High-pressure red-planet environmental suit with reinforced rust-resistant seals",
        "Thermal-insulated hooded pioneer parka over heavy EVA survival jumpsuit",
        "Dust-storm survival poncho made of self-cleaning Teflon microfiber",
        "Radiation-shielded lead-composite boiler suit with oxygen regulator port",
        "Pressurized biodome worker overalls with magnetic boot clips"
      ],
      "props": [
        "Handheld atmospheric CO2 scrubber and oxygen generation wand",
        "Sub-surface permafrost ice-core sampling drill with titanium bit",
        "Martian regolith spectrometer with digital mineral breakdown screen",
        "Climate-resistant genetically modified extremophile seed pod canisters",
        "Holographic planetary terraforming progress map datapad"
      ]
    },
    "Void Walker Extraterrestrial": {
      "outfits": [
        "Dimensional phase-shift cloak that ripples with pitch-black event horizons",
        "Zero-mass dark matter weave tunic that absorbs 99.9% of all ambient light",
        "Starless obsidian plate armor etched with glowing violet dimensional runes",
        "Ethereal shrouded cowl revealing swirling starlight within the hood",
        "Phase-stabilized void suit with quantum-tethered reality anchors"
      ],
      "props": [
        "Null-space astral compass pointing toward interdimensional rifts",
        "Void blade forged from solidified dark matter with razor-sharp gravity edge",
        "Sub-spatial gravitational anchor pylon with magnetic ground spikes",
        "Entropy disruption shield emitter mounted on left gauntlet",
        "Miniature black hole singularity core charm suspended in stasis field"
      ]
    },
    "Xenobiologist": {
      "outfits": [
        "Sterile bio-hazard level-4 hazmat suit with positive-pressure HEPA helmet",
        "Cleanroom white laboratory coat with antimicrobial copper threads",
        "All-terrain planetary research field parka with insulated sample pockets",
        "Pressurized expedition membrane suit with integrated specimen pouch harness",
        "Reinforced synthetic field coveralls with chemical-resistant silicone cuffs"
      ],
      "props": [
        "Holographic DNA sequencing bio-scanner with laser analysis beam",
        "Cryogenic specimen containment cylinder with liquid nitrogen cooling",
        "Micro-laser surgical scalpel and titanium dissection tweezers",
        "Digital xenobiology field encyclopedia tablet with interactive 3D anatomy",
        "Pressurized chemical neutralizer spray pistol with multi-reagent tanks"
      ]
    },
    "Cyber-Technician": {
      "outfits": [
        "Anti-static grounded technician jumpsuit with high-durability Cordura knee pads",
        "Heavy-duty tool harness vest fitted with magnetic bit holders and wire reels",
        "Augmented reality work jacket with conductive fiber optic sleeve conduits",
        "Grease-stained thermal maintenance overalls with multiple zippered cargo pockets",
        "Reinforced flame-retardant utility shirt with rolled-up sleeves"
      ],
      "props": [
        "Direct neural link cable interface with gold-plated USB-7 jack",
        "Omni-tool electronic diagnostic multi-wand with laser soldering tip",
        "Over-eye augmented reality HUD visor with wireframe circuit overlays",
        "Handheld mainframe diagnostic tablet with real-time bus telemetry",
        "Sub-dermal cyberware grafting and repair field kit in metal case"
      ]
    },
    "Warp Engineer": {
      "outfits": [
        "Radiation-hardened heavy lead-foil engineering suit with coolant lines",
        "High-temperature plasma baffle jumpsuit with insulated aluminized sleeves",
        "Heavy magnetic work overalls with reinforced lumbar support exoskeleton",
        "Zero-G reactor bay utility suit with pressurized magnetic boots",
        "Thick leather-composite blast apron over high-voltage lineman shirt"
      ],
      "props": [
        "High-energy plasma arc welding torch with adjustable flame cone",
        "Heavy-duty electromagnetic clamp wrench for antimatter conduit bolts",
        "Personal radiation dosimeter badge with audible Geiger-counter beeper",
        "Pressurized liquid helium coolant canister with pressure gauge",
        "Sub-space harmonic warp-core tuning fork wrench"
      ]
    },
    "AI Supervisor": {
      "outfits": [
        "Minimalist seamless white polymer tunic with glowing turquoise edge lighting",
        "Liquid metallic silver boardroom blazer with micro-circuitry pin-stripes",
        "Flowing digital silk kimono with programmable fiber-optic animations",
        "Ergonomic carbon-mesh observation suit with neural telemetry collar",
        "Translucent polycarbonate coat worn over high-tech dark undersuit"
      ],
      "props": [
        "Neural halo crown interface transmitting direct cognitive telemetry",
        "Ultra-thin transparent glass tablet with volumetric holographic UI",
        "Companion autonomous AI drone orb hovering beside the shoulder",
        "Master encryption override keycard embedded with optical crystal memory",
        "Cognitive core diagnostics scanner with live synthetic thought graph"
      ]
    },
    "Space Marine": {
      "outfits": [
        "Heavy powered hydraulic assault armor with combat scuffs and burn marks",
        "Orbital drop-pod shock trooper ballistic suit with explosive reactive plating",
        "Digital vacuum-camo pressurized combat uniform with magnetic weapon mounts",
        "Ceramic-titanium heavy breach armor with built-in life support rebreather",
        "Tactical EVA combat vest with armored shoulder pauldrons and groin protector"
      ],
      "props": [
        "Heavy plasma assault rifle with underslung grenade launcher and ammo counter",
        "Shoulder-mounted automated tracking micro-missile pod",
        "Thermal motion tracker screen with directional audio sensors",
        "Tactical ballistic helmet with full HUD targeting display and night-vision",
        "High-frequency vibro-combat knife with serrated spine"
      ]
    },
    "Android Pilot": {
      "outfits": [
        "Synthetic skin-tight pressurized flight suit with gold-plated dorsal ports",
        "Streamlined aerodynamic carbon-fiber flight jumpsuit with cockpit interface plugs",
        "Modular chassis flight harness with integrated cockpit restraint clips",
        "Chrome-accented minimalist flight deck uniform with glowing status strip",
        "Matte black composite pilot bodysuit with internal cooling channels"
      ],
      "props": [
        "Direct cerebral fly-by-wire cockpit uplink cable and optical jack",
        "Internal lithium-ion battery gauge with illuminated chest status bar",
        "Cockpit multi-touch glass control flight yoke and throttle controls",
        "Bionic eye overlay with artificial horizon, airspeed, and altitude reticles",
        "High-capacity encrypted navigational memory core drive"
      ]
    },
    "Cyborg Mercenary": {
      "outfits": [
        "Mirror chrome-plated ballistic chest rig worn over worn combat fatigues",
        "Reinforced Kevlar cyber-jacket with torn left sleeve exposing robotic bicep",
        "Subcutaneous armor plating visible through scarred synthetic flesh",
        "Heavy weathered leather trench coat lined with ammo bandoliers",
        "Steel-reinforced combat pants with heavy drop-holster thigh rigs"
      ],
      "props": [
        "Bionic right arm with integrated 20mm rotary autocannon",
        "Glowing crimson thermal cybernetic eye implant with zoom lens",
        "High-frequency red plasma blade emerging from mechanical forearm",
        "Heavy six-round rotary grenade launcher loaded with EMP charges",
        "High-torque hydraulic leg booster pistons for super-human leaping"
      ]
    },
    "Planetary Scout": {
      "outfits": [
        "Extreme environment scout parka with thermal fur trim and solar charging hood",
        "Adaptive camouflage reconnaissance jumpsuit that blends with alien terrain",
        "Lightweight pressurized exploration suit with multi-terrain ankle gaiters",
        "Wind-resistant synthetic survival duster with built-in water collection hood",
        "All-terrain breathable utility pants with reinforced Cordura seat and knees"
      ],
      "props": [
        "Multispectral high-magnification macro binoculars with distance telemetry",
        "Atmospheric and ecological analysis sensor probe on extendable rod",
        "Ultralight carbon-composite terrain walking staff with built-in compass",
        "Deployable micro-recon quadcopter drone in shoulder-mounted tube",
        "Emergency laser distress flare pen with 50-kilometer visible beam"
      ]
    },
    "Astro-Navigator": {
      "outfits": [
        "Deep navy velvet star-chart coat with constellation map silk lining",
        "Stellar cartography bridge uniform with gold quadrant embroidery on collar",
        "High-collar astrometric dress tunic with brass star-chart buttons",
        "Zero-G pressurized navigation jumpsuit with navigational HUD wristwatch",
        "Tailored astronomical observation vest with specialized lens pockets"
      ],
      "props": [
        "Handheld 3D holographic star-chart projector generating rotating galaxy models",
        "Brass quantum astrolabe chronometer measuring sub-space time dilation",
        "Optical parallax stellar compass sextant with diamond reticle",
        "Hyperspace trajectory calculation datapad with route plotting software",
        "Gold-plated Stellar Guild navigational compass medallion"
      ]
    }
  },
  "Fantasy": {
    "Archmage": {
      "outfits": [
        "Deep violet silk robes embroidered with glowing gold celestial runes along the hems",
        "High-collared velvet wizard mantle lined with midnight-blue satin and star constellations",
        "Layered arcane vestments bound with a braided mithril and silk spell-sash",
        "Star-woven hooded cowl woven from gossamer threads that shimmer in dim light",
        "Heavy wool traveling scholar robes with embroidered planetary glyphs on sleeves"
      ],
      "props": [
        "Gnarled ancient elderwood staff crowned with a floating glowing crystal orb",
        "Massive leather-bound spell grimoire with brass corner clasps and locked iron chain",
        "Prismatic focusing crystal pendant suspended on a silver torque necklace",
        "Carved dragon-bone wand inscribed with elemental fire runes",
        "Pouch of crushed rare gemstones and iridescent alchemical casting powders"
      ]
    },
    "High Knight": {
      "outfits": [
        "Mirror-polished engraved mythril full plate armor with gold filigree flourishes",
        "Heraldic crimson and gold tabard displaying a rampant lion kingdom crest",
        "Steel great-helm adorned with cascading swan feathers and gilded visor",
        "Interlocking tempered chainmail hauberk worn over padded leather gambeson",
        "Heavy ermine-trimmed royal knightly mantle fastened with an enamel lion brooch"
      ],
      "props": [
        "Masterwork broadsword with a fuller etched in ancient high-realm runes",
        "Tower heater shield painted with the royal heraldic coat of arms",
        "Tourney jousting lance with fluted grip and painted battle pennant",
        "Jeweled crossguard parrying dagger nestled in a velvet-lined scabbard",
        "Enamelled medallion of the Order of the Radiant Sun"
      ]
    },
    "Forest Ranger": {
      "outfits": [
        "Mottled woodland camouflage cloak woven from autumn leaves and forest moss",
        "Supple deerskin leather archer jerkin with reinforced draw-side shoulder patch",
        "Embossed boiled-leather forearm bracers laced with waxed linen cord",
        "Quiet leaf-patterned moccasin hunting boots designed for silent footsteps",
        "Hooded hunter smock dyed in forest-green and earthy bark tones"
      ],
      "props": [
        "Laminated yew recurve longbow with carved horn nocks and silk bowstring",
        "Birchbark quiver holding thirty goose-feather fletched bodkin arrows",
        "Dual hunting knives with stag-horn hilts in shared leather hip sheath",
        "Brass magnetic tracking compass engraved with celestial tree cardinal points",
        "Woven pouch containing dried medicinal forest herbs and poultices"
      ]
    },
    "Holy Paladin": {
      "outfits": [
        "Gleaming silvered plate armor inlaid with radiant gold sunbursts on breastplate",
        "Snow-white battle cloak with gold-tasselled hem and sun embroidered back",
        "Crusader surcoat emblazoned with a golden sacred cross",
        "Spiked iron shoulder pauldrons engraved with protective liturgical prayers",
        "Sanctified knightly breastplate with polished mirrored finish and prayer scrolls"
      ],
      "props": [
        "Massive two-handed blessed steel warhammer with radiant holy runes",
        "Aegis sun shield emitting a subtle golden protective aura",
        "Sacred prayer libram bound in white leather and suspended on a waist chain",
        "Sanctified holy relic vial containing tears of the dawn goddess",
        "Blessed silver holy water flask with sprinkler nozzle"
      ]
    },
    "Shadow Rogue": {
      "outfits": [
        "Midnight black velvet hood and cowl that muffles facial features and voice",
        "Flexible oiled leather armor treated with soot to prevent light reflections",
        "Fingerless supple goatskin climbing gloves with sticky tar grip palms",
        "Form-fitting dark linen stalker tunic with concealed dagger pockets",
        "Soft-soled split-toe shadow boots lined with silent shearling wool"
      ],
      "props": [
        "Twin serrated poison-grooved daggers coated in paralyzing nightshade extract",
        "Velvet roll holding tempered steel lockpicks, tension wrenches, and skeleton keys",
        "Clay smoke dispersal pellets that create dense clouds of obscuring black mist",
        "Set of six balanced throwing stars held in a quick-draw forearm strap",
        "Silk-cord miniature grappling hook with silent rubber-coated prongs"
      ]
    },
    "High Druid": {
      "outfits": [
        "Living moss and woven bark robe that blooms with small wild orchids",
        "Antler-crowned ceremonial headdress draped with raven feathers and pine needles",
        "Woven ivy and hemp leaf tunic bound with a braided river-grass belt",
        "Heavy bear-fur traveling mantle with preserved claws acting as shoulder clasps",
        "Twisted willow-bark sandals laced up to the knees"
      ],
      "props": [
        "Gnarled staff carved from the heartwood of a thousand-year-old sacred oak",
        "Golden harvesting sickle for cutting sacred mistletoe under the full moon",
        "Bead-strung pouch filled with ancient acorns and enchanted plant seeds",
        "Carved mammoth-bone animal totem that resonates with beast-speech",
        "Pewter scrying bowl filled with mountain spring water and floating lotus petals"
      ]
    },
    "Dread Necromancer": {
      "outfits": [
        "Tattered obsidian shroud that seems to drink in surrounding candlelight",
        "Bleached human bone shoulder pauldrons linked with tarnished silver wire",
        "Black velvet crypt vestments embroidered with skeletal hand iconography",
        "Deep cowl woven from grave-shrouds that casts face in complete shadow",
        "Corpse-ash dusted mourning tunic with ragged hemlines"
      ],
      "props": [
        "Scepter topped with a polished crystal skull with emerald soul-flames in eye sockets",
        "Tome of forbidden resurrections bound in cured humanoid skin and iron hinges",
        "Dark glass phial filled with swirling captured phantom soul essence",
        "Sacrificial curved bone athame dagger with obsidian hilt",
        "Wrought-iron brazier emitting smoldering green brimstone smoke"
      ]
    },
    "Wandering Bard": {
      "outfits": [
        "Plumed velvet beret adorned with a peacock feather and silver buckle",
        "Crimson doublet with slashed silk sleeves revealing golden satin underneath",
        "Colorful patchwork traveling cape lined with hidden inside coin pockets",
        "High-cuffed soft leather riding boots with decorative brass spurs",
        "Ruffled linen poet shirt with lace-trimmed cuffs and mother-of-pearl buttons"
      ],
      "props": [
        "Masterfully carved rosewood lute with intricate mother-of-pearl fret inlays",
        "Handwritten leather songbook of ancient tavern ballads and royal scandals",
        "Slender steel rapier with a gilded swept-hilt basket and ruby pommel",
        "Embossed silver pocket wine flask engraved with a laughing theater mask",
        "Velvet drawstring pouch filled with foreign silver and copper coins"
      ]
    },
    "Temple Cleric": {
      "outfits": [
        "Pure white linen temple vestments with gold-threaded sanctuary borders",
        "Silk embroidered ceremonial stole depicting the seven virtues of grace",
        "Soft linen prayer hood fastened with a polished silver dove pin",
        "Silver-trimmed anointing tunic with deep water-resistant bell sleeves",
        "Simple woven hemp monk sandals with cork soles"
      ],
      "props": [
        "Solid silver ankh talisman radiating warm divine healing energy",
        "Swinging silver incense censer on triple chains emitting frankincense smoke",
        "Illuminated scripture scroll on vellum with gold-leaf lettering",
        "Ceremonial chalice carved from a single piece of milky chalcedony",
        "Set of five crystal phials containing blessed anointing oils"
      ]
    },
    "Berserker Barbarian": {
      "outfits": [
        "Massive dire-wolf pelt war cape with the taxidermy wolf head draped over shoulder",
        "Studded rawhide battle harness strapped across battle-scarred muscular torso",
        "Bone-spiked boiled-leather forearm bracers with iron edge bindings",
        "Tattered heavy wool tartan kilt with thick leather war belt",
        "Heavy fur-lined mountain boots strapped with rawhide thongs"
      ],
      "props": [
        "Colossal two-handed bearded greataxe with notched blood-stained edge",
        "Carved mammoth-ivory war horn with iron reinforcement rings",
        "Spiked oak war club studded with jagged iron railway spikes",
        "Necklace of trophy predator claws and defeated warlord teeth",
        "Coarse volcanic whetstone for sharpening blades before battle"
      ]
    },
    "Grand Alchemist": {
      "outfits": [
        "Acid-resistant thick cowhide leather apron stained with sulfur and copper salts",
        "Multi-pocketed alchemical scholar frock coat with reinforced vial loops",
        "Brass-rimmed magnifying goggles with swappable colored polarizing lenses",
        "Heavy split-leather heat-resistant smelting gloves up to the elbow",
        "Heavy linen work trousers with reinforced double knees and tool loops"
      ],
      "props": [
        "Bubbling glass Florence retort flask filled with luminescent cyan liquid",
        "Solid nephrite jade mortar and pestle for grinding mineral reagents",
        "Alchemical laboratory ledger filled with cryptic transmutation formulas",
        "Set of phosphorus striking flints and brass spirit lamp burner",
        "Reinforced lead flask containing volatile liquid alchemist fire"
      ]
    },
    "Coven Witch": {
      "outfits": [
        "Wide-brimmed pointed black wool witching hat adorned with dried nightshade",
        "Layered pleated black and purple velvet skirt with frayed petticoat trim",
        "Crow-feather trimmed shoulder shawl pinned with a silver crescent brooch",
        "Patchwork linen herb-gathering apron with deep pockets for roots",
        "Fitted velvet bodice laced with black satin cord over a billowy blouse"
      ],
      "props": [
        "Cast-iron miniature cauldron with tripod legs and swinging iron handle",
        "Hand-carved willow wand tipped with a raw unpolished moonstone",
        "Bundle of dried sage, rosemary, and mugwort herbs tied with twine",
        "Black obsidian scrying mirror framed in blackened twisted silver",
        "Deck of hand-painted parchment divination tarot cards"
      ]
    },
    "High King": {
      "outfits": [
        "Royal ermine fur-lined crimson velvet mantle cascading in heavy royal folds",
        "Gold-brocade court tunic woven with heraldic dragons and golden thread",
        "High imperial robe trimmed with gold bullion lace and seed pearls",
        "Imperial crown crafted of solid 24-karat gold set with rubies and sapphires",
        "Embroidered royal silk sash displaying dynastic battle honors"
      ],
      "props": [
        "Golden scepter of sovereign dominion topped with a massive cut diamond",
        "Heavy gold sovereign signet ring engraved with the royal realm seal",
        "Ceremonial jewel-encrusted coronation sword in gold scabbard",
        "Royal seal stamp carved from royal bloodstone with ivory handle",
        "Illuminated royal parchment charter decree bearing the realm wax seal"
      ]
    },
    "Sovereign Queen": {
      "outfits": [
        "Cascading sapphire silk court gown with a five-foot embroidered train",
        "Diamond-encrusted royal diadem crown resting on styled regal hair",
        "Heavy midnight-blue velvet royal robe lined with white winter fox fur",
        "Intricate lace-trimmed corset embroidered with silver filigree flowers",
        "Gilded courtly stole woven with cloth-of-gold and bordered with seed pearls"
      ],
      "props": [
        "Jeweled sovereign orb of pure gold topped with a gem-set cross",
        "Slender silver filigree scepter topped with a carved crystal lily",
        "Heirloom star-sapphire pendant necklace on triple platinum chains",
        "Handheld folding court fan made of silver lace and mother-of-pearl ribs",
        "Vellum scroll of royal diplomatic treaties with foreign empires"
      ]
    },
    "Ascetic Monk": {
      "outfits": [
        "Simple unbleached saffron wool cassock tied with a braided hemp rope",
        "Sleeveless prayer tunic with patches worn at the elbows and knees",
        "Monastery linen hakama trousers bound at the shins with cotton wraps",
        "Wide conical straw traveling hat (kasa) shielding against sun and rain",
        "Simple wooden geta sandals with cloth straps"
      ],
      "props": [
        "Heavy iron Zen Buddhist monk staff (khakkhara) with six ringing brass rings",
        "Carved wooden alms bowl with a warm oiled patina from years of use",
        "Strand of 108 polished bodhi-seed prayer beads wrapped around wrist",
        "Woven straw meditation mat rolled up and strapped to back",
        "Handheld bronze singing bowl with wooden friction mallet"
      ]
    },
    "Viking Warlord": {
      "outfits": [
        "Interlocking iron ringmail war hauberk reaching down to mid-thigh",
        "Thick brown bear-pelt war cape fastened with a heavy silver annular brooch",
        "Spangenhelm spectacle helmet with iron nose guard and chainmail aventail",
        "Cross-gartered wool trousers wrapped tightly with leather binding strips",
        "Boiled leather wrist bracers engraved with dragon-knotwork patterns"
      ],
      "props": [
        "Broad bearded battleaxe with an ash wood haft and patterned steel bit",
        "Round wooden oak shield with heavy iron center boss and rawhide rim",
        "Long single-edged iron seax fighting knife in horizontal back sheath",
        "Carved drinking horn of spiced honey-mead with silver rim and chain",
        "Leather drawstring pouch filled with carved bone rune divination stones"
      ]
    },
    "Blade Master Samurai": {
      "outfits": [
        "Lacquered crimson and gold O-yoroi samurai armor with silk cord lacing",
        "Indigo-dyed pleated silk hakama trousers over a patterned crest kimono",
        "Crested Kabuto battle helmet with a crescent moon brass maedate crest",
        "Fierce demon Oni iron face mask (mempo) with horsehair mustache",
        "Traditional straw war sandals (waraji) bound over indigo tabi socks"
      ],
      "props": [
        "Masterwork Tamahagane folded-steel katana with ray-skin handle and gold menuki",
        "Companion wakizashi short sword in matching black lacquer scabbard",
        "Braided silk sageo sword cord tied in an intricate warrior knot",
        "Heavy wooden practice bokken made of polished white oak",
        "Hand-brushed calligraphy scroll declaring the samurai Bushido oath"
      ]
    },
    "Master Blacksmith": {
      "outfits": [
        "Heavy split-bison hide forging apron blackened with soot and slag marks",
        "Soot-covered heavy linen tunic with rolled-up sleeves exposing scarred forearms",
        "Heavy canvas work trousers reinforced with steel rivets at stress points",
        "Thick heat-treated moose-hide smelting gloves with long protective gauntlets",
        "Steel-toed heavy foundry boots with thick wooden heat-shield soles"
      ],
      "props": [
        "Heavy eight-pound cross-peen forging sledgehammer with hickory handle",
        "Long curved iron wolf-jaw tongs for gripping red-hot sword blanks",
        "Hardened steel cold chisel and drift punch set in a leather roll",
        "Brass flask of herbal quenching oil for tempering exotic metals",
        "Raw glowing billet of folded Damascus steel displaying wavy grain patterns"
      ]
    },
    "Elite Assassin": {
      "outfits": [
        "Form-fitting shadow-leather bodysuit tailored for absolute zero noise",
        "Muffled black velvet hood and face-wrap leaving only the cold eyes visible",
        "Adaptive dark camouflage cloak that shifts tone between shadow and moonlight",
        "Concealed leather harness loaded with hidden sheath sockets across chest and thighs",
        "Soft suede shin-high stalker boots with silent gum-rubber soles"
      ],
      "props": [
        "Set of twelve silver throwing needles coated in concentrated blue krait venom",
        "Spring-loaded retractable forearm blade with pneumatic quick-release",
        "Dark crystal vial of rare black lotus paralytic venom with dropper",
        "Pouch of four-pointed steel caltrops for deterring pursuing guards",
        "Braided black silk garrote wire with knurled steel finger rings"
      ]
    },
    "Dragon Rider": {
      "outfits": [
        "Fireproof iridescent dragon-scale armor molded to chest and shoulders",
        "Heavy leather aviator flight helmet with amber glass tinted goggles",
        "Reinforced saddle-leather riding breeches with inner-thigh friction patches",
        "Thermal-insulated shearling flight cloak with wind-buckled chest straps",
        "Spurred dragonback riding boots with stirrup-locking brass heels"
      ],
      "props": [
        "Dragon-guiding reins crafted from braided titanium wire and padded leather",
        "Twelve-foot dragon lance with a barbed tip for aerial combat",
        "High-pitched carved bone whistle for calling dragon mount from the clouds",
        "Heavy canvas satchel filled with cured volcanic meat treats for dragon training",
        "Detailed parchment map of high-altitude sky currents and floating islands"
      ]
    }
  },
  "Horror": {
    "Vampire Lord": {
      "outfits": [
        "Midnight black Victorian evening cape lined with blood-red silk satin",
        "High-collared crushed velvet waistcoat with antique ruby-set filigree buttons",
        "Ruffled white silk poet shirt with antique lace cuffs stained at the wrist",
        "Tailored charcoal wool trousers tucked into mirror-shined calfskin riding boots",
        "Embroidered aristocratic cravat pinned with a bat-winged silver cameo brooch"
      ],
      "props": [
        "Cut-crystal goblet filled with warm vintage crimson blood",
        "Heirloom silver signet ring bearing an ancient Romanian ancestral crest",
        "Ebony walking cane concealing a 24-inch triangular steel rapier blade",
        "Carved mahogany pocket watch that has stopped permanently at midnight",
        "Brass key to the subterranean family crypt mausoleum"
      ]
    },
    "Gothic Countess": {
      "outfits": [
        "Floor-length Victorian mourning gown of layered black lace, taffeta, and jet beads",
        "Tight-laced satin corset with whalebone stays and black velvet ribbon lacing",
        "Draped sheer black spiderweb lace veil cascading over hair and shoulders",
        "Elbow-length scalloped black velvet opera gloves with jet bead trim",
        "Heavy brocade ballgown with a pleated petticoat and stiffened standing collar"
      ],
      "props": [
        "Ornate silver-backed vanity hand mirror that shows no reflection",
        "Antique silver poison ring with a concealed hinged gemstone lid",
        "Velvet-lined jewelry casket holding black pearl and garnet chokers",
        "Mother-of-pearl folding mourning fan with lace filigree edges",
        "Dried black rose preserved in a glass specimen bell jar"
      ]
    },
    "Cursed Werewolf": {
      "outfits": [
        "Tattered denim jeans shredded at the shins and knees from violent transformation",
        "Torn red plaid flannel work shirt with bloodied claw punctures across chest",
        "Ripped heavy canvas work jacket hanging by frayed threads across shoulders",
        "Weather-beaten leather motorcycle vest with gouged leather claw marks",
        "Frayed canvas hunting overalls splattered with dried swamp mud and blood"
      ],
      "props": [
        "Heavy iron restraint collar with broken chain links around neck",
        "Cracked silver locket containing a portrait of a lost human lover",
        "Dent-marked steel wolf-trap with powerful spring jaws",
        "Pocket silver moon-phase calendar card marked with crimson ink",
        "Carved bone talisman on rawhide cord to suppress lunar bloodlust"
      ]
    },
    "Final Survivor Girl": {
      "outfits": [
        "Distressed oversized grey college hoodie stained with soot and dried blood",
        "Mud-caked high-waisted denim jeans with torn knees and grass stains",
        "Frayed canvas utility jacket with ripped sleeves used as makeshift bandages",
        "Scuffed white canvas low-top sneakers tied tightly with double knots",
        "Tank top with frayed straps and soot smudges across collarbone"
      ],
      "props": [
        "Dented aluminum baseball bat wrapped in barbed wire and electrical tape",
        "Heavy cast-iron flashlight with flickering yellow beam and dented bezel",
        "Blood-smeared polaroid photograph of deceased teenage friends",
        "Set of rusted cabin keys on a broken plastic keychain",
        "Emergency first-aid roll of gauze and a rusty pair of safety scissors"
      ]
    },
    "Occult Investigator": {
      "outfits": [
        "Rumpled heavy herringbone tweed trench coat with smoke-stained lapels",
        "Faded charcoal wool vest over a wrinkled cream dress shirt with loosened tie",
        "Waterproof oiled-canvas rain fedora pulled low over tired eyes",
        "Stout leather wingtip shoes with scuffed toes and rubber storm soles",
        "Waxed cotton field jacket loaded with brass findings and note cards"
      ],
      "props": [
        "Tarnished brass pocket magnifying glass with high-magnification quartz lens",
        "Leather-bound journal filled with cryptic charcoal sketches of eldritch sigils",
        "Heavy snub-nosed .38 revolver loaded with silver-tipped hollow-point rounds",
        "Pocket UV ultraviolet blacklight torch for detecting invisible ectoplasm",
        "Ancient Babylonian clay warding tablet wrapped in soft chamois cloth"
      ]
    },
    "Mad Asylum Doctor": {
      "outfits": [
        "Stiff white physician lab coat stained with yellow formalin and dried blood",
        "Heavy rubberized surgical apron buckled over a dark tweed waistcoat",
        "High-collared Victorian physician frock coat with deep scalpel pockets",
        "Stained leather restraint straps worn across chest as improvised harness",
        "Formal dark trousers tucked into high waterproof rubber autopsy boots"
      ],
      "props": [
        "Heavy brass-and-glass hypodermic syringe loaded with glowing green sedative",
        "Vintage steel bone saw with interchangeable serrated amputation blades",
        "Electro-shock headpiece harness with copper sponge electrode pads",
        "Leather-bound psychiatric patient casebook with mad handwriting and stains",
        "Stainless steel trepanning skull drill with T-handle grip"
      ]
    },
    "Possessed Nun": {
      "outfits": [
        "Floor-length black wool monastic habit stained with tears and charcoal ash",
        "Torn white linen wimple and veil revealing wildly unkempt dark hair",
        "Bleached linen scapular embroidered with an inverted crucifix",
        "Tattered prayer shawl with frayed edges and smoldering burn holes",
        "Simple black leather convent shoes with worn thin soles"
      ],
      "props": [
        "Heavy wooden rosary with blackened silver crucifix clutched in white knuckles",
        "Latin Bible with furiously scribbled demonic glossolalia margins and torn pages",
        "Brass holy water vial with corroded stopper and sulfurous residue",
        "Smoldering tallow candle that burns with an eerie guttering blue flame",
        "Iron key to the sealed convent bell tower and crypt door"
      ]
    },
    "Plague Doctor": {
      "outfits": [
        "Waxed heavy black leather greatcoat treated with pitch and aromatic oils",
        "Iconic curved leather beaked mask with round dark glass viewing lenses",
        "Wide-brimmed black leather physician hat identifying professional medical standing",
        "Elbow-length oiled goatskin gloves ensuring zero skin contact with patients",
        "Floor-sweeping linen cowl protecting neck and shoulders from miasma vapors"
      ],
      "props": [
        "Long wooden examination cane with bronze tip for examining infected bodies without touch",
        "Beak chamber filled with fragrant dried lavender, cloves, camphor, and myrrh",
        "Brass-handled surgical lancet for lancing infected black buboes",
        "Tarnished brass fumigation incense burner on a swinging chain",
        "Leather pouch containing dried leeches in damp moss"
      ]
    },
    "Haunted Dollmaster": {
      "outfits": [
        "Faded Victorian velvet frock coat with porcelain doll buttons down front",
        "Tailored pinstripe waistcoat over ruffled shirt with frayed antique lace cuffs",
        "Stained leather watchmaker apron fitted with miniature chisel and needle slots",
        "Round brass-rimmed spectacles with multiple swing-down magnifying loupes",
        "Dark wool trousers with patched knees from working on low workshop benches"
      ],
      "props": [
        "Vintage porcelain ball-jointed doll with glass eyes that track movement",
        "Box of assorted glass prosthetic doll eyes sorted by human iris colors",
        "Miniature curved surgical needles threaded with real human hair",
        "Carved wooden doll head armature with realistic moving jaw mechanism",
        "Antique winding key for clockwork mechanical porcelain automatons"
      ]
    },
    "Chainsaw Slasher": {
      "outfits": [
        "Bloody butcher apron made of heavy rubberized canvas over grease-stained overalls",
        "Crude mask stitched together from cured animal leather and burlap twine",
        "Distressed denim work shirt with torn collar and jagged bloodstains",
        "Heavy steel-toed logging boots caked in thick dried mud and bone fragments",
        "Thick split-cowhide lumberjack work gloves stiffened with grime"
      ],
      "props": [
        "Rusted two-stroke gas chainsaw with roaring pull-cord engine and tooth blade",
        "Heavy industrial iron meat hook suspended on a rusty meat-rail chain",
        "Five-gallon dented red jerrycan of high-octane gasoline fuel",
        "Blacksmith forge hammer with heavy square steel head and hickory handle",
        "Sturdy braided hemp hanging noose with thirteen coiled wraps"
      ]
    },
    "Crypt Gravedigger": {
      "outfits": [
        "Mud-caked heavy canvas trench coat with patched elbows and fraying hem",
        "Soil-stained corduroy work trousers tied at waist with rough hemp rope",
        "Distressed knit wool watchman cap pulled low over weathered ears",
        "Heavy oiled-leather work boots with iron hobnails in soles",
        "Ragged flannel work shirt with rolled sleeves exposing dirt-ingrained skin"
      ],
      "props": [
        "Long-handled iron cemetery shovel with sharpened digging spade blade",
        "Rusted iron crowbar for prying open sealed stone crypt sarcophagi",
        "Smoky kerosene hurricane storm lantern with soot-blackened glass globe",
        "Heavy bundle of rusted wrought-iron graveyard gate skeleton keys",
        "Tattered map of the parish cemetery showing unmarked family plots"
      ]
    },
    "Voodoo Priestess": {
      "outfits": [
        "Flowing white and crimson ceremonial robe tied with a bright yellow silk sash",
        "Towering headwrap (tignon) adorned with colorful parrot and rooster feathers",
        "Layered necklaces of polished alligator teeth, snake vertebrae, and glass beads",
        "Embroidered linen skirt dyed in mystical indigo and adorned with cowrie shells",
        "Barefoot with white chalk veve symbols painted across ankles and insteps"
      ],
      "props": [
        "Carved wooden staff topped with a dried ram skull and ringing brass bells",
        "Handcrafted burlap poppet voodoo doll pierced with long iron needles",
        "Terracotta bowl filled with dried graveyard dirt and sulfur powder",
        "Bottle of spiced rum infused with fiery habanero peppers and snake venom",
        "Cast-iron ritual machete with blade inscribed with sacred Loa sigils"
      ]
    },
    "Sewer Ghoul": {
      "outfits": [
        "Tattered remnants of a decayed funeral suit covered in damp sewer grime",
        "Shredded moldering trench coat encrusted with moss and dried sludge",
        "Frayed burlap sacking wrapped tightly around shoulders and torso",
        "Rotted canvas rags bound around rotting feet and calves with wire",
        "Tattered burial shroud hanging in strips from emaciated limbs"
      ],
      "props": [
        "Jagged fractured human femur bone sharpened into a crude stabbing spear",
        "Serrated rusted iron sewer grate bar used as a heavy bludgeon",
        "Rusted tin can filled with collected human teeth and shiny trinkets",
        "Broken water-meter brass gauge repurposed as a knuckle weapon",
        "Burlap scavenger sack filled with gnawed bone marrow fragments"
      ]
    },
    "Cult High Priest": {
      "outfits": [
        "Deep crimson and black velvet ceremonial cowl robe embroidered with golden occult eyes",
        "Heavy gold pectoral necklace depicting an ancient cosmic deity with tentacles",
        "Stiff silk chasuble embroidered with eldritch runes that seem to writhe in candlelight",
        "Concealing gold-leaf ceremonial mask with no mouth opening and narrow slit eyes",
        "Floor-length black satin cassock tied with a braided blood-red cord"
      ],
      "props": [
        "Wavy-bladed sacrificial ceremonial kris dagger with gold filigree hilt",
        "Ancient vellum tome of unholy invocations bound in black leather with brass clasps",
        "Heavy gold chalice engraved with writhing tentacles for ritual blood libations",
        "Smoking bronze thurible censer emitting intoxicating hallucinogenic blue smoke",
        "Black obsidian altar stone etched with non-Euclidean geometric warding seals"
      ]
    },
    "Wandering Ghost": {
      "outfits": [
        "Ethereal translucent Victorian bridal gown that floats and ripples without wind",
        "Tattered chiffon burial shroud trailing wisps of pale glowing mist",
        "Spectral lace veil drifting around hollow eyes and frozen expression",
        "Shredded antique linen nightdress stained with faint ghostly bloodstains",
        "Floating gossamer mourning cape that dissipates into cold vapor at edges"
      ],
      "props": [
        "Spectral antique silver locket that opens to reveal a fading ghostly miniature",
        "Chilling cold-spot aura thermometer dropping ambient temperature by 30 degrees",
        "Ghostly music box playing a slow distorted nursery lullaby in the dark",
        "Heavy antique iron door lock that clicks and unlocks on its own",
        "Ethereal white wedding bouquet of perpetually wilting spectral lilies"
      ]
    },
    "Demonic Summoner": {
      "outfits": [
        "Tattered black leather duster coat etched with glowing sulfurous sigils along seams",
        "Charred linen tunic with sleeves burned away to reveal scarred forearm runes",
        "Reinforced dark cargo pants fitted with multiple chalk and salt pouch loops",
        "Fingerless leather ritual gloves with brass pentagram studs across knuckles",
        "Heavy combat boots laced with red paracord and stained with ritual ashes"
      ],
      "props": [
        "Curved obsidian ritual dagger with goat-horn hilt and blood channel groove",
        "Chunk of red volcanic chalk for drawing the demon-trapping summoning circle",
        "Pouch of sanctified ritual salt mixed with crushed black tourmaline powder",
        "Brass brazier burning sulfur, frankincense, and dried nightshade leaves",
        "Iron-bound grimoire containing true names and bindings of the 72 Goetic demons"
      ]
    },
    "Forensic Mortician": {
      "outfits": [
        "Heavy waterproof green rubber autopsy apron worn over clinical blue scrubs",
        "High-collar white lab coat with chemical-resistant cuffs and pen slots",
        "Clear polycarbonate full-face splatter shield with adjustable headband",
        "Heavy-duty nitrile surgical gloves with textured non-slip fingertips",
        "Stout waterproof leather surgical clog shoes with slip-resistant soles"
      ],
      "props": [
        "Stainless steel electric oscillating bone autopsy saw with vacuum hood",
        "Roll of surgical stainless scalpels, rib shears, and double-ended aneurysm needles",
        "Mortuary clipboard with cold autopsy case reports and anatomical sketch diagrams",
        "Bottle of commercial formalin embalming fluid with pump infusion cannula",
        "Steel toe-tag punch and roll of numbered forensic morgue identification tags"
      ]
    },
    "Swamp Creature": {
      "outfits": [
        "Living shroud of dripping Spanish moss, duckweed, and knotted mangrove roots",
        "Thick slimy amphibious hide covered in mottled olive and swamp-green scales",
        "Decayed remnants of a sunken riverboat captain uniform fused with marsh vegetation",
        "Webbed clawed hands and feet with razor-sharp aquatic talon nails",
        "Glistening bioluminescent fungal patches clinging to broad shoulders and back"
      ],
      "props": [
        "Massive rusted ship anchor chain wrapped around massive mossy torso",
        "Petrified cypress wood club encrusted with razor-sharp freshwater clams",
        "Old cracked brass diving helmet encrusted with barnacles and river weeds",
        "Sunken paddle-steamer brass compass caked in dried river silt",
        "Glowing swamp gas will-o'-the-wisp hovering in a faint ghostly sphere"
      ]
    },
    "Exorcist Priest": {
      "outfits": [
        "Classic tailored black wool cassock with thirty-three cloth-covered front buttons",
        "Heavy purple liturgical stole embroidered with golden crosses worn around neck",
        "Dark charcoal wool clerical overcoat with storm collar turned up against rain",
        "Polished black leather oxfords with water-resistant rubber sole inserts",
        "Simple black leather belt buckled with a plain silver-plated tongue"
      ],
      "props": [
        "Heavy solid silver crucifix containing a certified first-class holy relic",
        "Latin Rituale Romanum exorcism book with red leather cover and gold ribbon markers",
        "Silver sprinkler (aspergillum) filled with holy water and blessed salt",
        "Concealed audio tape recorder for capturing paranormal EVP voices and growls",
        "Leather-bound kit containing blessed chrism oils and purple prayer ribbons"
      ]
    },
    "Mummy Sovereign": {
      "outfits": [
        "Layered linen wrappings soaked in aromatic cedar resin, natron salt, and spices",
        "Gilded pharaonic collar pectoral (wesekh) inlaid with lapis lazuli and carnelian",
        "Golden ceremonial nemes headcloth adorned with the uraeus cobra crest",
        "Tattered royal linen kilt woven with gold leaf threads and sacred hieroglyphs",
        "Golden sandal plates tied with braided papyrus thongs"
      ],
      "props": [
        "Crook and flail scepter of divine pharaonic sovereign dominion",
        "Carved alabaster canopic jar topped with the jackal head of Duamutef",
        "Solid gold burial scarab amulet placed over the preserved mummified heart",
        "Papyrus Book of the Dead scroll inscribed with spells for passing the underworld",
        "Carved obsidian khopesh sickle-sword with gold hieroglyphic engravings"
      ]
    }
  },
  "Noir": {
    "Private Eye": {
      "outfits": [
        "Wrinkled tan gabardine trench coat with storm flaps, epaulets, and tightened belt",
        "Classic felt fedora with a wide black grosgrain ribbon pulled low over furrowed brow",
        "Faded white Oxford shirt with rolled-up sleeves and loosened dark knit necktie",
        "Charcoal herringbone wool suit trousers with suspenders and deep pockets",
        "Distressed wingtip leather brogues scuffed from late-night stakeouts"
      ],
      "props": [
        "Snub-nosed .38 Special revolver in a worn leather shoulder holster",
        "Silver engraved Zippo lighter with satisfying metallic click",
        "Crumpled pack of unfiltered Lucky Strike cigarettes with a few bent sticks",
        "Spiral-bound stenographer notepad filled with suspect alibis and street addresses",
        "Heavy cut-crystal tumbler of rye whiskey sweating on a water-stained desk"
      ]
    },
    "Femme Fatale": {
      "outfits": [
        "Backless midnight-black silk satin evening gown with a high leg slit and diamond halter",
        "Floor-length emerald velvet cocktail dress with draped cowl neckline and corseted waist",
        "Dramatic wide-brimmed black straw picture hat paired with a spotted mesh veil",
        "Sheer black silk stockings with dark back seams and garter clips",
        "Opulent silver fox fur stole draped carelessly over bare shoulders"
      ],
      "props": [
        "Mother-of-pearl handled pearl-handled .25 ACP pocket pistol hidden in garter",
        "Long black lacquered cigarette holder with gold filigree tip",
        "Vintage crystal atomizer bottle filled with intoxicating French jasmine perfume",
        "Diamond tennis bracelet with a discreet hidden microfilm compartment",
        "Black enamel powder compact with a cracked mirror and secret compartment"
      ]
    },
    "Crooked Cop": {
      "outfits": [
        "Wrinkled metropolitan police patrol uniform with tarnished brass buttons and sweat stains",
        "Heavy blue wool police overcoat with department shoulder patches and radio loops",
        "Peaked police visor cap with a scratched silver badge and grease-stained headband",
        "Stiff leather Sam Browne duty belt laden with handcuff case and baton ring",
        "Heavy black leather patrol boots with scuffed steel toes"
      ],
      "props": [
        "Heavy 4-inch nickel-plated service revolver with walnut grips",
        "Solid hardwood police nightstick weighted with lead in the tip",
        "Pair of heavy nickel-plated peerless chain handcuffs with universal key",
        "Thick manila envelope bulging with unmarked $100 payoff bills",
        "Pewter pocket hip flask filled with confiscated contraband gin"
      ]
    },
    "Jazz Singer": {
      "outfits": [
        "Shimmering midnight-blue sequin mermaid dress that catches the spotlight",
        "Slinky gold lame bias-cut gown with delicate spaghetti straps and low back",
        "Long white satin opera gloves reaching all the way past the elbows",
        "Triple-strand faux pearl choker necklace with a sparkling rhinestone clasp",
        "Glittering open-toe satin heels with ankle strap buckles"
      ],
      "props": [
        "Vintage 1940s chrome Shure 55 Unidyne standing microphone on round cast-iron base",
        "Custom velvet-lined case holding hand-annotated sheet music and lyrics",
        "Chiffon handkerchief embroidered with initials and stained with red lipstick",
        "Delicate gold cigarette case engraved with music notes and a personal dedication",
        "Stemmed martini glass with a green olive on a silver toothpick"
      ]
    },
    "Hardboiled Detective": {
      "outfits": [
        "Heavy charcoal wool double-breasted suit worn without an ironed press",
        "Stout waterproof macintosh raincoat with deep cavernous pockets for evidence",
        "Grey wool fedora with a notched brim and rain-drenched crease",
        "Dark burgundy silk tie stained with faint coffee spots",
        "Scuffed black leather bluchers with worn down heels"
      ],
      "props": [
        "Heavy Colt .45 semi-automatic pistol in molded leather cross-draw holster",
        "Brass pocket magnifying glass with 10x ground optical lens",
        "Official stamped police homicide detective shield in flip-open leather wallet",
        "Brass flask of high-proof bourbon with dented metal cup",
        "Crushed pack of Chesterfield cigarettes and wooden sulfur matchbook"
      ]
    },
    "Mob Boss": {
      "outfits": [
        "Tailored double-breasted chalk-stripe charcoal Italian wool suit with peak lapels",
        "Silk paisley necktie pinned with a genuine solitaire diamond stickpin",
        "Immaculate camel-hair polo overcoat with broad lapels and horn buttons",
        "Crisp white pocket square folded in a precise presidential fold",
        "Custom two-tone wingtip spectator oxfords shined to a mirror gloss"
      ],
      "props": [
        "Heavy gold pinky ring set with a black onyx stone and carved initial",
        "Gold-plated 1928 Thompson submachine gun with a 50-round drum magazine",
        "Fine Cuban cigar with gold paper band in a cedar-lined leather case",
        "Solid 18k gold Dunhill rollagas lighter with custom guilloche engraving",
        "Hand-carved polished malacca walking cane with solid silver bulldog handle"
      ]
    },
    "Speakeasy Bartender": {
      "outfits": [
        "Crisp white collared shirt with vintage striped elastic sleeve garters on upper arms",
        "Pinstripe gray waistcoat worn unbuttoned at the lowest button",
        "Heavy starched white canvas bistro apron tied snugly around waist",
        "Dark pressed trousers with sharp creases and coin pocket",
        "Comfortable black leather service oxfords with non-slip rubber soles"
      ],
      "props": [
        "Vintage three-piece stainless steel cocktail shaker with built-in strainer",
        "Heavy wooden bar muddler and twisted-stem silver bar mixing spoon",
        "Sawed-off double-barrel 12-gauge shotgun mounted beneath the bar counter",
        "Glass bottle of house-made aromatic Angostura bitters with cork dropper",
        "Brass bar bell and key to the hidden basement booze trapdoor"
      ]
    },
    "Newspaper Reporter": {
      "outfits": [
        "Rumpled brown tweed three-piece suit with ink-stained right cuff",
        "Classic newsman fedora with a white laminated \"PRESS\" card tucked in the hatband",
        "Loose-fitting wool trench coat with deep pockets full of pencils and paper rolls",
        "Faded blue chambray shirt open at the collar with crooked necktie",
        "Durable leather walking shoes with road-tested soles"
      ],
      "props": [
        "Vintage Speed Graphic press camera with big round flashbulb reflector hood",
        "Reporter flip-top notepad stuffed with handwritten lead notes and quotes",
        "Black enamel Parker 51 fountain pen with gold nib and permanent black ink",
        "Press pass badge stamped by the Daily Chronicle police beat desk",
        "Box of unused magnesium blue flashbulbs in cardboard sleeves"
      ]
    },
    "Corrupt Politician": {
      "outfits": [
        "Bespoke three-piece dark navy wool suit tailored by high-end master tailors",
        "Hand-sewn French-cuff dress shirt with heavy gold monogrammed cufflinks",
        "Opulent silk foulard necktie in deep presidential burgundy",
        "Tailored wool cashmere overcoat with black velvet top collar",
        "Handmade calfskin Oxford dress shoes with Goodyear welted leather soles"
      ],
      "props": [
        "Fine leather briefcase with double combination locks holding hush-money ledgers",
        "Gold-plated fountain pen used for signing city construction contracts",
        "Engraved gold pocket watch on a heavy gold Albert chain across vest",
        "Official engraved city council seal and mayoral ribbon badge",
        "Crystal decanter of 25-year aged Scotch whiskey on mahogany tray"
      ]
    },
    "Getaway Driver": {
      "outfits": [
        "Distressed dark brown goatskin leather flight jacket with ribbed wool cuffs",
        "Heavy black crew-neck thermal sweater over dark denim work jeans",
        "Driving flat cap made of wool tweed pulled down tight over forehead",
        "Reinforced dark leather driving gloves with knuckle ventilation cutouts",
        "Low-profile black leather track shoes for precise pedal feel"
      ],
      "props": [
        "Keyring with ignition keys and bypass jumper wires for multiple sedan models",
        "Folded city street map with handwritten red escape routes and roadblock notes",
        "High-precision Swiss stopwatch for timing traffic light cycles",
        "Heavy tire iron and hydraulic scissor jack in trunk bag",
        "Subcompact .32 ACP pistol tucked snugly in waistband"
      ]
    },
    "Nightclub Owner": {
      "outfits": [
        "Midnight-blue tuxedo with wide silk satin shawl lapels and silk bow tie",
        "Pleated Marcella front tuxedo shirt with black mother-of-pearl studs",
        "Satin cummerbund fitting snugly over tailored formal dress trousers",
        "Floor-sweeping dark cashmere coat lined with purple silk satin",
        "Patent leather formal opera pumps with grosgrain ribbon bows"
      ],
      "props": [
        "Heavy brass key ring holding keys to the VIP private card rooms and office safe",
        "Thick roll of hundred-dollar bills bound with a silver dollar clip",
        "Gold-plated table lighter sitting on a polished marble desk",
        "Leather-bound reservation ledger listing city elite and underworld figures",
        "Crystal coupe glass filled with chilled vintage French champagne"
      ]
    },
    "Police Captain": {
      "outfits": [
        "Crisp tailored navy blue officer dress uniform with gold braid on visor brim",
        "Heavy wool command trench coat with brass star buttons on epaulets",
        "Starch-collared blue uniform shirt with gold shield badge on left breast",
        "Polished black leather dress duty belt with high-gloss finish",
        "Mirror-polished black leather military-style parade boots"
      ],
      "props": [
        "Engraved gold police captain badge inside a bi-fold leather credential case",
        "Colt Official Police .38 Special revolver with genuine stag horn grips",
        "Desk cigar humidor containing imported Havana cigars",
        "City crime precinct district map with red pushpins marking active crime scenes",
        "Sturdy black wooden desk gavel for keeping precinct order"
      ]
    },
    "Shady Pawnbroker": {
      "outfits": [
        "Stained wool cardigan sweater with leather elbow patches and sagging pockets",
        "Faded striped work shirt with frayed collar and no necktie",
        "Heavy denim shop apron loaded with jewelers loupes, files, and scales",
        "Baggy dark trousers held up by wide canvas suspenders",
        "Worn leather slippers with scuffed toes and rubber heel caps"
      ],
      "props": [
        "10x triplet jeweler loupe on a blackened brass wire neck cord",
        "Precision balance beam gold scale with brass gram weights in velvet box",
        "Acid testing stone and bottle of nitric acid for testing gold purity",
        "Heavy steel ledger book containing pawn tickets and serial numbers",
        "Short-barreled shotgun mounted beneath the reinforced pawnshop counter"
      ]
    },
    "Underground Boxer": {
      "outfits": [
        "Frayed satin fighting trunks with blood-stained white side stripes",
        "Heavy grey fleece zip hoodie with the sleeves roughly cut off at the shoulders",
        "High-top leather boxing boots with scuffed toes and tight white laces",
        "Distressed wool peacoat thrown over shoulders between illegal fights",
        "Raw cotton hand wraps stiffened with dried sweat and tape"
      ],
      "props": [
        "Worn 16oz leather training gloves with split padding and cracked leather",
        "Molded rubber mouthguard stored in a dented tin case",
        "Heavy iron skipping rope with wooden ball-bearing handles",
        "Roll of athletic zinc oxide tape and bottle of smelling salts",
        "Small brown envelope of crumpled cash won from an underground bout"
      ]
    },
    "Forensic Doctor": {
      "outfits": [
        "Heavy brown tweed jacket smelling of formaldehyde and pipe tobacco",
        "Rubberized black laboratory apron worn over a white physician smock",
        "Thick tortoiseshell reading spectacles hanging from a black cord",
        "Charcoal wool trousers with cuffs turned up against morgue floor fluids",
        "Stout leather clinical shoes with non-slip thick crepe soles"
      ],
      "props": [
        "Stainless steel forensic pathology autopsy tool roll with scalpels and probes",
        "Vintage glass jar containing preserved crime evidence tissue in formalin",
        "Leather-bound autopsy report ledger with anatomical drawings and bullet trajectories",
        "Heavy brass monocular microscope in a fitted mahogany carrying box",
        "Glass dropper bottle of Luminol solution for revealing invisible blood traces"
      ]
    },
    "Cigar-Smoking Informant": {
      "outfits": [
        "Moth-eaten wool newsboy cap pulled low to obscure facial features",
        "Oversized rumpled tweed overcoat with mismatched plastic and bone buttons",
        "Faded thermal waffle-knit undershirt beneath a grease-stained work shirt",
        "Scuffed corduroy trousers with worn knees and fraying hems",
        "Beaten leather work boots tied with frayed yellow boot laces"
      ],
      "props": [
        "Cheap half-smoked cigar stub clamped perpetually in corner of mouth",
        "Box of wooden Ohio Blue Tip kitchen matches for lighting cigars",
        "Crumpled slip of paper with a scribbled pier warehouse address and time",
        "Brass subway tokens and nickels jingling loosely in coat pocket",
        "Pocket transistor radio tuned to local police scanner dispatch frequencies"
      ]
    },
    "Cab Driver": {
      "outfits": [
        "Distressed brown leather bomber jacket with faux-shearling fleece collar",
        "Checkered cabbie flat cap with a stiff visor and union membership badge",
        "Heavy flannel plaid work shirt over a white ribbed tank top",
        "Rugged denim trousers with reinforced pockets for coin changers",
        "Comfortable leather driving shoes with worn rubber grip soles"
      ],
      "props": [
        "Mechanical four-barrel coin changer dispenser clipped to waist belt",
        "Detailed city street atlas book with torn edges and marked detour routes",
        "Tire thumper wooden club stored beside the driver seat for defense",
        "Heavy brass cab medallion plate bolted to dashboard",
        "Thermos flask of black coffee and a box of stale glazed donuts"
      ]
    },
    "Safe Cracker": {
      "outfits": [
        "Tight-fitting black cashmere turtleneck sweater designed for silent movement",
        "Tailored dark charcoal wool trousers with hidden interior tool pockets",
        "Thin leather gloves made of supple kidskin for maximum tactile fingertip feel",
        "Dark trench coat with sound-dampening silk lining to conceal heavy tools",
        "Soft rubber-soled sneak shoes designed to leave minimal footprint traces"
      ],
      "props": [
        "Medical-grade acoustic stethoscope with brass bell for listening to tumblers",
        "Custom high-torque electric safe drill with diamond-tipped core bits",
        "Set of precision steel dial manipulators and feeler gauges in suede roll",
        "Vial of liquid nitroglycerin wrapped in shock-absorbing felt padding",
        "Miniature battery-powered inspection mirror with flexible neck"
      ]
    },
    "District Attorney": {
      "outfits": [
        "Tailored three-piece navy blue pinstripe suit with sharp razor-edge creases",
        "Starched white collar shirt with gold collar bar and conservative silk tie",
        "Heavy camel-hair overcoat draped across shoulders with dignity",
        "Gold pocket watch with fob chain looping across vest pocket",
        "Hand-burnished dark oxblood leather Oxford dress shoes"
      ],
      "props": [
        "Heavy leather courtroom briefcase packed with Grand Jury indictment files",
        "Gold-plated Parker fountain pen filled with permanent legal blue-black ink",
        "Framed law degree certificate from Columbia Law School",
        "Wooden presentation gavel given upon election to the District Attorney office",
        "Set of typed grand jury subpoenas stamped with red official wax seal"
      ]
    },
    "Hotel Detective": {
      "outfits": [
        "Faded brown houndstooth sports coat with leather elbow patches",
        "Neutral gray dress shirt with button-down collar and loosened brown tie",
        "Classic felt fedora with a sweat-stained inner leather band",
        "Sturdy dark slacks with extra room in the waistband for a concealed firearm",
        "Crepe-soled black leather shoes for silent patrols through hotel hallways"
      ],
      "props": [
        "Master brass passkey ring granting entry to all 400 luxury hotel guest rooms",
        "Snub-nosed .32 caliber revolver resting inside a lightweight canvas shoulder rig",
        "Pocket guest register notebook detailing suspicious visitors and room numbers",
        "Silver hotel security badge pinned inside the breast pocket of coat",
        "Pack of mint chewing gum and a small box of safety matches"
      ]
    }
  },
  "Western": {
    "Gunslinger": {
      "outfits": [
        "Dust-caked canvas duster coat with wind-torn hem and brass snaps",
        "Low-slung double-loop tooled leather gun belt with tied-down leg holsters",
        "Faded red cotton bandanna knotted around neck to block blowing trail dust",
        "Stiff sweat-stained Stetson cowboy hat with a braided horsehair band",
        "High-heeled cowboy riding boots equipped with five-point silver rowel spurs"
      ],
      "props": [
        "Matched pair of Colt Single Action Army .45 Peacemaker revolvers with ivory grips",
        "Winchester Model 1873 lever-action rifle strapped in a saddle scabbard",
        "Leather cartridge belt loaded with forty-four brass centerfire rounds",
        "Silver pocket watch with a cracked crystal given by a deceased mentor",
        "Pouch of Bull Durham smoking tobacco and pack of wheat-straw rolling papers"
      ]
    },
    "Town Sheriff": {
      "outfits": [
        "Pressed wool frock coat in charcoal with velvet lapel trim",
        "Embossed leather badge vest over a starched bib-front white cotton shirt",
        "Stout leather gun belt with a right-hand high-ride holster",
        "Broad-brimmed black felt boss-of-the-plains hat with clean silver band",
        "Polished black leather riding boots with square toes and quiet spurs"
      ],
      "props": [
        "Solid silver six-pointed star sheriff badge pinned over left chest",
        "Colt .45 Single Action Army revolver with walnut grips and blued steel barrel",
        "Double-barrel 12-gauge coach shotgun with twin hammers and walnut stock",
        "Heavy iron ring of county jail cell keys on a steel carabiner",
        "Warrant ledger book with stamped wanted posters and telegraph flimsies"
      ]
    },
    "Bank Robbing Outlaw": {
      "outfits": [
        "Dark wool serape poncho with southwestern geometric patterns thrown over shoulder",
        "Black silk face bandanna with cut eye slits or pulled high over nose",
        "Distressed cowhide work vest worn over a sun-faded indigo denim work shirt",
        "Reinforced canvas work trousers tucked into scuffed trail boots",
        "Battered slouch hat with bullet-grazed brim and sweat stains"
      ],
      "props": [
        "Sticks of DuPont dynamite bundled with friction tape and blasting caps",
        "Heavy canvas bank deposit sack stenciled with \"FIRST NATIONAL BANK\"",
        "Sawed-off double-barrel 10-gauge shotgun on a leather shoulder sling",
        "Pair of nickel-plated Schofield .45 revolvers with walnut grips",
        "Steel pry bar and heavy cold chisel for busting open town bank safes"
      ]
    },
    "Saloon Showgirl": {
      "outfits": [
        "Cascading ruffled scarlet satin can-can skirt with layered black lace petticoats",
        "Tight-laced red velvet corset embroidered with golden floral scrolls and beads",
        "Ostrich feather showgirl headdress secured to a sparkling rhinestone headband",
        "Sheer black mesh stockings with back seams and red satin garter bands",
        "High-heeled Victorian lace-up dancing boots made of soft kidskin leather"
      ],
      "props": [
        "Miniature twin-barrel .41 caliber Remington Derringer pistol hidden in garter",
        "Folding red silk and sandalwood fan painted with wild roses",
        "Silver powder compact with swan-down puff and strawberry lip rouge pot",
        "Beaded velvet drawstring purse filled with silver half-dollars and tokens",
        "Tall cut-glass champagne flute with bubbling sparkling wine"
      ]
    },
    "Gold Prospector": {
      "outfits": [
        "Heavy duck-canvas overalls encrusted with river silt, mud, and mineral dust",
        "Coarse red wool union suit undershirt with button-down front flap",
        "Crushed felt prospector hat with gold dust settled in the deep crease",
        "Oiled leather miner boots with thick wooden soles and iron toe plates",
        "Frayed suspenders made of heavy woven hemp webbing with leather button tabs"
      ],
      "props": [
        "Wide steel gold-panning basin with deep gravity-trap riffles",
        "Forged iron mining pickaxe with a pointed rock-breaking beak",
        "Glass sample vial half-filled with glittering raw gold nuggets and dust",
        "Antique brass balance beam scale for weighing gold ounces against lead weights",
        "Heavy canvas pack saddle loaded on a faithful pack mule"
      ]
    },
    "Cavalry Captain": {
      "outfits": [
        "Dark navy blue wool cavalry tunic with double rows of eagle brass buttons",
        "Sky-blue wool trousers with a 1.5-inch bright yellow cavalry branch stripe",
        "Heavy forage cap (kepi) with crossed-sabers brass cavalry insignia",
        "Black leather cavalry gauntlets with flared protective cuffs",
        "High black leather cavalry riding boots with brass regulation spurs"
      ],
      "props": [
        "Model 1860 light cavalry saber in a polished steel scabbard",
        "Colt Army .44 percussion revolver converted to metallic cartridges",
        "Brass cavalry field bugle with braided yellow cord and tassels",
        "Leather map dispatch case holding military territory reconnaissance charts",
        "High-powered brass three-draw field telescope in leather tube"
      ]
    },
    "Desert Bounty Hunter": {
      "outfits": [
        "Sun-bleached cowhide duster coat with reinforced leather shoulders",
        "High-collar Mexican buckskin jacket with bone toggle fastenings",
        "Cross-chest twin leather bandoliers loaded with rifle and pistol ammunition",
        "Heavy leather chaps (chaparreras) with brass conchos down outer legs",
        "Wide-brimmed sombrero with horsehair stampede string under chin"
      ],
      "props": [
        "Sharps 1874 buffalo rifle with vernier tang sight for extreme long range",
        "Braided rawhide lariat rope coiled on saddle horn",
        "Pair of heavy iron frontier handcuffs with screw-key mechanism",
        "Oilcloth roll of official federal bounty posters marked \"DEAD OR ALIVE\"",
        "Canteen wrapped in wet burlap to keep desert drinking water cool"
      ]
    },
    "Railroad Baron": {
      "outfits": [
        "Bespoke three-piece black cashmere suit tailored in Philadelphia",
        "Embroidered gold-silk brocade waistcoat with mother-of-pearl buttons",
        "Stiff white wing-collar shirt with diamond stickpin in silk ascot tie",
        "Floor-length heavy wool overcoat trimmed with Russian sable fur collar",
        "Glossy silk top hat brushed to a deep reflective shine"
      ],
      "props": [
        "Solid 18k gold ceremonial railroad spike inscribed with transcontinental date",
        "Engraved gold Elgin pocket watch with heavy double-Albert gold chain",
        "Morocco leather briefcase filled with federal land grant deeds and rail blueprints",
        "Polished malacca walking stick with a 24k gold locomotive engine handle",
        "Fine cedar box of imported Havana Churchill cigars"
      ]
    },
    "Frontier Gambler": {
      "outfits": [
        "Immaculate black wool frock coat with silk satin shawl lapels",
        "Dazzling white linen ruffled shirt with diamond-faceted onyx studs",
        "Fancy brocade silk vest with delicate floral embroidery in silver thread",
        "Custom-tailored trousers with a discreet interior hideout pocket for cards",
        "High-gloss black leather dress boots with low stacked heels"
      ],
      "props": [
        "Deck of vintage Bee poker playing cards with gold foil edge gilding",
        "Spring-loaded brass sleeve holdout apparatus for palming aces",
        "Twin-barrel .41 Derringer pistol tucked inside a vest pocket clip",
        "Stack of carved ivory and clay poker chips in a velvet-lined case",
        "Heavy solid-gold money clip holding a stack of crisp banknotes"
      ]
    },
    "Apache Scout": {
      "outfits": [
        "Fringed buckskin hunting tunic adorned with traditional glass trade beads",
        "High deerskin moccasin boots reaching to mid-thigh with rawhide soles",
        "Red calico cloth headband holding back thick black hair",
        "Embossed rawhide warrior belt adorned with beaten silver conchos",
        "Wool trade blanket with bold geometric red and black diamond bands"
      ],
      "props": [
        "Springfield Model 1873 \"Trapdoor\" carbine with brass tack decorations",
        "Heavy steel hunting knife with bone hilt in a beaded leather sheath",
        "Sinew-backed osage orange hunting bow and otter-skin arrow quiver",
        "Rawhide tracking canteen wrapped with dried gut string",
        "Pouch of dried pemmican meat and ground mesquite meal"
      ]
    },
    "Stagecoach Driver": {
      "outfits": [
        "Heavy buffalo-skin winter coat with huge turn-up storm collar",
        "Heavy duck-canvas trousers with reinforced inner legs and seat",
        "Sturdy leather driving coat treated with mutton tallow against rain",
        "Distressed slouch hat tied down around ears with a wool muffler",
        "Thick sheepskin-lined driving mittens with split trigger fingers"
      ],
      "props": [
        "Twelve-foot braided leather bullwhip with a hickory grip and silk popper",
        "Short 10-gauge double-barrel Wells Fargo coach gun strapped beside seat",
        "Heavy cast-iron Wells Fargo strongbox with double padlocks",
        "Brass road horn for signaling stage station arrival around blind canyon turns",
        "Kerosene carriage lamps with red and clear glass lenses"
      ]
    },
    "Frontier Blacksmith": {
      "outfits": [
        "Heavy split cowhide forging apron scarred with glowing iron burns and soot",
        "Heavy blue chambray work shirt with sleeves cut off at the muscular shoulders",
        "Stout canvas work dungarees held up with heavy leather suspenders",
        "Heat-treated heavy leather work boots with thick oak-tanned soles",
        "Black cotton bandanna tied across brow to catch sweat from the forge fire"
      ],
      "props": [
        "Heavy eight-pound cross-peen blacksmith hammer with oiled hickory handle",
        "Long curved wolf-jaw tongs for holding red-hot horseshoes in the coals",
        "Set of iron horseshoe blanks and square-headed horseshoe nails",
        "Hardened steel rasp and hoof nippers for shoeing draft horses and mules",
        "Bucket of cold well water for sizzling metal quenching"
      ]
    },
    "Travelling Preacher": {
      "outfits": [
        "Threadbare black wool frock coat dusted with trail grit and faded by the sun",
        "Stiff white clerical collar worn over a plain black button-down shirt",
        "Wide-brimmed black preacher hat with a plain flat crown",
        "Worn black wool trousers with patched knees from prayer vigils",
        "Dusty black leather walking boots with worn down heels"
      ],
      "props": [
        "Heavy brass-clasped King James Bible with ribbon markers and handwritten sermon notes",
        "Portable folding wooden pulpit with carved cross on the front face",
        "Solid silver communion chalice in a protective flannel drawstring bag",
        "Colt .45 Peacemaker revolver concealed beneath the heavy black coat for protection",
        "Tattered hymnal with shape-note gospel music notation"
      ]
    },
    "Saloon Barkeep": {
      "outfits": [
        "Crisp striped cotton work shirt with red elastic armbands on upper sleeves",
        "Heavy gray woolen vest with a row of small pewter buttons",
        "Long white starched canvas apron reaching from waist down to boot tops",
        "Dark pressed work trousers with deep side pockets for coins",
        "Comfortable flat-soled leather work shoes for long standing shifts"
      ],
      "props": [
        "Sawed-off 12-gauge shotgun mounted on hidden spring brackets under bar",
        "Heavy wooden bar bat (bille) weighted with lead shot for brawls",
        "Glass whiskey decanter with etched diamond patterns and lead stopper",
        "Cloth towel for wiping down the beer-splattered mahogany bar top",
        "Heavy brass cash drawer key and cigar box full of silver coins"
      ]
    },
    "Ranch Cattleman": {
      "outfits": [
        "Heavy split-cowhide riding vest worn over a sturdy plaid twill work shirt",
        "Reinforced heavy-duty denim jeans worn with buckled leather shotgun chaps",
        "Wide-brimmed silver-belly beaver felt cowboy hat with crease",
        "Yellow silk wild rag bandanna knotted in a square buckaroo knot",
        "Handmade tall cowboy riding boots with decorative multi-row top stitching"
      ],
      "props": [
        "Forged iron cattle branding iron with the ranch registered cattle mark",
        "Sixty-foot coil of braided rawhide reata rope with leather burner hondoo",
        "Lever-action Winchester Model 1892 carbine in a tooled leather saddle scabbard",
        "Pair of iron five-point star rowel spurs with hand-engraved silver overlay",
        "Tally book with leather cover for counting herd calves and steers"
      ]
    },
    "Borden Town Marshall": {
      "outfits": [
        "High-grade black broadcloth Prince Albert coat with silk lapel facing",
        "Double-breasted gray wool vest pinned with a silver star-in-a-circle badge",
        "Crisp white dress shirt with stand-up collar and black silk bow tie",
        "Fine black wool dress trousers with tailored creases over boot tops",
        "Mirror-polished black leather dress boots with silver-tipped toes"
      ],
      "props": [
        "Nickel-plated Colt .45 Single Action Army revolver with carved eagle grips",
        "Marlin Model 1894 lever-action rifle chambered in .44-40 Winchester",
        "Pair of nickel-plated peerless handcuffs with stamped federal serial numbers",
        "Official town ordinance legal charter book and business tax ledger",
        "Pocket silver tobacco box and gold watch with horse-fob charm"
      ]
    },
    "Mexican Bandito": {
      "outfits": [
        "Black wool bolero jacket lavishly embroidered with silver thread (charro style)",
        "Tight charro trousers adorned with silver conchos linked down outer seams",
        "Wide-brimmed felt sombrero with ornate silver cord embroidery on brim",
        "Bright red silk sash wound tightly around the waist",
        "Double cross-chest leather bandoliers brimming with high-caliber rifle cartridges"
      ],
      "props": [
        "Twin nickel-plated Colt Single Action Army revolvers with carved bone grips",
        "Winchester 1873 rifle with brass tack decorations along the walnut stock",
        "Heavy serrated fighting machete in an embossed leather scabbard",
        "Braided rawhide lasso coiled and tied to saddle flank",
        "Clay jug of authentic Mexican mezcal sealed with beeswax"
      ]
    },
    "Frontier Schoolmarm": {
      "outfits": [
        "High-necked calico cotton prairie dress with modest white lace collar and cuffs",
        "Crisp white linen apron with deep pockets for chalk and reading spectacles",
        "Knitted wool shoulder shawl in muted forest green pinned with a cameo",
        "Practical lace-up leather ankle boots with sturdy walking heels",
        "Fitted bonnet with stiff brim to shield face from harsh prairie sun"
      ],
      "props": [
        "Handheld cast-bronze school bell with turned oak wooden handle",
        "Set of slate boards with soapstone chalk pencils for student spelling lessons",
        "Hardbound copy of McGuffey Fifth Eclectic Reader textbook",
        "Slender hickory pointer rod used for chalkboard geography maps",
        "Woven wicker basket containing fresh apples and paper homework rolls"
      ]
    },
    "Hanging Judge": {
      "outfits": [
        "Heavy black wool judicial robe worn over a formal three-piece charcoal suit",
        "Starched white wing-collar shirt with a black silk ascot tie and pearl pin",
        "Stout black beaver felt top hat with a wide black grosgrain band",
        "Dark pressed trousers tucked into polished knee-high judicial riding boots",
        "Heavy wool winter greatcoat with silver fox fur collar and horn toggles"
      ],
      "props": [
        "Heavy walnut gavel with brass presentation band on striking head",
        "Leather-bound territorial statute law book and federal penal code volume",
        "Official death warrant legal scroll with blank line for governor signature",
        "Twin-barrel .45-70 derringer pistol kept hidden beneath the judge bench",
        "Heavy brass spectacles in a velvet-lined silver-plated case"
      ]
    },
    "Telegraph Operator": {
      "outfits": [
        "Lightweight green cotton work smock over a striped collarless shirt",
        "Translucent green celluloid eye-shade visor shielding eyes from glare",
        "Black sleeve garters on upper arms to prevent ink stains on cuffs",
        "Comfortable brown wool trousers with suspenders and pocket watch loop",
        "Soft leather low-top shoes suitable for long sedentary shifts"
      ],
      "props": [
        "Brass Western Union Morse code telegraph sending key with marble base",
        "Sounder resonator box amplifying incoming rhythmic electrical clicks",
        "Pad of yellow telegraph flimsy paper message forms and carbon paper",
        "Steel fountain pen and bottle of quick-drying black waterproof ink",
        "Roll of Morse code translation punch tape and battery voltage tester"
      ]
    }
  },
  "Cyberpunk": {
    "Netrunner Hacker": {
      "outfits": [
        "Form-fitting liquid-cooled neural compression suit with gold-plated spinal bus sockets",
        "Oversized neon-yellow techwear bomber jacket with conductive fiber lining and LED trim",
        "Reinforced dark drop-crotch cargo joggers with water-sealed magnetic zipper pockets",
        "Reflective holographic visor hood with integrated optical noise-filtering screen",
        "High-top magnetic-latching urban sneakers with illuminated cyan sole strips"
      ],
      "props": [
        "Military-grade cyberdeck console with cooling fins and braided neural link cables",
        "Retinal HUD cyber-goggles displaying real-time encryption breaches and code streams",
        "Sub-dermal icebreaker virus data shard in a titanium Faraday carrying case",
        "Compact electromagnetic pulse (EMP) grenade with a 5-second digital timer",
        "Sub-vocal throat comm unit with automatic real-time voice scrambler"
      ]
    },
    "Street Samurai Solo": {
      "outfits": [
        "Matte black carbon-composite ballistic armor plating over aramid muscle suit",
        "Heavy distressed leather motorcycle jacket with reinforced titanium shoulder yokes",
        "Armored tactical combat pants with integrated ceramic knee and shin protectors",
        "High-collar bulletproof trench coat with magnetic quick-draw weapon holsters",
        "Tactical combat boots with reinforced steel toe caps and sound-dampening soles"
      ],
      "props": [
        "High-frequency thermal katana with glowing orange monomolecular cutting edge",
        "Smart-linked 12mm heavy submachine gun with digital ammo counter and auto-targeting",
        "Sub-dermal titanium bone lacing visible under scarred chrome skin",
        "Cybernetic crimson targeting eye implant with 50x zoom and infrared thermal overlay",
        "Pocket dermal repair bio-gel injector for rapid mid-combat wound sealing"
      ]
    },
    "Back-Alley Ripperdoc": {
      "outfits": [
        "Stained clear vinyl surgeon apron over a dark sleeveless compression shirt",
        "Reinforced heavy-duty work trousers equipped with magnetic tool-holding strips",
        "Magnifying multi-spectrum surgical loupe headset with adjustable focal lenses",
        "High-grade sterile nitrile gloves with micro-tactile sensor pads in fingertips",
        "Heavy rubber shop clogs with anti-static grounding heel straps"
      ],
      "props": [
        "High-speed pneumatic bone saw with interchangeable diamond-carbide rotary blades",
        "Modular cyberware grafting tool with integrated micro-soldering laser and suction",
        "Cooler box containing freshly harvested military cybernetic eyes and optic nerves",
        "Pressurized canister of synthetic nerve-growth booster and local anesthetic",
        "Portable bio-monitor tablet displaying real-time patient heart and neural telemetry"
      ]
    },
    "Arasaka Megacorp Agent": {
      "outfits": [
        "Tailored charcoal Kevlar-weave executive three-piece suit with subtle red pinstripes",
        "Sleek high-collar storm coat crafted from water-repellent ballistic microfiber",
        "Crisp black dress shirt with red silk necktie pinned with a corporate logo clasp",
        "Cut-resistant formal dress slacks with concealed holster gussets along waist",
        "Mirror-polished black leather dress shoes with reinforced carbon-shank soles"
      ],
      "props": [
        "Arasaka corporate executive encrypted datapad with biometric self-destruct mechanism",
        "Concealed sub-compact smart pistol with integrated biometric grip recognition",
        "Retinal display contact lenses displaying corporate employee dossier and targets",
        "Titanium briefcase containing encrypted bearer bond chips and corporate contracts",
        "High-frequency corporate comms earpiece connecting directly to orbital headquarters"
      ]
    },
    "Tech Decker Engineer": {
      "outfits": [
        "Heavy multi-pocket technician vest loaded with ribbon cables, chips, and solder reels",
        "Flame-retardant heavy canvas boiler suit with grease stains and tool loops",
        "Conductive fiber-optic work shirt with illuminated wiring diagrams on sleeves",
        "Reinforced work trousers with padded knees and brass-riveted cargo pockets",
        "Steel-toed work boots with electrostatic discharge protection"
      ],
      "props": [
        "Multi-spectrum electronic diagnostic multimeter wand with laser soldering tip",
        "Portable hardware hacking console with folding OLED touchscreen display",
        "Spool of flexible shielded superconducting ribbon cable and crimping pliers",
        "Magnetic parts tray containing high-grade processor chips and capacitors",
        "Over-eye holographic magnifying loupe for micro-circuit repair"
      ]
    },
    "Braindance Editor": {
      "outfits": [
        "Loose-fitting silk loungewear kimono patterned with abstract optical illusion prints",
        "Soft velvet lounge trousers with elastic waistband and deep pockets",
        "Lightweight breathable techwear hoodie with oversized hood for sensory deprivation",
        "Ultra-soft knit compression shirt with sensory feedback electrode patches",
        "Plush indoor slippers with memory foam soles and slip-resistant grip"
      ],
      "props": [
        "High-end Braindance neural recording wreath with gold sensor contacts",
        "Volumetric 3D sensory editing console for scrubbing emotional neural tracks",
        "Encrypted raw sensory shard containing unedited high-adrenaline memories",
        "Neural calibration tuning fork vibrating at precise theta-wave frequencies",
        "Bottle of neural stability focus stimulants and nootropic eye drops"
      ]
    },
    "Night City Fixer": {
      "outfits": [
        "Opulent gold-threaded velvet smoking jacket with silk shawl lapels",
        "Custom tailored silk button-down shirt unbuttoned to reveal gold neck chains",
        "High-waisted pleated dress slacks in royal purple with knife-edge creases",
        "Heavy tailored cashmere topcoat worn draped across shoulders like a cape",
        "Custom crocodile-skin dress loafers with 24k gold snaffle bit hardware"
      ],
      "props": [
        "Gold-plated dual-SIM satellite comm-phone with military encryption chip",
        "Thick stack of anonymous electronic credchips loaded with millions in eurodollars",
        "Leather-bound private registry of mercenary solos, hackers, and dirty cops",
        "Heavy solid-gold pinky ring with a concealed high-capacity data storage chip",
        "Fine crystal tumbler filled with synthesized twenty-year-old synthetic whiskey"
      ]
    },
    "Chrome Biker Punk": {
      "outfits": [
        "Heavy black leather motorcycle jacket covered in metal spikes, chains, and gang patches",
        "Torn faded denim vest worn over jacket with hand-painted cyber-skull motif",
        "Tight black leather riding pants with reinforced Kevlar knee and hip padding",
        "Heavy combat boots with steel plate shins and thick tread for gripping bike pegs",
        "Fingerless leather riding gloves with carbon-fiber knuckle guards"
      ],
      "props": [
        "Heavy motorized iron chain wrapped around forearm for high-speed highway strikes",
        "Sawed-off double-barrel smart shotgun strapped in a quick-release bike holster",
        "Full-face motorcycle helmet with illuminated skull visor and HUD display",
        "Portable aerosol nitrous-oxide booster canister for supercharging bike engines",
        "Chrome skull-shaped Zippo lighter and a pack of synthetic clove cigarettes"
      ]
    },
    "Corporate Executive": {
      "outfits": [
        "Ultra-luxury nano-tailored platinum silk suit with programmable subtle shimmer effect",
        "High-collar tailored dress shirt crafted from imported organic Egyptian cotton",
        "Bespoke silk tie with microscopic optical circuitry pattern woven into fabric",
        "Double-breasted cashmere overcoat with real mink fur collar and horn buttons",
        "Custom handmade Italian leather oxfords with embedded GPS tracking soles"
      ],
      "props": [
        "Transparent sapphire-glass executive tablet with holographic floating projection",
        "Sub-dermal life-insurance beacon communicating directly with Trauma Team platinum unit",
        "Platinum fountain pen with integrated DNA signature verification scanner",
        "Flask of ultra-filtered alpine glacial water imported at astronomical expense",
        "Solid titanium briefcase with biometric vein-pattern lock holding merger documents"
      ]
    },
    "Combat Paramedic (Trauma)": {
      "outfits": [
        "Heavy reinforced Trauma Team white-and-teal ballistic armor suit with level-IV plates",
        "High-visibility tactical jumpsuit with glowing medical cross patches on chest and shoulders",
        "Ballistic combat helmet with integrated gas filtration mask and heads-up patient vitals",
        "Utility trauma vest fitted with rapid-access autoinjectors, shears, and blood packs",
        "Heavy-duty composite tactical boots with puncture-resistant steel shank soles"
      ],
      "props": [
        "Rapid-fire pneumatic automated morphine and coagulant injector gun",
        "Military-grade automated defibrillator paddles with adjustable joule power",
        "Submachine gun with smart-link smart targeting for clearing hostile LZ extraction zones",
        "High-capacity trauma jump-kit packed with synthetic blood bags and bio-glue spray",
        "Encrypted medical evacuation transponder beacon for signaling gunship extraction"
      ]
    },
    "Rogue AI Construct": {
      "outfits": [
        "Shifting holographic projection suit of flowing digital code lines and wireframe patterns",
        "Sleek humanoid android chassis made of matte white ceramic plates and gold conduits",
        "Translucent optical polymer skin revealing pulsating blue neural core within",
        "High-fashion architectural coat composed of floating magnetic black shards",
        "Seamless metallic bodysuit with glowing turquoise circuitry veins along limbs"
      ],
      "props": [
        "Floating quantum processing core humming with impossible computing power",
        "Holographic data tendrils extending from fingertips to interface with electronics",
        "Encrypted sub-net reality distortion beacon capable of overriding city lights",
        "Micro-storage crystalline matrix containing millions of human memories",
        "Digital voice modulator capable of mimicking any living human vocal frequency"
      ]
    },
    "Sub-Level Smuggler": {
      "outfits": [
        "Waterproof grimy techwear parka with oversized cargo pockets and drainage grommets",
        "Heavy-duty waterproof cargo trousers with sealed magnetic pockets for contraband",
        "Thermal insulated undershirt with hidden sewn-in data shard channels",
        "Neoprene half-face respirator mask protecting against toxic industrial smog",
        "Heavy rubber drainage boots with oil-resistant non-slip tread"
      ],
      "props": [
        "Lead-lined Faraday contraband transport case impervious to corporate scanners",
        "Handheld sonar tunnel scanner for navigating abandoned sewer transit lines",
        "Suppressed compact submachine gun with laser sight and collapsible stock",
        "Forged corporate transit clearance passes and counterfeit biometric tokens",
        "Heavy crowbar and hydraulic bolt cutters for breaching subway grates"
      ]
    },
    "Neon Street Courier": {
      "outfits": [
        "Aerodynamic bright neon windbreaker shell with reflective geometric safety stripes",
        "Ultra-stretch urban cycling cargo tights with padded seat and reinforced knees",
        "Lightweight techwear chest rig with magnetic clip-points for package tubes",
        "Fingerless cycling gloves with gel-padded palms and touchscreen-conductive tips",
        "Low-profile carbon-soled clip-in cycling sneakers with reflective heel tabs"
      ],
      "props": [
        "Reinforced carbon-fiber courier backpack with biometric locking roll-top seal",
        "Fixed-gear track bicycle with aero carbon wheels and integrated GPS handlebar computer",
        "Smart HUD cycling glasses displaying real-time traffic, police drones, and optimal routes",
        "Extendable steel defense baton mounted on shoulder strap for warding off gang attacks",
        "Quick-charging portable battery power bank with magnetic induction pad"
      ]
    },
    "Cyber-Psychosis Hunter": {
      "outfits": [
        "Heavy blast-resistant heavy armor exoskeleton reinforced with carbon-boron plating",
        "Flame-retardant dark jumpsuit covered with reinforced ceramic trauma plates",
        "Enclosed ballistic helmet with full-spectrum night vision, thermal, and EMP shielding",
        "Heavy-duty combat load-bearing vest bristling with high-caliber ammunition pouches",
        "Hydraulic-assisted combat boots providing shock absorption from high-altitude jumps"
      ],
      "props": [
        "Heavy anti-materiel smart rifle chambered in .50 caliber high-explosive armor-piercing rounds",
        "Pneumatic tranquilizer cannon loaded with neuro-paralytic chemical darts",
        "Heavy electromagnetic net launcher for immobilizing augmented rampaging cyborgs",
        "High-potency dopamine-suppressing neural dampener injector on tactical sling",
        "Digital cyberware scanner displaying target cybernetic enhancement percentage"
      ]
    },
    "Augmented Gunsmith": {
      "outfits": [
        "Heavy split-leather workshop apron with brass grommets and magnetic tool holders",
        "Sleeveless work shirt revealing full-chrome cybernetic arms with built-in screwdrivers",
        "Sturdy dark canvas work trousers with reinforced double knees and oil stains",
        "Magnifying safety goggles with swappable colored lenses and laser aiming sight",
        "Steel-toed heavy shop boots with oil-resistant vulcanized rubber soles"
      ],
      "props": [
        "Custom-built heavy smart pistol with gold-inlaid dragon engraving and thermal heatsinks",
        "Pneumatic precision torque wrench with digital micro-adjustment readout",
        "Laser bore-sighting tool for calibrating smart-gun trajectory computers",
        "Fitted velvet-lined aluminum case containing precision gunsmithing files and taps",
        "Bottle of synthetic gun lubricating oil with high-temperature resistance"
      ]
    },
    "Drone Controller": {
      "outfits": [
        "Lightweight techwear hoodie with built-in antenna loops woven into the hood fabric",
        "Multi-pocket pilot cargo pants loaded with drone battery packs and spare props",
        "Ergonomic flight harness distributing weight of control consoles and transmitters",
        "Thin synthetic gloves with conductive fingertip pads for multi-touch glass controls",
        "Comfortable cushioned urban sneakers with high-traction rubber outsoles"
      ],
      "props": [
        "Dual-joystick drone control console with high-definition low-latency video feed",
        "Swarm of three micro-recon quadcopters docked in shoulder-mounted transport tubes",
        "Heavy attack drone hovering overhead equipped with dual suppressed machine guns",
        "High-gain directional satellite antenna mounted on a folding tripod base",
        "Spare lithium-graphene drone batteries with rapid-swap magnetic terminals"
      ]
    },
    "Sub-Dermal Tattooist": {
      "outfits": [
        "Sleeveless black denim vest over arms covered in glowing bioluminescent cyber-ink",
        "Fitted black tank top showing intricate circuitry tattoos pulsing with colored light",
        "Tight black jeans with heavy brass zippers and utility pocket for ink vials",
        "Clear protective nitrile gloves with textured grip pads on fingertips",
        "Distressed black leather combat boots with heavy chrome buckles"
      ],
      "props": [
        "Precision electromagnetic cyber-tattoo rotary machine with pneumatic needle drive",
        "Assorted glass vials of conductive optical-ink and luminescent nano-pigments",
        "Digital design tablet loaded with hundreds of animated holographic tattoo stencils",
        "Antiseptic bio-wash spray bottle and soothing regenerative aloe vera skin gel",
        "UV curing lamp wand for setting sub-dermal glowing pigment layers"
      ]
    },
    "Black-Market Shard Dealer": {
      "outfits": [
        "Oversized dark trench coat lined with dozens of velvet interior pockets holding data chips",
        "High-collar techwear windbreaker with concealed zip pockets along inner sleeves",
        "Dark baggy cargo pants with hidden ankle compartments for illicit software",
        "Discreet charcoal beanie pulled low over forehead to obscure facial scans",
        "Low-profile running shoes for fast getaways through crowded neon markets"
      ],
      "props": [
        "Velvet-lined display case containing rare military software chips and cracked games",
        "Handheld data shard validator device for proving authentic cracked software code",
        "Signal-blocking Faraday pouch holding high-value stolen corporate blueprints",
        "Encrypted burner comm-device for arranging anonymous dead-drop deliveries",
        "Pocket stun taser with high-voltage discharge for personal defense"
      ]
    },
    "Corporate Bodyguard": {
      "outfits": [
        "Tailored black cut-resistant executive suit with concealed Level-IIIA ballistic vest",
        "Crisp white dress shirt with magnetic collar stays and clip-on safety necktie",
        "Tailored dress trousers with reinforced waistband for concealed holster draw",
        "Dark sunglasses with integrated biometric facial-recognition HUD overlay",
        "High-gloss black leather dress shoes with steel toe caps and shank support"
      ],
      "props": [
        "Acoustic coiled earpiece connecting directly to executive protection detail",
        "Subcompact 9mm smart-pistol with biometric palm-recognition grip in shoulder holster",
        "Deployable carbon-composite ballistic briefcase that unfolds into a full-height shield",
        "High-intensity strobe tactical flashlight with integrated 50,000-volt stun contact bezel",
        "Gold-embossed corporate VIP security pass card on a retractable lanyard"
      ]
    },
    "Slum Scavenger": {
      "outfits": [
        "Patchwork weather-beaten jacket cobbled together from discarded tarps and techwear scraps",
        "Layered ragged thermal shirts with frayed cuffs and grease-stained collars",
        "Heavy salvaged cargo trousers with reinforced knees held up by electrical wire",
        "Makeshift filter respirator mask crafted from a soda can and carbon filter pads",
        "Scuffed oversized combat boots found in industrial scrap heaps"
      ],
      "props": [
        "Handheld scrap-metal detector and electronic component signal sniffer",
        "Heavy wire-stripping multi-tool and rusty diagonal cutting pliers",
        "Heavy canvas sack filled with salvaged processor chips, copper coils, and battery cells",
        "Makeshift stun prod made from a car battery capacitor and steel pipe",
        "Dent-marked aluminum water canteen with makeshift filter charcoal insert"
      ]
    }
  },
  "Steampunk": {
    "Airship Captain": {
      "outfits": [
        "Heavy double-breasted navy blue bridge coat with polished brass gear-stamped buttons",
        "Gold-braided naval officer peaked cap with brass compass insignia on front",
        "Tailored officer trousers tucked into knee-high polished oxblood leather riding boots",
        "Embossed leather sky-harness with brass buckles and carabiner tether clips",
        "Ruffled silk cravat pinned with a miniature functioning clockwork gear brooch"
      ],
      "props": [
        "Brass-barreled three-draw collapsible spyglass with distance calculation reticle",
        "Gimballed brass aerial compass and altimeter in a fitted mahogany deck case",
        "Twin-barrel brass flintlock pistol converted to fire compressed steam-propelled pellets",
        "Leather-bound airship flight logbook filled with barometric pressure readings and maps",
        "Heavy brass speaking trumpet (megaphone) for bellowing orders through storm squalls"
      ]
    },
    "Clockwork Engineer": {
      "outfits": [
        "Heavy split-cowhide workshop apron fitted with leather loops holding miniature gears and files",
        "Pinstriped flannel work trousers with reinforced knees and oil-stained hems",
        "Brass-framed multi-lens magnifying goggles with swappable colored polarizing filters",
        "Linen work shirt with rolled-up sleeves revealing forearm burns from steam valves",
        "Stout leather work boots with thick wooden soles to insulate against hot workshop floors"
      ],
      "props": [
        "Brass clockwork winding key with interchangeable square and hexagonal drive heads",
        "Precision spring-loaded brass calipers and micrometer measurement tools in velvet case",
        "Miniature steam-powered soldering iron connected to a small kerosene burner",
        "Heavy iron wrench with an adjustable geared jaw for tightening steam pipe couplings",
        "Small tin of clockwork lubrication oil scented with refined whale oil and lavender"
      ]
    },
    "Gentleman Explorer": {
      "outfits": [
        "Pressed khaki drill safari jacket with four pleated bellows pockets and belt",
        "Pith sun helmet crafted from compressed cork wrapped with a silk puggaree band",
        "Tailored wool riding breeches with reinforced suede inner-thigh friction patches",
        "Stout leather lace-up expedition boots with brass speed hooks and gaiters",
        "Fine linen ascot tie tucked neatly into a buttoned collar shirt"
      ],
      "props": [
        "Heavy double-barrel .577 Nitro Express hunting rifle with engraved elephant motif",
        "Brass-cased pocket aneroid barometer and compass on a heavy watch chain",
        "Leather-bound field journal filled with detailed botanical sketches and insect pressings",
        "Folding camp stool crafted from polished mahogany and heavy canvas",
        "Fine silver hip flask engraved with the Royal Geographical Society crest"
      ]
    },
    "Clockwork Automaton": {
      "outfits": [
        "Polished brass and riveted copper chest plate with exposed whirring gear train in abdomen",
        "Articulated steel and bronze limb armature with hydraulic piston-driven joints",
        "Porcelain enamelled face mask with delicate painted lips and glowing glass oculars",
        "Formal Victorian butler tailcoat custom tailored to fit over robotic dorsal steam vents",
        "Striped formal trousers tailored with side slits to accommodate mechanical hip joints"
      ],
      "props": [
        "Internal miniature coal-fired boiler humming with pressurized steam pressure",
        "Spring-loaded winding arbor socket located between shoulder blades",
        "Extendable brass finger tools including scissors, key, and precision screwdriver",
        "Pewter oil can with long gooseneck spout for self-lubricating joint bearings",
        "Mechanical music cylinder in chest playing a delicate tinkling waltz melody"
      ]
    },
    "Sky Pirate Raider": {
      "outfits": [
        "Tattered leather longcoat adorned with brass buckle straps and mismatched epaulets",
        "Striped cotton deckhand shirt unbuttoned to chest with a rough linen sash belt",
        "Wide leather baldric worn diagonally across chest holding multiple pistol holsters",
        "Distressed leather breeches tucked into high buckled pirate boots with wide folded cuffs",
        "Battered leather tricorn hat decorated with gear-wheel pins and crow feathers"
      ],
      "props": [
        "Brass four-barrel pepperbox pistol with rotating cylinder and engraved grip",
        "Curved steel cutlass with a heavy brass basket hilt shaped like a spinning turbine",
        "Pneumatic grappling hook launcher powered by a pressurized CO2 gas canister",
        "Heavy leather boarding harness with spring-loaded brass carabiner snaps",
        "Brass-framed aviator goggles with tinted smoked lenses for high-altitude sun glare"
      ]
    },
    "Victorian Detective": {
      "outfits": [
        "Classic houndstooth tweed Inverness cape coat with detachable shoulder storm flap",
        "Matching tweed deerstalker cap with ear flaps tied up with grosgrain ribbon",
        "Fine tailored charcoal wool waistcoat with small horn buttons and watch pocket",
        "Pressed dark wool trousers with neat turn-ups over polished leather balmoral boots",
        "Crisp white wing-collar shirt with a black silk four-in-hand necktie"
      ],
      "props": [
        "Heavy brass magnifying glass with 4-inch precision ground glass lens",
        "Curved briarwood tobacco pipe with carved horn stem emitting fragrant cherry smoke",
        "Leather-bound forensic notebook filled with suspect timelines, footprints, and deductions",
        "Snub-nosed Webley .455 British service revolver in a tailored pocket holster",
        "Velvet-lined field kit containing fingerprint dusting powders and tweezers"
      ]
    },
    "Steam-Gatling Gunner": {
      "outfits": [
        "Reinforced heavy-duty iron-plated blast apron with heavy brass rivet reinforcements",
        "Heavy asbestos and leather gauntlets extending all the way up to the elbows",
        "Protective iron face mask with narrow horizontal vision slits and breathing grill",
        "Heavy-duty canvas boiler suit reinforced with leather knee and elbow patches",
        "Steel-toed heavy combat boots with thick lead soles for stability under recoil"
      ],
      "props": [
        "Hand-cranked six-barrel rotating steam-gatling cannon mounted on a swivel harness",
        "Pressurized backpack steam boiler connected to the weapon by reinforced copper hoses",
        "Continuous link ammunition belt fed from a hopper box containing 500 brass cartridges",
        "Heavy brass steam pressure gauge mounted on weapon receiver with red danger needle",
        "Iron spanner wrench for clearing weapon chamber jams during continuous firing"
      ]
    },
    "Aether Alchemist": {
      "outfits": [
        "Deep purple velvet scholar frock coat embroidered with glowing alchemical transmutation symbols",
        "Heavy leather bandolier holding ten glass phials of glowing luminescent aether reagents",
        "Brass-framed spectacles with triple flip-down polarizing colored lenses",
        "Stained leather chemist gloves resistant to corrosive acids and aetheric burns",
        "Tailored dark trousers tucked into high buttoned leather gaiters"
      ],
      "props": [
        "Bubbling glass Leyden jar containing charged blue electrical aether fluid",
        "Portable brass alchemical alembic distillation apparatus with copper cooling coil",
        "Leather-bound grimoire of thermodynamic element transmutations and vapor formulas",
        "Pair of brass crucible tongs with insulated wooden grip handles",
        "Small spirit burner with adjustable wick for heating chemical reagents"
      ]
    },
    "Locomotive Machinist": {
      "outfits": [
        "Heavy blue-and-white hickory-striped denim engineer overalls with brass buckle fasteners",
        "Matching striped rail engineer cap with stiff rounded visor",
        "Heavy red cotton bandanna knotted around neck to wipe sweat and coal dust",
        "Heavy cowhide engineer gloves blackened with grease and soot",
        "Stout iron-toed work boots with thick oil-resistant wooden soles"
      ],
      "props": [
        "Heavy long-spouted brass locomotive oiler can with thumb-pump lever",
        "Massive 24-inch cast-iron locomotive monkey wrench with geared adjustment",
        "Heavy iron coal shovel with polished ash-wood D-handle grip",
        "Engineers pocket watch with bold locomotive dial numbers and heavy silver chain",
        "Brass steam pressure release valve key on a stout leather thong"
      ]
    },
    "Deep-Sea Diver": {
      "outfits": [
        "Heavy vulcanized rubberized canvas diving suit with reinforced seams and brass collar ring",
        "Massive spherical copper and brass diving helmet with three circular glass viewports",
        "Heavy lead-weighted chest and back ballast plates suspended on leather harness straps",
        "Massive lead-soled brass-toed diving boots weighing thirty pounds each",
        "Reinforced rubber umbilical hose providing continuous air from surface steam pumps"
      ],
      "props": [
        "Heavy brass diving knife with double-edged spear-point blade in a threaded brass sheath",
        "Submersible battery-powered brass search lantern with heavy bullseye glass lens",
        "Handheld underwater pneumatic speargun powered by compressed air canister",
        "Brass diver slate board with lead pencil on chain for underwater communication",
        "Emergency air reserve tank mounted on back with dual brass pressure gauges"
      ]
    },
    "Gilded Aristocrat": {
      "outfits": [
        "Bespoke three-piece silk velvet tailcoat in royal burgundy with gold embroidery along lapels",
        "High-collared silk shirt with starched lace jabot pinned with a sapphire stickpin",
        "Cloth-of-gold waistcoat featuring custom miniature working clockwork movement under glass",
        "Tailored black wool dress trousers with gold piping along the outer side seams",
        "Mirror-shined patent leather dress pumps with diamond-cut brass buckles"
      ],
      "props": [
        "Gold-plated walking cane with an integrated miniature steam-whistle handle",
        "Solid 24-karat gold mechanical pocket watch with moon-phase and tourbillon movement",
        "Handheld brass opera glasses with carved mother-of-pearl focusing barrels",
        "Heavy gold sovereign case spring-loaded with freshly minted gold coins",
        "Fine silver snuff box engraved with ancestral coat of arms and filled with aromatic tobacco"
      ]
    },
    "Chimney Sweep": {
      "outfits": [
        "Soot-caked ragged wool waistcoat worn over a patched collarless gray work shirt",
        "Frayed corduroy work trousers tied at the knees with string to keep soot from shins",
        "Battered flat cap caked with black soot dust and pulled down over smudged face",
        "Worn leather work boots with cracked uppers and exposed stitching",
        "Ragged wool muffler wrapped around neck to protect against drafty flues"
      ],
      "props": [
        "Sectional jointed bamboo sweeping rods with round stiff wire bristle brush head",
        "Heavy iron scrapers for chipping away hardened creosote from chimney walls",
        "Coarse burlap sack filled with gathered chimney soot for selling to fertilizer mills",
        "Small tin lantern with candle stub for illuminating pitch-black chimney shafts",
        "Brass sweep whistle for calling up to partners waiting on the rooftop"
      ]
    },
    "Aeronaut Balloonist": {
      "outfits": [
        "Thermal-lined sheepskin aviator flight jacket with wide fleece collar and brass buckles",
        "Padded canvas high-altitude flight trousers with fleece-lined interior pockets",
        "Fitted leather flight helmet with ear flaps and integrated acoustic communication tube",
        "Brass aviator goggles with polarized amber lenses to cut through high-altitude clouds",
        "High shearling-lined flying boots with thick rubber traction soles"
      ],
      "props": [
        "Precision recording barograph instrument in a brass case with rotating paper drum",
        "Brass gas burner control valve handle for regulating hydrogen balloon ascent",
        "Sandbag ballast drop hook and quick-release hemp cord pull toggle",
        "Silk pilot parachute packed in a compact backpack canvas harness",
        "Detailed navigational sky-chart detailing prevailing upper-atmosphere wind jet streams"
      ]
    },
    "Royal Society Scholar": {
      "outfits": [
        "Dark olive wool academic frock coat with satin lapels and velvet trim",
        "Double-breasted brown tweed waistcoat with brass buttons etched with planetary orbits",
        "High-collared starched white shirt with silk ascot tie held by a gold gear pin",
        "Pressed charcoal wool trousers with neat creases over polished leather oxford shoes",
        "Tortoiseshell reading spectacles perched on nose with a delicate gold neck chain"
      ],
      "props": [
        "Brass mechanical slide-rule calculator with sliding vernier scales",
        "Hardbound leather research ledger filled with handwritten differential calculus theorems",
        "Miniature brass armillary sphere displaying planetary celestial mechanics",
        "Folding brass pocket sundial with magnetic compass in a fitted mahogany case",
        "Fountain pen with solid 14k gold nib and bottle of permanent sepia ink"
      ]
    },
    "Guild Blacksmith": {
      "outfits": [
        "Heavy split-bison leather blacksmith apron studded with heavy brass rivets",
        "Coarse linen work tunic with rolled-up sleeves exposing muscled soot-stained forearms",
        "Heavy duck-canvas work trousers reinforced with leather thigh patches",
        "Thick heat-resistant elk-hide smelting gloves with extended protective cuffs",
        "Steel-toed heavy foundry boots with wooden soles to insulate from hot slag"
      ],
      "props": [
        "Ten-pound cross-peen forging sledgehammer with smooth oil-rubbed hickory handle",
        "Pair of long curved iron wolf-jaw tongs holding a red-hot mechanical gear blank",
        "Set of hardened steel cold chisels, center punches, and gear-cutting broaches",
        "Brass oiling flask of herbal quench fluid for tempering gear teeth",
        "Heavy cast-iron anvil with polished horn and pristine flat striking face"
      ]
    },
    "Clocktower Keeper": {
      "outfits": [
        "Heavy wool work smock over a durable gray flannel button-down work shirt",
        "Sturdy dark moleskin trousers with reinforced double knees for climbing gears",
        "Brass-buckled leather utility belt with loops for various winding cranks and oil cans",
        "Knitted wool watchman cap pulled snug against high clocktower wind drafts",
        "Heavy leather climbing boots with deep lugged rubber tread for bell tower stairs"
      ],
      "props": [
        "Massive three-foot steel clockwork winding crank with wooden revolving handle",
        "Large brass long-necked oiling can for lubricating fifteen-foot pendulum escapements",
        "Heavy brass master clock key ring with keys to all city municipal bell towers",
        "Portable brass bullseye lantern with adjustable shutter for inspecting dark gear trains",
        "Detailed astronomical timing ledger recording Greenwich Mean Time synchronizations"
      ]
    },
    "Steam Automaton Maid": {
      "outfits": [
        "Starched white lace apron over a high-collared black Victorian parlour maid dress",
        "Polished brass and porcelain mechanical body armature visible at neck and wrists",
        "Ornate white lace maid cap covering polished copper cranial access hatch",
        "Black pleated skirt with side slits for articulated brass knee joint movement",
        "Polished black kidskin button-up ankle boots with quiet rubber-tipped heels"
      ],
      "props": [
        "Polished silver tea service tray with steaming bone china teapot and teacups",
        "Feather duster with a carved mahogany handle and ostrich plume head",
        "Internal miniature steam kettle whistling gently through a concealed throat valve",
        "Set of polished brass skeleton keys to the manor private drawing rooms",
        "Silver calling-card tray for presenting visitor announcements to the lord of the manor"
      ]
    },
    "Brass Inventor": {
      "outfits": [
        "Eccentric velvet frock coat with mismatched pockets holding gears, springs, and coils",
        "Pinstriped work waistcoat bristling with slide rules and miniature screwdrivers in pockets",
        "Adjustable brass spectacle frame fitted with four swappable rotating magnifying loupes",
        "Linen work shirt with ink and acid stains across chest and collar",
        "Comfortable leather work slippers suitable for late-night laboratory tinkering"
      ],
      "props": [
        "Miniature prototype clockwork automaton bird that chirps and flaps mechanical wings",
        "Handheld steam-powered galvanic battery pack with glowing vacuum tube displays",
        "Drafting roll of blueprints on blue vellum showing intricate patent schematics",
        "Brass drafting compass and parallel ruler in a fitted rosewood presentation case",
        "Solid copper winding key for priming experimental clockwork mechanisms"
      ]
    },
    "Tesla Coil Electrician": {
      "outfits": [
        "Heavy rubberized dielectric insulating suit with high-voltage warning labels",
        "Thick vulcanized rubber gloves tested to withstand 50,000 volts of alternating current",
        "Protective brass mesh Faraday cage hood shielding head from electric arc discharge",
        "Heavy canvas work overalls with rubber-lined tool pockets and grounding straps",
        "Heavy rubber work boots with three-inch insulating soles and copper grounding chains"
      ],
      "props": [
        "Handheld lightning discharge wand capable of directing high-frequency electrical arcs",
        "Backpack galvanic accumulator battery with glowing glass vacuum rectifier tubes",
        "Brass-cased electrostatic voltmeter with needle indicating kilovolt potential",
        "Insulated grounding rod with heavy braided copper cable and earth spike",
        "Set of neon test bulbs that glow brightly in the presence of strong electromagnetic fields"
      ]
    },
    "Submersible Captain": {
      "outfits": [
        "Heavy double-breasted navy wool peacoat with anchor-and-turbine brass buttons",
        "High-collared waterproof knit wool turtleneck sweater in dark charcoal gray",
        "Stout waterproof canvas deck trousers tucked into rubber sea boots",
        "Naval officer peaked cap with brass submarine silhouette badge on band",
        "Gimballed brass depth gauge worn as an oversized wrist instrument"
      ],
      "props": [
        "Collapsible brass nautical periscope with dual illuminated viewing reticles",
        "Detailed oceanographic bathymetric contour chart of undersea trenches and volcanic vents",
        "Brass-cased pneumatic harpoon rifle powered by pressurized steam cartridges",
        "Submersible emergency breathing apparatus with brass oxygen canister and rubber mouthpiece",
        "Heavy brass wheel key for manually opening and sealing high-pressure submarine hatchways"
      ]
    }
  },
  "Space Opera": {
    "Galactic Emperor": {
      "outfits": [
        "Cascading imperial mantle woven from cloth-of-gold and starlight-spun solar silk",
        "High-collared royal tunic adorned with a chest pectoral of crushed extraterrestrial jewels",
        "Solid platinum imperial crown studded with glowing dark matter core crystals",
        "Flowing ceremonial train carried by royal droids, lined with iridescent nebula velvet",
        "Gilded durasteel ceremonial breastplate etched with the map of ten thousand star systems"
      ],
      "props": [
        "Scepter of absolute dominion topped with a pulsing miniature gravitational singularity orb",
        "Imperial decree holographic seal ring that authorizes planetary orbital bombardments",
        "Solid gold ceremonial plasma saber in a jewel-encrusted ceremonial scabbard",
        "Holographic throne datapad providing real-time fleet deployments and tributary taxes",
        "Royal chalice carved from a single crystalline meteorite filled with rare solar wine"
      ]
    },
    "Imperial Admiral": {
      "outfits": [
        "Immaculate double-breasted white fleet command tunic with crimson piping and gold rank plaques",
        "High-collared charcoal naval bridge coat with heavy durasteel shoulder epaulets",
        "Tailored command trousers with gold blood-stripes down outer seams over high-gloss boots",
        "Imperial naval peaked officer cap with polished silver starfleet crest on the crown",
        "Ceremonial admiral cape in midnight black with white satin lining"
      ],
      "props": [
        "Master fleet battle-grid holographic projector projecting full 3D starfleet tactical arrays",
        "Standard-issue heavy imperial laser sidearm in a polished white molded holster",
        "Quantum command cipher cylinder authorizing flagship dreadnought superlaser firing",
        "High-magnification sub-space orbital binoculars with target lock-on telemetry",
        "Calfskin-bound fleet logbook stamped with the imperial high command wax seal"
      ]
    },
    "Alien Princess": {
      "outfits": [
        "Gown woven from flowing gossamer nebular silk that shifts color with ambient planetary lighting",
        "Ornate silver filigree tiara inset with glowing bioluminescent alien gemstones",
        "High-collared royal court cape draped over delicate ceremonial shoulder bracers",
        "Intricate body jewelry of articulated platinum chains framing waist and collarbone",
        "Silk court slippers embroidered with microscopic constellation star maps"
      ],
      "props": [
        "Ancient royal heirloom crystal that resonates telepathically with planetary wildlife",
        "Diplomatic holographic treaty datapad containing peace accords with rival star systems",
        "Concealed energy-deflecting personal shield generator disguised as a royal brooch",
        "Slender silver ceremonial vibro-dagger nestled in an ornate thigh sheath",
        "Delicate courtly fan made of iridescent crystalline feathers from an extinct space creature"
      ]
    },
    "Smuggler Pilot": {
      "outfits": [
        "Distressed brown bantha-hide leather flight jacket with heavy zip pockets and rolled cuffs",
        "Low-slung leather gun belt with tied-down quick-draw blaster holster on right thigh",
        "Comfortable dark thermal undershirt under an open-collar cream pilot tunic",
        "Durable cargo trousers with deep smuggling pockets and red Corellian bloodstripes",
        "Scuffed tall leather spaceflight boots with hidden holdout knife sockets in heels"
      ],
      "props": [
        "Modified heavy DL-44 blaster pistol with custom flash suppressor and optical scope",
        "Pair of golden interstellar chance dice on a chain for lucky hyperdrive jumps",
        "Handheld sensor scanner and ship diagnostic datapad with bypass wire attachments",
        "Forged cargo manifest transponder cylinder for tricking imperial sector checkpoints",
        "Pocket hydrospanner wrench for emergency cockpit hyperdrive repairs mid-flight"
      ]
    },
    "Jedi Knight Paragon": {
      "outfits": [
        "Traditional layered earth-tone tunic and tabards made of coarse unbleached desert cotton",
        "Wide brown leather utility belt with brass cover-tec lightsaber clip and pouch modules",
        "Flowing hooded wool traveling cloak in deep charcoal brown that billows during movement",
        "Supple brown leather Jedi boots with knee-high wrap straps and silent soles",
        "Simple linen undershirt providing full range of acrobatic lightsaber combat motion"
      ],
      "props": [
        "Single-bladed energy lightsaber with a brilliant cobalt blue plasma blade and silver hilt",
        "Rebreather capsule cylinder allowing survival in toxic atmospheres and deep underwater",
        "Holographic Jedi Holocron cube glowing with ancient recorded force master teachings",
        "Concealed magnetic grappling hook with high-tensile liquid cable line",
        "Pouch of field food ration capsules and water purification tablets"
      ]
    },
    "Sith Dark Inquisitor": {
      "outfits": [
        "Imposing matte black armor composed of articulated durasteel and cut-resistant carbon weave",
        "Floor-sweeping tattered black cloak with deep menacing shadow hood",
        "Form-fitting ribbed combat flight suit with reinforced shoulder pauldrons",
        "Reinforced dark leather gauntlets with silver-tipped claw extensions on fingers",
        "Heavy combat boots with steel shin guards and red accent trim"
      ],
      "props": [
        "Double-bladed spinning crimson red plasma lightsaber with circular ring hilt",
        "Pyramid-shaped dark side Sith Holocron glowing with sinister crimson internal light",
        "Interrogation probe droid floating nearby equipped with needle injectors and scanners",
        "Sub-space homing beacon tracker calibrated to detect Jedi force sensitivity",
        "Heavy ceremonial Sith dagger inscribed with ancient dark glyphs on the blade"
      ]
    },
    "Starship Chief Engineer": {
      "outfits": [
        "Grease-stained heavy-duty utility jumpsuit with tool pouches and magnetic bit holders",
        "Protective heat-resistant split-leather work apron over heavy flame-retardant shirt",
        "Multi-spectrum magnifying visor with flip-down thermal and plasma spectrum lenses",
        "Reinforced work trousers with knee pads and brass-buckled tool harness straps",
        "Heavy steel-toed magnetic boots for walking along the exterior hull in zero-gravity"
      ],
      "props": [
        "Pneumatic plasma torch capable of cutting through three-inch starship blast doors",
        "Heavy-duty magnetic hydrospanner wrench for tightening antimatter conduit fittings",
        "Portable warp core diagnostic console displaying magnetic containment field stability",
        "Spool of flexible superconducting hyperdrive cabling and wire strippers",
        "Emergency radiation injector pen loaded with rad-blocker antitoxin serum"
      ]
    },
    "Wookiee Warrior": {
      "outfits": [
        "Cross-body heavy leather bandolier studded with large explosive bowcaster ammunition",
        "Thick shaggy brown fur coat adorned with woven warrior beads and braided plaits",
        "Hand-carved Kashyyyk hardwood shoulder guard bound with braided vine cords",
        "Heavy brass wrist vambraces engraved with ancestral clan battle honors",
        "Raw leather belt adorned with hunting trophies and defeated trandoshan claws"
      ],
      "props": [
        "Heavy magnetic-accelerator bowcaster rifle with dual polarizing energy orbs",
        "Massive carved ryyk blade battle sword with heavy curved steel cutting edge",
        "Shoulder-mounted satchel filled with spare bowcaster quarrel bolts and tools",
        "Detailed star map of the Kashyyyk shadowlands etched on a thin wooden bark tablet",
        "Heavy braided leather climbing rope with forged iron tree-grappling hook"
      ]
    },
    "Interstellar Bounty Hunter": {
      "outfits": [
        "Custom-fitted battle-scarred Mandalorian-style durasteel armor in matte green and orange",
        "Full-face T-visor ballistic helmet equipped with 360-degree HUD, rangefinder, and night vision",
        "Flame-retardant flight suit underneath with reinforced ballistic Kevlar panels",
        "Heavy leather combat harness bristling with tracking fob holders and ammo bands",
        "Armored combat boots with integrated rocket-dart launchers in the toe caps"
      ],
      "props": [
        "Wrist gauntlet equipped with a flamethrower, whistling bird micro-missiles, and whipcord",
        "Disruptor rifle with long sniper barrel and shoulder stock for vaporizing targets",
        "Compact thruster-assisted jetpack with top-mounted anti-vehicle rocket missile",
        "Holographic tracking fob pulsing with rapid blue beeps indicating bounty proximity",
        "Carbonite freezing chamber remote control unit for preserving live bounties"
      ]
    },
    "Cyborg Diplomat": {
      "outfits": [
        "Flowing diplomatic robe crafted from synthetic iridescent gossamer and gold leaf",
        "Polished chrome cybernetic faceplate replacing the left half of head with glowing blue ocular",
        "High-collared formal ambassadorial coat with gold-trimmed sash representing thirty planets",
        "Formal dark trousers with integrated cooling conduits for internal cyberware systems",
        "Tailored calfskin dress shoes with silent electromagnetic dampeners"
      ],
      "props": [
        "Interstellar translation matrix datapad capable of translating six million languages",
        "Holographic planetary treaty projector presenting signed intergalactic peace charters",
        "Concealed energy shield projector built directly into the palm of the cybernetic hand",
        "Gold-plated diplomatic immunity credentials cylinder stamped by the Galactic Senate",
        "Crystal vial of rare diplomatic cordial distilled on the resort planet of Chandrila"
      ]
    },
    "Rebel Alliance Leader": {
      "outfits": [
        "Practical sage-green flight commander vest over a comfortable desert-tan work tunic",
        "Tailored olive combat trousers tucked into durable brown leather scout boots",
        "Heavy canvas field parka with hood for enduring harsh climates on remote base worlds",
        "Leather holster belt carrying a sleek sporting blaster on the left hip",
        "Discreet silver rebel starbird insignia pin fastened inside jacket lapel"
      ],
      "props": [
        "Tactical holographic battle-planning projector displaying the Death Star weakness thermal exhaust port",
        "Encrypted tactical comms transceiver for coordinating starfighter squadron attacks",
        "Model DH-17 blaster pistol with polished chrome receiver and black composite grip",
        "Strap-on pilot navigation kneeboard with hyperspace jump coordinate punch cards",
        "Ceremonial Medal of Bravery on a heavy gold-plated ribbon band"
      ]
    },
    "Space Station Overseer": {
      "outfits": [
        "Crisp charcoal station administrator uniform with gold collar tabs and station logo",
        "Floor-length formal administrative coat lined with thermal climate-regulating silk",
        "Pressed officer trousers with clean razor creases over polished black station boots",
        "Sleek executive tunic with magnetic closures and integrated life-support sensor pin",
        "Comfortable cushioned uniform shoes designed for walking endless metal station corridors"
      ],
      "props": [
        "Master station override datapad controlling airlocks, life support, and defense turrets",
        "Station communication headset with direct channels to docking bays and merchant decks",
        "Heavy brass station master key cylinder granting access to emergency reactor hatches",
        "Handheld biometric scanner for verifying incoming freighter crew IDs",
        "Fine glass decanter of imported Alderaanian wine on an executive desk tray"
      ]
    },
    "Cosmic Oracle": {
      "outfits": [
        "Flowing celestial robes woven from dark blue velvet embroidered with swirling galactic nebulae",
        "Translucent gossamer veil covering eyes, leaving only prophetic lips visible",
        "Layered necklaces of polished asteroid meteorites and singing crystal shards",
        "Floor-sweeping silk mantle that ripples with faint bioluminescent constellations",
        "Bare feet with silver starlight glyphs painted across insteps and toes"
      ],
      "props": [
        "Floating glowing crystalline orb that reveals visions of future starfleet clashes",
        "Deck of celestial star-tarot cards painted with ancient astrological constellations",
        "Silver bowl filled with liquid mercury for scrying distant planetary invasions",
        "Carved comet-iron tuning fork that vibrates in harmony with the cosmic background hum",
        "Ancient parchment scroll containing forgotten prophecies of the Galactic Chosen One"
      ]
    },
    "Planetary Governor": {
      "outfits": [
        "Opulent gold-brocade governor tunic featuring broad shoulders and imperial crest",
        "Heavy velvet cape in imperial crimson lined with white ermine fur from a snow planet",
        "Tailored formal trousers with gold bullion embroidery along outer leg seams",
        "Sash of planetary honor adorned with military campaign medals and star awards",
        "High-gloss black leather dress boots with gold spur attachments"
      ],
      "props": [
        "Planetary command scepter topped with an uncut raw sapphire the size of a fist",
        "Engraved gold seal stamp used for signing planetary martial law executive orders",
        "Solid gold ceremonial blaster pistol resting in a velvet-lined rosewood display box",
        "Holographic planetary globe projector displaying major mining cities and shield generators",
        "Fine crystal goblet filled with sparkling imported vintage champagne"
      ]
    },
    "Quantum Scientist": {
      "outfits": [
        "Sterile cleanroom lab coat constructed from anti-static conductive silver threads",
        "Ergonomic charcoal research tunic with integrated holographic display projector on forearm",
        "Comfortable research trousers with magnetic pockets for memory chips and laser pens",
        "Multi-lens protective eye visor with heads-up quantum wave-particle display",
        "Anti-static grounding shoes with conductive carbon-fiber sole inserts"
      ],
      "props": [
        "Handheld sub-atomic particle scanner displaying real-time quantum entanglement metrics",
        "Miniature magnetic containment bottle housing a stable anti-matter particle",
        "Transparent folding glass datapad filled with complex tachyon field equations",
        "Laser calibration emitter wand for aligning hyperdrive tachyon emitters",
        "Encrypted research memory crystal containing the formula for artificial wormholes"
      ]
    },
    "Hyper-Drive Mechanic": {
      "outfits": [
        "Grease-caked orange boiler suit with reinforced kneepads and reflective high-vis bands",
        "Heavy leather tool belt slung low around hips with quick-release hydrospanner clips",
        "Flame-retardant thermal undershirt with sleeves pushed up past muscled forearms",
        "Heavy-duty magnetic boots for standing on curved engine cowlings in zero gravity",
        "Torn bandana tied around brow to keep sweat and hydraulic fluid out of eyes"
      ],
      "props": [
        "Heavy pneumatic impact hydro-wrench for torquing hyperdrive motivator bolts",
        "Laser alignment sensor rod for checking tachyon injector manifold symmetry",
        "Pressurized canister of liquid hyper-coolant with dual pressure release valves",
        "Box of replacement hyperdrive fuse plugs and copper grounding washers",
        "Dented steel mug filled with bitter piping-hot caf coffee"
      ]
    },
    "Star Fighter Ace": {
      "outfits": [
        "Pressurized orange starfighter flight suit with high-altitude G-suit compression bladders",
        "Chest-mounted life support control box with dual ribbed oxygen and comms hoses",
        "White ballistic pilot helmet with custom painted predatory bird eyes and tinted blast visor",
        "Reinforced leather pilot gloves with touchscreen-sensitive fingertip inserts",
        "High-traction pilot boots with integrated parachute harness ankle clips"
      ],
      "props": [
        "Custom-calibrated flight control joystick with integrated twin laser trigger buttons",
        "Sidearm emergency blaster pistol in a molded flight harness shoulder holster",
        "Strap-on illuminated pilot kneeboard displaying starfighter squadron tactical calls",
        "Emergency survival beacon with 100-light-year sub-space distress transmitter",
        "Lucky charm talisman carved from a fragment of the pilot first destroyed enemy fighter"
      ]
    },
    "Imperial Grand Moff": {
      "outfits": [
        "Impeccable olive-gray imperial high command uniform with stiff stand-up collar",
        "Rank insignia plaque displaying twelve colored rank squares on the left chest",
        "Dual silver code cylinders tucked neatly into dedicated upper breast pocket slots",
        "Flared imperial riding breeches worn with mirror-shined knee-high black leather boots",
        "Heavy wool officer greatcoat draped across shoulders with formidable authority"
      ],
      "props": [
        "Master superlaser ignition authorization key cylinder with unique biometric coding",
        "Official command briefing datapad containing troop movements across an entire sector",
        "Concealed holdout blaster pistol hidden within an inner tunic pocket",
        "High-resolution sector star-chart projector for planning system-wide blockades",
        "Engraved silver pocket watch keeping synchronized Imperial Standard Coruscant time"
      ]
    },
    "Alien Cantina Musician": {
      "outfits": [
        "Colorful asymmetrical silk tunic with billowing balloon sleeves and vibrant dye patterns",
        "Layered multicolored sashes tied around waist with brass jingle bells and charms",
        "Fitted velvet leggings with bright contrasting stripes down the sides",
        "Pointed soft leather dancing slippers with upturned curling toes",
        "Exotic multi-layered feathered headwrap that frames unique alien head tendrils"
      ],
      "props": [
        "Double-belled brass Kloo horn capable of playing complex alien modal scales",
        "Curved omni-box synthesizer instrument that responds to subtle hand wave gestures",
        "Leather-bound collection of handwritten popular cantina songs and dance rhythms",
        "Flask of intoxicating Corellian spiced rum shared among band members",
        "Velvet pouch filled with assorted metal coins tipped by grateful cantina patrons"
      ]
    },
    "Astro-Archaeologist": {
      "outfits": [
        "Khaki expedition flight suit with reinforced Cordura elbow and knee patches",
        "Heavy leather field duster coat with deep pockets for specimen brushes and artifacts",
        "Wide-brimmed sun hat with solar charging rim and UV protective neck flap",
        "Rugged all-terrain hiking boots with heavy lugged tread for exploring alien ruins",
        "Heavy leather tool belt loaded with specimen vials, brushes, and excavation tools"
      ],
      "props": [
        "Handheld ground-penetrating sonic radar scanner for mapping buried alien temples",
        "Ancient alien artifact relic covered in glowing precursor hieroglyphic symbols",
        "Laser excavation scalpel for carefully cutting away million-year-old rock strata",
        "Field notebook filled with hand-drawn sketches of forgotten alien civilization glyphs",
        "Specimen case containing sealed vials of alien soil, fossilized spores, and crystals"
      ]
    }
  },
  "Post-Apoc": {
    "Wasteland Scavenger": {
      "outfits": [
        "Patchwork trench coat cobbled from multiple leather jackets, canvas tarps, and duct tape",
        "Torn thermal waffle-knit undershirt worn beneath a scuffed tire-tread armor vest",
        "Heavy canvas cargo trousers reinforced with riveted sheet-metal knee guards",
        "Makeshift full-face respirator mask crafted from a soda can and activated charcoal pads",
        "Mismatched steel-toed combat boots wrapped with barbed wire for close-quarters kicking"
      ],
      "props": [
        "Handmade bolt-action pipe rifle chambered in salvaged .308 hunting rounds",
        "Rusted serrated machete ground from an automobile leaf-spring with leather grip",
        "Analog Geiger counter with crackling speaker and swinging needle dosage meter",
        "Dented military aluminum canteen with a built-in charcoal filtration straw",
        "Heavy burlap sack filled with salvaged copper wire, spark plugs, and clean water bottles"
      ]
    },
    "Road Warlord Raider": {
      "outfits": [
        "Heavy leather biker jacket stripped of sleeves and studded with hundreds of iron spikes",
        "Car-tire shoulder pauldrons bolted together with rusty heavy-duty carriage bolts",
        "Football chest armor painted with a terrifying white skull motif and blood splatters",
        "Black leather riding pants reinforced with heavy steel road-plate knee protectors",
        "Heavy iron-heeled combat boots with razor-sharp road spurs on heels"
      ],
      "props": [
        "V8-engine chainsaw weapon with double-row sharpened teeth and roar exhaust",
        "Heavy iron war hammer made from a concrete-filled vehicle differential housing",
        "Sawed-off double-barrel 12-gauge shotgun strapped in a quick-draw leather scabbard",
        "Megaphone painted with flame decals for screaming battle cries during high-speed chases",
        "Necklace of spark plugs and defeated rival raider ignition keys"
      ]
    },
    "Scrap Metal Mechanic": {
      "outfits": [
        "Heavy split-leather welder apron scarred with slag burns and grease stains",
        "Soot-blackened canvas work jumpsuit with sleeves cut off to expose scarred arms",
        "Flip-down welder helmet with tinted green glass viewing lens and skull decals",
        "Thick cowhide work gloves stiffened by engine grease and battery acid",
        "Steel-toed heavy work boots with lead-weighted soles for workshop stability"
      ],
      "props": [
        "Portable oxy-acetylene cutting torch rig mounted in a backpack frame with twin tanks",
        "Massive 18-inch adjustable pipe wrench with sharpened biting jaw teeth",
        "Handheld battery load tester and jumper cable clamps with copper alligator jaws",
        "Grease-stained tool roll packed with metric wrenches, sockets, and wire strippers",
        "Quart of precious refined engine oil in a sealed glass Mason jar"
      ]
    },
    "Vault Overseer Scholar": {
      "outfits": [
        "Immaculate bright blue and gold vinyl vault jumpsuit with the number \"101\" on back",
        "Heavy white lab coat with multiple pen slots and sterile clipboard pocket",
        "Wrist-mounted green monochrome cathode-ray terminal computer (Pip-Boy) with rotary dials",
        "Pressed vault trousers with clean seams over pristine black leather service shoes",
        "Clear plastic safety spectacles with shatterproof polycarbonate lenses"
      ],
      "props": [
        "Master vault security terminal override holotape with administrator password",
        "Standard-issue 10mm semi-automatic pistol in a clean molded plastic holster",
        "Automated medical stimpak autoinjector loaded with restorative bio-solution",
        "Vault experimental operational logbook detailing confidential social tests",
        "Heavy steel keycard granting access to the underground water purification reactor"
      ]
    },
    "Mutant Beast Hunter": {
      "outfits": [
        "Heavy armor fashioned from the thick scaly hide of a mutated two-headed rad-crocodile",
        "Giant mutated bear-pelt war cloak with skull and claws forming the shoulder hood",
        "Cross-chest leather harness carrying twelve heavy elephant-gun ammunition shells",
        "Reinforced canvas hunting trousers with inner-leg leather friction patches",
        "High-top hunting boots made of cured reptile leather with quiet crepe soles"
      ],
      "props": [
        "Massive .50 caliber heavy anti-materiel bolt-action rifle with night-vision scope",
        "Heavy steel spring-loaded bear trap with razor-sharp teeth for catching mutant beasts",
        "Eight-inch gutting knife with bone handle in a thick leather thigh sheath",
        "Jar of mutated predator musk used as scent bait for luring prey into ambushes",
        "Pouch of dried jerky strips cured with wasteland salt and irradiated spices"
      ]
    },
    "Radiation Shaman": {
      "outfits": [
        "Tattered green hazard suit adorned with rattling animal bones and glowing neon tubes",
        "Cowl hood fashioned from a scorched lead apron embroidered with radioactive trefoils",
        "Layered necklaces of glowing green uranium glass beads and spent fuel rods",
        "Ragged linen wraps bound tightly around radioactive scarred limbs",
        "Bare feet painted with glowing phosphorescent green radioactive paste"
      ],
      "props": [
        "Staff topped with a glowing fuel rod encased in a rusted iron wire cage",
        "Ceremonial bowl made from a hollowed-out concrete core sample filled with glowing water",
        "Rattle made of a dried turtle shell filled with lead buckshot and glowing stones",
        "Ancient pre-war physics textbook treated as a sacred divine scripture",
        "Pouch of RadAway serum bottles and potassium iodide anti-radiation pills"
      ]
    },
    "Nomadic Water Trader": {
      "outfits": [
        "Sun-bleached multi-layered desert robes shielding body from blistering solar radiation",
        "Wide-brimmed woven straw hat draped with a damp cotton cooling veil over face",
        "Heavy leather harness supporting multiple five-gallon sealed water jugs across back",
        "Dust-resistant canvas cargo trousers tucked into high desert wrap boots",
        "Heavy polarized amber sunglasses protecting against blinding salt-flat glare"
      ],
      "props": [
        "Precision digital water purity tester with TDS and radiation parts-per-million display",
        "Lever-action .357 magnum rifle strapped to the water caravan lead camel saddle",
        "Set of calibrated brass measuring cups for dispensing precious drinking ounces",
        "Thick stack of stamped wasteland bottle caps used as universal currency",
        "Handheld solar-powered water condensation still kit for extracting moisture from desert air"
      ]
    },
    "Dome Enforcer": {
      "outfits": [
        "Heavy black riot-control ballistic armor with white stenciled sector authority emblems",
        "Full-face polycarbonate riot helmet with integrated voice amplifier and tinted visor",
        "Flame-retardant dark blue tactical coveralls with reinforced elbow and knee pads",
        "Stout leather duty belt equipped with taser holster, baton ring, and flex-cuffs",
        "Heavy-duty tactical combat boots with puncture-resistant steel soles"
      ],
      "props": [
        "High-voltage electric riot baton capable of delivering 100,000-volt incapacitating shocks",
        "Transparent polycarbonate ballistic riot shield with integrated high-lumen strobe light",
        "Tactical pump-action 12-gauge shotgun loaded with non-lethal beanbag rounds",
        "Bundle of heavy-duty nylon flex-cuffs for mass detainments during ration riots",
        "Laminated Sector Security badge on a retractable steel wire lanyard"
      ]
    },
    "Bio-Dome Botanist": {
      "outfits": [
        "Clean green linen lab smock over a breathable moisture-wicking agricultural jumpsuit",
        "Heavy rubber gardening clogs with comfortable cork insoles for greenhouse floors",
        "Breathable cotton sun hat with wide brim for shielding under high-intensity grow lamps",
        "Leather tool apron fitted with pruners, seed packets, and soil test tubes",
        "Lightweight nitrile-dipped garden work gloves with reinforced fingertips"
      ],
      "props": [
        "Heirloom seed vault canister containing non-irradiated pre-war crop seeds in nitrogen",
        "Handheld soil pH and radiation sensor with digital readout and LED status lights",
        "Titanium bypass pruning shears for harvesting fast-growing mutated hydroponic vines",
        "Glass spray bottle of organic bio-pesticide formulated from crushed desert beetles",
        "Detailed botanical growth ledger tracking harvest yields and genetic mutations"
      ]
    },
    "Cybernetic Wastelander": {
      "outfits": [
        "Scorched leather duster coat cut away on the right side to display crude bionic arm",
        "Torn graphic t-shirt over scarred chest featuring a crude mechanical pacemaker box",
        "Reinforced denim jeans with exposed hydraulic leg piston bolted directly to knee joint",
        "Mismatched goggles with one glass lens and one glowing red infrared camera sensor",
        "Heavy combat boot on left foot and steel peg-leg attachment on right leg"
      ],
      "props": [
        "Bionic right arm equipped with a motorized circular saw blade and welder tip",
        "Solar charging battery backpack connected to cybernetic implants with coiled cords",
        "Heavy 12mm revolver with laser sight wired directly into bionic targeting sensor",
        "Can of WD-40 lubricant and wire brush for scrubbing rust off mechanical joints",
        "Spare replacement hydraulic fluid canister with flexible nozzle"
      ]
    },
    "Bunker Survivalist": {
      "outfits": [
        "Olive-drab military surplus M-65 field jacket with quilt liner and hood",
        "Rugged ripstop BDU cargo pants stuffed with survival tins, matches, and wire",
        "M40 military CBRN gas mask with twin screw-on chemical filter canisters",
        "Heavy tactical load-bearing vest with magazine pouches and first-aid pack",
        "Gore-Tex all-weather combat boots with speed-lacing eyelets and thick tread"
      ],
      "props": [
        "Custom AR-15 rifle with ACOG optical scope, weapon light, and paracord sling",
        "Heavy stainless steel survival knife with hollow handle containing matches and compass",
        "Hand-crank emergency shortwave radio with built-in solar panel and flashlight",
        "Heavy-duty Faraday box protecting essential electronics from electromagnetic pulses",
        "Case of military MRE meal rations with flameless chemical ration heaters"
      ]
    },
    "Crossbow Stalker": {
      "outfits": [
        "Ghillie cloak made of shredded burlap strips, desert scrub twigs, and dust camouflage",
        "Form-fitting dark leather hunting tunic designed for complete silent movement",
        "Supple deerskin forearm guards laced with waxed cord to protect from bowstring slap",
        "Soft-soled leather stalking moccasins designed to leave zero distinct footprint",
        "Dark canvas face wrap leaving only sharp, observant eyes visible"
      ],
      "props": [
        "Heavy compound hunting crossbow with 200-pound draw weight and 4x illuminated scope",
        "Backpack quiver holding twenty carbon-fiber bolts tipped with razor broadheads",
        "Vial of paralyzing neurotoxin distilled from desert rattlesnakes for coating bolt tips",
        "Handheld laser rangefinder for measuring precise wind drift and distance",
        "Coil of 100-foot green 550-paracord with a compact folding steel grappling hook"
      ]
    },
    "War-Rig Driver": {
      "outfits": [
        "Heavy grease-stained leather driving coat with reinforced elbow and shoulder pads",
        "Distressed welder goggles with dark tinted lenses pulled up on forehead",
        "Heavy denim overalls worn over a soot-blackened thermal long-sleeve shirt",
        "Thick cowhide driving gloves with reinforced palms for gripping giant steering wheels",
        "Heavy steel-toed boots with thick rubber soles for operating industrial pedals"
      ],
      "props": [
        "Heavy double-barrel shotgun mounted in a spring-loaded quick-draw dashboard bracket",
        "Pneumatic air horn lever mounted on ceiling for blasting deafening convoy signals",
        "Nitrous oxide booster switch with red toggle safety cap on gear shift knob",
        "Heavy tire thumper iron bar and industrial tire pressure gauge",
        "Custom brass steering wheel lock key and ignition jumper toggle unit"
      ]
    },
    "Cannibal Chieftain": {
      "outfits": [
        "Macabre cape constructed of stitched human skulls, ribcages, and cured pelts",
        "War kilt made of tattered pre-war flags stiffened with dried blood and mud",
        "Towering headdress fashioned from animal antlers and bleached human jawbones",
        "Heavy rawhide battle harness studded with sharpened iron nails and bone plates",
        "Heavy combat boots adorned with rattling human finger-bone necklaces"
      ],
      "props": [
        "Colossal two-handed cleaver fashioned from a sharpened industrial road grader blade",
        "Carved human skull drinking bowl with silver rim for ritual blood feasts",
        "Heavy iron meat hook on a ten-foot rusty logging chain for dragging victims",
        "Tribal war horn fashioned from a hollowed mammoth tusk with deafening low pitch",
        "Pouch of hallucinogenic dried desert mushrooms used before tribal raids"
      ]
    },
    "Tribal Beastmaster": {
      "outfits": [
        "Cured pelt of a two-headed mutated desert wolf worn draped over shoulders and back",
        "Rawhide hunting tunic adorned with feathers, teeth, and painted spiral tribal totems",
        "Supple deerskin leggings cross-gartered with braided sinew cord",
        "Heavy bone-spiked leather wrist gauntlets used for parrying animal bites",
        "Soft-soled moccasin hunting boots lined with warm rabbit fur"
      ],
      "props": [
        "Six-foot carved ash-wood hunting spear with a serrated obsidian stone blade",
        "High-frequency bone whistle capable of directing trained mutant attack hounds",
        "Rawhide training whip with weighted leather popper for beast discipline",
        "Heavy woven leather sack filled with fresh blood-scented meat chunks for training",
        "Carved wooden animal spirit totem charged with protective tribal blessings"
      ]
    },
    "EMP Specialist": {
      "outfits": [
        "Lead-lined heavy blast suit with grounded copper grounding mesh woven into seams",
        "Full-face electrical shielding mask with gold-tinted Faraday visor screen",
        "High-voltage lineman rubber gloves capable of handling energized high-amp cables",
        "Reinforced technician overalls with dedicated insulated tool and capacitor loops",
        "Thick vulcanized rubber safety boots with copper grounding chains dragging on ground"
      ],
      "props": [
        "Handheld directional electromagnetic pulse (EMP) cannon with capacitor bank",
        "Portable flux-compression EMP grenade with magnetic surface-mounting base",
        "High-voltage capacitor charging bank mounted in a backpack steel housing",
        "Digital oscilloscope and signal frequency scanner with shielded casing",
        "Set of insulated ceramic pliers, wire cutters, and high-voltage discharge wands"
      ]
    },
    "Wasteland Doctor": {
      "outfits": [
        "Faded white lab coat stained with blood, iodine, and soot, with frayed collar",
        "Heavy rubberized surgeon apron buckled over worn canvas work trousers",
        "Cracked vintage reading spectacles taped at the bridge with black electrical tape",
        "Stout leather physician bag strapped over shoulder with heavy brass clasp",
        "Durable leather work boots with non-slip soles for bloody operating floor tents"
      ],
      "props": [
        "Vintage military field surgery kit with bone saws, scalpels, and artery forceps",
        "Glass Mason jar of medical maggots used for cleaning infected necrotic wounds",
        "Bottle of homemade moonshine grain alcohol used as antiseptic and anesthetic",
        "Automated blood pressure cuff with hand squeeze bulb and mercury manometer",
        "Box of pre-war penicillin ampoules stored in an insulated cool box"
      ]
    },
    "Scrap Armor Blacksmith": {
      "outfits": [
        "Heavy split-cowhide blacksmith apron scarred by glowing iron embers and sparks",
        "Soot-coated heavy linen tunic with sleeves rolled high over scarred muscled arms",
        "Heavy duck-canvas work dungarees reinforced with riveted car-body sheet metal",
        "Thick heat-resistant elk-hide smelting gloves with long protective gauntlets",
        "Steel-toed heavy foundry boots with wooden soles to insulate against hot scrap slag"
      ],
      "props": [
        "Heavy eight-pound cross-peen forging hammer with charred hickory handle",
        "Pair of long curved iron tongs holding a red-hot vehicle leaf-spring blank",
        "Portable hand-cranked forge blower mounted on an iron tripod barrel base",
        "Anvil fashioned from a thirty-pound section of salvaged railroad track",
        "Bucket of murky river water for sizzling metal quenching"
      ]
    },
    "Radio Tower Operator": {
      "outfits": [
        "Heavy woolen watchman sweater with leather elbow patches and high zip neck",
        "Faded corduroy trousers with suspenders and deep pockets for vacuum tubes",
        "Thermal insulated flight parka with faux-fur hood for freezing high-altitude winds",
        "Fingerless wool gloves allowing dexterity for tuning delicate radio dials",
        "Heavy fleece-lined work boots for climbing icy transmission tower ladders"
      ],
      "props": [
        "Shortwave vacuum-tube radio transceiver with glowing orange tubes and tuning knobs",
        "Pair of heavy vintage headphones with padded earcups and coiled spring wire",
        "Logbook containing transcribed radio distress broadcasts and Morse code signals",
        "Handheld signal strength meter and directional antenna wand for tracking broadcasts",
        "Thermos of hot chicory coffee and an old harmonica for passing lonely midnight hours"
      ]
    },
    "Solar Caravaner": {
      "outfits": [
        "Lightweight reflective white desert robes shielding against blistering wasteland sun",
        "Wide-brimmed hat lined with flexible photovoltaic solar cells powering a small neck fan",
        "Breathable cotton face shemagh scarf wrapped around nose and mouth against dust",
        "Loose-fitting linen trousers tucked into soft leather desert wrap boots",
        "Dark polarized UV-blocking sunglasses with leather side shields"
      ],
      "props": [
        "Rollable 100-watt flexible solar charging blanket with USB and 12V output ports",
        "Heavy-duty lithium-iron-phosphate portable power station in a ruggedized yellow case",
        "Electric cargo tricycle equipped with dual rear solar panels and cargo trailer",
        "Water purification UV sterilization wand powered directly by solar batteries",
        "Digital battery health multimeter and solar angle alignment compass"
      ]
    }
  },
  "Adventure": {
    "Archeologist Explorer": {
      "outfits": [
        "Washed khaki expedition safari jacket with four pleated button-flap pockets",
        "Sun-bleached linen field shirt with rolled-up sleeves and buttoned shoulder epaulets",
        "Distressed dark brown leather bomber jacket with brass zippers and flight collar",
        "Rugged khaki twill field trousers with reinforced knees and leather belt",
        "Wide-brimmed brown fur-felt fedora hat with a grooved teardrop crown"
      ],
      "props": [
        "Twelve-foot braided kangaroo leather bullwhip with brass-weighted handle",
        "Ancient golden fertility idol artifact wrapped in soft velvet cloth",
        "Leather-bound field diary packed with hand-drawn hieroglyphic sketches and maps",
        "Smith & Wesson .45 caliber revolver in a custom molded leather flap holster",
        "Brass pocket sighting compass with folding prism and hairline wire"
      ]
    },
    "Treasure Hunter": {
      "outfits": [
        "Distressed leather moto jacket with salt-water patina and brass zippers",
        "Quick-dry technical cargo shorts with water-resistant zipper pockets",
        "Fitted moisture-wicking compression top with UV protection fabric",
        "Stout amphibious wading boots with high-traction sticky rubber soles",
        "Wide leather dive belt with quick-release stainless steel buckle"
      ],
      "props": [
        "Handheld underwater metal detector with waterproof headphones and pulse induction",
        "Titanium dive knife with serrated rope-cutting spine in a calf sheath",
        "Ancient pirate coin map etched onto cured leather parchment",
        "Gold doubloon dating back to the 1622 Spanish treasure fleet shipwreck",
        "High-lumen waterproof LED diving torch capable of 100-meter depth"
      ]
    },
    "Jungle Guide": {
      "outfits": [
        "Breathable olive-drab ripstop jungle fatigue shirt with vented back panel",
        "Quick-drying nylon safari pants with zip-off legs convertible into shorts",
        "Wide-brimmed Boonie hat with foliage camouflage loops and insect mesh",
        "Heavy jungle boots with vulcanized rubber Panama soles and mesh drain vents",
        "Frayed canvas utility webbing carrying water canteens and machete sheath"
      ],
      "props": [
        "Heavy eighteen-inch carbon steel jungle machete with riveted hardwood handle",
        "Military-issue lensatic compass with tritium luminous markings for night nav",
        "Snake-bite venom extractor pump kit and emergency sterile tourniquets",
        "High-frequency predator distress whistle for signaling rescue teams",
        "Waterproof sealed match case with storm matches and magnesium striker"
      ]
    },
    "Deep-Sea Salvager": {
      "outfits": [
        "Heavy commercial neoprene diving drysuit with reinforced Kevlar knee and elbow pads",
        "Stainless steel full-face commercial diving mask with integrated comms microphone",
        "Heavy-duty nylon buoyancy compensator harness with stainless steel D-rings",
        "Heavy rubber dive fins with spring heel straps for powerful propulsion",
        "Thermal insulated fleece under-suit providing warmth in near-freezing ocean depths"
      ],
      "props": [
        "Underwater pneumatic cutting torch powered by pressurized oxygen and fuel gas",
        "Heavy hydraulic lift bag with 500-pound underwater salvage lifting capacity",
        "Wrist-mounted multi-gas dive computer calculating real-time decompression stops",
        "Titanium wreck-crowbar for prying open corroded ship strongroom doors",
        "High-definition waterproof inspection video camera with high-output floodlights"
      ]
    },
    "Mountain Climber": {
      "outfits": [
        "Windproof GORE-TEX alpine summit jacket in high-visibility bright orange and blue",
        "Thermal-insulated down summit parka with storm hood and taped baffle seams",
        "Reinforced mountaineering trousers with Schoeller Keprotec crampon kick patches",
        "Rigid mountaineering double boots with step-in crampon attachment bails",
        "High-altitude glacier sunglasses with leather side shields to prevent snow blindness"
      ],
      "props": [
        "Forged steel technical ice axe with curved pick, adze, and rubber grip shaft",
        "Pair of ten-point stainless steel climbing crampons with front-point spikes",
        "Sixty-meter dry-treated dynamic climbing rope coiled across shoulder",
        "Harness racked with titanium ice screws, carabiners, and ascender devices",
        "High-altitude pulse oximeter for measuring blood oxygen levels at high camp"
      ]
    },
    "Desert Nomad": {
      "outfits": [
        "Flowing indigo-dyed Tuareg tagelmust headwrap and veil shielding face from sandstorms",
        "Layered airy linen gandora robes dyed in rich azure and desert sand hues",
        "Wide camel-leather belt embroidered with geometric desert clan patterns",
        "Loose-fitting linen trousers allowing complete air circulation in desert heat",
        "Soft-soled leather desert sandals handmade from cured camel hide"
      ],
      "props": [
        "Traditional silver-hilted curved Koummya dagger in an engraved scabbard",
        "Hand-hammered brass desert tea kettle with small painted glass tea tumblers",
        "Cured goatskin water bag (gerba) keeping drinking water chilled by evaporation",
        "Detailed celestial night-sky star chart for navigating shifting desert dunes",
        "Pouch of dried date fruits, roasted almonds, and green mint tea leaves"
      ]
    },
    "Arctic Expedition Lead": {
      "outfits": [
        "Heavy sub-zero expedition parka filled with 800-fill goose down with coyote fur ruff",
        "Insulated polar bib pants with full-length side zippers and knee-reinforcement",
        "Fleece-lined balaclava face mask with breathable neoprene nose and mouth vent",
        "Heavy polar mittens with removable insulated liners and wrist retention cords",
        "Extreme cold weather polar boots rated for negative seventy degrees Fahrenheit"
      ],
      "props": [
        "Heavy steel ice core drill auger with extendable aluminum shaft rods",
        "Emergency satellite distress locator beacon with fold-out high-gain antenna",
        "Precision optical snow-crystal loupe and snow-density measurement grid",
        "Heavy stainless steel vacuum flask containing piping-hot pemmican broth",
        "Folding lightweight aluminum avalanche snow shovel with telescoping handle"
      ]
    },
    "Ancient Crypt Looter": {
      "outfits": [
        "Dark charcoal covert softshell jacket with quiet zippers and low-profile pockets",
        "Flexible ripstop tactical pants with reinforced seat and stealth silent pockets",
        "Supple goatskin rappelling gloves with reinforced friction palm patches",
        "Lightweight high-traction approach shoes with sticky climbing rubber toes",
        "Black balaclava face mask rolled up on brow ready to conceal identity"
      ],
      "props": [
        "Compact handheld ground-penetrating radar for detecting hollow hidden crypt walls",
        "Set of titanium archaeological excavation picks, chisels, and dusting brushes",
        "High-intensity compact LED torch with adjustable focus beam and magnetic base",
        "Velvet-lined artifact transport case with custom cut-to-fit pick-and-pluck foam",
        "Coil of ultralight Spectra climbing cord with a micro folding grappling hook"
      ]
    },
    "Bush Pilot": {
      "outfits": [
        "Distressed goatskin leather A-2 aviator jacket with squadron patches and knit waist",
        "Comfortable washed denim button-down shirt with roll-up sleeve tabs",
        "Rugged duck-canvas utility work trousers with reinforced double knees",
        "Classic aviator sunglasses with polarized teardrop lenses and gold wire frames",
        "Stout leather work boots with oil-resistant non-marking rubber soles"
      ],
      "props": [
        "Sectional aeronautical navigation chart showing remote gravel bush runways",
        "Handheld aviation VHF radio transceiver for contacting emergency flight services",
        "Heavy-duty tie-down aircraft straps and steel ground anchor augers",
        "Compact aviation multi-tool with wire cutters, screwdrivers, and pliers",
        "Emergency wilderness survival kit containing fishing line, flints, and signal flare"
      ]
    },
    "Volcano Researcher": {
      "outfits": [
        "Heat-reflective aluminized proximity furnace suit with high-temperature hood",
        "Gold-coated heat-shield face visor reflecting radiant thermal volcanic energy",
        "Insulated thermal boots with thick heat-resistant soles and steel toe caps",
        "Heavy-duty volcanic gas sampling respirator with acid-gas filtration cartridges",
        "Heavy split-leather smelting gloves with heat-resistant aluminized backing"
      ],
      "props": [
        "High-temperature thermocouple thermometer probe capable of reading 1200 degrees Celsius",
        "Titanium lava sampling rod with collection crucible cup for liquid magma",
        "Infrared thermal imaging camera displaying active lava tube thermal contours",
        "Evacuated glass sampling flask for collecting volcanic sulfur and chlorine gas emissions",
        "Heavy steel geological rock hammer for breaking fresh volcanic basalt crusts"
      ]
    },
    "Cave Spelunker": {
      "outfits": [
        "Heavy-duty abrasion-resistant Cordura caving suit with water-repellent coating",
        "Rigid climbing helmet equipped with dual ultra-bright LED headlamps and battery pack",
        "Neoprene elbow and knee protectors strapped over the exterior of caving suit",
        "Heavy waterproof rubber wellington boots with deep mud-gripping tread",
        "Chest harness rigged with specialized Speleo ascenders and descender racks"
      ],
      "props": [
        "Mechanical caving descender and chest ascender system for single rope technique (SRT)",
        "Laser cave-surveying disto meter with digital 3D cave-mapping memory",
        "Sealed waterproof cave bag containing emergency thermal bivy sack and food",
        "Handheld carbide lamp with flint striker for backup cave lighting and warmth",
        "Spool of high-visibility yellow cave-surveying tape and reflective markers"
      ]
    },
    "Big Game Safari Lead": {
      "outfits": [
        "Traditional khaki safari bush jacket with four box-pleated pockets and waist belt",
        "Khaki cotton drill shorts worn with wool knee-high turn-down safari socks",
        "Wide-brimmed felt safari hat with leopard-print or snake-skin hatband",
        "Classic leather safari veldskoen desert chukka boots with crepe rubber soles",
        "Olive drab cotton silk scarf knotted loosely around neck to catch sweat"
      ],
      "props": [
        "Double-barrel .470 Nitro Express dangerous game rifle with walnut stock",
        "High-magnification roof-prism 10x42 safari binoculars with multicoated optics",
        "Leather cartridge belt holding ten massive brass big-game rifle cartridges",
        "Handheld wind-direction powder bottle containing fine talcum powder",
        "Detailed field guide book to African mammals, birds, and tracking spoor"
      ]
    },
    "Lost City Cartographer": {
      "outfits": [
        "Weathered brown leather waistcoat loaded with pencil pockets and compass loops",
        "Lightweight khaki field shirt with buttoned collar and roll-up sleeve straps",
        "Heavy cotton canvas field breeches tucked into high lace-up leather boots",
        "Wide leather map case strap worn diagonally across the shoulder",
        "Felt sun hat with wide brim providing shade for precision outdoor sketching"
      ],
      "props": [
        "Solid brass prismatic surveyor transit theodolite mounted on a folding tripod",
        "Roll of heavy linen drafting vellum covered in meticulously hand-inked terrain maps",
        "Set of drafting instruments including brass dividers, ruling pens, and scales",
        "Precision aneroid altimeter barometer for measuring elevation above sea level",
        "Bottle of waterproof India ink and assortment of fine steel dip pen nibs"
      ]
    },
    "Submarine Explorer": {
      "outfits": [
        "High-tech maritime softshell fleece jacket with marine research team logo on chest",
        "Comfortable dark stretch cargo trousers with quick-access technical pockets",
        "Ergonomic deck sneakers with non-slip siped rubber soles for wet surfaces",
        "Lightweight wool beanie cap keeping head warm inside chilly submarine hull",
        "Digital dive-master wristwatch with integrated depth gauge and barometer"
      ],
      "props": [
        "Submersible manipulator arm dual-joystick controller console with haptic feedback",
        "High-resolution deep-sea 4K underwater camera monitor displaying deep ocean trenches",
        "Hydrophone acoustic receiver listening to deep-sea hydrothermal vent rumble",
        "Glass collection cylinder containing mysterious deep-sea bioluminescent siphonophores",
        "Detailed bathymetric 3D topographical map of the Mariana Trench abyss"
      ]
    },
    "Ruins Trapsmith": {
      "outfits": [
        "Reinforced dark leather vest equipped with dozens of slim probe and gauge slots",
        "Stout canvas exploration trousers with reinforced leather knee padding",
        "Supple leather mechanics gloves offering dexterity while disarming tripwires",
        "Lightweight low-profile climbing shoes with sticky rubber edge soles",
        "Durable leather tool belt slung with counterweights, chalk, and inspection mirrors"
      ],
      "props": [
        "Set of precision spring-steel trap-disarming shims, wedges, and wire clamps",
        "Extendable telescoping inspection mirror with integrated high-output micro-LED",
        "Bag of fine white powder for revealing invisible laser and optical tripwire beams",
        "Spring-loaded counterweight test probe for simulating pressure plate weights",
        "Heavy bronze crowbar for jamming ancient stone tooth-gears and pendulum blades"
      ]
    },
    "Tribal Liaison": {
      "outfits": [
        "Tailored khaki bush shirt adorned with traditional hand-woven indigenous beadwork",
        "Durable canvas expedition cargo pants tucked into soft leather ankle boots",
        "Hand-woven cotton shoulder sash representing local tribal diplomatic neutrality",
        "Wide-brimmed felt sun hat pinned with an eagle feather presented by clan elders",
        "Layered necklaces of hand-carved polished river stones and trade glass beads"
      ],
      "props": [
        "Ceremonial peace pipe carved from red pipestone with beaded wooden stem",
        "Leather-bound dictionary of remote indigenous dialects and sign-language glossaries",
        "Velvet pouch filled with traditional trade gifts including tea, tobacco, and brass wire",
        "Hand-carved wooden message stick inscribed with sacred safe-passage clan symbols",
        "Small tape recorder for documenting and preserving endangered tribal oral histories"
      ]
    },
    "Hot-Air Balloonist": {
      "outfits": [
        "Thermal shearling flight jacket with wide fleece collar and brass buckle throat latch",
        "Heavy canvas flight trousers with insulated fleece lining and windproof shell",
        "Leather aviator flight cap with sheepskin ear flaps and brass goggle clips",
        "Vintage aviator goggles with polarized tinted lenses for high-altitude sunlight",
        "High lace-up leather flying boots with warm sheepskin fleece insoles"
      ],
      "props": [
        "Brass propane burner control valve grip with spring-loaded blast lever",
        "Aneroid flight altimeter and rate-of-climb variometer in a fitted wood casing",
        "Detailed wind trajectory chart showing upper-level steering currents and jet streams",
        "Heavy-duty sandbag ballast release toggle line with quick-release bronze snap",
        "Brass signaling horn for warning other aircraft when drifting through clouds"
      ]
    },
    "Shipwreck Diver": {
      "outfits": [
        "Commercial black and yellow neoprene diving wetsuit with reinforced knee pads",
        "Vintage brass double-hose scuba regulator connected to twin steel air tanks",
        "Heavy rubber diving belt loaded with twenty pounds of molded lead dive weights",
        "Large rubber diving fins with stainless steel spring straps for fast kicking",
        "Wrist-mounted analog depth gauge and waterproof dive watch with rotating bezel"
      ],
      "props": [
        "Heavy bronze-handled diving knife in a brass leg scabbard with rubber straps",
        "Sealed underwater search lantern with a heavy cast-aluminum housing",
        "Pneumatic underwater lift bag with hand-operated air inflation valve",
        "Rusted iron hull-scraping chisel for removing thick barnacles from wreck nameplates",
        "Heavy mesh collection bag filled with encrusted historic silver coins and artifacts"
      ]
    },
    "Botanical Hunter": {
      "outfits": [
        "Breathable olive-green field smock with deep bellows pockets for plant specimens",
        "Durable quick-dry safari trousers with reinforced knee and seat panels",
        "Wide-brimmed canvas sun hat with protective insect netting draped around neck",
        "Stout leather hiking boots with Gore-Tex waterproof breathable membrane",
        "Leather collecting belt fitted with shears, trowel, and specimen box loops"
      ],
      "props": [
        "Traditional wooden plant press with corrugated ventilators and cardboard blotters",
        "Folding magnifying hand lens with 20x optical triplet glass for examining flowers",
        "Handheld botanical trowel forged from high-carbon steel with measurement gradations",
        "Hardbound leather field notebook filled with delicate watercolor botanical paintings",
        "Insulated seed collection tubes filled with rare orchid and medicinal plant seeds"
      ]
    },
    "Survival Instructor": {
      "outfits": [
        "Heavy-duty tactical flannel shirt with reinforced elbow patches and hidden pockets",
        "Rugged ripstop utility cargo pants treated with water-resistant beeswax coating",
        "Full-grain oiled leather bushcraft boots with Goodyear welt and Vibram lug soles",
        "Heavy buffalo-leather belt with forged steel buckle and multi-tool sheath",
        "Faded military boonie hat with paracord band and fishhook safety pin"
      ],
      "props": [
        "Full-tang high-carbon steel bushcraft knife with Scandinavian grind and birch handle",
        "Large Swedish ferrocerium firesteel rod capable of throwing 3,000-degree sparks",
        "Heavy single-walled stainless steel bush pot with bail handle for boiling water",
        "Compact 10x10 foot silnylon tarp with 100 feet of 550-pound paracord for shelters",
        "Emergency surgical trauma first-aid kit in a waterproof orange Cordura pouch"
      ]
    }
  },
  "Thriller": {
    "Hostage Negotiator": {
      "outfits": [
        "Dark navy tactical softshell jacket with subtle subdued department lettering",
        "Reinforced charcoal tactical polo shirt with moisture-wicking and mic-loop tab",
        "Flexible covert cargo trousers with low-profile pockets for notebooks and pens",
        "Concealed level-IIIA lightweight ballistic vest worn invisibly beneath jacket",
        "Black leather tactical response boots with cushioned shock-absorbing soles"
      ],
      "props": [
        "Acoustic communications headset connecting directly to the barricaded suspect phone line",
        "Ruggedized crisis management tablet displaying hostage family trees and floor plans",
        "Digital audio recording device capturing every word spoken during negotiations",
        "Laminated crisis psychological negotiation prompt cards and active-listening guides",
        "Thermos of hot black coffee and paper cups for building trust with suspects"
      ]
    },
    "Undercover FBI Agent": {
      "outfits": [
        "Distressed black leather motorcycle jacket with worn elbows and authentic street patina",
        "Faded vintage graphic t-shirt over a concealed slim Kydex IWB holster",
        "Worn dark denim jeans with just enough stretch for high-mobility sprint and tackle",
        "Casual canvas skate sneakers with custom hidden razor shiv in the tongue",
        "Dark baseball cap pulled low over brow with generic sports team logo"
      ],
      "props": [
        "Covert audio wire transmitter sewn into the lining of jacket collar",
        "Subcompact Glock 43X 9mm pistol loaded with federal hydrashok hollow-points",
        "Set of high-quality forged state driver licenses and counterfeit credit cards",
        "Encrypted burner smartphone with auto-wipe panic button sequence",
        "Pocket RFID keycard cloner for duplicating syndicate warehouse access fobs"
      ]
    },
    "Bomb Squad Tech": {
      "outfits": [
        "Heavy eighty-pound EOD-9 bomb disposal blast suit with Kevlar collar and groin shield",
        "Integrated ballistic helmet with motorized clear polycarbonate face shield and defogger",
        "Flame-retardant Nomex undergarment with active liquid-cooling circulation tubes",
        "High-dexterity Kevlar-reinforced bomb disposal gloves with textured fingertips",
        "Heavy blast-resistant steel-shank safety boots designed to withstand shockwaves"
      ],
      "props": [
        "Fiber-optic articulating snake camera with high-resolution LCD display monitor",
        "Non-magnetic beryllium-copper tool kit with insulated wire strippers and cutters",
        "Portable digital X-ray scanner panel for imaging sealed suspicious packages",
        "Remote-controlled tracked bomb disposal robot with pan-tilt camera and claw arm",
        "High-pressure water-jet disruption cannon for neutralizing improvised explosive devices"
      ]
    },
    "Cyber Crime Analyst": {
      "outfits": [
        "Comfortable dark charcoal hoodie with high collar and thumbhole cuffs",
        "Fitted black technical trousers with dedicated pockets for hardware tokens and drives",
        "Anti-blue-light protective glasses with lightweight matte titanium frames",
        "Ergonomic memory-foam running sneakers designed for sixteen-hour workstation shifts",
        "Lightweight breathable zip-up fleece vest with internal phone charger cable routing"
      ],
      "props": [
        "Military-grade encrypted laptop with hardware kill-switch and privacy screen filter",
        "Hardware write-blocker forensic bridge for safely imaging seized suspect hard drives",
        "Faraday signal-blocking forensic evidence bags for seized smartphones and tablets",
        "Hardware security YubiKey authentication token on a coiled wrist lanyard",
        "Handheld Wi-Fi packet sniffer and Bluetooth signal direction-finder scanner"
      ]
    },
    "Profiler Detective": {
      "outfits": [
        "Tailored dark wool blazer with subtle elbow patches over an ironed Oxford dress shirt",
        "Crisp charcoal trousers with tailored fit over polished leather blucher shoes",
        "Dark leather trench coat with water-resistant coating and deep interior file pockets",
        "Classic leather watch with sweeping second hand for timing interview pauses",
        "Silk necktie in muted burgundy tied in a neat half-Windsor knot"
      ],
      "props": [
        "Hardbound case analysis ledger filled with behavioral matrix charts and serial killer timelines",
        "High-resolution crime scene photographic dossier in a thick manila folder",
        "Audio voice-stress analyzer software running on a portable tablet computer",
        "Official FBI Behavioral Analysis Unit (BAU) gold badge in a flip-open leather wallet",
        "Fine rollerball pen with permanent black waterproof ink for marking victim dossiers"
      ]
    },
    "Rogue Intelligence Officer": {
      "outfits": [
        "Chameleon-weave dark technical windbreaker with water-sealed storm zippers",
        "High-performance black merino wool crew-neck sweater with reinforced shoulder yokes",
        "Water-resistant dark cargo trousers with concealed passport pockets inside waistband",
        "Low-profile tactical urban sneakers with silent non-slip rubber outsoles",
        "Matte black polarized sunglasses with anti-reflective coating on both sides"
      ],
      "props": [
        "Custom suppressed SIG Sauer P365 pistol with tritium night sights in appendix holster",
        "Solid-state encrypted hard drive containing leaked classified black-budget files",
        "Set of five authentic international diplomatic passports under different aliases",
        "Laser microphone listening device capable of reading window pane sound vibrations from 500 yards",
        "High-frequency miniature EMP jammer capable of disabling nearby security cameras"
      ]
    },
    "Kidnapped VIP": {
      "outfits": [
        "Disheveled bespoke Italian silk suit stained with grime, sweat, and engine oil",
        "Ripped white French-cuff dress shirt with missing mother-of-pearl buttons",
        "Scuffed custom handmade leather dress oxfords missing their fine silk laces",
        "Tailored dress trousers with torn knees and dust marks from forced transport",
        "Loose-fitting silk tie hanging crookedly around an unbuttoned collar"
      ],
      "props": [
        "Cracked Patek Philippe luxury gold wristwatch with shattered sapphire crystal",
        "Torn blindfold cloth stained with tears and road dust",
        "Rope burns and heavy zip-tie bruises visible around both wrists",
        "Concealed emergency micro-transponder pill secretly swallowed before abduction",
        "Handwritten ransom demand note dictated at gunpoint on crumpled hotel stationery"
      ]
    },
    "International Fixer": {
      "outfits": [
        "Bespoke three-piece midnight navy wool suit tailored on Savile Row",
        "High-thread-count Egyptian cotton shirt with custom monogrammed gold cufflinks",
        "Heavy cashmere overcoat draped across shoulders with effortless sophistication",
        "Silk grenadine necktie pinned with a discreet platinum stickpin",
        "Custom handmade calfskin wholecut dress shoes shined to a mirror reflection"
      ],
      "props": [
        "Dual encrypted satellite smartphones with dedicated secure lines to foreign embassies",
        "Solid carbon-fiber briefcase holding bearer bonds, offshore ledger keys, and cash",
        "Diplomatic passport pouch granting unrestricted international red-carpet transit",
        "Gold Montblanc Meisterstück fountain pen used for signing high-stakes settlements",
        "Encrypted hardware vault key containing kompromat files on global power brokers"
      ]
    },
    "Black Ops Operative": {
      "outfits": [
        "Matte black Crye Precision G4 combat shirt with silent zip pockets and elbow pads",
        "Low-visibility black tactical plate carrier with high-speed magazine retention pouches",
        "Articulated combat trousers with integrated hard-shell knee caps and ankle cinches",
        "Matte black high-cut ballistic helmet with night vision shroud and IR beacon",
        "Gore-Tex waterproof combat assault boots with aggressive multi-directional tread"
      ],
      "props": [
        "Suppressed MK18 MOD 1 short-barreled carbine with holographic sight and laser module",
        "GPNVG-18 quad-tube panoramic night vision goggles with extended battery pack",
        "Tanto-blade combat knife in a matte black Kydex sheath mounted on chest rig",
        "CTS 9-bang flashbang distraction grenade clipped to tactical vest MOLLE straps",
        "Encrypted tactical radio with bone-conduction throat microphone headset"
      ]
    },
    "Witness in Hiding": {
      "outfits": [
        "Oversized nondescript gray fleece zip jacket with deep hood pulled low over face",
        "Washed faded denim jeans with no distinctive markings or tear patterns",
        "Plain neutral cotton t-shirt worn over a nervous rapid heartbeat",
        "Scuffed comfortable running shoes ready for an instant sprint at any noise",
        "Knitted wool beanie cap obscuring natural hair color and hairline"
      ],
      "props": [
        "US Marshals Service emergency panic button transponder on a concealed keychain",
        "Envelope of emergency cash in small twenty-dollar bills for immediate flight",
        "Folded newspaper clipping of the crime trial where testimony is scheduled",
        "Prepaid disposable flip burner phone with only one emergency contact programmed",
        "Disguise kit containing hair dye, colored contact lenses, and fake glasses"
      ]
    },
    "Crisis Manager": {
      "outfits": [
        "Tailored charcoal power blazer with structured shoulders over a crisp white blouse",
        "Sharp tailored cigarette trousers with clean vertical pleats and ankle crops",
        "High-end leather tote bag large enough for emergency legal binders and tablets",
        "Pointed-toe black leather designer pumps with comfortable walking height",
        "Minimalist platinum watch with sleek minimalist dial for precise media deadlines"
      ],
      "props": [
        "High-speed tablet computer running real-time media sentiment tracking algorithms",
        "Dual smartphones constantly buzzing with incoming calls from news editors and PR teams",
        "Color-coded crisis response strategy binder detailing 24-hour containment steps",
        "Audio voice recorder for logging all on-the-record press statements",
        "Emergency press conference podium briefing notes on index cards"
      ]
    },
    "Surveillance Specialist": {
      "outfits": [
        "Nondescript utility windbreaker in faded navy with plain contractor styling",
        "Dark khaki cargo trousers with deep pockets for spare lens caps and batteries",
        "Dark thermal long-sleeve shirt with rolled sleeves and comfortable stretch",
        "Black baseball cap with no logo worn low over eyes during long stakeouts",
        "Quiet cushioned walking sneakers allowing silent movement in apartment hallways"
      ],
      "props": [
        "Professional DSLR camera with 600mm super-telephoto lens and image stabilizer",
        "Laser audio surveillance system capable of listening through glass windows",
        "Directional parabolic microphone dish with ultra-sensitive acoustic pickup",
        "GPS magnetic vehicle tracker pods in a padded pelican transport case",
        "Thermal infrared monocular scanner for detecting occupants through light walls"
      ]
    },
    "Corrupt Senator": {
      "outfits": [
        "Hand-tailored navy wool suit with American flag enamel lapel pin on left lapel",
        "French-cuff blue broadcloth dress shirt with gold Senate seal cufflinks",
        "Silk presidential red power tie with subtle micro-geometric woven square pattern",
        "Tailored wool overcoat in deep camel with velvet top collar and horn buttons",
        "Hand-burnished cordovan leather dress oxfords shined to an immaculate gloss"
      ],
      "props": [
        "Heavy gold Senate signet ring engraved with the official seal of the United States",
        "Leather briefing folder containing classified defense procurement committee files",
        "Encrypted Swiss bank account token with rotating six-digit authorization codes",
        "Solid 18k gold Parker fountain pen used for signing federal appropriation bills",
        "Fine crystal highball glass sweating with twenty-five-year-old single malt scotch"
      ]
    },
    "Bioterrorism Expert": {
      "outfits": [
        "Pressurized level-A biohazard hazardous materials suit with self-contained breathing apparatus",
        "Chemical-resistant heavy butyl rubber gloves sealed to suit with airtight locking rings",
        "Full-face panoramic respirator with HEPA particulate and viral filter canisters",
        "High-visibility bright orange decontamination coveralls with biohazard logos",
        "Heavy molded Hazmat rubber overboots with chemical-resistant steel shanks"
      ],
      "props": [
        "Handheld biological pathogen field detection scanner with microfluidic PCR cartridge",
        "Hermetically sealed stainless steel specimen containment vessel with pressure lock",
        "Motorized decontamination spray wand loaded with active antiviral disinfectant",
        "Digital environmental aerosol sampler with high-volume airflow collection intake",
        "Emergency autoinjector kit containing broad-spectrum nerve agent and biological antidotes"
      ]
    },
    "Interpol Detective": {
      "outfits": [
        "Tailored European charcoal wool suit with sharp silhouette and modern cut",
        "High-collar tailored white shirt with mother-of-pearl buttons and slim black tie",
        "Dark gabardine trench coat with storm flaps and water-repellent finish",
        "Leather holster rig holding a service pistol snugly under the left armpit",
        "Polished black leather Italian dress shoes with durable Goodyear-welted soles"
      ],
      "props": [
        "Official Interpol Red Notice fugitive warrant folder with stamped biometric seals",
        "Glock 19 Gen5 9mm service pistol with three high-capacity fifteen-round magazines",
        "Leather credential wallet displaying international police badge and ID card",
        "Encrypted smartphone connecting directly to the Interpol Lyon database mainframe",
        "Handheld passport fraud detection device with ultraviolet and infrared light modes"
      ]
    },
    "Counter-Terrorist Specialist": {
      "outfits": [
        "Wolf-gray low-profile tactical assault uniform with flame-retardant Nomex panels",
        "Lightweight tactical armor carrier with integrated Level-IV ceramic plates",
        "Reinforced tactical cargo trousers with stretch crotch gussets and padded knee slots",
        "Ops-Core FAST ballistic high-cut helmet with integrated peltor comms headset",
        "High-traction Gore-Tex combat assault boots with reinforced toe protection"
      ],
      "props": [
        "Suppressed SIG Sauer MCX Virtus carbine with red-dot sight and tactical illuminator",
        "High-output tactical entry strobe light with 1500-lumen disorienting flash frequency",
        "Pneumatic rapid door-breaching shotgun on a single-point tactical retention sling",
        "CTS 9-bang distraction flashbang grenades mounted across chest plate carrier",
        "Ruggedized tactical command tablet displaying real-time 3D building schematics"
      ]
    },
    "Deep-Cover Mole": {
      "outfits": [
        "Meticulously chosen corporate casual outfit perfectly matching syndicate office dress codes",
        "Wrinkle-free blue button-down shirt with hidden sewn-in microfiber camera lens in button",
        "Tailored navy slacks with concealed USB data drive pocket in inner waistband",
        "Classic leather strap wristwatch with hidden audio recording microphone and chip",
        "Polished dark brown leather loafers with hollowed-out heel for microfilm escape"
      ],
      "props": [
        "Micro-SD card adapter disguised as a standard ballpoint pen ink refill tube",
        "Biometric fingerprint cloner glove pad for bypassing executive office scanners",
        "Encrypted dead-drop transponder for signaling handler during weekly briefings",
        "Cyanide tooth capsule mounted on a dental crown for emergency capture scenarios",
        "Laser audio transmitter hidden inside a standard coffee mug base"
      ]
    },
    "Forensic Accountant": {
      "outfits": [
        "Conservative two-piece charcoal gray wool suit with understated traditional cut",
        "Crisp light blue Oxford button-down shirt with gold collar bar and muted silk tie",
        "Classic tortoiseshell reading glasses with anti-glare lenses for analyzing spreadsheets",
        "Pressed wool trousers with neat cuffs over polished black leather wingtip shoes",
        "Stout leather legal briefcase with double brass combination locks"
      ],
      "props": [
        "High-speed forensic audit laptop running specialized shell-company tracking software",
        "Massive ledger binder filled with complex wire transfer flowcharts and offshore shell networks",
        "High-magnification jeweler loupe for inspecting altered checks and forged signatures",
        "Certified public accountant gold seal stamp and forensic legal certification papers",
        "Pocket electronic financial calculator with sixteen-digit dual-line LCD display"
      ]
    },
    "High-Risk Escort": {
      "outfits": [
        "Tailored dark charcoal tactical suit made of bullet-resistant Kevlar-aramid cloth",
        "High-collar storm coat with water-repellent coating and hidden weapon channels",
        "Concealed level-IIIA ballistic vest molded tightly to chest under dress shirt",
        "Dark polarized sunglasses with wide peripheral coverage and scratch resistance",
        "High-gloss black leather executive response boots with composite safety toes"
      ],
      "props": [
        "Deployable Kevlar ballistic briefcase that snaps open into a three-foot body shield",
        "Subcompact Glock 43X 9mm pistol in a custom molded Kydex shoulder holster",
        "Clear acoustic coiled surveillance earpiece with collar-mounted push-to-talk button",
        "Heavy tactical aluminum flashlight with 50,000-volt stun contact bezel",
        "Laminated VIP motorcade security clearance pass on a breakaway neck lanyard"
      ]
    },
    "Parole Officer": {
      "outfits": [
        "Navy blue department windbreaker with bold gold \"STATE PAROLE\" lettering across back",
        "Comfortable dark polo shirt with embroidered state department badge on chest",
        "Heavy-duty tactical cargo trousers with reinforced belt loops for duty gear",
        "Stout black leather duty belt loaded with handcuff case, pepper spray, and holster",
        "Durable black leather patrol boots with reinforced scuff-resistant toe caps"
      ],
      "props": [
        "Glock 22 .40 caliber service pistol in a Level-3 retention duty holster",
        "Pair of nickel-plated peerless chain handcuffs with heavy-duty universal key",
        "Instant drug-screening urine test cup kit with temperature verification strip",
        "Leather-bound parolee case management binder with curfew checklists and violation warrants",
        "Electronic ankle-monitor calibration and tracking receiver with LCD map screen"
      ]
    }
  },
  "Historical": {
    "Roman Centurion": {
      "outfits": [
        "Lorica segmentata iron plate body armor over a dyed red woolen legionary tunic",
        "Galea iron helmet adorned with a transverse transverse red horsehair crest (crista transversa)",
        "Embossed brass pteruges leather skirt strips protecting upper thighs and shoulders",
        "Heavy leather military sandals (caligae) studded with thick iron hobnails",
        "Heavy red woolen military cloak (sagum) pinned with a bronze fibula brooch"
      ],
      "props": [
        "Gladius hispaniensis double-edged short sword in a brass-fitted scabbard on the left hip",
        "Pugio sidearm dagger in an engraved iron scabbard on the right hip",
        "Curved rectangular plywood scutum shield painted with golden Jupiter thunderbolts",
        "Centurion vine staff of authority (vitis) carved from seasoned grapevine wood",
        "Set of bronze phalerae military award medallions worn over chest armor straps"
      ]
    },
    "Spartan Hoplite": {
      "outfits": [
        "Hammered bronze muscled cuirass (thorakes) shaped to the anatomy of the torso",
        "Corinthian bronze helmet with high horsehair crest covering entire face with eye slits",
        "Short crimson woolen tunic (chiton) worn beneath the bronze armor",
        "Hammered bronze greaves (knemides) molded to the shins and held by leg tension",
        "Heavy crimson Spartan war cloak (phoinikis) draped over the left shoulder"
      ],
      "props": [
        "Eight-foot ash-wood dory thrusting spear with a leaf-shaped iron spearhead and bronze butt-spike",
        "Three-foot circular wooden hoplon shield overlaid with bronze and painted with the Greek Lambda",
        "Curved iron xiphos short sword in a wood-and-leather shoulder scabbard",
        "Woven straw water flask with leather strap for long campaign marches",
        "Bronze sacrificial libation bowl (phiale) used for pre-battle offerings to Ares"
      ]
    },
    "Gladiator Champion": {
      "outfits": [
        "Heavy bronze Thraex helmet adorned with a fierce griffin crest and slotted eye grill",
        "Single segmented metal arm guard (manica) protecting the weapon arm from wrist to shoulder",
        "Thick quilted linen loincloth (subligaculum) bound with a wide studded bronze belt (balteus)",
        "Two tall bronze greaves protecting both shins over thick woolen padding",
        "Bare muscular torso glistening with olive oil and scarred by arena combat"
      ],
      "props": [
        "Curved iron sica sword designed to strike behind opponent shields",
        "Small rectangular wooden parma shield bound with heavy bronze rim edging",
        "Heavy trident with three barbed forged-steel tines for catching gladiators in nets",
        "Weighted hemp retiary net with lead weights woven into the outer perimeter",
        "Wooden training gladius (rudis) symbolizing the hard-won gift of Roman freedom"
      ]
    },
    "Egyptian Pharaoh": {
      "outfits": [
        "Royal pleated shendyt kilt woven from translucent white linen and cloth-of-gold",
        "Opulent gold and lapis lazuli wesekh broad collar covering the chest and collarbones",
        "Nemes striped blue-and-gold royal headcloth topped with the rearing Uraeus cobra crest",
        "Ceremonial braided false beard of pure lapis lazuli strapped under the chin with gold wire",
        "Pure gold sandals with soles embossed with the faces of traditional conquered enemies"
      ],
      "props": [
        "Golden Heka crook and Nekhakha flail held crossed over the royal chest",
        "Khepresh blue war crown made of molded leather studded with golden discs",
        "Solid gold ceremonial khopesh sickle-sword engraved with sacred hieroglyphs of Ra",
        "Carved alabaster unguent jar filled with rare kyphi incense and fragrant myrrh",
        "Papyrus royal decree scroll stamped with the pharaoh cartouche royal seal"
      ]
    },
    "Cleopatra Sovereign": {
      "outfits": [
        "Cascading pleated Egyptian kalasiris dress of sheer royal white linen embroidered with gold thread",
        "Heavy vulture headdress of solid gold with wings framing the face and holding the solar disc",
        "Multi-strand collar necklace of emeralds, carnelian, and turquoise beads",
        "Gilded leather sandals tied with purple silk cords wrapped around ankles",
        "Royal purple silk mantle draped across shoulders and trailing three feet behind"
      ],
      "props": [
        "Solid gold signet ring engraved with the royal cartouche of the Ptolemaic dynasty",
        "Small carved ivory cosmetics box filled with natural black galena kohl for eye makeup",
        "Silver mirror with a carved lotus-flower handle of cast bronze",
        "Ceremonial golden sistrum rattle used in sacred temple ceremonies for the goddess Isis",
        "Small terracotta jar containing the venom of an Egyptian sacred asp"
      ]
    },
    "Medieval Crusader Knight": {
      "outfits": [
        "Interlocking riveted steel chainmail hauberk covering body from head to knees",
        "White linen surcoat worn over armor emblazoned with a bold red crusader cross",
        "Steel great-helm with narrow horizontal vision slits and breathing ventilation holes",
        "Padded linen gambeson worn beneath mail to cushion heavy concussive strikes",
        "Heavy leather sword belt with forged steel buckle and pendant cross strap"
      ],
      "props": [
        "Two-handed cruciform knightly broadsword with a fuller engraved with religious prayers",
        "Wood-and-leather kite shield painted with the red crusader cross of St. George",
        "Pouch of holy soil gathered from the sacred pilgrimage sites of Jerusalem",
        "Solid silver reliquary pendant containing a splinter of the True Cross",
        "Leather-bound Latin prayer missal with illuminated gold-leaf capital letters"
      ]
    },
    "Renaissance Polymath": {
      "outfits": [
        "High-collared Italian velvet doublet in deep forest green with slashed silk sleeves",
        "Matching velvet beret adorned with a gold buckle and a white swan feather",
        "Pleated fine linen chemise with delicate lace trim at collar and cuffs",
        "Tailored wool hose tucked into soft leather square-toed turnshoes",
        "Heavy wool traveling mantle lined with soft squirrel fur"
      ],
      "props": [
        "Leather-bound notebook filled with backwards mirror-script anatomy and flying machine sketches",
        "Solid brass drafting dividers and proportional compass in a fitted leather sleeve",
        "Handheld glass magnifying lens in an engraved silver frame",
        "Set of fine horsehair paintbrushes and small jars of natural earth pigments in linseed oil",
        "Miniature working wooden gear model of an aerial screw helicopter mechanism"
      ]
    },
    "Tudor King": {
      "outfits": [
        "Opulent ermine-lined velvet gown with broad padded shoulders and gold bullion embroidery",
        "Cloth-of-gold doublet studded with rubies, diamonds, and natural baroque pearls",
        "Flat velvet Tudor cap cocked to one side and pinned with an enormous jewel brooch",
        "Padded white silk hose tied with jeweled garter bands at the knees",
        "Square-toed velvet duckbill shoes adorned with diamond rosettes"
      ],
      "props": [
        "Heavy gold Great Collar of the Order of the Garter with St. George pendant",
        "Solid gold sovereign orb topped with an emerald-and-diamond cross",
        "Jewel-encrusted royal scepter of state topped with the Tudor rose emblem",
        "Royal Great Seal stamp carved from solid brass used for signing royal executions",
        "Fine leather-bound manuscript of courtly love songs composed by the royal hand"
      ]
    },
    "French Musketeer": {
      "outfits": [
        "Tabard of royal blue velvet emblazoned with the silver fleur-de-lis and silver cross",
        "Wide-brimmed felt hat swept up on one side with a cascading white ostrich plume",
        "Fine white linen poet shirt with ruffled lace collar and billowy sleeves",
        "Soft buckskin doublet worn beneath the tabard with brass hook-and-eye closures",
        "High soft leather riding boots with wide turned-down cuffs and silver spurs"
      ],
      "props": [
        "Slender steel rapier with an intricate swept-hilt basket and mother-of-pearl pommel",
        "Heavy matchlock musket with carved walnut stock and serpentine lock mechanism",
        "Leather bandolier across chest holding twelve wooden powder charges (\"Twelve Apostles\")",
        "Small horn flask of fine priming gunpowder with a brass spring-loaded measuring spout",
        "Engraved silver pocket watch given as a personal token of royal favor by the Queen"
      ]
    },
    "Napoleonic General": {
      "outfits": [
        "Double-breasted dark blue wool uniform coatee with gold oak-leaf bullion embroidery on collar",
        "High-collared red velvet facings with gold lace trim and heavy gold epaulets on shoulders",
        "Iconic black felt bicorne hat worn sideways (en bataille) with French tricolor cockade",
        "White buckskin riding breeches worn skin-tight over high polished cavalry boots",
        "Heavy crimson silk command sash tied around the waist with gold tassels"
      ],
      "props": [
        "Curved Mameluke cavalry saber with an ivory hilt in a gilded brass scabbard",
        "High-powered brass three-draw field telescope in a fitted leather shoulder case",
        "Detailed topographic battle map of the European campaign with handwritten pencil notes",
        "Gold pocket watch with repeating chime for timing coordinated artillery bombardments",
        "Pair of silver-mounted flintlock dueling pistols in a velvet-lined mahogany case"
      ]
    },
    "Ottoman Janissary": {
      "outfits": [
        "Iconic tall white felt headdress (bork) with a long flap cascading down the back to the waist",
        "Deep crimson silk caftan robe with gold frogging closures worn over loose linen trousers",
        "Wide leather belt (kuşak) crammed with daggers, powder horns, and priming flasks",
        "Heavy wool vest embroidered with gold thread and the crest of the Janissary orta regiment",
        "Soft yellow leather boots with upturned toes and quiet thin soles"
      ],
      "props": [
        "Curved Ottoman yatagan sword with an eared bone hilt and gold-inlaid Quranic verses on blade",
        "Long-barreled Ottoman miquelet flintlock musket with brass wire inlays in the walnut stock",
        "Silver-mounted powder horn carved from the polished horn of an Anatolian water buffalo",
        "Small brass coffee grinder and copper cezve pot for brewing Turkish coffee in camp",
        "Regimental copper soup cauldron spoon (kaşık) worn proudly stuck in the front of the bork hat"
      ]
    },
    "Victorian Gentleman": {
      "outfits": [
        "Bespoke three-piece black wool morning coat tailored to perfection with satin lapels",
        "High-collared starched white wing-collar shirt with a silk ascot tie and pearl stickpin",
        "Immaculate silk top hat brushed to a deep reflective shine and stored in a leather box",
        "Tailored striped gray wool trousers with sharp creases over polished black dress oxfords",
        "Double-breasted dove-gray waistcoat with mother-of-pearl buttons and pocket watch chain"
      ],
      "props": [
        "Solid gold mechanical pocket watch on a heavy gold Albert chain across the waistcoat",
        "Polished malacca wood walking cane with a solid 24k gold handle shaped like a lion",
        "Pair of soft kidskin dress gloves in pale yellow carried loosely in the left hand",
        "Fine silver cigarette case engraved with family crest containing Turkish tobacco cigarettes",
        "Handmade silk umbrella with carved ebony handle and gold presentation collar band"
      ]
    },
    "1920s Flapper Dancer": {
      "outfits": [
        "Sleeveless dropped-waist shift dress made of black chiffon covered in shimmering glass bugle beads",
        "Layered tiered silk fringe around the hemline that sways and spins during the Charleston dance",
        "Sparkling rhinestone headband worn low across the forehead adorned with an ostrich feather",
        "Sheer flesh-toned silk stockings rolled down just above the knee with decorative garter bands",
        "Low-heeled T-strap leather dancing shoes with rhinestone buckles on the strap"
      ],
      "props": [
        "Long black lacquered cigarette holder with a gold tip holding a lit cigarette",
        "Ornate silver and enamel compact with mirror, powder puff, and cherry-red lipstick pot",
        "Long string of knotted faux pearls swinging dramatically down to the waistline",
        "Delicate beaded evening purse containing a ticket stub to an illegal speakeasy",
        "Stemmed champagne coupe glass bubbling with bootlegged French vintage champagne"
      ]
    },
    "Ancient Greek Philosopher": {
      "outfits": [
        "Simple unbleached natural wool himation mantle draped gracefully over the left shoulder",
        "Lightweight linen chiton tunic worn beneath the mantle and reaching to the knees",
        "Simple woven leather sandals with thong straps bound around the ankles",
        "Long untrimmed gray beard and hair symbolizing devotion to wisdom over vanity",
        "Plain wooden walking staff worn smooth by decades of strolling the Athenian agora"
      ],
      "props": [
        "Papyrus scroll inscribed with philosophical dialogues on ethics, justice, and the soul",
        "Bronze stylus and a wax-coated wooden diptych tablet for recording fleeting thoughts",
        "Simple clay oil lamp for studying texts deep into the midnight hours",
        "Terracotta drinking cup (kylix) for diluted wine during intellectual symposia discussions",
        "Carved bone compass and straightedge used for geometric proofs in the sand"
      ]
    },
    "Mayan High Priest": {
      "outfits": [
        "Towering headdress fashioned from iridescent green quetzal feathers and carved jade plaques",
        "Heavy jaguar-pelt ceremonial cape with the taxidermy head resting on the chest",
        "Intricate jade pectoral necklace with carved serpent and rain god relief medallions",
        "Cotton loincloth (ex) embroidered with sacred geometric glyphs and dyed with cochineal red",
        "High deer-hide sandals with protective heel guards adorned with jade beads"
      ],
      "props": [
        "Curved sacrificial obsidian knife with a razor-sharp volcanic glass cutting edge",
        "Ceremonial pottery incensario burner emitting fragrant clouds of burning copal resin",
        "Bark-paper codex folding book painted with astronomical calendar charts and eclipses",
        "Polished black obsidian scrying mirror used for divining the will of the sun god Kinich Ahau",
        "Conch-shell war horn carved with relief glyphs used for summoning the city to eclipse rituals"
      ]
    },
    "Byzantine Emperor": {
      "outfits": [
        "Imperial purple silk stola robe woven with pure gold thread and bordered with seed pearls",
        "Elaborate loros ceremonial scarf heavily encrusted with sapphires, rubies, and gold plaques",
        "Imperial crown (stemma) adorned with pendilia pearl strands hanging down past the ears",
        "Red silk boots embroidered with golden double-headed eagles on the insteps",
        "Heavy gold collar pectoral depicting Christ Pantocrator in vibrant cloisonné enamel"
      ],
      "props": [
        "Gold imperial scepter topped with a jeweled cross and pearls representing divine rule",
        "Solid gold sovereign globus cruciger orb held in the left hand during court audiences",
        "Byzantine imperial chrysobull document sealed with a heavy solid gold bulla seal",
        "Ceremonial sword in a gold scabbard inlaid with cloisonné enamel saints and crosses",
        "Gold chalice of sweet sacramental wine flavored with cinnamon and mastic resin"
      ]
    },
    "Chinese Han Dynasty Officer": {
      "outfits": [
        "Layered dark silk robe (shenyi) crossing right over left with gold cloud patterns along hems",
        "Lacquered leather and iron scale lamellar armor vest bound with red silk cord lacing",
        "Tall official Guan headdress made of stiff black horsehair indicating military rank",
        "Wide embroidered silk sash tied with an intricate knot and holding a jade belt hook",
        "Square-toed black silk boots with thick white wooden soles"
      ],
      "props": [
        "Double-edged Han Dynasty straight sword (jian) with an engraved bronze guard and jade pommel",
        "Heavy composite recurve horn bow stored in an embroidered silk bow case",
        "Bamboo slip scroll linked with hemp cords containing Sun Tzu Art of War military strategies",
        "Carved mutton-fat nephrite jade tiger tally used for mobilizing imperial garrison troops",
        "Bronze crossbow mechanism with precision investment-cast trigger and sighting notch"
      ]
    },
    "Highland Scottish Chieftain": {
      "outfits": [
        "Nine-yard wool great kilt (feileadh mòr) woven in ancestral clan tartan and pinned at shoulder",
        "Fine linen léine shirt with billowy sleeves and open collar laced with leather thong",
        "Heavy silver annular shoulder brooch set with a massive faceted Cairngorm smoky quartz",
        "Supple deerskin sporran pouch with silver cantle and three horsehair tassels",
        "High-laced ghillie brogues made of untreated cowhide with drainage holes in the soles"
      ],
      "props": [
        "Six-foot two-handed highland claymore sword with distinctive quatrefoil crossguard ends",
        "Highland broadsword with a polished steel basket hilt lined with red wool felt",
        "Carved wooden targe round shield studded with brass nails and fitted with a center steel spike",
        "Traditional Scottish dirk dagger with bog-oak handle carved with Celtic knotwork",
        "Highland great bagpipes with tartan bag cover and carved blackwood drones"
      ]
    },
    "Prussian Hussar": {
      "outfits": [
        "Fitted black wool attila jacket adorned with five rows of heavy silver braided cord frogging",
        "Pelisse short jacket trimmed with black wolf fur slung dashingly over the left shoulder",
        "Tall black beaver felt shako headdress adorned with a silver Totenkopf skull-and-crossbones badge",
        "Tight-fitting black riding breeches with silver braided Hungarian knot piping on the thighs",
        "High polished black leather riding boots with steel cavalry spurs on the stacked heels"
      ],
      "props": [
        "Curved steel light cavalry saber in a polished steel scabbard with double suspension rings",
        "Short cavalry carbine rifle strapped in a quick-draw leather shoulder sling",
        "Embossed leather sabretache document pouch hanging from the sword belt with royal cipher",
        "Silver-mounted cavalry pistol in a pommel holster on the horse saddle",
        "Engraved silver pocket hip flask filled with high-proof cherry schnapps"
      ]
    },
    "Aztec Eagle Warrior": {
      "outfits": [
        "Body-suit armor (tlahuiztli) fashioned from eagle feathers and padded quilted brine-cured cotton",
        "Magnificent wooden eagle helmet with wide open beak forming the face opening",
        "Feathered war skirt (cuauhpilolli) with hanging golden bell trinkets",
        "Deerskin warrior sandals with high protective heel guards and colored leather straps",
        "Layered necklaces of polished jade beads, turquoise mosaic tiles, and jaguar teeth"
      ],
      "props": [
        "Macuahuitl wooden war club edged with rows of razor-sharp volcanic obsidian prismatic blades",
        "Round wooden chimalli shield decorated with magnificent quetzal feather mosaics",
        "Atlatl spearthrower carved with serpent heads for launching heavy dart javelins",
        "Carved bone death whistle that produces a terrifying human screaming sound when blown",
        "Pouch of roasted amaranth cakes mixed with honey for endurance during campaign marches"
      ]
    }
  },
  "Superhero": {
    "Armored High-Tech Vigilante": {
      "outfits": [
        "Custom-molded titanium-gold alloy powered exoskeleton suit with internal cooling circulation",
        "Micro-repulsor combat helmet with holographic heads-up tactical targeting display",
        "Articulated flight thrusters integrated into the backplate and boots for supersonic flight",
        "Electromagnetic shock-absorbing undersuit woven from high-tensile carbon nanotubes",
        "Retractable shoulder-mounted micro-missile launcher pods with auto-targeting sensors"
      ],
      "props": [
        "Chest-mounted miniature arc reactor core glowing with brilliant blue-white energy",
        "Repulsor energy beam emitters integrated into the palms of both armored gauntlets",
        "High-speed AI assistant communication earpiece providing real-time combat analytics",
        "Deployable energy-shield hard-light projector mounted on the left forearm",
        "Nano-assembly canister capable of repairing structural armor breaches mid-combat"
      ]
    },
    "Alien Super-Hero (Man of Steel)": {
      "outfits": [
        "Skin-tight solar-absorption bodysuit woven from extraterrestrial chain-mail fibers",
        "Flowing crimson ceremonial cape fastened to the collarbone with golden crest fasteners",
        "Bold iconic family crest emblazoned across the chest in vivid crimson and gold",
        "Form-fitting blue muscle suit with no seams, impervious to bullets, fire, and blades",
        "High crimson boots crafted from flexible alien alloy that resists extreme friction"
      ],
      "props": [
        "Extraterrestrial crystalline memory key that activates the Arctic Fortress of Solitude",
        "Lead-lined containment cylinder for safely handling radioactive Kryptonite fragments",
        "Solar energy storage cells in the body radiating invisible bio-electric aura",
        "Crystal hologram projector displaying the recorded memories of birth parents",
        "Interstellar navigation beacon linking to distant star systems across the galaxy"
      ]
    },
    "Web-Slinging Wall Crawler": {
      "outfits": [
        "Classic two-tone red and blue elastane suit with web-pattern stitching and chest spider emblem",
        "Full-face fabric mask with expressive two-way white mesh eye lenses and wide peripheral vision",
        "Concealed wrist-mounted web-shooter units with pressure-activated palm trigger studs",
        "Flexible high-grip climbing slippers integrated directly into the suit feet",
        "Reinforced Kevlar inner lining at high-friction zones around elbows and knees"
      ],
      "props": [
        "Twin pneumatic wrist web-shooters loaded with high-tensile synthetic fluid cartridges",
        "Belt of spare fluid cartridges and magnetic spider-signal projector buckle",
        "Spider-Sense neural bio-feedback tingling sensation warning of incoming danger",
        "Miniature magnetic spider-tracer tracking bugs for tagging fleeing villain getaway cars",
        "Waterproof camera clamped to building wall with a web-line for taking action photos"
      ]
    },
    "Amazonian Warrior Princess": {
      "outfits": [
        "Hand-forged golden eagle breastplate with red enamel inlays and leather backing",
        "Pleated blue leather battle skirt with gold star studs and protective pteruges strips",
        "Indestructible silver-alloy Bracelets of Submission worn on both forearms",
        "Gleaming golden tiara with an eight-pointed red star worn across the forehead",
        "High crimson leather warrior boots with gold knee greaves and reinforced toe caps"
      ],
      "props": [
        "Lasso of Truth forged by Hephaestus glowing with unbreakable golden divine light",
        "Razor-sharp magical Amazonian broadsword capable of cutting atomic bonds",
        "Mirror-polished round shield capable of deflecting high-caliber artillery and energy blasts",
        "Golden eagle-wing glider cape for soaring across battlefields and mountains",
        "Ceremonial Amazonian battle horn carved from the horn of a mythical Minotaur"
      ]
    },
    "Lightning Speedster": {
      "outfits": [
        "Aerodynamic friction-resistant crimson compression suit with gold lightning bolt piping",
        "Form-fitting cowl hood with golden lightning ear-wings acting as sonic receivers",
        "Thermal-dissipating speed boots with gold lightning heel tabs and reinforced tread",
        "Lightweight carbon-fiber chest emblem depicting a yellow lightning bolt on white circle",
        "Micro-fiber speedster gloves with conductive fingertip pads for touchscreen electronics"
      ],
      "props": [
        "Speed-Force tachyon accelerator ring with a spring-loaded secret suit storage compartment",
        "High-calorie glucose energy bar ration packs for sustaining ultra-fast metabolism",
        "Wrist-mounted velocity tracking chronometer measuring Mach numbers and relativistic speeds",
        "Friction-dampening bio-electric aura shielding clothes and passengers from air friction",
        "Cosmic treadmill calibration key for navigating the temporal multiverse slipstream"
      ]
    },
    "Dark Night Vigilante Detective": {
      "outfits": [
        "Matte black Kevlar-titanium reinforced tactical bat-suit with scalloped cape",
        "Molded ballistic cowl helmet with built-in night vision, sonar, and radio antenna ears",
        "Heavy gold-anodized tactical utility belt packed with specialized crime-fighting gadgets",
        "Reinforced gauntlets with three scalloped forearm blades for deflecting swords",
        "High-durability combat assault boots with integrated magnetic sole clamps"
      ],
      "props": [
        "High-torque grapnel gun with 500-foot liquid-cable line and motorized rapid winch",
        "Aerodynamic folding steel Batarangs stored in quick-draw magnetic belt pouches",
        "High-output smoke pellets and flashbang distraction charges in cylinder clips",
        "Encrypted police scanner and criminal database transceiver linked to Batcomputer",
        "Miniature laser-cutting torch and electronic lock bypass cryptographic sequencer"
      ]
    },
    "Cosmic Energy Champion": {
      "outfits": [
        "Iridescent crystalline bodysuit that channels cosmic energy across glowing constellations",
        "Flowing star-matter energy cape that fades into pure starlight at the edges",
        "Golden shoulder pauldrons and collar forged from the heart of a dying star",
        "High-collar celestial command tunic that floats slightly off the body surface",
        "Seamless metallic greaves that leave glowing energy footprints on the ground"
      ],
      "props": [
        "Cosmic energy absorption gauntlets capable of channeling stellar supernovas",
        "Universal translation crystal floating beside the head for communicating with all species",
        "Stellar compass mapping dimensional rifts and hyperspace cosmic highways",
        "Floating energy orb that can project solar heat beams and tractor fields",
        "Astral projection medallion allowing the consciousness to travel across galaxies"
      ]
    },
    "Mutant Feral Brawler": {
      "outfits": [
        "Distressed yellow and blue Kevlar combat suit with black tiger-stripe accents",
        "Iconic horned cowl mask framing fierce snarling eyes and side-swept hair",
        "Heavy leather utility belt with an X-Men brass buckle and field ration pouches",
        "Reinforced combat boots with steel toe caps and shock-absorbing heel wedges",
        "Sleeveless tactical top revealing muscled hairy arms and scarred shoulders"
      ],
      "props": [
        "Six retractable 12-inch Adamantium claws extending from between the knuckles",
        "Superhuman accelerated cellular healing factor regenerating all physical injuries",
        "Dog tag necklace made of stamped military steel with Canadian Armed Forces serial number",
        "Thick Havana cigar clamped in teeth with a silver flip-top lighter",
        "Reinforced motorcycle helmet with scratch-resistant shield for long highway rides"
      ]
    },
    "Master Sorcerer Supreme": {
      "outfits": [
        "Layered mystic blue robes tied with a woven ceremonial sash and spell charms",
        "High-collared Cloak of Levitation in deep crimson with gold embroidered trim",
        "Silk kimono vestments embroidered with protective geometric mandala wards",
        "Leather monk boots laced with consecrated cords for walking in astral planes",
        "Mystic fabric wraps bound around trembling, surgically scarred hands"
      ],
      "props": [
        "Eye of Agamotto talisman housing the glowing green Time Infinity Stone on chest",
        "Two-finger brass Sling Ring used for opening interdimensional fiery portals",
        "Book of the Vishanti grimoire containing white magic protective spells and counter-curses",
        "Wand of Watoomb capable of absorbing and amplifying mystical energy blasts",
        "Astral projection mirror allowing the spirit to leave the physical sleeping body"
      ]
    },
    "Shape-Shifting Alien Hero": {
      "outfits": [
        "Living bio-organic membrane suit that morphs and changes texture instantly on command",
        "Minimalist green and black unitard that shifts form to match any physical transformation",
        "Flexible chameleon skin suit capable of replicating any fabric, armor, or texture",
        "Translucent energy sash that ripples with extraterrestrial genetic DNA sequences",
        "Dynamic foot coverings that adapt into claws, fins, or boots depending on terrain"
      ],
      "props": [
        "Extraterrestrial Omnitrix wrist gauntlet containing DNA samples of a thousand alien species",
        "Holographic alien DNA encyclopedia display displaying alien powers and weaknesses",
        "Bio-resonance scanner verifying genetic purity of alien lifeforms",
        "Sub-space homing beacon calling down alien starships in planetary emergencies",
        "Emergency genetic stabilization injection pen preventing permanent shape-shift lock"
      ]
    },
    "Titan Super-Villain": {
      "outfits": [
        "Massive heavy gold-and-black cosmic battle armor with broad flared shoulder pauldrons",
        "Ceremonial royal conqueror tunic made of thick alien dragon-hide leather",
        "Heavy armored war skirt with gold-trimmed pteruges strips protecting the thighs",
        "Massive durasteel combat boots that shake the ground with every heavy step",
        "Imposing warlord helmet with gold brow horns and protective cheek guards"
      ],
      "props": [
        "Golden Infinity Gauntlet fitted with six glowing Infinity Stones controlling the universe",
        "Double-bladed massive titan battle sword capable of spinning through starship hulls",
        "Holographic orbital command console for directing planetary invasion armadas",
        "Floating throne platform powered by dark matter anti-gravity repulsors",
        "Chalice of cosmic nectar distilled from the rings of Saturn"
      ]
    },
    "Mastermind Archenemy": {
      "outfits": [
        "Impeccably tailored three-piece dark purple wool suit with silk lapel facing",
        "Green velvet smoking jacket with black silk shawl collar and gold monogram",
        "Crisp white French-cuff dress shirt with heavy gold skull cufflinks",
        "Tailored formal trousers with sharp knife-edge creases over custom leather oxfords",
        "Floor-length black cashmere opera cape lined with emerald green satin"
      ],
      "props": [
        "Laser-guided orbital death ray remote control console in a polished mahogany case",
        "Gold-plated walking cane concealing a high-voltage stun prod and gas dispenser",
        "High-resolution holographic blueprints of the world banking gold reserves",
        "Solid gold fountain pen with a radioactive isotope ink capsule for assassinations",
        "Crystal snifter filled with fifty-year-old vintage cognac on a silver tray"
      ]
    },
    "Telepathic Mutant Leader": {
      "outfits": [
        "Tailored navy blue executive three-piece wool suit with silk pocket square",
        "High-collared white dress shirt with silk necktie pinned with a silver \"X\" clasp",
        "Heavy wool blanket draped over the knees while seated in a motorized hover-chair",
        "Mirror-polished black leather dress shoes with quiet rubber soles",
        "Immaculate dark gray overcoat with velvet collar for outdoor campus strolls"
      ],
      "props": [
        "Cerebro telepathic amplification helmet made of polished silver neural conduits",
        "High-tech motorized yellow hover-chair with gyroscopic stabilization and flight controls",
        "Leather-bound ledger containing enrollment records for gifted mutant students",
        "Silver fountain pen used for signing mutant civil rights charters at the United Nations",
        "Chess set with carved wooden pieces used for intellectual games with old rivals"
      ]
    },
    "Underwater Atlantean King": {
      "outfits": [
        "Gleaming gold scale-mail body armor molded to the torso and shoulders",
        "Deep emerald green pressure-resistant swimming pants with gold fin trim on calves",
        "Ceremonial royal sea mantle woven from iridescent golden kelp fibers and pearls",
        "Gold finned crown resting on head adorned with black pearls from the ocean abyss",
        "Gold-plated aquatic gauntlets with serrated defensive fins along the forearms"
      ],
      "props": [
        "Magical five-pronged golden Trident of Neptune capable of commanding storms and tidal waves",
        "Conch shell horn that summons giant prehistoric sea creatures from the ocean trench",
        "Aura of hydrokinetic energy allowing breathing underwater and withstanding extreme deep pressure",
        "Carved mother-of-pearl royal seal cylinder authorizing Atlantean war fleets",
        "Glowing vial of enchanted bioluminescent abyssal nectar for night vision"
      ]
    },
    "Cybernetic Cyborg Titan": {
      "outfits": [
        "Gleaming chrome-and-white armor plating fused seamlessly with dark organic musculature",
        "Promethium chassis chest plate with an integrated red targeting ocular over the left eye",
        "Exposed mechanical bionic limbs with pulsing blue energy conduits along veins",
        "Reinforced carbon-fiber combat torso housing a high-output nuclear reactor core",
        "Heavy titanium combat boots with hydraulic jump-assist shock absorbers"
      ],
      "props": [
        "Arm-cannon weapon that morphs into a high-powered sonic disruptor or plasma blaster",
        "Internal mother box alien computer providing instant worldwide internet data hacking",
        "Holographic grid projector displaying schematics of hostile alien machines",
        "Retractable rocket thruster boots allowing supersonic flight through Earth atmosphere",
        "Universal interface cable extending from fingertips for tapping directly into mainframes"
      ]
    },
    "Shadow Assassin Antihero": {
      "outfits": [
        "Form-fitting matte black carbon-weave bodysuit designed for absolute zero radar reflection",
        "Molded ballistic cowl hood with one-way white mesh eye lenses and voice scrambler",
        "Tactical load-bearing harness equipped with throw-blade holsters and smoke canisters",
        "Reinforced dark cargo pants with sound-dampening micro-fiber padding at the joints",
        "Soft-soled split-toe shadow combat boots with sticky grip climbing rubber"
      ],
      "props": [
        "Twin custom suppressed 9mm pistols with custom compensators and red-dot sights",
        "High-carbon steel combat katana with blackened anti-glare blade and cord-wrapped hilt",
        "Set of ten aerodynamic titanium throwing shurikens with razor-sharp edges",
        "Pneumatic grappling hook gun with 300-foot micro-filament steel wire line",
        "Capsule of concentrated darkness smoke that blocks all thermal and infrared sensors"
      ]
    },
    "Elemental Ice Hero": {
      "outfits": [
        "Translucent crystalline ice armor that continuously generates cold mist from shoulders",
        "Form-fitting deep blue thermal compression suit with white frosted geometric trim",
        "Reinforced frost-resistant boots with integrated ice-skating blades for rapid ice-sliding",
        "Glacier-blue cowl mask with reflective polarized snow goggles protecting from ice glare",
        "Thermal regulating gloves with conductive palms for projecting sub-zero freeze beams"
      ],
      "props": [
        "Continuous ice-slide ramp created beneath feet for high-speed urban travel",
        "Cryogenic freeze beam emitted from hands capable of freezing steel in seconds",
        "Sharp ice-javelin thrown with pinpoint accuracy at distant villain vehicles",
        "Protective dome shield formed of twelve-inch thick solid glacier ice",
        "Insulated thermos filled with steaming hot chocolate to warm up after major battles"
      ]
    },
    "Solar Powered Paragon": {
      "outfits": [
        "Brilliant white and gold solar-weave uniform that glows with the intensity of daylight",
        "Flowing gold-lined white cape that gathers and stores ambient solar radiation",
        "Golden sunburst chest emblem radiating warm benevolent light to inspire citizens",
        "Reinforced gold leather boots with solar flight thrusters built into the soles",
        "Gold-leaf wrist gauntlets that focus solar heat energy into concentrated beams"
      ],
      "props": [
        "Solar energy blast emitted from hands capable of melting heavy armor plate",
        "Aura of solar flight lifting the hero into the stratosphere with zero sound",
        "Solar healing touch that cleanses toxins and accelerates cellular repair in injured allies",
        "Golden solar compass calibrated to track the sun position and solar flare activity",
        "Solar crystal amulet that stores emergency sunlight for battles in deep subterranean caverns"
      ]
    },
    "Acrobatic Archer Hero": {
      "outfits": [
        "Sleeveless purple and black Kevlar tactical tunic offering complete shoulder mobility",
        "Padded archery forearm guard on the left arm preventing bowstring slap during rapid fire",
        "Reinforced tactical cargo trousers with dedicated arrow shaft clips along the thighs",
        "Low-profile black combat boots with flexible arches for roof-running and acrobatic flips",
        "Tactical quiver harness worn diagonally across the back with rapid-selection arrow dial"
      ],
      "props": [
        "Custom collapsible composite recurve bow with laser sight and stabilizer rod",
        "High-tech quiver loaded with trick arrows: explosive, EMP, grappling hook, acid, and net",
        "Multi-spectrum sunglasses with target trajectory wind calculation reticle HUD",
        "Pair of heavy hunting combat knives in cross-draw sheaths on the lower back",
        "Wrist-mounted mini-crossbow for emergency close-quarters surprise shots"
      ]
    },
    "Symbiote Anti-Hero": {
      "outfits": [
        "Living liquid-black alien symbiote suit that ripples, teeth-gnashes, and flows over skin",
        "Terrifying white spider-like emblem stretching across broad muscular chest and back",
        "Massive gaping maw of razor-sharp white teeth with a long prehensile dripping tongue",
        "Clawed black alien hands with white patches capable of firing organic webbing strands",
        "Towering muscular silhouette with tendrils whipping outward from shoulders and spine"
      ],
      "props": [
        "Tendril-whipping organic web lines shot from the back of the hands for swinging across towers",
        "Razor-sharp shapeshifting symbiote axe and blade weapons formed directly from limbs",
        "Complete immunity to Spider-Sense, allowing undetected stealth ambushes",
        "Organic camouflage skin that can replicate standard civilian clothing in a split second",
        "Sensory weakness tuning fork kept in a lead box for emergency symbiote pacification"
      ]
    }
  },
  "War": {
    "WWII Infantry Sergeant": {
      "outfits": [
        "Olive drab M1943 herringbone twill field jacket with 3rd Infantry Division patch",
        "M1 steel helmet with textured cork anti-glare finish and cotton netting band",
        "Wool service trousers tucked into canvas gaiters and rough-out brown leather service shoes",
        "M1928 canvas haversack pack and canteen pouch strapped across shoulders",
        "Three-stripe sergeant rank chevrons hand-sewn on both upper sleeves"
      ],
      "props": [
        "M1 Garand .30-06 semi-automatic rifle with web sling and en-bloc clip pouch",
        "M1905 bayonet in a green fiberglass scabbard mounted on belt",
        "M1911A1 .45 ACP pistol in a brown leather flap holster on the right hip",
        "Olive drab metal canteen in a felt-lined canvas pouch with cup",
        "Stamped military steel dog tags on a ball chain around neck"
      ]
    },
    "Frontline Combat Medic": {
      "outfits": [
        "Olive drab field jacket with large white squares and painted red medical crosses on sleeves",
        "M1 steel helmet painted with bold red crosses on white circle discs on all four sides",
        "Dual canvas medical aid pouches worn suspended across chest and hips from suspenders",
        "Wool trousers reinforced at knees with canvas patches from treating fallen troops in mud",
        "Brown leather combat boots with heavy rubber soles and speed-lacing hooks"
      ],
      "props": [
        "Unit 1 canvas medical jump-kit packed with morphine syrettes, sulfa powder, and bandages",
        "Carlisle model first-aid dressing pouches on belt ready for immediate wound packing",
        "Stainless steel surgical trauma shears and curved Kelly hemostatic artery forceps",
        "Canvas stretcher folding poles and litter straps for carrying wounded off fire lines",
        "Red cross arm brassard pinned securely to left sleeve with safety pins"
      ]
    },
    "Sniper Scout": {
      "outfits": [
        "Multi-layered burlap and jute ghillie cape blending with dead grass, mud, and pine needles",
        "Olive drab combat smock with padded elbows and non-slip rubber shoulder patch",
        "Camouflage face veil netting draped over helmet and shoulders to break human silhouette",
        "Reinforced field trousers with waterproof knee padding for twenty-hour crawl stalks",
        "Soft-soled stalking boots wrapped in burlap strips to eliminate sound and tracks"
      ],
      "props": [
        "Springfield M1903A4 sniper rifle equipped with a 2.5x M73B1 telescopic sight",
        "Canvas cheek rest pad laced to the rifle buttstock for consistent sight alignment",
        "Handheld spotter monocular telescope with range-estimating mil-dot reticle",
        "Sniper data logbook with handwritten wind drift tables, bullet drops, and elevation charts",
        "Camo paint stick in olive green and loam brown for breaking facial symmetry"
      ]
    },
    "Panzer Tank Commander": {
      "outfits": [
        "Double-breasted black wool Panzer wrapper jacket with pink branch piping on collar",
        "Black wool officer field cap (Schiffchen) with cockade and silver bullion eagle",
        "High-collared gray officer shirt with dark necktie tucked into jacket",
        "Black wool trousers tailored to fit comfortably inside the cramped tank turret",
        "Polished black leather tank officer ankle boots with elastic side gussets"
      ],
      "props": [
        "Throat microphone and rubber-cushioned intercom headphones with tank radio plug",
        "High-magnification 7x50 armored binoculars on a leather neck strap",
        "Walther P38 9mm pistol in a hard-shell molded black leather holster",
        "Armor battle grid map of the Eastern Front marked with grease pencil attack arrows",
        "Silver Tank Battle Badge (Panzerkampfabzeichen) pinned proudly over left breast"
      ]
    },
    "Airborne Paratrooper": {
      "outfits": [
        "Reinforced M42 paratrooper jump jacket with slanted bellows pockets and waist belt",
        "M1C paratrooper helmet with leather chin cup and foam interior brow liner",
        "M42 jump trousers with cavernous thigh cargo pockets tied down with canvas leg straps",
        "Iconic tall brown leather jump boots (Corcorans) shined to a spit-shine polish",
        "Canvas main parachute harness with quick-release chest chest box and reserve tray"
      ],
      "props": [
        "M1A1 paratrooper carbine with folding wire stock in a padded canvas jump scabbard",
        "M2 jump knife with orange plastic grip housed in a zippered knife pocket on jacket collar",
        "Cricket signaling clicker (\"one click, two clicks\") for night drop recognition",
        "Leg jump bag tied to the ankle holding demolition charges, landmines, and extra ammo",
        "Silk escape and evasion map of Western Europe sewn inside jump jacket lining"
      ]
    },
    "Trench Warfare Doughboy": {
      "outfits": [
        "Heavy olive drab wool tunic with standing collar and bronze US collar discs",
        "British-pattern Brodie steel helmet (\"doughboy helmet\") with textured khaki paint",
        "Wool service breeches worn with spiral woolen puttees wrapped neatly from ankle to knee",
        "Heavy hobnailed leather trench boots treated with dubbin oil against trench foot",
        "Heavy woolen winter overcoat reaching past the knees with wooden buttons"
      ],
      "props": [
        "M1917 Enfield .30-06 bolt-action rifle with sixteen-inch sword bayonet attached",
        "M1918 trench knife with cast-brass knuckle duster handle and triangular spike blade",
        "French-made Chauchat light machine gun canvas magazine carrier pouches on chest",
        "Small box respirator gas mask in a canvas chest-pack ready for mustard gas alarm",
        "Solid brass trench whistle on a lanyard for blowing the signal to go \"over the top\""
      ]
    },
    "Field Artillery Gunner": {
      "outfits": [
        "Heavy canvas gunner work smock with grease and cordite powder stains",
        "Steel helmet with ear protection flap cutouts for dampening concussive cannon blast waves",
        "Reinforced work trousers with double canvas knees and tool loops",
        "Heavy split-leather work gloves protecting hands from red-hot ejected brass shell casings",
        "Stout leather artillery boots with thick rubber soles to absorb ground vibration"
      ],
      "props": [
        "Brass artillery quadrant level instrument for calculating precise gun barrel elevation",
        "Heavy steel shell-rammer staff with copper head for seating artillery rounds in the breech",
        "Lanyard cord with wooden T-handle used for pulling the cannon firing trigger from a distance",
        "Artillery firing table booklet containing azimuth, propellant charge, and range calculations",
        "Heavy brass shell casing measuring gauge and primer pocket cleanout tool"
      ]
    },
    "Combat Engineer Sapper": {
      "outfits": [
        "Olive drab herringbone utility uniform with reinforced cargo pockets for tools and fuses",
        "M1 steel helmet with painted white engineer castle insignia on front",
        "Heavy canvas load-bearing vest equipped with satchel charge loops and wire cutter sheath",
        "Reinforced field trousers with heavy leather knee patches for crawling on minefields",
        "Steel-toed combat boots designed for heavy bridge construction and demolition work"
      ],
      "props": [
        "M1A1 Bangalore torpedo explosive tube section for blowing pathways through barbed wire",
        "Non-magnetic brass mine-probing rod with calibrated depth lines for locating landmines",
        "Heavy-duty insulated wire cutters with high-leverage handles for cutting security fences",
        "Canvas satchel charge filled with twenty pounds of composition-C high explosives",
        "Blasting machine detonator with T-handle plunger and spool of two-conductor firing wire"
      ]
    },
    "Radio Communications Officer": {
      "outfits": [
        "Standard field combat uniform with signal corps orange-and-white shoulder tab",
        "Steel helmet with communication headset integrated beneath the suspension web",
        "Canvas equipment harness rigged to support the heavy backpack field radio transceiver",
        "Reinforced trousers with waterproof notebook pocket on the right thigh",
        "Comfortable leather combat boots built for long marching with heavy radio weight"
      ],
      "props": [
        "SCR-300 backpack FM radio transceiver (\"walkie-talkie\") with flexible whip antenna",
        "Handheld radio handset with push-to-talk button on a coiled rubber cord",
        "Signal operating instructions (SOI) codebook with daily authentication tables",
        "Hand-cranked generator for recharging field radio nickel-cadmium batteries",
        "Spool of telephone wire and field line-tapping telephone handset with alligator clips"
      ]
    },
    "Prisoner of War Officer": {
      "outfits": [
        "Faded and patched officer service uniform with removed rank insignia and tarnished buttons",
        "Threadbare wool sweater with hand-darned elbows worn beneath jacket for warmth",
        "Worn wool trousers with prison camp registration number stenciled on the right leg",
        "Scuffed service shoes with thin worn-through soles stuffed with cardboard",
        "Knit wool watch cap made from unravelled Red Cross relief blanket yarn"
      ],
      "props": [
        "Handmade compass concealed inside an empty tin of shoe polish for escape attempts",
        "Forged German identity papers drawn by hand with soot ink and stolen stamps",
        "Handmade wire picks and brass key blanks filed down to fit prison gate padlocks",
        "Tin can converted into a makeshift tunnel-digging scoop with wire handle",
        "Red Cross parcel carton filled with hoarded chocolate bars and tobacco for bribing guards"
      ]
    },
    "Guerrilla Resistance Fighter": {
      "outfits": [
        "Civilian charcoal wool flat cap and mismatched tweed jacket with concealed inner pockets",
        "French tricolor or national resistance armband (FFI) pinned to the left sleeve",
        "Faded corduroy trousers tucked into scuffed civilian work boots",
        "Thick woolen scarf wrapped around neck to conceal face during sabotage missions",
        "Heavy wool overcoat with deep pockets for carrying concealed submachine guns"
      ],
      "props": [
        "British-supplied 9mm Sten submachine gun with skeleton wire stock and side magazine",
        "Gammon anti-tank grenade with plastic explosive inside an elasticized cloth bag",
        "Underground newspaper printing sheets reporting Allied advance news to citizens",
        "Miniature fountain-pen spy camera for photographing railway supply manifests",
        "Small glass vial of potassium cyanide suicide pill carried for capture scenarios"
      ]
    },
    "Military Police Officer": {
      "outfits": [
        "Immaculate olive drab service uniform with crisp white lanyard cord and MP brassard",
        "White-painted M1 steel helmet with bold black \"MP\" letters across the front",
        "High-gloss white leather Sam Browne duty belt with cross-strap and magazine pouch",
        "Pressed wool trousers with sharp razor creases over mirror-shined jump boots",
        "White canvas leggings (spats) buckled tightly around lower legs"
      ],
      "props": [
        "Solid hardwood police baton with turned grip and leather wrist retention thong",
        "Colt M1911A1 .45 ACP pistol in a white leather military police holster",
        "Pair of chrome-plated military handcuffs with stamped property markings",
        "Traffic-control white signal baton and red-lens inspection flashlight",
        "Traffic citation book and clipboard with military curfew patrol log sheets"
      ]
    },
    "Naval Battleship Gunner": {
      "outfits": [
        "Dark blue chambray sailor work shirt with open collar and stencil name on chest",
        "Heavy blue denim bell-bottom dungarees designed to be quickly kicked off in water",
        "White canvas Dixie cup sailor cover or talker helmet over sound-powered phones",
        "Kapok-filled high-visibility life vest with emergency whistle and strobe light attached",
        "Black leather work shoes with oil-resistant non-slip deck soles"
      ],
      "props": [
        "Sound-powered telephone headset and chest breastplate microphone for fire control lines",
        "Heavy brass artillery fuse-setting wrench for configuring anti-aircraft flak rounds",
        "Heavy leather flash-proof hood and gloves protecting against gun-muzzle backfires",
        "Anti-aircraft gun sight optical reticle for tracking incoming torpedo bombers",
        "Heavy stainless steel naval deck knife with marlinspike in a leather sheath"
      ]
    },
    "Dogfight Ace Fighter": {
      "outfits": [
        "B-3 sheepskin leather flight jacket lined with thick natural shearling wool",
        "A-4 sage green summer flight suit with zipped pockets and squadron leather patch",
        "Type A-11 leather flying helmet fitted with built-in earphones and oxygen mask snaps",
        "B-8 aviator goggles with polarized anti-fog lenses for scanning bright cloud horizons",
        "High shearling-lined flying boots with ankle cinch straps and rubber soles"
      ],
      "props": [
        "A-14 oxygen mask with built-in microphone and rubber breathing hose connector",
        "Pilot seat-pack parachute with quick-release chest buckle harness assembly",
        "Navigation kneeboard with aerial dogfight coordinate cards and fuel consumption curves",
        "Victory tally sheet recording five confirmed enemy aircraft shoot-downs in dogfights",
        "Classic gold-frame teardrop aviator sunglasses with green tinted glass lenses"
      ]
    },
    "Combat Diver Frogman": {
      "outfits": [
        "Heavy black vulcanized rubber Pirelli diving wetsuit with back zipper and rubber hood",
        "Custom-molded full-face diving mask with purge valve and wide glass viewport",
        "Heavy lead diving weight belt with stainless steel quick-release lever buckle",
        "Large rubber frogman swim fins with stiff propulsion blades for long ocean swims",
        "Wrist-mounted underwater compass and luminescent depth gauge"
      ],
      "props": [
        "Underwater closed-circuit oxygen rebreather system that produces zero surface bubbles",
        "Magnetic limpet mine with clockwork delay timer for attaching to enemy warship hulls",
        "Heavy non-magnetic titanium combat dive knife in a hard plastic leg sheath",
        "Underwater speargun weapon powered by heavy rubber surgical tubing bands",
        "Waterproof plasticized map of enemy harbor boom defenses and anti-submarine nets"
      ]
    },
    "Heavy Machine Gunner": {
      "outfits": [
        "Olive drab herringbone twill uniform with padded right shoulder to cushion heavy weapon tripods",
        "M1 steel helmet with cork-textured finish and camouflage foliage bands",
        "Reinforced field trousers with heavy leather knee patches for kneeling in foxholes",
        "Heavy asbestos and leather barrel-changing mitt for handling glowing machine gun barrels",
        "High-laced combat boots with heavy rubber tread for digging into trench mud"
      ],
      "props": [
        "Browning M1919A4 .30 caliber air-cooled machine gun with tripod and pintle mount",
        "Steel ammunition can holding 250 rounds of linked .30-06 ball and tracer ammunition",
        "Spare barrel carrying case made of heavy olive drab canvas with shoulder strap",
        "Cleaning rod kit with brass bore brushes and can of military gun bore solvent",
        "Entrenching shovel for rapidly digging a protective machine gun fighting pit"
      ]
    },
    "Forward Air Controller": {
      "outfits": [
        "Tiger-stripe camouflage combat jungle jacket with subdued tactical name tapes",
        "Lightweight tropical boonie hat with insect netting and camouflage loops",
        "Ripstop combat cargo pants with reinforced seat and map pockets on thighs",
        "Tactical load-bearing vest equipped with smoke grenade loops and radio pouches",
        "Jungle combat boots with canvas panels and drain holes for river crossings"
      ],
      "props": [
        "PRC-77 tactical VHF radio with long whip antenna for calling in close air support",
        "High-powered laser target designator for guiding laser-guided smart bombs to targets",
        "Canisters of colored smoke grenades (violet, red, green) for marking friendly positions",
        "Topographic air-support map overlaid with target grids and artillery safe zones",
        "Handheld signal mirror with aiming hole for signaling overhead fighter-bomber pilots"
      ]
    },
    "Supply Logistics Officer": {
      "outfits": [
        "Clean pressed service uniform with quartermaster branch insignia pinned to collar",
        "Khaki officer garrison cap with officer gold-and-black piping along curtain",
        "Pressed wool trousers with neat knife-edge creases over mirror-shined dress shoes",
        "Tailored officer trench coat in deep taupe with brass eagle buttons",
        "Leather clipboard holder with spring-loaded brass clip and pencil loop"
      ],
      "props": [
        "Master supply manifest ledger detailing ammunition, fuel, and ration tonnages",
        "Mechanical adding machine for calculating divisional caloric and fuel requirements",
        "Set of rubber inspection stamps: \"APPROVED\", \"REQUISITIONED\", and \"PRIORITY 1\"",
        "Keys to the forward ammunition supply depot and fuel tanker truck fleet",
        "Fine fountain pen with permanent blue-black ink for signing supply requisitions"
      ]
    },
    "Military Chaplain": {
      "outfits": [
        "Standard field combat uniform with silver Latin Cross insignia pinned to shirt collar",
        "M1 steel helmet with a painted white cross on the front face instead of rank marks",
        "Heavy wool prayer stole in purple and white worn around neck during field services",
        "Durable field trousers with patched knees from offering last rites in foxholes",
        "Stout leather service shoes with water-resistant dubbin wax coating"
      ],
      "props": [
        "Portable folding wooden field altar kit with brass crucifix and candle holders",
        "Pocket New Testament Bible with gold-embossed steel front cover shielding from bullets",
        "Small silver vial containing consecrated holy anointing oil for extreme unction rites",
        "Package of communion wafers and a small silver chalice in a velvet drawstring pouch",
        "Soft linen handkerchief for wiping the brow of wounded and dying soldiers"
      ]
    },
    "Decorated Five-Star General": {
      "outfits": [
        "Impeccable custom-tailored dark olive four-pocket service coat with gold bullion buttons",
        "Five silver stars pinned in a circle on each shoulder epaulet representing highest rank",
        "Multiple rows of campaign service ribbons, medals, and foreign honors across left breast",
        "Flared officer riding breeches worn with mirror-polished custom leather cavalry boots",
        "Heavy officers trench coat in forest green with beaver fur collar"
      ],
      "props": [
        "Custom nickel-plated Colt Single Action Army revolver with carved ivory steer-head grips",
        "Carved mahogany field baton topped with a solid gold eagle emblem",
        "Master theater war strategy map of the entire continent with operational divisions",
        "Solid gold cigarette case engraved with battle honors and signatures of Allied leaders",
        "Personal letter of direct orders signed by the Commander-in-Chief President"
      ]
    }
  },
  "Mystery": {
    "Consulting Detective": {
      "outfits": [
        "Houndstooth tweed Inverness cape coat with detachable shoulder storm flap",
        "Matching tweed deerstalker cap with earflaps tied up with grosgrain ribbon",
        "Fine tailored charcoal wool waistcoat with small horn buttons and watch pocket",
        "Pressed dark wool trousers with neat turn-ups over polished leather balmoral boots",
        "Crisp white wing-collar shirt with a black silk four-in-hand necktie"
      ],
      "props": [
        "Heavy brass magnifying glass with 4-inch precision ground glass lens",
        "Curved briarwood tobacco pipe with carved horn stem emitting fragrant cherry smoke",
        "Leather-bound forensic notebook filled with suspect timelines, footprints, and deductions",
        "Snub-nosed Webley .455 British service revolver in a tailored pocket holster",
        "Velvet-lined field kit containing fingerprint dusting powders and tweezers"
      ]
    },
    "Forensic Pathologist": {
      "outfits": [
        "Crisp white laboratory coat with embroidered coroner department badge on breast",
        "Sterile surgical scrub suit in hospital blue with breathable short sleeves",
        "Waterproof rubber autopsy apron strapped securely over scrubs",
        "Heavy-duty nitrile surgical gloves resistant to biological fluids and cuts",
        "Anti-static closed-toe medical clogs with non-slip tread for tile floors"
      ],
      "props": [
        "Stainless steel bone saw and set of calibrated surgical autopsy scalpels",
        "Digital dictaphone voice recorder for recording real-time post-mortem anatomical findings",
        "Precision electronic organ scale for weighing hearts, lungs, and toxicology samples",
        "Ultraviolet forensic alternate light source lamp for revealing hidden biological fluids",
        "Stainless steel toe tag clips and manila post-mortem autopsy report folders"
      ]
    },
    "Paranormal Investigator": {
      "outfits": [
        "Heavy charcoal canvas field jacket with multiple battery and antenna pockets",
        "Thermal long-sleeve waffle shirt under an adjustable nylon technician vest",
        "Rugged dark cargo pants with reinforced knee pockets for crawling in attics",
        "Stout waterproof hiking boots with quiet rubber soles for night investigations",
        "Fingerless fleece gloves allowing tactile operation of sensitive audio equipment"
      ],
      "props": [
        "Electromagnetic field (EMF) meter with five-level LED display and audible chime",
        "Full-spectrum infrared night-vision camcorder mounted on a handheld stabilizer rig",
        "Spirit box radio scanner rapidly sweeping radio frequencies for EVP voice responses",
        "Digital thermal imaging camera displaying real-time cold spots and temperature anomalies",
        "Solid copper dowsing rods and protective pouch of consecrated blessed salt"
      ]
    },
    "Private Eye Investigator": {
      "outfits": [
        "Classic rumpled khaki gabardine trench coat with storm flaps and belted waist",
        "Felt fedora hat tilted forward to cast a dramatic shadow over the upper face",
        "Loose-fitting white dress shirt with unbuttoned top collar and loosened striped necktie",
        "Faded gray wool trousers with belt holster loops over scuffed wingtip shoes",
        "Charcoal wool single-breasted suit jacket worn unbuttoned for quick weapon draw"
      ],
      "props": [
        "Smith & Wesson .38 Special snub-nose revolver in a molded leather shoulder holster",
        "Pocket spiral notepad filled with suspect alibis, license plate numbers, and addresses",
        "Miniature Minox spy camera capable of taking 50 photos on subminiature film",
        "Silver hip flask filled with cheap rye whiskey for long cold night stakeouts",
        "Engraved silver Zippo lighter and a crumpled pack of Lucky Strike cigarettes"
      ]
    },
    "True Crime Podcaster": {
      "outfits": [
        "Oversized vintage chunky knit cardigan sweater with tortoiseshell buttons",
        "Comfortable dark stretch denim jeans with stylish cuffed hems",
        "Graphic t-shirt featuring the name of a famous unsolved cold case",
        "Comfortable retro suede sneakers designed for long days walking crime scenes",
        "Stylish oversized tortoiseshell reading glasses with anti-blue-light coating"
      ],
      "props": [
        "Broadcast-quality portable podcast microphone with foam windscreen on a desktop stand",
        "Studio monitoring headphones with cushioned earcups and coiled audio cable",
        "High-capacity digital audio recorder with dual XLR inputs and SD card slot",
        "Large cork evidence bulletin board covered in red yarn connecting suspect photos",
        "Thermal insulated travel coffee mug covered in true-crime podcast stickers"
      ]
    },
    "Cryptic Librarian": {
      "outfits": [
        "Floor-length dark emerald velvet cardigan sweater over a high-collared lace blouse",
        "Long pleated wool ankle skirt in deep charcoal with deep hidden side pockets",
        "Tortoiseshell reading spectacles worn on a delicate antique silver neck chain",
        "Soft velvet indoor slippers with quiet leather soles for silent library aisles",
        "Silver chatelaine hanging from the waist carrying keys, scissors, and a magnifying loupe"
      ],
      "props": [
        "Heavy iron skeleton key ring granting access to the locked rare manuscripts vault",
        "Ancient leather-bound book of forgotten genealogies and local town murder secrets",
        "Feather duster with a carved ebony handle for cleaning historic parchment archives",
        "Brass magnifying reading glass with 5x magnification and LED rim lighting",
        "Wooden card-catalog drawer pulled from the library filing cabinet filled with cryptic notes"
      ]
    },
    "Cold Case Detective": {
      "outfits": [
        "Faded brown corduroy sport coat with suede elbow patches and notched lapels",
        "Classic Oxford cloth button-down shirt in faded blue with a knit wool necktie",
        "Pleated khaki chinos with tailored cuffs over comfortable brown leather loafers",
        "Worn leather belt with a clip-on gold detective shield badge on the right hip",
        "Heavy wool car coat in deep navy for searching remote wooded burial sites"
      ],
      "props": [
        "Thick weathered cardboard cold-case evidence box labeled with a twenty-year-old date",
        "Magnifying loupe and cotton evidence gloves for examining yellowed newspaper clippings",
        "Micro-cassette dictaphone containing the recorded final interview of a missing witness",
        "Glock 19 9mm service pistol in a leather pancake holster",
        "Manila folders containing faded black-and-white crime scene polaroid photographs"
      ]
    },
    "Art Forger Appraiser": {
      "outfits": [
        "Bespoke charcoal wool turtleneck sweater under a tailored black velvet jacket",
        "Tailored dark dress trousers with sharp creases over polished black chelsea boots",
        "Fine silk pocket square tucked neatly into the breast pocket with an artistic flair",
        "Lightweight titanium-framed round designer spectacles with high-clarity lenses",
        "Soft white cotton conservation gloves for handling priceless historical oil paintings"
      ],
      "props": [
        "High-powered UV fluorescence flashlight for detecting modern paint repairs on old canvases",
        "Portable X-ray spectrometer for identifying ancient mineral pigments and binding oils",
        "Precision stereomicroscope with digital camera attachment for analyzing brush strokes",
        "Fine sable-hair paintbrush and palette of hand-ground historical pigments in linseed oil",
        "Certificate of authenticity document printed on handmade parchment with wax seal"
      ]
    },
    "Gothic Manor Heiress": {
      "outfits": [
        "Victorian-inspired black mourning gown of heavy silk taffeta with black jet beadwork",
        "High-collared black lace bodice with mother-of-pearl buttons running up the spine",
        "Flowing silk velvet evening cloak lined with dark blood-red silk satin",
        "Antique mourning ring set with black onyx and containing a lock of ancestor hair",
        "Delicate black kidskin gloves buttoned at the wrist with tiny pearl buttons"
      ],
      "props": [
        "Heavy forged-iron key to the locked east-wing attic where the family curse originated",
        "Silver-plated hand candlestick holder with a flickering white beeswax candle",
        "Torn handwritten letter revealing an illegitimate sibling and altered family will",
        "Small crystal vial of sweet-smelling almond-scented arsenic poison",
        "Handheld carved ivory fan with black lace trim used to conceal whispered reactions"
      ]
    },
    "Cemetery Groundskeeper": {
      "outfits": [
        "Heavy waxed-cotton barn coat with mud-stained hems and flannel lining",
        "Sturdy dark duck-canvas work dungarees reinforced with double front knees",
        "Heavy distressed leather work boots with deep lugged mud-shedding rubber soles",
        "Battered tweed flat cap pulled low over brow against cold graveyard mists",
        "Heavy cowhide gardening gloves caked with cemetery loam and graveyard soil"
      ],
      "props": [
        "Heavy forged-steel trenching spade with sharpened blade and ash-wood D-handle",
        "Heavy brass hurricane lantern with cracked glass chimney burning kerosene oil",
        "Heavy iron key ring with massive keys to Victorian mausoleum wrought-iron gates",
        "Handheld brass wire brush for scraping green moss and lichen off weathered headstones",
        "Leather-bound cemetery burial plot ledger dating back to the eighteenth century"
      ]
    },
    "Blackmail Victim": {
      "outfits": [
        "Tailored bespoke navy executive suit showing signs of nervous sweat and dishevelment",
        "High-end French-cuff dress shirt with top button undone and loosened silk tie",
        "Tailored wool trousers with hands buried deep in pockets clutching secret letters",
        "Mirror-shined Italian leather oxfords tapping nervously on hardwood floors",
        "Luxury gold wristwatch constantly checked every thirty seconds against deadlines"
      ],
      "props": [
        "Plain brown envelope containing incriminating photographs and blackmail demand letters",
        "Duffel bag stuffed with five hundred thousand dollars in unmarked twenty-dollar bills",
        "Prepaid burner mobile phone vibrating with ominous anonymous text messages",
        "Gold Montblanc pen with trembling ink strokes on a handwritten confession letter",
        "Small snub-nosed revolver purchased illegally for desperate personal protection"
      ]
    },
    "Cryptographer Hacker": {
      "outfits": [
        "Oversized black fleece hoodie with oversized hood shielding face from overhead cameras",
        "Dark technical cargo joggers with water-resistant zipper pockets for hardware keys",
        "Anti-glare computer glasses with matte black frames and blue-light blocking lenses",
        "Comfortable cushioned skate sneakers designed for twelve-hour terminal sessions",
        "Lightweight compression fingerless gloves for rapid high-speed keyboard typing"
      ],
      "props": [
        "Encrypted ruggedized Linux laptop running custom brute-force cipher-cracking scripts",
        "Hardware YubiKey authentication token on a coiled paracord lanyard",
        "Rubber Ducky automated USB keystroke injection tool in a titanium case",
        "High-gain directional Wi-Fi antenna with suction mount for wardriving from cars",
        "Notebook filled with hand-solved mathematical substitution ciphers and frequency charts"
      ]
    },
    "Antique Bookstore Owner": {
      "outfits": [
        "Vintage brown tweed waistcoat with brass buttons over an unbleached linen shirt",
        "Faded forest-green corduroy trousers with leather suspenders and deep pockets",
        "Round tortoiseshell reading spectacles perched at the tip of the nose",
        "Comfortable suede chukka boots with quiet crepe rubber soles for wooden floorboards",
        "Soft wool cardigan with pockets stuffed with bookmarks, receipts, and pencils"
      ],
      "props": [
        "Rare seventeenth-century occult grimoire bound in strange leather with iron clasps",
        "Brass paper-knife letter opener shaped like a medieval dagger with engraved runes",
        "Small wooden step-stool with cast-iron brackets for reaching high dusty bookshelves",
        "Magnifying glass with a carved staghorn handle for inspecting bookmaker watermarks",
        "Pewter teapot and cup of Earl Grey tea steaming on a cluttered oak reading desk"
      ]
    },
    "Undercover Journalist": {
      "outfits": [
        "Casual olive-drab utility jacket with concealed hidden interior camera pockets",
        "Comfortable dark wash denim jeans with reinforced pockets for voice recorders",
        "Plain neutral crewneck sweater worn over a concealed lightweight body wire",
        "Low-profile black leather walking shoes designed for fast quiet foot pursuit",
        "Classic newsboy cap pulled down low to obscure facial features in crowds"
      ],
      "props": [
        "Miniature audio voice recorder sewn into the interior lining of the jacket cuff",
        "Concealed buttonhole spy camera linked wirelessly to a smartphone in pocket",
        "Press credentials press card from a major metropolitan daily newspaper",
        "Spiral-bound reporter steno notebook filled with rapid shorthand interviews and clues",
        "Encrypted flash drive containing leaked whistleblower financial documents"
      ]
    },
    "Suspicious Butler": {
      "outfits": [
        "Impeccable black formal butler tailcoat tailored with precision and silk lapel facing",
        "High-collared starched white shirt with stiff wing collar and black bow tie",
        "Striped morning dress trousers with razor-sharp creases over polished black dress pumps",
        "White cotton service gloves worn at all times while serving meals and opening doors",
        "Black formal waistcoat with silver pocket watch chain looped across the buttons"
      ],
      "props": [
        "Polished heavy silver serving tray with a domed cloche concealing a hidden weapon",
        "Master key ring granting silent access to every locked room in the grand manor",
        "Small glass bottle of bitter almond extract (cyanide) concealed in a waistcoat pocket",
        "Linen service napkin folded precisely over the left forearm",
        "Handwritten guest arrival and departure timetable with exact timestamps"
      ]
    },
    "Psychic Medium Charlatan": {
      "outfits": [
        "Floor-sweeping bohemian dress of layered velvet, silk, and purple chiffon scarves",
        "Turban headdress wrapped in gold lame fabric and pinned with a sparkling glass amethyst",
        "Layered necklaces of faux pearls, glass crystals, and antique brass occult medallions",
        "Wide embroidered silk shawl with beaded fringe draped dramatically over shoulders",
        "Soft velvet slippers embroidered with silver stars and crescent moons"
      ],
      "props": [
        "Flawless crystal gazing ball resting on an ornate three-legged brass griffin stand",
        "Concealed pneumatic foot-pump bulb under the carpet for shaking the seance table",
        "Deck of vintage Tarot cards with aged edges and mysterious hand-painted illustrations",
        "Small tin of phosphorus flash powder that ignites in bright smoke with a spark",
        "Secret dossier binder containing biographical notes gathered on wealthy seance clients"
      ]
    },
    "Museum Curator": {
      "outfits": [
        "Tailored dark wool blazer with discreet institutional lapel pin of the museum crest",
        "Crisp light blue Oxford button-down shirt with a silk tie in geometric antique patterns",
        "Pleated charcoal wool trousers with tailored cuffs over polished wingtip shoes",
        "White archival cotton handling gloves for inspecting delicate ancient relics",
        "Fine gold-rimmed reading glasses for examining microscopic artifact inscriptions"
      ],
      "props": [
        "Master museum security keycard granting override access to the ancient Egyptian gallery",
        "High-intensity fiber-optic inspection wand for examining hollow bronze antiquities",
        "Museum acquisition register ledger documenting provenance and purchase records",
        "Solid brass magnifying glass with 10x achromatic optical doublet lens",
        "Discreet panic button fob connecting directly to the museum armed security desk"
      ]
    },
    "Escaped Convict Sleuth": {
      "outfits": [
        "Stolen civilian oversized gray raincoat worn over a ripped orange prison jumpsuit",
        "Faded denim work trousers scavenged from a clothesline with muddy frayed cuffs",
        "Worn thermal shirt with soot smudges covering the faded prison stencil numbers",
        "Scuffed oversized work boots with mismatched laces found in an abandoned barn",
        "Dark woolen beanie pulled low over shaved head and scarred brow"
      ],
      "props": [
        "Heavy iron crowbar used for breaking into the old warehouse where the real killer hid",
        "Yellowed newspaper clipping detailing the murder for which he was wrongfully convicted",
        "Rusty wire coat hanger bent into a lock-picking bypass tool for padlocks",
        "Half-empty box of matches and a candle stub found in an abandoned railroad boxcar",
        "Handwritten list of three corrupt witnesses who gave false testimony at his trial"
      ]
    },
    "Enigmatic Magician": {
      "outfits": [
        "Immaculate satin-lined black tuxedo with satin peak lapels and tailored tails",
        "Silk top hat with a hidden collapsible spring-loaded false bottom compartment",
        "Starched white pique shirt with pearl studs and matching white pique bow tie",
        "Tailored black trousers with silk satin side braids over patent leather dress shoes",
        "Black velvet cape lined with brilliant scarlet silk that swirls dramatically during turns"
      ],
      "props": [
        "Carved ebony wand with solid ivory tips containing a hidden spring-loaded flash sparker",
        "Deck of customized trick playing cards with invisible markings on the card backs",
        "Set of solid chrome linking rings that appear to pass seamlessly through solid metal",
        "Pair of trick handcuffs with a secret magnetic release mechanism in the keyway",
        "Lockbox containing blueprints for an impossible locked-room murder illusion"
      ]
    },
    "Crime Scene Cleaner": {
      "outfits": [
        "Bright yellow heavy-duty Hazmat containment suit with sealed waterproof seams",
        "Full-face respirator mask with dual organic vapor and particulate filter cartridges",
        "Heavy puncture-resistant chemical safety gloves sealed to sleeves with duct tape",
        "Industrial rubber overboots with non-slip aggressive tread for wet bloody tile floors",
        "Heavy-duty nylon equipment belt holding spray bottles, scrapers, and disposal bags"
      ],
      "props": [
        "Industrial-strength enzyme biohazard cleaning chemical sprayer with high-pressure nozzle",
        "High-intensity ultraviolet blacklight lamp for revealing cleaned blood splatter patterns",
        "Heavy-duty red biohazard containment bags for disposing of contaminated carpet and clothing",
        "Stainless steel floor scraper for removing dried bodily fluid evidence from floors",
        "Digital camera for documenting cleaned crime scenes before insurance sign-off"
      ]
    }
  },
  "Musical": {
    "Broadway Lead Diva": {
      "outfits": [
        "Dazzling floor-length evening gown encrusted with five thousand hand-sewn Swarovski crystals",
        "High-slit silk satin gown that catches stage spotlights with an iridescent shimmer",
        "Sparkling rhinestone tiara pinned into a high-glamour theatrical updo hairstyle",
        "Nude mesh character fishnet tights with reinforced heels for dynamic stage choreography",
        "Custom metallic gold leather T-strap character dancing heels with sound-tapping taps"
      ],
      "props": [
        "Wireless theatrical head-worn micro-lavalier microphone with flesh-toned skin clip",
        "Hardcover sheet music vocal score marked with personal pencil dynamic notations",
        "Bouquet of two dozen long-stem red roses presented at the final curtain call",
        "Delicate feather boa made of fluffy white ostrich plumes that swirl during dance turns",
        "Silver vanity mirror illuminated with stage bulbs surrounded by theatrical makeup pots"
      ]
    },
    "Tap Dance Virtuoso": {
      "outfits": [
        "Two-tone black-and-white pinstriped jazz waistcoat over a crisp white dress shirt",
        "High-waisted tailored tap trousers with suspenders and wide legs for foot visibility",
        "Silk bow tie in bright cherry red matching a vibrant pocket square in the vest",
        "Polished custom black-and-white wingtip tap shoes with aluminum sound-resonation plates",
        "Fitted fedora hat tilted with style, used as a dynamic prop during turning combos"
      ],
      "props": [
        "Pair of custom-fitted Capezio tap shoes with steel tele-tone taps for loud rhythms",
        "Can of tap shoe floor wax and fine steel wool for polishing aluminum tap plates",
        "Polished malacca wood cane with a brass knob used for intricate cane-spinning dance routines",
        "Wooden metronome with swinging pendulum for practicing complex syncopated sixteenth notes",
        "Towel embroidered with Broadway theatre logo for wiping sweat between fast dance numbers"
      ]
    },
    "Opera Maestro Conductor": {
      "outfits": [
        "Immaculate bespoke black formal tails suit with satin peak lapels and silk lining",
        "High-collared pique formal shirt with starched wing collar and white pique bow tie",
        "Tailored formal black trousers with satin side stripes over mirror-polished dress pumps",
        "Floor-length black velvet opera cape with silver lion-head chain clasp across the neck",
        "White pique formal waistcoat with mother-of-pearl buttons and tailored pocket"
      ],
      "props": [
        "Fourteen-inch balance-weighted conductor baton crafted from tapered white birch wood",
        "Massive leather-bound full orchestral conductor score of a four-act grand opera",
        "Gold-plated tuning fork vibrating at precisely 440 Hz for concert pitch tuning",
        "Tortoiseshell spectacles used for reading complex multi-instrument orchestral staves",
        "Fine leather baton case lined with crushed royal purple velvet for storing prized batons"
      ]
    },
    "Phantom of the Opera": {
      "outfits": [
        "Iconic sculpted half-face mask of porcelain white covering the right side of the face",
        "Floor-sweeping midnight black wool opera cape lined with shimmering crimson silk",
        "Victorian formal tailcoat of deep black velvet with jet-black satin lapel facings",
        "Starched white dress shirt with ruffled lace cuffs and high standing collar",
        "Polished black leather dress shoes with silent rubber soles for prowling catacombs"
      ],
      "props": [
        "Single long-stem red rose tied with a black silk ribbon left in the prima donna dressing room",
        "Original handwritten musical manuscript score of the masterwork \"Don Juan Triumphant\"",
        "Heavy forged-iron skull cane with a concealed steel rapier blade inside the shaft",
        "Carved mahogany pipe organ console keys played with virtuoso Gothic passion",
        "Heavy rope lasso (Punjab lasso) used for silent strangulation from stage catwalks"
      ]
    },
    "Cabaret Emcee Host": {
      "outfits": [
        "Form-fitting cropped tuxedo jacket with velvet lapels and glitter-dusted shoulder seams",
        "High-waisted suspender pants with red satin tuxedo stripes and tight fit",
        "Dramatic painted theatrical makeup: pale white face, arched eyebrows, and dark red lips",
        "Distressed black leather bowler hat worn tilted at an impish, theatrical angle",
        "White bow tie unbuttoned to hang casually around an open-collar collarless shirt"
      ],
      "props": [
        "Vintage 1930s chrome broadcast microphone on a telescoping stage floor stand",
        "Carved wooden swagger stick with a polished brass head for pointing at audience members",
        "Stage confetti cannon canister that fires glittering silver foil over the front row",
        "Pair of white cabaret gloves with dramatic elongated fingers for theatrical gestures",
        "Wooden stage gavel used for announcing shocking new cabaret acts from behind the velvet curtain"
      ]
    },
    "Rock Opera Rebel": {
      "outfits": [
        "Studded black leather biker jacket covered in safety pins, band patches, and chrome studs",
        "Torn fishnet tank top worn beneath a distressed denim battle vest with frayed armholes",
        "Skin-tight black leather pants with heavy brass zippers down the thighs and knees",
        "Heavy platform combat boots with four chrome buckles and steel-reinforced toe caps",
        "Spiked leather wrist cuffs and heavy silver chain necklaces with padlock pendants"
      ],
      "props": [
        "Custom distressed electric guitar with custom humbucker pickups and skull volume knobs",
        "Heavy-duty woven guitar strap studded with chrome pyramid spikes",
        "Wireless guitar transmitter pack strapped to the rear of the guitar strap",
        "Can of black aerosol hairspray and silver face glitter for glam rock stage performances",
        "Distorted overdrive fuzz distortion pedal in a rugged die-cast aluminum stompbox"
      ]
    },
    "Golden Age Chorus Line Dancer": {
      "outfits": [
        "Sparkling sequined leotard in royal blue with gold metallic trim along the sweetheart neckline",
        "High-waisted dance shorts with tiered fringe that shimmers with high-kick choreography",
        "Sheer high-gloss flesh-toned theatrical tights designed to withstand athletic leaps",
        "Feathered showgirl headpiece towering two feet high with dyed ostrich and peacock plumes",
        "Custom tan leather chorus character shoes with 2.5-inch heels and reinforced arch support"
      ],
      "props": [
        "Giant feathered hand fans made of five-foot dyed pink ostrich plumes on celluloid frames",
        "Sparkling top hat adorned with a silver sequin band used for precision hat-trick routines",
        "Silver-tipped dance cane used for synchronization routines across a forty-person chorus line",
        "Stage dressing room makeup kit containing false eyelashes, spirit gum, and rouge pots",
        "Roll of pink rosin for rubbing on shoe soles to prevent slipping on slick stage floors"
      ]
    },
    "Street Corner Busker": {
      "outfits": [
        "Washed vintage denim jacket with worn corduroy collar and rolled-up cuffs",
        "Comfortable faded flannel button-down shirt worn open over a neutral cotton t-shirt",
        "Distressed slim-fit jeans with authentic knee fraying and guitar-pick pocket wear",
        "Worn leather work boots with broken-in soles and scuffed toe caps",
        "Slouchy knit wool beanie cap pulled down comfortably over tousled hair"
      ],
      "props": [
        "Acoustic dreadnought guitar with weathered spruce top and authentic pickguard wear",
        "Open hard-shell guitar case lined with crushed blue velvet filled with dollar bills and coins",
        "Harmonica neck holder frame loaded with an A-major diatonic ten-hole harmonica",
        "Spring-loaded quick-change guitar capo clamped securely to the guitar headstock",
        "Small battery-powered portable street amplifier with microphone and aux inputs"
      ]
    },
    "Grand Prima Ballerina": {
      "outfits": [
        "Classic stiff pancake tutu crafted from twelve layers of pleated white netting and silk",
        "Fitted silk bodice embroidered with silver bullion thread, crystal beads, and pearls",
        "Sheer pale pink ballet tights fitting flawlessly from waist to toe with no wrinkles",
        "Satin pointe shoes in pale ballet pink with hand-stitched leather soles and satin ribbons",
        "Delicate feathered swan crown headdress pinned securely to an immaculate high ballet bun"
      ],
      "props": [
        "Block of solid pine rosin in a wooden tray for crushing and coating pointe shoe tips",
        "Spool of pink satin ribbon, heavy-duty thread, and curved needle for sewing shoe ribbons",
        "Pair of lambswool toe pads and medical silicone tape for protecting blistered toes",
        "Leg warmers knitted from soft pale gray wool for keeping muscles warm between acts",
        "Bouquet of fresh white lilies presented on stage during solo curtain calls"
      ]
    },
    "Jazz Age Trumpeter": {
      "outfits": [
        "Sharp two-piece chocolate brown wool suit with wide peak lapels and padded shoulders",
        "Crisp cream silk shirt with gold collar bar and wide geometric-pattern silk tie",
        "Pleated high-waisted trousers with wide cuffs draping over two-tone spectator shoes",
        "Classic wool snap-brim fedora hat cocked to the side over smoky jazz club lighting",
        "Silk pocket square in burnt orange blooming neatly from the breast pocket"
      ],
      "props": [
        "Vintage lacquered brass trumpet with mother-of-pearl valve buttons and custom mouthpiece",
        "Straight mute and cup mute made of spun aluminum for moody smoky club solos",
        "Leather gig bag lined with plush sheepskin holding valve oil and cleaning snakes",
        "Folded sheet music manuscript of a new bebop jazz composition written in pencil",
        "Glass tumbler of Kentucky bourbon whiskey resting atop the stage piano lid"
      ]
    },
    "French Revolution Rebel Singer": {
      "outfits": [
        "Tattered red revolutionary wool liberty cap (bonnet rouge) with French tricolor cockade",
        "Loose-fitting coarse linen peasant shirt unbuttoned at the chest with rolled-up sleeves",
        "Striped cotton trousers (sans-culottes) held up by rough hemp rope suspenders",
        "Heavy leather blacksmith apron worn over shirt as makeshift street barricade armor",
        "Heavy wooden clogs (sabots) or worn scuffed leather ankle boots with iron nails"
      ],
      "props": [
        "Massive red silk revolutionary battle flag mounted on a heavy wooden pike staff",
        "Single-shot French flintlock pistol tucked securely into the waistband sash",
        "Bundle of printed revolutionary song leaflets with lyrics to \"La Marseillaise\"",
        "Heavy iron crowbar for tearing up cobblestone streets to construct street barricades",
        "Wooden wine canteen filled with rough red table wine for sustaining street fighters"
      ]
    },
    "Gospel Choir Director": {
      "outfits": [
        "Vibrant floor-length choir robe of royal purple satin with gold stole and cuffs",
        "Embroidered gold cross emblem emblazoned across the chest stole of the robe",
        "Crisp white dress shirt with starched collar and gold cufflinks worn beneath robe",
        "Tailored black trousers and mirror-polished black dress oxfords that step to the rhythm",
        "Immaculate white dress gloves worn for directing dynamic vocal entrances and cutoffs"
      ],
      "props": [
        "Tuning pipe with chromatic pitch selector for setting starting keys for the choir",
        "Leather-bound gospel hymnal filled with handwritten four-part vocal arrangements",
        "Small wooden director podium with brass sheet music holder and microphone mount",
        "Embroidered handkerchief used for wiping brow during energetic shouting songs",
        "Wireless lapel microphone transmitting powerful spoken exhortations to the congregation"
      ]
    },
    "Tango Virtuoso Dancer": {
      "outfits": [
        "Sleek backless midnight black silk evening gown with a dangerous thigh-high slit",
        "Bodice embellished with intricate black lace overlay and glittering jet crystals",
        "Delicate red silk rose pinned into sleek swept-back dark hair",
        "Sheer black seam back tights emphasizing graceful long leg lines during kicks",
        "Professional Argentine tango shoes in red patent leather with 3.5-inch stiletto heels"
      ],
      "props": [
        "Antique hand-painted silk fan that snaps open with a sharp, dramatic sound",
        "Pair of castanets made of polished granadillo hardwood for rhythmic hand clapping",
        "Red silk dance scarf that flows through dramatic partner spins and lunges",
        "Small bottle of shoe sole grip lotion to provide traction on slick wooden dance floors",
        "Stemmed crystal glass filled with dark Argentine Malbec wine"
      ]
    },
    "Ragtime Honky-Tonk Pianist": {
      "outfits": [
        "Vertical red-and-white striped bartender vest with polished brass sleeve garters",
        "Crisp white shirt with rolled-up sleeves showing forearm tattoos and wrist mobility",
        "Dark trousers held up by wide black suspenders over scuffed leather work oxfords",
        "Green translucent celluloid visor cap worn tilted to block bright saloon glare",
        "Black bow tie tied loosely around an unbuttoned stiff collar"
      ],
      "props": [
        "Upright honky-tonk piano with exposed hammers and tack-modified bright steel sound",
        "Stack of original ragtime piano sheet music by Scott Joplin with colorful litho covers",
        "Brass tip jar filled with crumpled dollar bills, coins, and poker chips",
        "Heavy mug of draft beer with thick white foam resting on the piano casing",
        "Cast-iron piano tuning wrench and rubber mute wedges for tuning saloon pianos"
      ]
    },
    "Flamenco Soul Bailaora": {
      "outfits": [
        "Traditional tiered ruffled flamenco dress (traje de flamenca) in fiery crimson and black",
        "Form-fitting bodice that hugs the torso before exploding into voluminous ruffled skirts",
        "Heavy silk Manila shawl (mantón de Manila) embroidered with giant red roses and long fringe",
        "Hair pulled into a severe sleek chignon bun pinned with a high tortoiseshell peineta comb",
        "Sturdy black leather flamenco shoes with dozens of tiny nails embedded in toe and heel"
      ],
      "props": [
        "Pair of concert-grade wooden castanets (castañuelas) tuned to high and low pitches",
        "Large hand-held wooden abanico fan with black lace trim that snaps open dramatically",
        "Box of replacement shoemaker nail pins and small cobbler hammer for shoe maintenance",
        "Handmade Spanish acoustic classical flamenco guitar played by accompanying partner",
        "Pouch of crushed chalk for dusting hands before intricate rhythmic finger-snapping"
      ]
    },
    "Goth-Rock Frontman": {
      "outfits": [
        "Floor-length velvet Victorian coat in deep raven black with silver spiderweb buttons",
        "Distressed black mesh shirt worn over pale skin adorned with dark symbolic tattoos",
        "Skin-tight black leather jeans laced with silver eyelets and leather cords down the sides",
        "Towering knee-high platform combat boots with eight chrome buckle straps",
        "Dramatic makeup: heavy black kohl eyeliner, pale white foundation, and black lipstick"
      ],
      "props": [
        "Vintage Shure 55SH chrome \"Elvis-style\" microphone on a heavy cast-iron round base",
        "Heavy silver pendant shaped like an intricate Gothic cathedral rose window",
        "Fog machine remote control toggle for enveloping the stage in thick white mist",
        "Custom black velvet microphone cable coiled with dramatic flair on the stage floor",
        "Silver flask engraved with Gothic script filled with clove-infused spiced rum"
      ]
    },
    "Carnival Accordionist": {
      "outfits": [
        "Colorful patchwork carnival waistcoat adorned with mismatched brass and mother-of-pearl buttons",
        "Loose-fitting cream linen poet shirt with billowy sleeves tied at the wrists with ribbon",
        "Striped cotton trousers tucked into soft brown leather ankle boots with bells",
        "Felt bowler hat decorated with playing cards, rooster feathers, and shiny gears",
        "Red-and-white polka dot silk scarf knotted playfully around the neck"
      ],
      "props": [
        "Chromatic piano accordion with polished red pearloid casing and hand-painted floral bellows",
        "Leather accordion shoulder harness straps with padded velvet backing",
        "Tambourine with natural goatskin head and brass jingles played with the foot",
        "Woven wicker collection basket decorated with colorful ribbons for audience tips",
        "Set of harmonica reeds and pitch pipes in a fitted wooden carrying case"
      ]
    },
    "Medieval Court Minstrel": {
      "outfits": [
        "Bi-colored parti-colored wool doublet in saffron yellow and deep forest green",
        "Fitted wool hose in contrasting red and green tucked into soft leather turnshoes",
        "Velvet minstrel cap cocked to the side and adorned with a long silver pheasant feather",
        "Supple deerskin belt with a brass buckle holding a leather pouch and dagger",
        "Linen under-tunic with scalloped dagged hem visible beneath the wool doublet"
      ],
      "props": [
        "Eight-course Renaissance lute crafted from maple wood with an intricate carved rosette",
        "Carved wooden recorder flute made of polished boxwood producing sweet melodic tones",
        "Leather-bound illuminated songbook containing handwritten courtly love ballads",
        "Pair of brass finger cymbals and a small wooden tabor drum with stick",
        "Velvet pouch filled with silver coins presented by generous royal court nobles"
      ]
    },
    "Reggae Roots Singer": {
      "outfits": [
        "Bright red, gold, and green knitted wool Tam hat gathering long, majestic dreadlocks",
        "Comfortable military fatigue field shirt with embroidered Lion of Judah patch on chest",
        "Distressed faded denim jeans with colorful fabric patches sewn over knees",
        "Comfortable brown leather desert boots with quiet crepe rubber soles",
        "Beaded Rastafarian wristbands and carved wooden peace medallion on a leather cord"
      ],
      "props": [
        "Vintage ribbon vocal microphone delivering warm, soulful acoustic vocal tones",
        "Carved Nyabinghi wooden funde drum with natural animal hide head and rope lacing",
        "Heavy bass guitar with flat-wound strings for deep, resonant dub basslines",
        "Smoldering stick of fragrant frankincense incense resting in a brass bowl",
        "Wooden walking staff carved with biblical verses and African spiritual symbols"
      ]
    },
    "Synthwave Pop Star": {
      "outfits": [
        "Futuristic oversized holographic metallic jacket with illuminated cyan neon trim",
        "Glossy black vinyl leggings that reflect vibrant stage lasers and LED screens",
        "High-top retro sneakers with glowing LED light-up translucent soles",
        "Geometric visor sunglasses with animated programmable pixel LED displays",
        "Cropped metallic silver crop top with reflective prism coating"
      ],
      "props": [
        "Custom keytar synthesizer with shoulder strap and touch-sensitive pitch ribbon",
        "Wireless in-ear monitor receiver pack clipped securely to the waistband",
        "Rack of analog polyphonic synthesizers glowing with retro-futuristic arcade LEDs",
        "Handheld retro boombox with dual cassette decks and chrome graphic equalizers",
        "Neon pink drumsticks with built-in motion sensors that trigger synth drums in air"
      ]
    }
  },
  "Samurai": {
    "Feudal Daimyo Lord": {
      "outfits": [
        "Magnificent lacquered samurai armor (O-yoroi) laced with gold and royal blue silk cords",
        "Imposing kabuto helmet adorned with a massive gilded crescent moon crest (maedate)",
        "Opulent silk brocade haori coat emblazoned with the family clan mon crest on the back",
        "Lacquered iron shoulder guards (sode) and thigh guards (haidate) trimmed with gold leaf",
        "Bear-fur samurai war boots (tsuranuki) designed for mounted cavalry warfare"
      ],
      "props": [
        "Masterpiece ancestral katana sword forged by Masamune in a gold-lacquered scabbard",
        "Solid iron war fan (tessen) used for signaling troop maneuvers on the battlefield",
        "Commander baton (saihai) made of lacquered wood with strips of white horsehair",
        "Detailed topographic folding map of feudal Japanese provinces and mountain castles",
        "Gold-lacquered sake cup (sakazuki) used for swearing pre-battle oaths of loyalty"
      ]
    },
    "Ronin Wanderer": {
      "outfits": [
        "Threadbare indigo-dyed cotton kimono (kosode) with frayed hems and patched shoulders",
        "Woven straw conical hat (sandogasa) worn low to obscure facial features from pursuers",
        "Faded black hakama trousers tied with a simple woven cotton obi sash",
        "Traditional woven straw sandals (waraji) bound tightly to bare feet with rice straw cords",
        "Weathered wool traveling cape (manto) worn against biting mountain winds"
      ],
      "props": [
        "Battle-tested steel katana and companion wakizashi sword (daisho) thrust through the obi",
        "Hollowed bamboo walking staff with a concealed razor-sharp steel spearhead inside",
        "Cured bamboo water flask (hyotan gourd) filled with rough country sake",
        "Leather coin pouch containing only three copper mon coins and a pair of dice",
        "Whetstone sharpening stone and clove oil bottle for maintaining sword edges in camp"
      ]
    },
    "Kunoichi Shadow Assassin": {
      "outfits": [
        "Form-fitting dark indigo shinobi-shozoku outfit designed for silent nocturnal movement",
        "Black cloth face mask (zukin) leaving only sharp, discerning eyes exposed",
        "Lightweight blackened chainmail (kusari) vest concealed invisibly beneath tunic",
        "Flexible split-toe ninja footwear (jikatabi) with silent rubber-coated soles",
        "Concealed wrist wraps holding slim throwing darts and poison-coated needles"
      ],
      "props": [
        "Pair of blackened steel kunai knives used as climbing pitons, prying tools, and weapons",
        "Set of eight-pointed steel throwing stars (shuriken) in a silent canvas pouch",
        "Ceramic smoke bomb that detonates in a thick cloud of sulfurous blinding smoke",
        "Spool of high-tensile black silk wire with a weighted steel hook for scaling castle walls",
        "Small porcelain vial of lethal nightshade poison for coating blade tips"
      ]
    },
    "Onna-Bugeisha Heroine": {
      "outfits": [
        "Elegant yet practical crimson and white silk warrior kimono with shortened sleeves",
        "Lacquered leather chest cuirass (do) molded to allow swift spear-handling thrusts",
        "Pleated black hakama trousers tied high to prevent tripping during rapid footwork",
        "Reinforced silk wrist guards (kote) bound with waxed cords to shield forearms",
        "Traditional straw waraji sandals laced securely over white split-toe tabi socks"
      ],
      "props": [
        "Six-foot curved naginata polearm with a gleaming high-carbon steel blade and silk tassel",
        "Concealed kaiken dagger nestled inside the kimono breast fold for self-defense",
        "Small lacquered folding fan adorned with red plum blossoms and steel inner ribs",
        "Ancestral white silk headband (hachimaki) inscribed with the kanji for \"indomitable\"",
        "Porcelain cosmetics dish filled with traditional crimson safflower lip pigment"
      ]
    },
    "Zen Archer (Kyudo Master)": {
      "outfits": [
        "Pure white cotton kyudo gi top with clean open collar and wide shooting sleeves",
        "Midnight black pleated hakama trousers tied with traditional four-fold obi cords",
        "Supple deerskin three-finger archery shooting glove (yugake) with hardened resin thumb",
        "White cotton split-toe tabi socks worn on polished wooden dojo training floors",
        "Simple cotton headband keeping focused eyes clear of sweat during meditation"
      ],
      "props": [
        "Seven-foot asymmetric bamboo and mulberry wood longbow (yumi) treated with natural lacquer",
        "Woven bamboo quiver (yazutsu) holding ten feather-fletched bamboo arrows (ya)",
        "Traditional white target paper (mato) marked with concentric black aiming rings",
        "Block of natural tree rosin and hemp bowstring conditioning wax",
        "Stick of burning sandalwood incense used for timing breathing meditation before release"
      ]
    },
    "Shinobi Infiltrator": {
      "outfits": [
        "Reversible dark blue and autumn leaf camouflage stealth tunic with silent seams",
        "Lightweight blackened steel forearm bracers (kote) equipped with concealed wire reels",
        "Reinforced climbing trousers with hidden thigh pockets for lock picks and caltrops",
        "Split-toe climbing boots with woven straw soles for noiseless walking across nightingale floors",
        "Dark linen hood wrapping head and lower jaw against recognition and night chill"
      ],
      "props": [
        "Straight-bladed ninjato short sword with a square iron guard used as a climbing foothold",
        "Forged steel grappling hook (kaginawa) with thirty feet of braided horsehair climbing rope",
        "Pouch of sharp four-pointed steel caltrops (tetsubishi) dropped to puncture pursuer feet",
        "Brass hollow-pipe blowgun (fukiya) loaded with paralyzing poison-tipped paper darts",
        "Handheld bamboo water-pipe snorkel (mizugumo) for breathing underwater in castle moats"
      ]
    },
    "Master Swordsmith": {
      "outfits": [
        "Heavy white cotton smithing tunic stained with charcoal dust and red forge sparks",
        "Heavy indigo-dyed work apron tied tightly around waist with thick rope cord",
        "Traditional eboshi hat worn during sacred ritual metal smelting and quenching",
        "Split-cowhide blacksmith arm guards protecting forearms from molten slag",
        "Stout wooden geta clogs elevating feet off hot forge slag and charcoal floors"
      ],
      "props": [
        "Heavy steel forging hammer with balanced wooden handle for folding tamahagane steel",
        "Clay-coated katana blade blank ready for the differential heat-treating quench (yaki-ire)",
        "Sacred shimenawa rice-straw rope with hanging white paper zigzags (shide) over the forge",
        "Pine-charcoal bin filled with selected high-grade tamahagane jewel-steel ore chunks",
        "Water trough filled with mountain spring water for quenching red-hot sword blades"
      ]
    },
    "Yamabushi Mountain Monk": {
      "outfits": [
        "Heavy coarse hemp monk robe in saffron yellow worn over white travel undergarments",
        "Distinctive small black pillbox hat (tokin) strapped to the forehead with cord",
        "Padded vest adorned with six large fluffy woolen pom-poms (yuigesa) across chest",
        "Heavy straw sandals reinforced with deerskin for traversing treacherous mountain trails",
        "Beaded rosary necklace made of 108 polished mountain peach pit beads"
      ],
      "props": [
        "Conch shell trumpet (horagai) fitted with a bronze mouthpiece for blowing mountain signals",
        "Six-foot iron-ringed monk staff (shakujo) with jangling brass rings that ward off predators",
        "Curved mountain sickle-sword (naginata) used for defense against mountain bandits",
        "Wooden travel altar box containing consecrated esoteric Buddhist sutra scrolls",
        "Gourd canteen filled with pure glacier meltwater from sacred mountain summits"
      ]
    },
    "Sohei Warrior Monk": {
      "outfits": [
        "Pure white linen cowl wrapped completely around head and neck leaving only eyes visible",
        "Heavy iron-scale armor (haramaki) worn beneath flowing saffron and white monastic robes",
        "Layered pleated black hakama trousers tucked into high white canvas shin wraps",
        "Heavy wooden geta sandals or reinforced waraji straw sandals for charging into battle",
        "Wide braided rope sash tied around waist holding prayer beads and sidearm blade"
      ],
      "props": [
        "Massive eight-foot naginata polearm with an eighteen-inch curved razor-sharp blade",
        "Heavy iron monk club (kanabo) studded with blunt iron knobs for crushing enemy armor",
        "Beaded prayer rosary carved from sacred bodhi tree seeds wrapped around weapon wrist",
        "Temple battle banner mounted on a back pole bearing sacred Buddhist battle mantras",
        "Bronze temple bell striker mallet used for summoning warrior monks to the front gate"
      ]
    },
    "Edo City Guard Officer": {
      "outfits": [
        "Crisp dark blue uniform haori coat featuring the official Tokugawa shogunate crest",
        "Reinforced chainmail-lined vest (kusari katabira) worn beneath outer uniform",
        "Dark cotton hakama trousers with tailored pleats over clean white split-toe tabi",
        "Lacquered straw patrol hat (jingasa) with the gold shogunate crest painted on front",
        "Leather duty belt with dedicated holsters for non-lethal apprehension tools"
      ],
      "props": [
        "T-shaped iron truncheon (jutte) with a defensive sword-hook prong for trapping katana blades",
        "Two-pronged man-catcher pole (sasumata) for pinning dangerous armed suspects to walls",
        "Long-handled sleeve-entangler pole (sodegarami) covered in barbed iron hooks",
        "Paper lantern mounted on a bamboo pole with the district police precinct crest",
        "Official wooden arrest warrant wooden tablet stamped with the Shogunate official seal"
      ]
    },
    "Tea Ceremony Master": {
      "outfits": [
        "Immaculate silk montsuki kimono in muted charcoal gray adorned with five family mon crests",
        "Formal striped silk hakama trousers pressed with razor-sharp ceremonial pleats",
        "Fine white silk under-kimono with pristine white collar framing the neck",
        "Clean white split-toe tabi socks worn for walking softly on natural tatami mats",
        "Simple folded silk fan (sensu) held discreetly in the right hand during formal greetings"
      ],
      "props": [
        "Ancient raku tea bowl (chawan) crafted with intentional wabi-sabi imperfect beauty",
        "Finely carved single-joint bamboo tea scoop (chashaku) for measuring powdered matcha",
        "Delicate split-bamboo tea whisk (chasen) with eighty curved fine bamboo tines",
        "Cast-iron kettle (tetsubin) whistling softly atop a bed of glowing white charcoal ash",
        "Lacquered tea caddy (natsume) holding premium stone-ground Uji green tea powder"
      ]
    },
    "Duelist Master of the Blade": {
      "outfits": [
        "Simple undyed linen kimono showing sweat stains from ten thousand hours of practice",
        "Faded dark hakama trousers tied with a weathered raw silk obi belt",
        "Straw sandals bound with hemp cords worn smooth at the ball of the foot from pivot turns",
        "White cotton cloth headband (hachimaki) tied tightly around brow to capture sweat",
        "Sleeves tied back with a purple cord (tasuki) to free the arms for lightning-fast draws"
      ],
      "props": [
        "Hand-forged steel katana with a pristine mirror-polished edge and subtle hamon wave line",
        "Solid red-oak wooden training sword (bokken) balanced perfectly for full-contact kata",
        "Silk sword-cleaning cloth and container of fine uchiko polishing powder",
        "Wooden scabbard (saya) finished with traditional matte black roiro lacquer",
        "Small ceramic flask of fragrant camellia oil for rust-proofing high-carbon steel"
      ]
    },
    "Castle Siege Commander": {
      "outfits": [
        "Heavy red-lacquered iron plate armor (tosei-gusoku) with bullet-resistant breastplate",
        "Magnificent kabuto helmet crowned with golden dragon horns and red yak-hair fringe",
        "Heavy silk commander surcoat (jinbaori) with gold brocade dragon motifs on the back",
        "Segmented iron arm guards and thigh plates designed to withstand artillery shrapnel",
        "Heavy leather riding boots reinforced with riveted brass studs on the shins"
      ],
      "props": [
        "Matchlock arquebus musket (tanegashima) with brass serpentine firing lock mechanism",
        "Lacquered wooden powder flask with brass measuring spout for quick reloading",
        "Detailed castle architectural blueprint showing moats, gatehouses, and blind spots",
        "Brass signaling trumpet for coordinating siege cannon bombardments across castle walls",
        "Heavy iron war fan inscribed with tactical Sun Tzu military stratagems"
      ]
    },
    "Yakuza Syndicate Boss": {
      "outfits": [
        "Bespoke silk kimono worn loosely to reveal full-body irezumi dragon and koi tattoos",
        "Heavy black silk haori coat lined with a hidden hand-painted painting of a fierce tiger",
        "Fine striped silk hakama trousers over polished wooden two-tooth geta clogs",
        "Wide gold-threaded obi sash wrapped tightly around the waist",
        "Gold signet ring worn on the pinky finger (or missing pinky finger from yubitsume ritual)"
      ],
      "props": [
        "Short concealed wakizashi sword hidden inside a carved natural bamboo cane (shikomizue)",
        "Pair of bone gambling dice and a lacquer cup used for high-stakes cho-han games",
        "Wooden gambling account ledger recording loans, territories, and syndicate tributes",
        "Thick stack of gold ryo coins tied in an embroidered silk money pouch",
        "Porcelain sake decanter and small cups for conducting sakazuki brotherhood ceremonies"
      ]
    },
    "Shinto Shrine Priestess": {
      "outfits": [
        "Pure white kimono top (kosode) symbolizing spiritual purity and dedication to the kami",
        "Bright scarlet red pleated hakama trousers (hibakama) reaching down to the ankles",
        "Hair gathered in a long low ponytail bound with traditional white washi paper cords",
        "Clean white split-toe tabi socks worn for walking softly on polished cedar floorboards",
        "Delicate floral hair ornaments crafted from silver wire, pearls, and red silk ribbons"
      ],
      "props": [
        "Ceremonial Kagura bell wand (suzu) with three tiers of brass bells and five-colored ribbons",
        "Purification wand (haraegushi) made of a wooden staff with streaming white paper zigzags",
        "Wooden sacred bow (azusa yumi) used for shooting spiritual arrows to banish demons",
        "Porcelain offering dish filled with polished white rice, pure salt, and sacred water",
        "Lacquered wooden box containing wooden fortune slips (omikuji) and protective amulets"
      ]
    },
    "Kabuki Theatrical Actor": {
      "outfits": [
        "Towering multi-layered silk kimono with padded hems and gold bullion dragon embroidery",
        "Dramatic kumadori stage makeup: stark white base with bold red and black warrior lines",
        "Massive flowing theatrical lion wig of pure white or scarlet horsehair reaching to the knees",
        "Wide gold-brocade obi sash tied in an enormous dramatic bow at the back",
        "High black-lacquered platform geta clogs designed to accentuate grand stage poses (mie)"
      ],
      "props": [
        "Pair of large stage folding fans painted with dramatic rising suns and cherry blossoms",
        "Wooden stage clappers (hyoshigi) struck together rapidly to signal dramatic climaxes",
        "Props sword with an oversized wooden blade and gold foil fittings for stage combat",
        "Intricately carved Noh demon mask (hannya) expressing terrifying theatrical rage",
        "Makeup mirror kit containing traditional rice powder, vermilion pigment, and makeup brushes"
      ]
    },
    "Blind Swordsman Masseuse": {
      "outfits": [
        "Simple indigo-dyed hemp traveling kimono with worn sleeves and patched knees",
        "Woven bamboo hat tied with a faded cloth cord worn tilted to shade sightless eyes",
        "Plain dark cotton hakama tied with a simple woven sash",
        "Sturdy straw waraji sandals worn over bare feet coated with road dust",
        "Simple cotton shoulder pack holding massage oils, acupuncture needles, and rice cakes"
      ],
      "props": [
        "Cane sword (shikomizue) with a natural bamboo exterior hiding a razor-sharp inverted blade",
        "Set of silver acupuncture needles in a velvet roll used for healing and tactical pressure points",
        "Pair of weighted gambling dice for detecting cheating dice-rollers in gambling dens",
        "Clay bottle of soothing herbal massage oil used for legitimate masseuse trade",
        "Small wooden massage tapping hammer used for relieving stiff shoulder muscles"
      ]
    },
    "Nightingale Floor Architect": {
      "outfits": [
        "Practical navy blue carpenter jacket (happi) with carpentry guild crest on back",
        "Durable cotton work trousers with reinforced double knees for kneeling on floor joists",
        "Cotton split-toe worker boots (jikatabi) with rubber soles for gripping timber frames",
        "Wide leather tool belt fitted with specialized chisels, gauges, and marking pens",
        "Indigo sweatband tied tightly around forehead to keep sawdust out of eyes"
      ],
      "props": [
        "Set of Japanese pull saws (nokogiri) with razor-sharp hardened steel teeth",
        "Precision ink marking line (sumitsubo) carved from wood shaped like a turtle",
        "Forged steel mortise chisels (oiri nomi) with white oak handles and steel striking hoops",
        "Architectural scroll blueprints detailing secret acoustic squeaking floor clamps",
        "Wooden pitch box containing dried pine resin and iron clamps for tuning floor squeaks"
      ]
    },
    "Falconer to the Shogun": {
      "outfits": [
        "Fine green and brown silk hunting kimono tailored for outdoor equestrian pursuits",
        "Heavy leather hawking gauntlet worn on the left arm to protect from razor-sharp bird talons",
        "Tailored riding hakama trousers designed for mounting spirited Japanese horses",
        "High leather falconry boots with reinforced toe caps and supple ankle flex",
        "Silk hunting jacket embroidered with the three-hollyhock mon crest of the Shogun"
      ],
      "props": [
        "Trained Japanese mountain hawk-eagle perched proudly upon the heavy leather gauntlet",
        "Intricately dyed leather falconry hood (zukin) adorned with tiny silk pompoms",
        "Small silver falconry bells (suzu) attached to the bird tail feathers with leather bewits",
        "Lacquered wooden falconry lure (hadori) shaped like a bird with real pheasant wings",
        "Pouch of fresh quail meat strips used for rewarding successful high-altitude strikes"
      ]
    },
    "Fallen Samurai (Akunin)": {
      "outfits": [
        "Scarred and broken black armor plates laced with frayed and bloodstained red cords",
        "Battered kabuto helmet missing its crest with deep sword gouges in the iron bowl",
        "Dark tattered kimono with burned edges worn beneath rusted chainmail",
        "Mismatched armor greaves tied with rough hemp rope around bruised shins",
        "Heavy war boots caked with ash and mud from burned mountain villages"
      ],
      "props": [
        "Heavy notched katana sword with dried blood in the fuller and a worn cord grip",
        "Heavy two-handed war cleaver forged from broken naginata blades",
        "Pouch of stolen gold koban coins taken from ambushed merchant caravans",
        "Terrifying broken half-mask (mempo) painted with a jagged demon grin",
        "Flask of fiery distilled liquor used for dulling pain and celebrating cruel victories"
      ]
    }
  },
  "Cosmic Horror": {
    "Miskatonic Professor": {
      "outfits": [
        "Heavy brown tweed three-piece suit with leather elbow patches and ink-stained cuffs",
        "High-collared cream Oxford shirt with a frayed silk necktie tied in a crooked knot",
        "Pinstriped wool trousers with pockets bulging with fossil fragments and yellowed notes",
        "Heavy wool overcoat in dark charcoal with deep pockets for field notebooks",
        "Worn leather oxford shoes with scuffed toes and salt-stained welts from Arkham docks"
      ],
      "props": [
        "Leather-bound handwritten translation notebook containing excerpts from the Necronomicon",
        "Solid brass magnifying glass with 10x magnification for examining ancient basalt carvings",
        "Small snub-nosed .32 caliber revolver loaded with six hollow-point rounds for peace of mind",
        "Handheld brass oil storm lantern with spare wick and matches in a tin box",
        "Glass vial of smelling salts used to recover consciousness after eldritch revelations"
      ]
    },
    "Eldritch Cult High Priest": {
      "outfits": [
        "Floor-sweeping ceremonial robe of iridescent dark green silk that shimmers like fish scales",
        "High-peaked ceremonial cowl hood lined with deep purple velvet concealing the face in shadow",
        "Heavy gold pectoral necklace depicting an ancient cephalopod entity with emerald eyes",
        "Wide embroidered silk sash covered in alien non-Euclidean geometric glyphs",
        "Soft velvet ceremonial slippers that leave damp, briny footprints behind"
      ],
      "props": [
        "Wavy-bladed sacrificial dagger forged from non-terrestrial meteoric black iron",
        "Carved soapstone idol of Great Cthulhu with tentacled visage and bat-like wings",
        "Ancient parchment scroll containing the unholy chant: \"Ph'nglui mglw'nafh Cthulhu...\"",
        "Bronze censer emitting thick, sweet smoke of black lotus and dry sea kelp incense",
        "Polished obsidian scrying bowl filled with dark seawater for communicating with the Deep Ones"
      ]
    },
    "Deep-Sea Diver (Innsmouth)": {
      "outfits": [
        "Heavy vulcanized rubber diving suit with reinforced seams encrusted with dried sea salt",
        "Massive spherical copper diving helmet with three circular thick glass viewports",
        "Heavy lead-weighted chest and back ballast plates suspended by corroded brass chains",
        "Massive lead-soled brass diving boots weighing thirty pounds each for walking ocean floors",
        "Reinforced rubber umbilical air hose connected to a surface pump on an abandoned schooner"
      ],
      "props": [
        "Heavy brass diving knife with serrated sawback spine in a threaded bronze leg sheath",
        "Submersible battery-powered search lantern with heavy bullseye glass lens",
        "Handheld pneumatic speargun powered by compressed air for warding off abyssal horrors",
        "Ancient carved stone bas-relief tablet brought up from the sunken ruins of R'lyeh",
        "Glass specimen jar containing a writhing, bioluminescent deep-sea worm with human teeth"
      ]
    },
    "Asylum Inmate Painter": {
      "outfits": [
        "Coarse canvas asylum straightjacket with frayed straps and leather buckle closures",
        "Ragged white linen hospital trousers stained with charcoal, black ink, and dried blood",
        "Bare feet with blackened fingernails and charcoal dust ground into callused soles",
        "Disheveled unwashed hair and wild, bloodshot eyes that have stared into the void",
        "Bruised wrists showing ligature marks from leather hospital bed restraints"
      ],
      "props": [
        "Charcoal sticks and crushed chalk used for drawing cyclopean cityscapes on padded cell walls",
        "Canvas oil painting depicting a swirling purple vortex opening in the night sky",
        "Secretly hoarded spoon with handle filed down into a sharp point for self-defense",
        "Torn Bible with all holy names carefully crossed out and replaced with alien glyphs",
        "Handwritten diary filled with frantic descriptions of the piper music beyond the stars"
      ]
    },
    "Antique Dealer Occultist": {
      "outfits": [
        "Vintage dark velvet smoking jacket with quilted satin lapels and bone buttons",
        "Tailored pinstripe trousers with suspenders and deep pockets for magnifying loupes",
        "High-collared black shirt unbuttoned to reveal a strange jade talisman on a silver chain",
        "Soft leather indoor slippers with quiet soles for pacing through dusty antique aisles",
        "Round tortoiseshell reading spectacles perched at the end of a long, inquisitive nose"
      ],
      "props": [
        "Locked glass display case containing rare cursed antiquities and Sumerian cylinder seals",
        "Solid gold talisman carved with the Elder Sign to ward off extradimensional entities",
        "Leather-bound auction ledger recording transactions with strange travelers from Innsmouth",
        "Brass microscope for inspecting microscopic glyphs carved on ancient meteorite shards",
        "Heavy cast-iron safe containing a fragment of the original Arabic Al-Azif manuscript"
      ]
    },
    "Lighthouse Keeper": {
      "outfits": [
        "Heavy dark navy wool pea coat with salt-encrusted collar and anchor buttons",
        "Thick hand-knitted woolen fisherman turtleneck sweater in dark charcoal gray",
        "Heavy duck-canvas work trousers stiffened with brine and grease from the light mechanism",
        "Heavy oiled-leather boots with deep lugged soles for climbing spiral iron stairs",
        "Knitted wool watchman cap pulled low over ears against howling sea gales"
      ],
      "props": [
        "Heavy brass clockwork winding key for maintaining the rotation of the giant Fresnel lens",
        "Can of whale oil and box of long sulfur matches for lighting the lighthouse burner wick",
        "Lighthouse daily logbook filled with increasingly erratic entries about things climbing the cliffs",
        "Brass handheld telescope for scanning stormy seas for unnatural glowing green lights",
        "Double-barrel 10-gauge shotgun loaded with heavy buckshot kept beside the light room door"
      ]
    },
    "Antarctic Expedition Doctor": {
      "outfits": [
        "Heavy sub-zero polar parka lined with wolf fur and stained with strange yellow ichor",
        "Insulated polar bib trousers with reinforced knee patches for working in ice tunnels",
        "Fleece-lined balaclava face mask with breathable vent, frosted with frozen breath",
        "Heavy seal-skin mittens with neck harness cords to prevent dropping in crevasses",
        "Extreme-cold rubberized mukluk boots rated for eighty degrees below zero"
      ],
      "props": [
        "Medical dissection kit with bone saws, scalpels, and specimen jars for alien autopsies",
        "Glass sample tube containing frozen black fluid extracted from an Elder Thing specimen",
        "Handheld geological ice pick with hardened steel pick and adze blade",
        "Notebook of anatomical sketches depicting five-lobed alien organisms found in the ice",
        "Portable Primus kerosene stove for melting ice and sterilizing surgical instruments"
      ]
    },
    "Dreamlands Traveler": {
      "outfits": [
        "Flowing bohemian silk robes patterned with swirling celestial nebulae and silver moons",
        "Layered gossamer shawls that billow gently even in the absence of wind",
        "Soft velvet traveling cloak lined with midnight blue satin embroidered with silver stars",
        "Bare feet or soft velvet slippers that leave no footprints on the enchanted grass",
        "Pouch of strange iridescent silver coins minted in the fantastic city of Celephaïs"
      ],
      "props": [
        "Carved silver key that unlocks the seventy steps of light slumber and the Gates of Deeper Slumber",
        "Porcelain flask filled with the sweet dream-wine of Pnath that induces vivid astral projection",
        "Handheld brass astrolabe for navigating the shifting constellations of the Dreamlands",
        "Journal of dream cartography mapping the Enchanted Wood, the river Oukranos, and Kadath",
        "Small jade flute that plays strange otherworldly melodies when blown"
      ]
    },
    "Arkham Sanitarium Nurse": {
      "outfits": [
        "Starched white nurse uniform dress with stiff standing collar and pearl buttons",
        "Crisp white linen nurse cap pinned securely to swept-back hair with bobby pins",
        "White cotton apron with deep pockets for holding keys, sedatives, and gauze rolls",
        "White nursing support stockings and comfortable rubber-soled nursing duty shoes",
        "Silver nurse watch pinned upside-down on the left lapel for timing patient pulses"
      ],
      "props": [
        "Heavy steel ring of keys granting access to the violent ward in the basement annex",
        "Glass syringe and metal carry case loaded with potent chloral hydrate sedatives",
        "Leather restraint straps with heavy brass buckles for securing thrashing patients",
        "Clipboard with patient observation logs noting unnatural nightly screaming in cell 13",
        "Pocket Bible with a pressed four-leaf clover kept for personal spiritual protection"
      ]
    },
    "Private Investigator (Arkham)": {
      "outfits": [
        "Rumpled charcoal tweed overcoat with frayed cuffs and tobacco-stained collar",
        "Felt fedora hat pulled low over tired, bloodshot eyes that have seen too much",
        "Worn wool suit jacket with unbuttoned vest and loosened dark necktie",
        "Scuffed leather dress shoes with worn-down heels from endless cobblestone stakeouts",
        "Stout leather belt with a holster for a concealed service revolver on the hip"
      ],
      "props": [
        ".38 Special Colt Police Positive revolver with six rounds in the cylinder",
        "Spiral-bound case notebook filled with suspect interviews, street maps, and occult sketches",
        "Brass Zippo lighter and a battered tin of unfiltered Chesterfield cigarettes",
        "Pewter hip flask filled with rye whiskey for steadying trembling hands",
        "Torn photograph of a missing Arkham University student last seen near the river bluffs"
      ]
    },
    "Alien Hybrid Villager": {
      "outfits": [
        "Mismatched, ill-fitting coarse woolen fisherman sweater with frayed collar and cuffs",
        "Stained canvas work trousers tied with rough hemp rope instead of a belt",
        "Wide-brimmed oilskin fisherman hat pulled down low to shade wide, unblinking fish eyes",
        "High rubber boots with mud-stained soles smelling strongly of rotting sea kelp and dead fish",
        "Heavy wool scarf wrapped tightly around the throat to conceal deep gill slits in neck"
      ],
      "props": [
        "Heavy rusted iron fish-scaling knife with curved bone handle in a wooden sheath",
        "Woven wicker basket containing strange deep-sea fish with bioluminescent fins",
        "Antique gold piece of bizarre non-human craftsmanship depicting sea monsters",
        "Carved bone effigy of Father Dagon worn secretly beneath the woolen sweater",
        "Heavy iron key to the padlocked Esoteric Order of Dagon meeting hall door"
      ]
    },
    "Forbidden Grimoire Translator": {
      "outfits": [
        "Dark velvet scholar robe with wide sleeves and hood, lined with faded silk",
        "High-collared linen shirt with ink-stained collar and bone buttons",
        "Tailored dark wool trousers tucked into soft leather slippers",
        "Magnifying reading spectacles with dark amber-tinted lenses to protect from cursed text glare",
        "Soft white cotton handling gloves used for turning hundred-year-old vellum pages"
      ],
      "props": [
        "Heavy iron-bound copy of the \"De Vermis Mysteriis\" chained securely to a reading desk",
        "Bottle of permanent iron-gall ink and fine steel dip pens for transcribing alien scripts",
        "Bronze incense burner filled with burning sage and frankincense to ward off possessing spirits",
        "Handwritten lexicon translating ancient Aklo and R'lyehian glyphs into Latin",
        "Silver hand bell used for ringing emergency alerts if an entity begins manifesting"
      ]
    },
    "Underground Speleologist": {
      "outfits": [
        "Heavy-duty abrasion-resistant Cordura exploration suit with mud stains and cave slime",
        "Rigid caving helmet equipped with dual ultra-bright LED headlamps and battery pack",
        "Neoprene elbow and knee protectors strapped over the exterior of the caving suit",
        "Heavy waterproof rubber wellington boots with deep mud-gripping lugged tread",
        "Chest harness rigged with specialized ascenders and descending gear for deep shafts"
      ],
      "props": [
        "Mechanical ascender and descender system for descending bottomless subterranean abysses",
        "Handheld radiation and air-quality gas detector with crackling Geiger speaker",
        "High-powered halogen searchlight for illuminating cyclopean subterranean cavern pillars",
        "Geological rock hammer for chipping samples off strange non-terrestrial rock formations",
        "Spool of luminous yellow guideline cord for marking the way back to the surface"
      ]
    },
    "Occult Bibliophile": {
      "outfits": [
        "Classic three-piece dark wool suit with velvet collar trim and brass watch chain",
        "Fine linen dress shirt with starched wing collar and silk ascot tie",
        "Tailored charcoal trousers over polished leather balmoral boots",
        "Heavy cashmere overcoat in deep raven black for visiting secretive private auctions",
        "Tortoiseshell reading glasses on a delicate gold chain around the neck"
      ],
      "props": [
        "First-edition copy of \"Cultes des Goules\" by the Comte d'Erlette in a velvet slipcase",
        "Ivory-handled bone paper knife used for carefully opening uncut historic book leaves",
        "Solid brass magnifying glass with 8x triplet lens for inspecting printer colophons",
        "Leather briefcase with double brass combination locks holding rare occult manuscripts",
        "Private auction catalog marked with secret bidding codes for forbidden book lots"
      ]
    },
    "Mad Astrologer": {
      "outfits": [
        "Floor-length midnight blue velvet robe embroidered with gold constellations and astrological sigils",
        "Pointed astrological scholar cap adorned with silver crescent moons and glass beads",
        "Layered silk sashes wrapped around the waist holding brass measuring instruments",
        "Soft leather slippers embroidered with silver stars on the toes",
        "Wild untrimmed gray beard and hair adorned with small brass constellation charms"
      ],
      "props": [
        "Massive brass celestial telescope pointed at the dark void between the stars",
        "Handheld brass astrolabe and planisphere for tracking the alignment of the dread stars",
        "Leather-bound astrological ledger filled with calculations for when the stars will be right",
        "Horoscope chart for the cosmos showing the impending return of the Great Old Ones",
        "Hourglass filled with glowing luminescent sand from the plateau of Leng"
      ]
    },
    "Alien Abductee": {
      "outfits": [
        "Disheveled civilian flannel shirt worn over a faded gray t-shirt with stretched collar",
        "Faded blue denim jeans with grass stains and scorch marks around the cuffs",
        "Mismatched socks and unlaced sneakers showing signs of running through dense woods",
        "Distressed military field jacket with empty pockets and torn lining",
        "Bruised neck showing small triangular puncture scars glowing faintly under blacklight"
      ],
      "props": [
        "Small metallic implant removed from behind the ear, resting in a glass specimen vial",
        "Audio voice recorder containing hypnotic regression therapy sessions describing the grey beings",
        "Battered polaroid camera with blurry photographs of glowing disc-shaped craft in night sky",
        "Notebook filled with compulsive, repetitive hand-drawn maps of the Zeta Reticuli star system",
        "Handheld radio that emits strange static pulses whenever approaching UFO landing sites"
      ]
    },
    "Wharf Longshoreman": {
      "outfits": [
        "Heavy wool cable-knit fisherman sweater smelling of diesel fuel, salt water, and fish oil",
        "Heavy oilskin waterproof overalls with heavy brass buckle suspenders over boots",
        "Heavy steel-toed rubber dock boots with slip-resistant traction soles for slimy piers",
        "Frayed canvas flat cap pulled down against icy North Atlantic drizzle",
        "Heavy split-cowhide work gloves stiffened with seawater and fish scales"
      ],
      "props": [
        "Heavy forged-steel cargo hook with turned wooden handle for hauling wooden crates",
        "Heavy crowbar used for prying open suspicious sealed shipping crates from South America",
        "Kerosene hurricane lantern with brass wire cage for night shifts on the foggy pier",
        "Flask of cheap rum shared among dockworkers during midnight cargo unloading",
        "Shipping manifest clipboard listing unmarked wooden boxes consigned to the university museum"
      ]
    },
    "Gargoyle Stone Carver": {
      "outfits": [
        "Heavy split-leather stonemason apron scarred with stone chips and chisel cuts",
        "Coarse linen work smock with sleeves rolled high over muscular dust-coated forearms",
        "Heavy duck-canvas work trousers reinforced with double front knee patches",
        "Stout steel-toed leather work boots with thick soles to resist falling stone blocks",
        "Protective wire-mesh safety goggles shielding eyes from flying granite shards"
      ],
      "props": [
        "Set of hardened carbon-steel stone carving chisels, gouges, and pointing tools in a canvas roll",
        "Three-pound forged steel mason hammer with balanced hickory handle",
        "Unfinished granite gargoyle carving whose grotesque features seem to shift in the dark",
        "Sketchbook filled with designs of non-Euclidean architectural arches and alien faces",
        "Plaster cast of a strange fossilized claw found embedded inside a block of quarry marble"
      ]
    },
    "Shadow-Stalked Sleuth": {
      "outfits": [
        "Dark water-resistant trench coat with collar turned up against driving rain and shadows",
        "Dark fedora hat pulled low over brow to conceal face from watchers across the street",
        "Dark charcoal wool suit with comfortable sneakers replacing loud dress shoes",
        "Fleece-lined leather gloves for gripping cold fire escape ladders during escapes",
        "Dark polarized sunglasses worn even on foggy nights to protect from strange light flashes"
      ],
      "props": [
        ".45 caliber semi-automatic pistol with two spare magazines in a shoulder rig",
        "Handheld mirror used for checking around corners without exposing the head to line of sight",
        "Pocket cassette recorder documenting the strange synchronized clicking sounds in the walls",
        "Set of high-quality stainless steel lock picks in a folding leather wallet",
        "Map of the city marked with red pins showing locations where people have vanished without trace"
      ]
    },
    "Dimensional Rift Physicist": {
      "outfits": [
        "Sterile white cleanroom lab coat with lead-lined apron worn beneath for radiation shielding",
        "Charcoal research polo shirt with electromagnetic field monitoring badge on lapel",
        "Comfortable research trousers with non-magnetic titanium belt buckle",
        "Anti-static grounding lab shoes with conductive carbon inserts in soles",
        "Polarized laser safety goggles with heads-up display projecting dimensional wave frequencies"
      ],
      "props": [
        "Handheld quantum flux sensor measuring micro-tears in the fabric of local spacetime",
        "High-voltage tachyon particle emitter wand capable of briefly sealing small dimensional rifts",
        "Transparent glass datapad displaying real-time calculations of extra-dimensional manifold stability",
        "Magnetic containment cylinder holding a sample of glowing purple void matter",
        "Emergency panic button beacon that triggers an instant laboratory electromagnetic pulse wipe"
      ]
    }
  },
  "Solar Punk": {
    "Vertical Farm Architect": {
      "outfits": [
        "Breathable lightweight organic hemp linen tunic in natural beige with green leaf embroidery",
        "Flexible technical cargo trousers made from recycled ocean plastics with tool loops",
        "Lightweight breathable mesh trail sneakers with high-traction recycled rubber soles",
        "Wide-brimmed woven bamboo sun hat with integrated flexible solar panel charging rim",
        "Natural cotton utility apron fitted with pruners, soil testing probes, and seed pouches"
      ],
      "props": [
        "Holographic architectural tablet projecting real-time 3D vertical aeroponic tower models",
        "Handheld soil nutrient and microbial health sensor with digital OLED display",
        "Titanium bypass pruning shears for harvesting vertical hydroponic salad greens",
        "Seed vault canister containing hundreds of heirloom organic crop seeds in sealed glass ampoules",
        "Stainless steel reusable water flask with built-in solar UV water sterilization cap"
      ]
    },
    "Solar Grid Engineer": {
      "outfits": [
        "Lightweight high-visibility solar technician vest in bright yellow with silver reflective stripes",
        "Durable ripstop work trousers with reinforced knees and dedicated multimeter pockets",
        "Breathable moisture-wicking organic cotton work shirt with roll-up sleeve tabs",
        "Steel-toed lightweight work boots with electrical hazard rating and solar charging heel sensors",
        "UV-blocking polarized work safety glasses with integrated heads-up power telemetry"
      ],
      "props": [
        "Precision digital solar panel efficiency analyzer and thermal imaging camera",
        "High-voltage insulated technician screwdriver set with ergonomic bamboo handles",
        "Spool of flexible superconducting graphene wiring for high-efficiency micro-grids",
        "Portable lithium-iron-phosphate power storage pack with dual USB-C and AC solar inputs",
        "Drone controller console for piloting autonomous solar panel cleaning and inspection drones"
      ]
    },
    "Mycelium Bio-Builder": {
      "outfits": [
        "Comfortable linen overalls grown from biodegradable bio-composites and hemp fibers",
        "Moisture-wicking organic cotton long-sleeve shirt with fungal spore print designs",
        "Reinforced natural rubber gardening clogs with natural cork insoles",
        "Lightweight breathable sun visor made from compressed mycelium leather",
        "Heavy split-hemp work gloves for handling raw organic growth substrate blocks"
      ],
      "props": [
        "Mycelium culture inoculation spray gun loaded with fast-growing structural fungus spores",
        "Digital temperature and humidity environmental sensor probe for bio-brick curing chambers",
        "Carved wooden spore dispersal shaker containing mushroom strains engineered for water purification",
        "Sample block of ultra-lightweight structural mycelium foam with compressive strength of concrete",
        "Detailed botanical growth ledger detailing structural building curing cycles"
      ]
    },
    "Algae Bio-Fuel Chemist": {
      "outfits": [
        "Crisp white laboratory coat woven from algae-based bio-polymers with green pocket accents",
        "Comfortable organic bamboo-fiber scrubs in sage green with breathable mesh panels",
        "Ergonomic slip-resistant laboratory clogs made from algae foam (Bloom materials)",
        "Lightweight protective lab glasses with blue-light filtration and anti-fog coating",
        "Nitrile-alternative biodegradable laboratory gloves for chemical processing"
      ],
      "props": [
        "Clear glass bioreactor flask glowing with vibrant green photosynthetic microalgae",
        "Handheld digital refractometer for measuring biofuel lipid concentration in algal slurries",
        "Stainless steel microfluidic testing cassette for rapid genetic sequencing of algae strains",
        "Insulated thermal transport container holding living cultures of hydrogen-producing spirulina",
        "Electronic pipette with digital volume display and disposable bio-plastic tips"
      ]
    },
    "Community Eco-Mayor": {
      "outfits": [
        "Tailored two-piece suit crafted from natural nettle fiber and organic undyed linen",
        "Bespoke embroidered silk tie patterned with native pollinator bees and wildflowers",
        "Crisp organic cotton button-down dress shirt with mother-of-pearl recycled shell buttons",
        "Tailored trousers with clean pressed creases over handmade vegetable-tanned leather oxfords",
        "Lapel pin cast in recycled bronze depicting the town solar sunburst symbol"
      ],
      "props": [
        "Community town-hall voting datapad with participatory direct-democracy civic software",
        "Solid brass ceremonial spade used for planting native fruit trees in public urban parks",
        "Leather-bound municipal charter scroll documenting the city zero-waste sustainability laws",
        "Handmade wooden gavel carved from fallen urban oak wood for conducting council meetings",
        "Ceramic mug of community-grown herbal mint tea on a cork presentation coaster"
      ]
    },
    "Wind Turbine Climber": {
      "outfits": [
        "High-visibility bright orange wind technician harness suit with integrated fall-arrest D-rings",
        "Reinforced climbing trousers with Schoeller Kevlar knee patches for climbing tower ladders",
        "Climbing helmet with integrated LED headlamp, chin strap, and ear protection comms",
        "Heavy leather climbing gloves with reinforced palms and touch-screen conductive index fingertips",
        "Technical climbing boots with stiff carbon shanks for standing on narrow tower platforms"
      ],
      "props": [
        "Dual shock-absorbing elastic lanyard lines with large aluminum scaffolding snap hooks",
        "Ultrasonic non-destructive testing wand for detecting internal composite blade cracks",
        "Digital anemometer wind-speed gauge measuring real-time wind gusts at 300 feet elevation",
        "Compact torque multiplier wrench for tightening massive turbine hub mounting bolts",
        "Two-way tactical radio linking directly to the ground base safety management crew"
      ]
    },
    "Pollinator Drone Keeper": {
      "outfits": [
        "Lightweight organic cotton beekeeper smock in clean white with fine mesh face veil",
        "Breathable linen cargo pants with dedicated compartments for micro-drone docking bays",
        "Comfortable canvas espadrille sneakers with natural jute soles for quiet garden walking",
        "Soft deerskin handling gloves allowing fine dexterity for repairing miniature mechanical wings",
        "Wide leather belt supporting a battery charging dock for eight miniature drone bees"
      ],
      "props": [
        "Swarm of six solar-powered biomimetic micro-drone bees that assist in flower pollination",
        "Handheld drone swarm controller tablet displaying pollination coverage heat maps of urban orchards",
        "Glass vial of synthetic floral pheromone attractant for guiding pollinator swarms to crops",
        "Micro-soldering iron powered by a rechargeable lithium battery for delicate wing repairs",
        "Jar of raw urban honey harvested from rooftop community beehives"
      ]
    },
    "Urban Herbalist Healer": {
      "outfits": [
        "Flowing earthy green wrap dress woven from organic eucalyptus Tencel fabric",
        "Hand-embroidered linen apron featuring colorful botanical illustrations of medicinal herbs",
        "Comfortable natural cork sandals with soft suede straps and ergonomic arch support",
        "Hair adorned with fresh sprigs of fragrant lavender and dried chamomile flowers",
        "Pouch of dried medicinal seeds and roots tied securely around the waist"
      ],
      "props": [
        "Solid granite mortar and pestle for grinding dried herbs, roots, and tree barks",
        "Set of amber glass apothecary bottles filled with tinctures of echinacea, valerian, and elderberry",
        "Handheld steam distiller for extracting pure essential oils from garden mint and rosemary",
        "Handwritten herbal pharmacopeia detailing natural remedies for common urban ailments",
        "Stainless steel tea infuser ball and ceramic teapot steaming with herbal restorative brew"
      ]
    },
    "Kinetic Sculptor Artist": {
      "outfits": [
        "Splattered denim artist work smock made from upcycled vintage cotton jeans",
        "Comfortable hemp canvas trousers with deep pockets for wrenches, bolts, and calipers",
        "Protective brass-framed welding goggles with flip-up tinted lenses for metal fabrication",
        "Stout leather workshop boots with reinforced steel toe caps and oil-resistant soles",
        "Heavy split-cowhide work gloves for handling polished copper and aluminum sheet metal"
      ],
      "props": [
        "Delicate wind-powered kinetic sculpture of spinning copper leaves and glass prisms",
        "Portable micro-arc welder powered by an ultra-capacitor battery pack",
        "Set of precision metal snips, ball-peen hammers, and curved metal-forming stakes",
        "Digital CAD drafting tablet displaying wind-flow aerodynamic stress calculations",
        "Jar of natural beeswax polish for protecting outdoor bronze kinetic art installations"
      ]
    },
    "Permaculture Landscape Designer": {
      "outfits": [
        "Earth-toned organic cotton utility vest with multiple pockets for seeds, maps, and tools",
        "Durable hemp cargo pants reinforced with double knee patches for kneeling in soil",
        "Wide-brimmed felt sun hat with a breathable mesh crown band and chin strap",
        "Rugged waterproof hiking boots made from vegetable-tanned leather and recycled rubber",
        "Leather tool belt equipped with a folding soil knife, trowel, and measuring tape"
      ],
      "props": [
        "Handheld A-frame level tool for marking water-retaining swale contours across hillsides",
        "Detailed topographic permaculture master plan showing food forests, swales, and ponds",
        "Stainless steel soil core sampling probe for analyzing topsoil depth and organic humus layers",
        "Packet of nitrogen-fixing clover and native wildflower seeds for revitalizing damaged soil",
        "Brass compass and solar pathfinder tool for mapping sunlight angles throughout the seasons"
      ]
    },
    "Solar-Sail Glider Pilot": {
      "outfits": [
        "Ultra-lightweight aerodynamic flight suit made of breathable windproof recycled nylon",
        "Ergonomic flight harness with padded shoulder straps and quick-release carabiner mounts",
        "Sleek composite flight helmet with tinted polarized visor and integrated altimeter HUD",
        "Supple leather pilot gloves with conductive fingertip pads for flight navigation screens",
        "High-top trail running shoes with sticky rubber soles for high-altitude mountain launches"
      ],
      "props": [
        "Collapsible carbon-fiber hang-glider wings overlaid with flexible solar photovoltaic skin",
        "Wrist-mounted flight variometer measuring rate of climb in rising thermal updrafts",
        "Compact emergency ballistic parachute deployment handle mounted on chest harness",
        "Two-way aviation radio transceiver for coordinating flights with local thermal soaring clubs",
        "Detailed topographic thermal soaring map showing mountain wave lift zones and landing fields"
      ]
    },
    "Aquaponic Fish Farmer": {
      "outfits": [
        "Water-resistant organic cotton smock with neoprene forearm sleeves for working in fish tanks",
        "Quick-drying nylon cargo shorts with drain grommets and water-sealed zipper pockets",
        "Heavy-duty non-slip deck boots made from natural vulcanized rubber",
        "Breathable cotton baseball cap with solar-powered mini cooling fan on the visor",
        "Lightweight neoprene fishing gloves with textured silicone grip palms"
      ],
      "props": [
        "Handheld digital water quality multi-meter measuring dissolved oxygen, pH, and ammonia",
        "Fine-mesh fish transfer net with smooth bamboo handle for gentle fish handling",
        "Bucket of organic duckweed and black soldier fly larvae pellets for feeding tilapia fish",
        "Aquaponic system plumbing wrench and spare bio-filter bacterial inoculation sponges",
        "Underwater inspection camera displaying healthy fish schools swimming among plant roots"
      ]
    },
    "Upcycling Fashion Weaver": {
      "outfits": [
        "Avant-garde patchwork jacket constructed from hundreds of recycled silk and linen fabric scraps",
        "High-waisted trousers woven from recycled denim yarn with colorful natural plant dye stripes",
        "Chic handmade sandals crafted from discarded automobile tire tread and soft leather straps",
        "Statement necklace made of polished sea glass, brass watch gears, and wooden beads",
        "Measuring tape draped effortlessly around the neck like an elegant fashion scarf"
      ],
      "props": [
        "Portable wooden hand-loom with warping pegs for weaving custom recycled yarn textiles",
        "Pair of vintage forged-steel tailor shears with razor-sharp brass-riveted blades",
        "Assortment of natural plant dye pots containing madder root, indigo, and marigold extracts",
        "Sketchbook filled with zero-waste clothing pattern layouts and fashion sketches",
        "Wooden sewing kit box stocked with wooden spools of organic cotton thread and bone needles"
      ]
    },
    "Bio-Acoustic Ecologist": {
      "outfits": [
        "Muted forest-green technical softshell jacket with sound-absorbing micro-fiber lining",
        "Durable ripstop field pants with silent zippers and reinforced water-resistant seat",
        "Breathable waterproof trail hiking boots with quiet vibram soles for silent forest tracking",
        "Lightweight boonie sun hat with mosquito netting attachment and foliage loops",
        "Ergonomic shoulder harness supporting heavy audio recording hardware and headphones"
      ],
      "props": [
        "High-sensitivity parabolic reflector microphone dish for capturing distant bird songs",
        "Studio-grade field audio recorder with 32-bit float recording for zero sound distortion",
        "Professional monitoring headphones with noise-canceling circumaural earcups",
        "Tablet computer running real-time AI bio-acoustic species identification software",
        "Set of autonomous solar-powered audio recording units for deploying in nature reserves"
      ]
    },
    "Geothermal Heating Tech": {
      "outfits": [
        "Durable flame-retardant utility coveralls in earth-brown with safety reflective piping",
        "Heavy-duty technician tool belt loaded with pipe wrenches, pressure gauges, and sealant",
        "Protective thermal work gloves capable of handling piping carrying 200-degree steam",
        "Steel-toed waterproof work boots with oil-resistant vulcanized rubber lugged soles",
        "Safety hard hat with integrated flip-down face shield and LED work light"
      ],
      "props": [
        "Infrared thermal imaging camera for detecting underground geothermal heat pipe leaks",
        "Heavy forged-steel pipe wrench for tightening high-pressure ground-loop valves",
        "Digital pressure manifold gauge with Bluetooth telemetry for balancing heating loops",
        "Canister of biodegradable non-toxic propylene glycol geothermal heat-transfer fluid",
        "Subterranean geological ground-temperature probe with 50-foot extension cable"
      ]
    },
    "Zero-Waste Chef": {
      "outfits": [
        "Immaculate chef coat crafted from breathable organic hemp linen with bamboo buttons",
        "Comfortable striped cotton kitchen trousers with elastic waistband and deep pockets",
        "Non-slip closed-toe kitchen clogs with orthopedic cork footbeds for long shifts",
        "Crisp linen chef apron tied securely with long waist ties holding a tasting spoon",
        "Neat cotton skull cap keeping hair secure during high-speed dinner service"
      ],
      "props": [
        "Hand-forged Damascus steel chef knife with stabilized maple burl wood handle",
        "Ceramic fermentation crock filled with naturally bubbling seasonal wild kimchi",
        "Dehydrator tray filled with fruit peel leathers and vegetable powder seasonings",
        "Wooden recipe notebook filled with innovative recipes utilizing food scraps and stems",
        "Set of stainless steel tasting spoons and precision plating tweezers in a leather roll"
      ]
    },
    "Solar Boat Ferry Captain": {
      "outfits": [
        "Classic navy blue maritime deck coat made from waterproof recycled ocean canvas",
        "Comfortable white linen captain shirt with embroidered solar propeller crest on collar",
        "Khaki deck trousers with water-repellent coating over non-marking boat shoes",
        "Traditional naval peaked captain cap with embroidered gold solar leaf wreath insignia",
        "Polarized marine sunglasses with floating neck strap and anti-glare blue lenses"
      ],
      "props": [
        "Solar electric boat helm console displaying battery percentage, solar input, and GPS speed",
        "Solid brass ship bell mounted on the bridge for sounding ceremonial docking chimes",
        "Detailed nautical navigation chart of the city river canal network and solar charging docks",
        "Handheld VHF marine radio transceiver for communicating with river traffic control",
        "Heavy woven hemp docking line with spliced eye loop for securing the solar ferry to piers"
      ]
    },
    "Tree-Canopy Bridge Weaver": {
      "outfits": [
        "Lightweight aerial arborists harness with padded leg loops and forged aluminum D-rings",
        "Flexible ripstop climbing pants with reinforced knees and chainsaw protection fibers",
        "Breathable moisture-wicking compression shirt with high collar shielding from bark scrapes",
        "Arborist climbing helmet with integrated mesh face visor and peltor hearing protection",
        "Flexible high-traction tree climbing boots with aggressive sticky rubber heel bails"
      ],
      "props": [
        "Spool of living ficus root grafting tape used for training living tree-root bridges",
        "Pair of mechanical tree ascenders and 200-foot static arborist climbing rope",
        "Precision hand folding pruning saw with razor-sharp Japanese pull-teeth for shaping limbs",
        "Botanical hormone paste in a squeeze tube for accelerating natural bark branch grafting",
        "Laser distance meter for calculating bridge span tension and living load capacities"
      ]
    },
    "Micro-Hydro Technician": {
      "outfits": [
        "Waterproof breathable wading overalls with reinforced knees and adjustable shoulder straps",
        "Thermal long-sleeve merino wool base layer shirt providing warmth in cold mountain streams",
        "Heavy-duty river wading boots with sticky felt soles for gripping slippery mossy rocks",
        "Durable waterproof technician jacket with sealed storm zippers and hood",
        "Neoprene water gloves keeping hands warm while adjusting submerged water turbine blades"
      ],
      "props": [
        "Modular Pelton wheel micro-hydro turbine unit capable of generating 1 kW from stream flow",
        "Digital flow-meter instrument for measuring water velocity and flow rate in cubic feet per second",
        "Heavy-duty waterproof multimeter for testing voltage output from stream generators",
        "Set of stainless steel wrenches and replacement ceramic turbine bearing assemblies",
        "Detailed hydrological watershed map showing seasonal stream flow volumes and drop heads"
      ]
    },
    "Open-Source Seed Archivist": {
      "outfits": [
        "Comfortable organic cotton smock with oversized bellows pockets for storing seed packets",
        "Earth-toned linen trousers with reinforced pockets for labeling pens and magnifying loupes",
        "Comfortable handmade leather moccasins with flexible soles for walking garden rows",
        "Hand-woven straw sun hat draped with a natural linen neck shade cloth",
        "Leather field journal belt pouch holding airtight seed storage envelopes"
      ],
      "props": [
        "Cryogenic seed storage canister filled with rare heritage heirloom tomato and bean seeds",
        "Precision electronic micro-scale for counting and weighing delicate flower seeds",
        "Handheld digital microscope with USB connection for inspecting seed germination embryos",
        "Open-source seed genetics ledger documenting public-domain breeding rights for food crops",
        "Wooden seed drying rack with fine stainless steel mesh screens for harvest curing"
      ]
    }
  }
};
