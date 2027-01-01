import {
  DEFAULT_GENRES,
  DEFAULT_STYLES,
  DEFAULT_TRAITS,
  GENRE_DATA_MAP,
} from '../data/characterData';
import {
  FILM_SET_GENRES,
  FILM_SET_MODIFIERS,
  FILM_SET_ENHANCERS,
  EMPTY_SET_CLAUSE,
} from '../data/filmSetsData';
import {
  COSTUME_HEIGHT_OPTIONS,
  COSTUME_BUILD_OPTIONS,
  COSTUME_SKIN_TONES,
  COSTUME_BACKGROUNDS,
  COSTUME_MATERIAL_FEELS,
  COSTUME_COLOR_PALETTES,
  COSTUME_MAIN_GARMENT_LABELS,
  COSTUME_MAIN_GARMENT_CHIPS,
  COSTUME_COLLAR_CHIPS,
  COSTUME_ARMOUR_LABELS,
  COSTUME_ARMOUR_CHIPS,
  COSTUME_WAIST_CHIPS,
  COSTUME_EXTRA_LAYER_LABELS,
  COSTUME_EXTRA_LAYER_CHIPS,
  COSTUME_FOOTWEAR_CHIPS,
  COSTUME_GLOVES_CHIPS,
  COSTUME_PROP_LABELS,
  COSTUME_PROP_CHIPS,
  COSTUME_WEAR_CHIPS,
  COSTUME_FRONT_PANEL_CHIPS,
  COSTUME_SIDE_PANEL_CHIPS,
  COSTUME_BACK_PANEL_CHIPS,
  buildCostumePrompt,
} from '../data/costumeData';
import {
  type CharacterSheetAgePrefix,
  CHAR_SHEET_ORIGINS,
  CHAR_SHEET_SKIN_TONES,
  CHAR_SHEET_FACE_SHAPES,
  CHAR_SHEET_EYE_SHAPE_CHIPS,
  CHAR_SHEET_EYEBROW_CHIPS,
  CHAR_SHEET_NOSE_CHIPS,
  CHAR_SHEET_LIP_CHIPS,
  CHAR_SHEET_EXPRESSION_CHIPS,
  CHAR_SHEET_HAIRSTYLE_CHIPS,
  CHAR_SHEET_TATTOO_STYLES,
  CHAR_SHEET_TATTOO_DETAILS_CHIPS,
  CHAR_SHEET_BACKGROUNDS,
  CHAR_SHEET_FRONT_PANEL_CHIPS,
  CHAR_SHEET_SIDE_PANEL_CHIPS,
  CHAR_SHEET_BACK_PANEL_CHIPS,
  DEFAULT_AGES,
  buildCharacterSheetPrompt,
} from '../data/characterSheetData';
import {
  PROP_GENRE_CATALOG,
  PROP_MATERIALS,
  PROP_CONDITIONS,
  PROP_PRESENTATIONS,
  PROP_BACKDROPS,
  PROP_LIGHTING,
  PROP_STYLES,
  buildPropPrompt,
} from '../data/propData';
import { randomizeSurrealPrompt } from '../components/SurrealGenerator';
import { randomizeLandscapePrompt } from '../components/LandscapeGenerator';
import { randomizeNaturePrompt } from '../components/NatureGenerator';
import { randomizeSciFiPrompt } from '../components/SciFiGenerator';
import { randomizeDronePrompt } from '../components/DroneGenerator';
import { randomizeMarvelPrompt } from '../components/MarvelGenerator';
import { cleanSpaces, formatPromptForCopy } from './textUtils';

export type LoopSectionId =
  | 'persona'
  | 'surrealism'
  | 'landscape'
  | 'nature'
  | 'scifi'
  | 'drone'
  | 'marvel'
  | 'sets'
  | 'costumes'
  | 'charsheet'
  | 'props';

export interface LoopSectionDefinition {
  id: LoopSectionId;
  label: string;
  description: string;
  accentClass: string;
  activeBgClass: string;
  badgeClass: string;
  defaultTag: string;
}

export interface RandomizedSectionResult {
  sectionId: LoopSectionId;
  prompt: string;
  summary: string;
  tags: string[];
}

