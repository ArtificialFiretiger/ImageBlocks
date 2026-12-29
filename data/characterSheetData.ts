import { cleanSpaces } from '../services/textUtils';
import { DEFAULT_TRAITS } from './characterData';

export type CharacterSheetGender = 'woman' | 'man';
export type CharacterSheetAgePrefix = 'young' | 'adult' | 'middle-aged' | 'older';

export interface CharacterSheetState {
  gender: CharacterSheetGender;
  agePrefix: CharacterSheetAgePrefix;
  age: string;
  origin: string;
  background: string;

  skinTone: string;
  faceShape: string;
  eyes: string;
  eyebrows: string;
  nose: string;
  lips: string;
  expression: string;

  hair: string;

  hasTattoos: boolean;
  tattooStyle: string;
  tattooDetails: string;

  frontPanel: string;
  sidePanel: string;
  backPanel: string;
}

export const CHAR_SHEET_ORIGINS: string[] = DEFAULT_TRAITS.filter(
  (t) => t.category === 'Ethnic / Ancestral Background'
).map((t) => t.label);

export const CHAR_SHEET_SKIN_TONES: string[] = DEFAULT_TRAITS.filter(
  (t) => t.category === 'Skin Tone'
).map((t) => t.text);

export const CHAR_SHEET_FACE_SHAPES: string[] = DEFAULT_TRAITS.filter(
  (t) => t.category === 'Facial Structure'
).map((t) => t.text);

export const CHAR_SHEET_EYE_COLORS: string[] = DEFAULT_TRAITS.filter(
  (t) => t.category === 'Eye Color'
).map((t) => t.text);

export const CHAR_SHEET_HAIR_TEXTURES: string[] = DEFAULT_TRAITS.filter(
  (t) => t.category === 'Hair Texture'
).map((t) => t.text);

export const CHAR_SHEET_HAIR_LENGTHS: string[] = DEFAULT_TRAITS.filter(
  (t) => t.category === 'Hair Length'
).map((t) => t.text);

export const CHAR_SHEET_HAIR_COLORS: string[] = DEFAULT_TRAITS.filter(
  (t) => t.category === 'Hair Color'
).map((t) => t.text);

export const CHAR_SHEET_BACKGROUNDS: string[] = [
  'Plain empty grey barren outdoor background.',
  'Flat overcast grey coastal gravel plain with no landmarks.',
  'Empty weathered asphalt surface under pale neutral overcast sky.',
  'Plain empty dusty stone wall backdrop with flat overcast light.',
  'Flat neutral mid-grey studio cyclorama sweep.',
];

export const CHAR_SHEET_EYE_SHAPE_CHIPS: string[] = [
  'almond-shaped dark brown eyes with fine dark lashes',
  'hooded hazel eyes with crisp amber flecks',
  'deep-set steel-grey eyes with calm focus',
  'slightly upturned green eyes with subtle lower lid crease',
  'wide-set warm brown eyes with faint under-eye texture',
  'narrow pale blue eyes with sharp outer corners',
  'soft round amber eyes with dark limbal rings',
];

export const CHAR_SHEET_EYEBROW_CHIPS: string[] = [
  'natural full dark eyebrows with a soft arch',
  'straight thick eyebrows brushed naturally with visible hair strokes',
  'defined angular eyebrows tapering gently toward the temples',
  'feathered medium-density eyebrows with a subtle scar notch in the left brow',
  'low-set heavy eyebrows resting close above the eyes',
  'soft rounded light eyebrows following the brow bone naturally',
];

export const CHAR_SHEET_NOSE_CHIPS: string[] = [
  'a straight narrow nose with a subtle tip',
  'a refined aquiline nose with a slight dorsal bump',
  'a soft medium-width nose with gently rounded nostrils',
  'a short button nose with light freckles across the bridge',
  'a strong broad nose with a structured bridge',
  'a straight classic nose with a crisp rounded tip',
];

export const CHAR_SHEET_LIP_CHIPS: string[] = [
  'naturally full balanced lips with a clear Cupid’s bow',
  'medium-full lips with natural dry texture and muted rose tone',
  'thin defined lips resting lightly together',
  'soft downturned lower lip slightly fuller than the upper lip',
  'wide natural lips with subtle vertical crease lines',
  'sculpted symmetrical lips with neutral unpainted tone',
];

