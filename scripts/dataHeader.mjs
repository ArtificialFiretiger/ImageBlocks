import fs from 'fs';

// Full generator for data/characterData.ts
// Imports
const FILE_HEADER = `import { CharacterSubBlock } from '../types';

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
  { type: 'traits', label: 'Petite', text: 'petite build', category: 'Body Build' },
  { type: 'traits', label: 'Average build', text: 'average build', category: 'Body Build' },
  { type: 'traits', label: 'Athletic', text: 'athletic build', category: 'Body Build' },
  { type: 'traits', label: 'Toned', text: 'toned musculature', category: 'Body Build' },
  { type: 'traits', label: 'Muscular', text: 'muscular build', category: 'Body Build' },
  { type: 'traits', label: 'Stocky', text: 'stocky build', category: 'Body Build' },
  { type: 'traits', label: 'Heavy-set', text: 'heavy-set build', category: 'Body Build' },
  { type: 'traits', label: 'Towering', text: 'towering imposing frame', category: 'Body Build' },

  // 5. Skin Tone
  { type: 'traits', label: 'Very fair skin', text: 'very fair skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Fair skin', text: 'fair skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Medium skin', text: 'medium skin tone', category: 'Skin Tone' },
  { type: 'traits', label: 'Olive skin', text: 'olive skin tone', category: 'Skin Tone' },
  { type: 'traits', label: 'Tan skin', text: 'sun-tanned skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Bronze skin', text: 'warm bronze skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Brown skin', text: 'rich brown skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Dark brown skin', text: 'dark brown skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Deep ebony skin', text: 'deep ebony skin', category: 'Skin Tone' },
  { type: 'traits', label: 'Freckled skin', text: 'freckled complexion', category: 'Skin Tone' },

  // 6. Eye Color
  { type: 'traits', label: 'Amber eyes', text: 'amber eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Blue eyes', text: 'blue eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Brown eyes', text: 'deep brown eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Dark brown eyes', text: 'dark brown eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Green eyes', text: 'emerald green eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Hazel eyes', text: 'hazel eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Grey eyes', text: 'storm grey eyes', category: 'Eye Color' },
  { type: 'traits', label: 'Heterochromia', text: 'heterochromia (different colored eyes)', category: 'Eye Color' },

  // 7. Eye Shape
  { type: 'traits', label: 'Almond eyes', text: 'almond-shaped eyes', category: 'Eye Shape' },
  { type: 'traits', label: 'Round eyes', text: 'large round eyes', category: 'Eye Shape' },
  { type: 'traits', label: 'Hooded eyes', text: 'hooded eyes', category: 'Eye Shape' },
  { type: 'traits', label: 'Monolid eyes', text: 'monolid eyes', category: 'Eye Shape' },
  { type: 'traits', label: 'Deep-set eyes', text: 'deep-set intense eyes', category: 'Eye Shape' },
  { type: 'traits', label: 'Downturned eyes', text: 'downturned eyes', category: 'Eye Shape' },
  { type: 'traits', label: 'Upturned eyes', text: 'upturned cat-like eyes', category: 'Eye Shape' },
  { type: 'traits', label: 'Wide-set eyes', text: 'wide-set eyes', category: 'Eye Shape' },
  { type: 'traits', label: 'Narrow eyes', text: 'narrow piercing eyes', category: 'Eye Shape' },

  // 8. Eyebrows
  { type: 'traits', label: 'Thin eyebrows', text: 'thin arched eyebrows', category: 'Eyebrows' },
  { type: 'traits', label: 'Thick eyebrows', text: 'thick prominent eyebrows', category: 'Eyebrows' },
  { type: 'traits', label: 'Bushy eyebrows', text: 'bushy unruly eyebrows', category: 'Eyebrows' },
  { type: 'traits', label: 'Straight eyebrows', text: 'straight flat eyebrows', category: 'Eyebrows' },
  { type: 'traits', label: 'High-arched eyebrows', text: 'high-arched expressive eyebrows', category: 'Eyebrows' },
  { type: 'traits', label: 'Scarred eyebrow', text: 'eyebrow with a visible vertical scar slit', category: 'Eyebrows' },

  // 9. Hair Color
  { type: 'traits', label: 'Jet Black hair', text: 'jet black hair', category: 'Hair Color' },
  { type: 'traits', label: 'Dark Brown hair', text: 'dark brown hair', category: 'Hair Color' },
  { type: 'traits', label: 'Light Brown hair', text: 'chestnut light brown hair', category: 'Hair Color' },
  { type: 'traits', label: 'Auburn hair', text: 'rich auburn hair', category: 'Hair Color' },
  { type: 'traits', label: 'Red / Ginger hair', text: 'fiery copper red hair', category: 'Hair Color' },
  { type: 'traits', label: 'Strawberry Blonde', text: 'strawberry blonde hair', category: 'Hair Color' },
  { type: 'traits', label: 'Golden Blonde', text: 'golden blonde hair', category: 'Hair Color' },
  { type: 'traits', label: 'Platinum Blonde', text: 'platinum blonde hair', category: 'Hair Color' },
  { type: 'traits', label: 'Silver / Grey hair', text: 'distinguished silver-grey hair', category: 'Hair Color' },
  { type: 'traits', label: 'Pure White hair', text: 'snow white hair', category: 'Hair Color' },
  { type: 'traits', label: 'Vibrant Dyed hair', text: 'vibrant neon dyed hair', category: 'Hair Color' },

  // 10. Hair Style & Texture
  { type: 'traits', label: 'Shaved head / Bald', text: 'clean-shaved bald head', category: 'Hair Style & Texture' },
  { type: 'traits', label: 'Buzz cut', text: 'short military buzz cut', category: 'Hair Style & Texture' },
  { type: 'traits', label: 'Crew cut', text: 'neat crew cut', category: 'Hair Style & Texture' },
  { type: 'traits', label: 'Undercut', text: 'stylish undercut', category: 'Hair Style & Texture' },
  { type: 'traits', label: 'Textured crop', text: 'textured short crop', category: 'Hair Style & Texture' },
  { type: 'traits', label: 'Side part', text: 'classic neat side part', category: 'Hair Style & Texture' },
  { type: 'traits', label: 'Pompadour', text: 'voluminous pompadour', category: 'Hair Style & Texture' },
  { type: 'traits', label: 'Slicked back', text: 'slicked-back hair', category: 'Hair Style & Texture' },
  { type: 'traits', label: 'Shoulder-length straight', text: 'shoulder-length straight hair', category: 'Hair Style & Texture' },
  { type: 'traits', label: 'Wavy medium hair', text: 'tousled wavy medium-length hair', category: 'Hair Style & Texture' },
  { type: 'traits', label: 'Curly hair', text: 'tight bouncy curls', category: 'Hair Style & Texture' },
  { type: 'traits', label: 'Afro', text: 'well-defined natural afro', category: 'Hair Style & Texture' },
  { type: 'traits', label: 'Dreadlocks', text: 'long styled dreadlocks', category: 'Hair Style & Texture' },
  { type: 'traits', label: 'Braids / Cornrows', text: 'intricately woven braids and cornrows', category: 'Hair Style & Texture' },
  { type: 'traits', label: 'Messy bun / Ponytail', text: 'carefully tousled high bun', category: 'Hair Style & Texture' },
  { type: 'traits', label: 'Long flowing hair', text: 'waist-length flowing hair', category: 'Hair Style & Texture' },

  // 11. Face Shape
  { type: 'traits', label: 'Oval face', text: 'balanced oval face', category: 'Face Shape' },
  { type: 'traits', label: 'Square jaw', text: 'strong chiseled square jawline', category: 'Face Shape' },
  { type: 'traits', label: 'Round face', text: 'soft round face', category: 'Face Shape' },
  { type: 'traits', label: 'Heart-shaped face', text: 'heart-shaped face with pointed chin', category: 'Face Shape' },
  { type: 'traits', label: 'Diamond face', text: 'high cheekbones with diamond face structure', category: 'Face Shape' },
  { type: 'traits', label: 'Oblong face', text: 'elongated oblong face', category: 'Face Shape' },
  { type: 'traits', label: 'High cheekbones', text: 'prominent sculpted cheekbones', category: 'Face Shape' },
  { type: 'traits', label: 'Sharp jawline', text: 'razor-sharp angular jawline', category: 'Face Shape' },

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
`;

export { FILE_HEADER };