export const LOOP_SECTIONS: LoopSectionDefinition[] = [
  {
    id: 'persona',
    label: 'Persona',
    description: '20 genres × 400 roles with attire, props & traits',
    accentClass: 'text-indigo-400',
    activeBgClass: 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-600/20',
    badgeClass: 'bg-indigo-500/15 border-indigo-500/30 text-indigo-300',
    defaultTag: 'persona',
  },
  {
    id: 'surrealism',
    label: 'Surrealism',
    description: 'Dreamlike subjects, transformations & liminal worlds',
    accentClass: 'text-purple-400',
    activeBgClass: 'bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-600/20',
    badgeClass: 'bg-purple-500/15 border-purple-500/30 text-purple-300',
    defaultTag: 'surrealism',
  },
  {
    id: 'landscape',
    label: 'Landscape',
    description: 'Terrains, biomes, atmospheric light & tones',
    accentClass: 'text-emerald-400',
    activeBgClass: 'bg-emerald-600 border-emerald-400 text-white shadow-lg shadow-emerald-600/20',
    badgeClass: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300',
    defaultTag: 'landscape',
  },
  {
    id: 'nature',
    label: 'Nature',
    description: 'Wildlife species, behaviors, habitats & lighting',
    accentClass: 'text-lime-400',
    activeBgClass: 'bg-lime-600 border-lime-400 text-white shadow-lg shadow-lime-600/20',
    badgeClass: 'bg-lime-500/15 border-lime-500/30 text-lime-300',
    defaultTag: 'nature',
  },
  {
    id: 'scifi',
    label: 'Sci-Fi',
    description: 'Starships, megastructures, actions & sci-fi vibes',
    accentClass: 'text-blue-400',
    activeBgClass: 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-600/20',
    badgeClass: 'bg-blue-500/15 border-blue-500/30 text-blue-300',
    defaultTag: 'sci-fi',
  },
  {
    id: 'drone',
    label: 'Drone FPV',
    description: 'Aerial landmarks, flight paths & altitudes',
    accentClass: 'text-cyan-400',
    activeBgClass: 'bg-cyan-600 border-cyan-400 text-white shadow-lg shadow-cyan-600/20',
    badgeClass: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300',
    defaultTag: 'drone',
  },
  {
    id: 'marvel',
    label: 'Marvel',
    description: 'Superheroes in mundane candid everyday scenes',
    accentClass: 'text-red-400',
    activeBgClass: 'bg-red-600 border-red-400 text-white shadow-lg shadow-red-600/20',
    badgeClass: 'bg-red-500/15 border-red-500/30 text-red-300',
    defaultTag: 'marvel',
  },
  {
    id: 'sets',
    label: 'Film Sets',
    description: 'Empty dressed soundstages & cinematic locations',
    accentClass: 'text-amber-400',
    activeBgClass: 'bg-amber-600 border-amber-400 text-white shadow-lg shadow-amber-600/20',
    badgeClass: 'bg-amber-500/15 border-amber-500/30 text-amber-300',
    defaultTag: 'sets',
  },
  {
    id: 'costumes',
    label: 'Costumes',
    description: '3-column headless full-length film costume sheets',
    accentClass: 'text-fuchsia-400',
    activeBgClass: 'bg-fuchsia-600 border-fuchsia-400 text-white shadow-lg shadow-fuchsia-600/20',
    badgeClass: 'bg-fuchsia-500/15 border-fuchsia-500/30 text-fuchsia-300',
    defaultTag: 'costumes',
  },
  {
    id: 'charsheet',
    label: 'Char Sheet',
    description: '3-column collarbone-up character reference sheets',
    accentClass: 'text-teal-400',
    activeBgClass: 'bg-teal-600 border-teal-400 text-white shadow-lg shadow-teal-600/20',
    badgeClass: 'bg-teal-500/15 border-teal-500/30 text-teal-300',
    defaultTag: 'char-sheet',
  },
  {
    id: 'props',
    label: 'Props',
    description: '20 genres × 20 isolated hero film props (400 total)',
    accentClass: 'text-orange-400',
    activeBgClass: 'bg-orange-600 border-orange-400 text-white shadow-lg shadow-orange-600/20',
    badgeClass: 'bg-orange-500/15 border-orange-500/30 text-orange-300',
    defaultTag: 'props',
  },
];

export const LOOP_SECTION_MAP: Record<LoopSectionId, LoopSectionDefinition> = LOOP_SECTIONS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<LoopSectionId, LoopSectionDefinition>
);

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const pickN = <T,>(arr: T[], n: number): T[] => {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(n, arr.length));
};