export const CHAR_SHEET_EXPRESSION_CHIPS: string[] = [
  'calm neutral expression, lips gently closed, relaxed forehead, steady gaze',
  'quiet guarded stillness, slight softening around the eyes, mouth closed',
  'composed serene neutrality with relaxed jaw and direct eye contact',
  'subtle observant intensity, brow relaxed, mouth resting flat',
  'soft natural resting face, tired slight weight under the eyes, unposed',
];

export const CHAR_SHEET_HAIRSTYLE_CHIPS: string[] = [
  'thick jet-black hair parted down the center and pulled tightly back into a neat low braided bun at the nape, secured with a plain dark matte cloth tie',
  'deep auburn wavy hair tied cleanly back into a low ponytail with two small side braids woven back from the temples and pinned behind the ears',
  'cropped dark brown textured hair with a clean low taper fade around the ears and nape, keeping the forehead and hairline fully visible',
  'ash-blonde shoulder-length hair swept smoothly behind both ears and twisted into a tight low chignon held with two matte tortoiseshell pins',
  'coily black natural hair shaped cleanly with a close fade on the sides and defined tight coils stacked neatly on the crown',
  'silver-grey chin-length straight hair tucked completely behind both ears, revealing the full jawline and neck',
  'warm chestnut hair gathered into a high messy knot with a clean shaved nape and plain matte brass hair cuff',
];

export const CHAR_SHEET_TATTOO_STYLES: string[] = [
  'fine-line black ink',
  'faded vintage stick-and-poke black ink',
  'minimalist geometric blackwork',
  'delicate botanical single-needle ink',
  'bold traditional matte black ink',
  'subtle muted charcoal ink lines',
];

export const CHAR_SHEET_TATTOO_DETAILS_CHIPS: string[] = [
  'a small crescent and dotted vertical line behind the LEFT ear, and a fine botanical stem curving along the RIGHT collarbone toward the shoulder',
  'three thin parallel horizontal bands wrapped halfway around the LEFT side of the neck below the ear, and a small compass mark on the RIGHT shoulder blade',
  'a delicate fern sprig along the LEFT side of the neck just above the collarbone, and a fine geometric triangle high on the RIGHT back shoulder',
  'a subtle faded swallow silhouette on the LEFT front collarbone and two small interlocked rings behind the RIGHT ear',
  'a narrow fine-line wave band curving across the back of the neck at the hairline, and a tiny star dot below the LEFT ear',
  'minimalist parallel stitch lines on the RIGHT side of the neck extending faintly down toward the shoulder ridge',
];

export const CHAR_SHEET_FRONT_PANEL_CHIPS: string[] = [
  'both eyes, full face symmetry, hairline, ears, bare neck, both collarbones, and any front-facing collarbone tattoos',
  'centered face, brow symmetry, nose bridge, mouth shape, both ears exposed, neck tendons, and collarbone line',
  'full frontal facial proportions, hair part and pullback symmetry, both bare shoulders, and clear front tattoo placement',
];

export const CHAR_SHEET_SIDE_PANEL_CHIPS: string[] = [
  'exact nose bridge profile, forehead slope, chin and jaw projection, left ear, pulled-back hair volume, nape line, and any left-side neck or behind-ear tattoo',
  'clean 90-degree silhouette from brow to collarbone, jawline curve, tucked hair seam, left shoulder slope, and left-side markings',
  'full side head shape, hair tie or braid side profile, bare left neck contour, and clear behind-ear area',
];

export const CHAR_SHEET_BACK_PANEL_CHIPS: string[] = [
  'full back-of-head hair shape, bun/braid/fade construction, hairline at the nape, both ears symmetrically placed, bare upper back and shoulders, and any back-of-neck or shoulder tattoo',
  'exact hair tie or accessory placement, clean crown silhouette, rear hairline, nape skin texture, and upper shoulder blade line',
  'back hair texture and parting, both shoulders level, bare upper back framing, and clear rear markings',
];

export const DEFAULT_AGES: string[] = ['22', '25', '28', '31', '34', '39', '45', '52'];

export function createDefaultCharacterSheetState(): CharacterSheetState {
  return {
    gender: 'woman',
    agePrefix: 'young',
    age: '',
    origin: '',
    background: CHAR_SHEET_BACKGROUNDS[0],
    skinTone: '',
    faceShape: '',
    eyes: '',
    eyebrows: '',
    nose: '',
    lips: '',
    expression: 'calm neutral expression, lips gently closed, relaxed forehead, steady gaze',
    hair: '',
    hasTattoos: true,
    tattooStyle: 'fine-line black ink',
    tattooDetails: '',
    frontPanel: '',
    sidePanel: '',
    backPanel: '',
  };
}