function randomizePersona(): { prompt: string; summary: string; tags: string[] } {
  const pickedGenre = pick(DEFAULT_GENRES);
  const genreRoles = Object.keys(GENRE_DATA_MAP[pickedGenre.text] || {});
  const pickedRole = genreRoles.length > 0 ? pick(genreRoles) : '';
  const roleData = pickedRole ? GENRE_DATA_MAP[pickedGenre.text]?.[pickedRole] : undefined;

  const pickedOutfits = roleData?.outfits?.length
    ? pickN(roleData.outfits, Math.min(roleData.outfits.length, Math.random() > 0.5 ? 2 : 1))
    : [];
  const pickedProps = roleData?.props?.length
    ? pickN(roleData.props, Math.min(roleData.props.length, Math.random() > 0.5 ? 2 : 1))
    : [];
  const pickedTraits = pickN(DEFAULT_TRAITS, 3);
  const pickedStyle = DEFAULT_STYLES.length > 0 ? pick(DEFAULT_STYLES).text : '';

  const textParts: string[] = [];
  if (pickedGenre.text && pickedRole) textParts.push(`${cleanSpaces(pickedGenre.text)} ${cleanSpaces(pickedRole)}`);
  else if (pickedRole) textParts.push(cleanSpaces(pickedRole));
  else textParts.push(`${cleanSpaces(pickedGenre.text)} character`);

  if (pickedTraits.length > 0) textParts.push(pickedTraits.map((t) => cleanSpaces(t.text)).join(', '));
  if (pickedOutfits.length > 0) textParts.push(`wearing ${pickedOutfits.map(cleanSpaces).join(', ')}`);
  if (pickedProps.length > 0) textParts.push(`carrying ${pickedProps.map(cleanSpaces).join(', ')}`);
  if (pickedStyle) textParts.push(cleanSpaces(pickedStyle));

  return {
    prompt: formatPromptForCopy(textParts.join(', ')),
    summary: `${pickedGenre.label}${pickedRole ? ` · ${pickedRole}` : ''}`,
    tags: ['persona', pickedGenre.text.toLowerCase()],
  };
}

function randomizeSets(): { prompt: string; summary: string; tags: string[] } {
  const genrePool = pick(FILM_SET_GENRES);
  const location = pick(genrePool.locations);
  const backdrop = pickN(genrePool.backdrops, Math.random() > 0.5 ? 2 : 1).join(', ');
  const props = pickN(genrePool.props, 2 + Math.floor(Math.random() * 2)).join(', ');
  const lighting = pick(genrePool.lighting);
  const tone = pick(genrePool.tones);
  const modifiers = pickN(FILM_SET_MODIFIERS, 4);
  const enhancers = pickN(FILM_SET_ENHANCERS, 3);

  const parts = [
    `GENRE: ${genrePool.label} film set`,
    `SET / LOCATION: ${cleanSpaces(location)}`,
    `BACKDROP & ARCHITECTURE: ${cleanSpaces(backdrop)}`,
    `PROPS & SET DRESSING: ${cleanSpaces(props)}`,
    `LIGHTING & ATMOSPHERE: ${cleanSpaces(lighting)}`,
    `TONE: ${cleanSpaces(tone)}`,
    `MODIFIERS: ${modifiers.map(cleanSpaces).filter(Boolean).join(', ')}`,
    `ENHANCERS: ${enhancers.map(cleanSpaces).filter(Boolean).join(', ')}`,
    `EMPTY SET: ${EMPTY_SET_CLAUSE}`,
  ];
  return {
    prompt: formatPromptForCopy(cleanSpaces(parts.join(' - '))),
    summary: `${genrePool.label} · ${location}`,
    tags: ['sets', genrePool.id],
  };
}

function randomizeCostumes(): { prompt: string; summary: string; tags: string[] } {
  const genreObj = pick(DEFAULT_GENRES);
  const rolesMap = GENRE_DATA_MAP[genreObj.text] || {};
  const roleNames = Object.keys(rolesMap);
  const roleName = roleNames.length > 0 ? pick(roleNames) : '';
  const roleData = roleName ? rolesMap[roleName] : undefined;

  const palette = pick(COSTUME_COLOR_PALETTES);
  const height = pick(COSTUME_HEIGHT_OPTIONS);
  const build = pick(COSTUME_BUILD_OPTIONS);

  const prompt = buildCostumePrompt({
    gender: Math.random() > 0.5 ? 'woman' : 'man',
    refTag: '@image1',
    heightAndBuild: `${height}, ${build}`,
    skinTone: pick(COSTUME_SKIN_TONES),
    background: pick(COSTUME_BACKGROUNDS),
    genre: genreObj.text,
    role: roleName,
    outfitLook: 'grounded practical film wardrobe',
    matchHairColors: true,
    hairColors: palette,
    materialFeel: pick(COSTUME_MATERIAL_FEELS),
    mainGarmentLabel: pick(COSTUME_MAIN_GARMENT_LABELS),
    mainGarmentDetails: roleData?.outfits?.length
      ? pick(roleData.outfits)
      : pick(COSTUME_MAIN_GARMENT_CHIPS),
    collar: pick(COSTUME_COLLAR_CHIPS),
    armourLabel: pick(COSTUME_ARMOUR_LABELS),
    armourDetails: pick(COSTUME_ARMOUR_CHIPS),
    waist: pick(COSTUME_WAIST_CHIPS),
    extraLayerLabel: pick(COSTUME_EXTRA_LAYER_LABELS),
    extraLayerDetails: pick(COSTUME_EXTRA_LAYER_CHIPS),
    footwear: pick(COSTUME_FOOTWEAR_CHIPS),
    gloves: pick(COSTUME_GLOVES_CHIPS),
    propLabel: pick(COSTUME_PROP_LABELS),
    propDetails: roleData?.props?.length
      ? `${pick(roleData.props)}, strapped securely at the hip or shoulder`
      : pick(COSTUME_PROP_CHIPS),
    colors: palette,
    wearAndTexture: pick(COSTUME_WEAR_CHIPS),
    frontPanel: pick(COSTUME_FRONT_PANEL_CHIPS),
    sidePanel: pick(COSTUME_SIDE_PANEL_CHIPS),
    backPanel: pick(COSTUME_BACK_PANEL_CHIPS),
  });

  return {
    prompt: formatPromptForCopy(prompt),
    summary: `${genreObj.label}${roleName ? ` · ${roleName}` : ''}`,
    tags: ['costumes', genreObj.text.toLowerCase()],
  };
}