export function buildCharacterSheetPrompt(state: CharacterSheetState): string {
  const isWoman = state.gender === 'woman';
  const nounLower = isWoman ? 'woman' : 'man';
  const nounUpper = isWoman ? 'WOMAN' : 'MAN';
  const subjectPrefix =
    state.agePrefix === 'adult' ? '' : `${state.agePrefix.toUpperCase()} `;
  const openingSubject = `${subjectPrefix}${nounUpper}`;

  const pronPoss = isWoman ? 'her' : 'his';
  const pronPossCap = isWoman ? 'HER' : 'HIS';
  const pronSubjCap = isWoman ? 'SHE' : 'HE';

  const bg = cleanSpaces(state.background) || 'Plain empty grey barren outdoor background.';
  const bgLine = bg.endsWith('.') ? bg : `${bg}.`;

  const age = cleanSpaces(state.age) || '[AGE]';
  const origin = cleanSpaces(state.origin) || '[ORIGIN]';
  const skinTone = cleanSpaces(state.skinTone) || '[SKIN TONE]';
  const faceShape = cleanSpaces(state.faceShape) || '[FACE SHAPE]';
  const eyes = cleanSpaces(state.eyes) || '[EYES]';
  const eyebrows = cleanSpaces(state.eyebrows) || '[EYEBROWS]';
  const nose = cleanSpaces(state.nose) || '[NOSE]';
  const lips = cleanSpaces(state.lips) || '[LIPS]';
  const expression = cleanSpaces(state.expression) || '[EXPRESSION]';
  const hair = cleanSpaces(state.hair) || '[HAIRSTYLE, COLOURS AND ACCESSORIES IN DETAIL]';

  const tattooStyle = cleanSpaces(state.tattooStyle) || '[TATTOO STYLE]';
  const tattooDetails = cleanSpaces(state.tattooDetails) || '[EACH TATTOO AND WHERE IT IS, LEFT OR RIGHT]';

  const front = cleanSpaces(state.frontPanel) || '[WHAT MUST BE VISIBLE FROM THE FRONT]';
  const side = cleanSpaces(state.sidePanel) || '[WHAT MUST BE VISIBLE FROM THE SIDE]';
  const backRaw = cleanSpaces(state.backPanel) || '[WHAT MUST BE VISIBLE FROM BEHIND]';
  const back = backRaw.startsWith('[')
    ? backRaw
    : backRaw.charAt(0).toUpperCase() + backRaw.slice(1);
  const article =
    /^(8|11|18|8\d)/.test(age) ? 'an' : 'a';

  const keepLine = state.hasTattoos
    ? 'Keep the same face, hair and tattoos in every panel.'
    : 'Keep the same face and hair in every panel.';

  const tattooLine = state.hasTattoos
    ? `Tattoos, ${tattooStyle.replace(/\.+$/, '')}: ${tattooDetails.replace(/\.+$/, '')}. No other tattoos. No lettering.`
    : 'Tattoos: None. Completely clean bare skin with no tattoos or markings. No lettering.';

  return [
    `Generate a set of real photos of a ${openingSubject} laid out in three equal columns. ${keepLine} ${bgLine} Soft, even, flat diffuse lighting. Shot on 35mm film.`,
    `Character, identical in all panels: ${article} ${age}-year-old ${origin} ${nounLower} with ${skinTone} and clear natural skin texture, ${faceShape}, ${eyes}, ${eyebrows}, ${nose} and ${lips}. ${pronPossCap} expression: ${expression.replace(/\.+$/, '')}.`,
    `Hair: ${hair.replace(/\.+$/, '')}. No loose hair covering the cheeks or jaw. A few loose flyaway strands, natural.`,
    tattooLine,
    `${pronSubjCap} is framed from the collarbone up with a bare neck, bare shoulders and bare collarbones. No clothing, no straps, no jewellery in frame.`,
    'Panels:',
    `Left, FRONT: front view, nose centered, eyes looking straight into the lens, ${front.replace(/\.+$/, '')}.`,
    `Center, SIDE: full 90 degree profile with the LEFT side of ${pronPoss} face toward the camera, cheek and jaw fully uncovered, ${side.replace(/\.+$/, '')}.`,
    `Right, BACK: seen directly from behind, the face not visible. ${back.replace(/\.+$/, '')}.`,
    'All three panels at identical scale with the head at the same height. Leave room above the head so the hair is never cropped. No text, shot on 35mm film.',
  ].join('\n');
}