function randomizeCharSheet(): { prompt: string; summary: string; tags: string[] } {
  const ageNum = Number(pick(DEFAULT_AGES));
  const agePrefix: CharacterSheetAgePrefix =
    ageNum < 32 ? 'young' : ageNum < 44 ? 'adult' : ageNum < 50 ? 'middle-aged' : 'older';
  const gender = Math.random() > 0.5 ? 'woman' : 'man';
  const origin = pick(CHAR_SHEET_ORIGINS);

  const prompt = buildCharacterSheetPrompt({
    gender,
    agePrefix,
    age: String(ageNum),
    origin,
    background: CHAR_SHEET_BACKGROUNDS[0],
    skinTone: pick(CHAR_SHEET_SKIN_TONES),
    faceShape: pick(CHAR_SHEET_FACE_SHAPES),
    eyes: pick(CHAR_SHEET_EYE_SHAPE_CHIPS),
    eyebrows: pick(CHAR_SHEET_EYEBROW_CHIPS),
    nose: pick(CHAR_SHEET_NOSE_CHIPS),
    lips: pick(CHAR_SHEET_LIP_CHIPS),
    expression: pick(CHAR_SHEET_EXPRESSION_CHIPS),
    hair: pick(CHAR_SHEET_HAIRSTYLE_CHIPS),
    hasTattoos: true,
    tattooStyle: pick(CHAR_SHEET_TATTOO_STYLES),
    tattooDetails: pick(CHAR_SHEET_TATTOO_DETAILS_CHIPS),
    frontPanel: pick(CHAR_SHEET_FRONT_PANEL_CHIPS),
    sidePanel: pick(CHAR_SHEET_SIDE_PANEL_CHIPS),
    backPanel: pick(CHAR_SHEET_BACK_PANEL_CHIPS),
  });

  return {
    prompt: formatPromptForCopy(prompt),
    summary: `${ageNum}yo ${origin} ${gender}`,
    tags: ['char-sheet'],
  };
}

function randomizeProps(): { prompt: string; summary: string; tags: string[] } {
  const pickedGenre = pick(PROP_GENRE_CATALOG);
  const pickedProp = pick(pickedGenre.props);
  const prompt = buildPropPrompt(
    {
      genre: pickedGenre.genre,
      heroProps: pickedProp.text,
      materials: pick(PROP_MATERIALS).text,
      condition: pick(PROP_CONDITIONS).text,
      presentation: pick(PROP_PRESENTATIONS).text,
      backdrop: pick(PROP_BACKDROPS).text,
      lighting: pick(PROP_LIGHTING).text,
      style: pick(PROP_STYLES).text,
      isolatedProp: true,
    },
    'text'
  );

  return {
    prompt: formatPromptForCopy(prompt),
    summary: `${pickedGenre.genre} · ${pickedProp.label}`,
    tags: ['props', pickedGenre.genre.toLowerCase()],
  };
}

export function generateRandomPromptForSection(sectionId: LoopSectionId): RandomizedSectionResult {
  let out: { prompt: string; summary: string; tags: string[] };
  switch (sectionId) {
    case 'persona':
      out = randomizePersona();
      break;
    case 'surrealism':
      out = randomizeSurrealPrompt();
      break;
    case 'landscape':
      out = randomizeLandscapePrompt();
      break;
    case 'nature':
      out = randomizeNaturePrompt();
      break;
    case 'scifi':
      out = randomizeSciFiPrompt();
      break;
    case 'drone':
      out = randomizeDronePrompt();
      break;
    case 'marvel':
      out = randomizeMarvelPrompt();
      break;
    case 'sets':
      out = randomizeSets();
      break;
    case 'costumes':
      out = randomizeCostumes();
      break;
    case 'charsheet':
      out = randomizeCharSheet();
      break;
    case 'props':
      out = randomizeProps();
      break;
  }
  return {
    sectionId,
    prompt: out.prompt,
    summary: out.summary,
    tags: out.tags,
  };
}
