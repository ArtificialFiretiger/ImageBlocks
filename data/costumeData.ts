import { cleanSpaces } from '../services/textUtils';
import { DEFAULT_TRAITS } from './characterData';

export type CostumeGender = 'woman' | 'man';

export interface CostumeFormState {
  gender: CostumeGender;
  refTag: string;
  heightAndBuild: string;
  skinTone: string;
  background: string;

  genre: string;
  role: string;
  outfitLook: string;
  matchHairColors: boolean;
  hairColors: string;
  materialFeel: string;

  mainGarmentLabel: string;
  mainGarmentDetails: string;
  collar: string;
  armourLabel: string;
  armourDetails: string;
  waist: string;
  extraLayerLabel: string;
  extraLayerDetails: string;
  footwear: string;
  gloves: string;
  propLabel: string;
  propDetails: string;

  colors: string;
  wearAndTexture: string;

  frontPanel: string;
  sidePanel: string;
  backPanel: string;
}

export const COSTUME_HEIGHT_OPTIONS: string[] = DEFAULT_TRAITS.filter(
  (t) => t.category === 'Height'
).map((t) => t.text);

export const COSTUME_BUILD_OPTIONS: string[] = DEFAULT_TRAITS.filter(
  (t) => t.category === 'Body Build'
).map((t) => t.text);

export const COSTUME_SKIN_TONES: string[] = DEFAULT_TRAITS.filter(
  (t) => t.category === 'Skin Tone'
).map((t) => t.text);

export const COSTUME_BACKGROUNDS: string[] = [
  'Plain empty grey barren outdoor background.',
  'Flat overcast grey coastal gravel plain with no landmarks.',
  'Empty weathered asphalt lot under pale neutral overcast sky.',
  'Plain empty dusty stone courtyard with flat overcast light.',
  'Flat neutral mid-grey studio cyclorama sweep.',
];

export const COSTUME_MATERIAL_FEELS: string[] = [
  'matte and rugged',
  'heavy weathered wool, oiled canvas, and distressed leather',
  'muted tactical ripstop nylon, brushed steel, and worn suede',
  'aged linen, hand-stitched rawhide, and blackened iron',
  'sun-bleached cotton twill, cracked leather, and dull brass hardware',
  'rain-heavy gabardine, matte charcoal wool, and scuffed calfskin',
  'utilitarian quilted cotton, dull aluminum clasps, and heavy rubberized soles',
];

export const COSTUME_COLOR_PALETTES: string[] = [
  'charcoal, slate grey, dark brown',
  'black, dark ash grey, muted rust, aged bronze',
  'olive drab, khaki, weathered brown, charcoal',
  'navy indigo, bone white, oxidized brass, dark leather',
  'deep burgundy, charcoal wool, dull pewter, dark espresso',
  'sandstone beige, faded ochre, burnt umber, dusty slate',
  'muted forest green, dark peat brown, charcoal, tarnished iron',
  'silver-grey, deep auburn, obsidian black',
];

export const COSTUME_MAIN_GARMENT_LABELS: string[] = [
  'Main garment',
  'Jacket and trousers',
  'Tunic and trousers',
  'Flight suit',
  'Coat and suit',
  'Armour and undersuit',
  'Robe and under-tunic',
  'Field shirt and cargo pants',
];

export const COSTUME_MAIN_GARMENT_CHIPS: string[] = [
  'tailored heavy waxed canvas field jacket over a ribbed wool henley and straight-leg dark twill trousers',
  'fitted cropped matte-leather moto jacket layered over a charcoal knit thermal and reinforced utility trousers',
  'long structured wool trench coat over a textured tweed vest, faded cotton shirt, and cuffed wool trousers',
  'rugged quilted linen gambeson tunic laced at the chest with sturdy brushed-cotton riding breeches',
  'utilitarian one-piece matte ripstop jumpsuit with articulated knee pleats, gusseted armpits, and chest zip pockets',
  'double-breasted heavy canvas peacoat paired with wide-leg salt-stained wool sailor trousers',
  'asymmetric wrap-front linen field tunic belted at the torso with tapered heavy cotton trousers',
  'padded matte ballistic fabric undersuit with stitched flex zones and heavy twill cargo pants',
];

export const COSTUME_COLLAR_CHIPS: string[] = [
  'high structured stand collar with matte metal snap tabs',
  'folded heavy wool shirt collar buttoned to the throat',
  'low ribbed cotton crew neck with raw double-stitched trim',
  'wide weathered leather lapel collar with dark throat latch',
  'laced open-throat linen collar with reinforced grommets',
  'padded tactical mandarin collar with worn Velcro tab',
  'layered cowl-neck wool wrap draped evenly around the shoulder line',
];

export const COSTUME_ARMOUR_LABELS: string[] = [
  'Armour / layers',
  'Armour',
  'Tactical layers',
  'Chest rig & pads',
  'Vest & bracers',
  'Shoulder & torso layers',
];

export const COSTUME_ARMOUR_CHIPS: string[] = [
  'scuffed matte blackened-steel pauldrons strapped over leather shoulder pads and laced forearm bracers',
  'weathered heavy canvas utility vest with low-profile chest webbing and stitched reinforcement patches',
  'articulated boiled-leather breastplate layered beneath oxidized brass shoulder buckles and ribbed arm guards',
  'low-profile matte ceramic chest plate carrier with worn webbing loops and matte polymer shoulder buckles',
  'minimal dark quilted vest over heavy linen sleeves with reinforced suede elbow patches',
  'asymmetrical battered metal guard on the left shoulder with braided leather tie-downs',
  'none — soft layered cloth and leather construction only',
];

export const COSTUME_WAIST_CHIPS: string[] = [
  'wide cracked dark-brown leather belt with dull iron roller buckle, two weathered snap pouches on the right hip, and a canvas utility bag on the left',
  'thick braided fabric sash wrapped twice over a narrow leather cinch belt with small brass rings and stitched coin pouch',
  'heavy nylon duty belt threaded through deep belt loops with matte buckle, canteen pouch on rear-right, and compact utility pouch on left hip',
  'double-layered buckled leather gunbelt worn low with worn ammo loops and small riveted side pocket',
  'structured cloth waistband with dull metal side-adjuster buckles and a single hanging tool pouch at the left hip',
  'rope-cord waist tie layered under a wide stamped leather belt with hanging key ring and dry-waxed leather pouch',
];

export const COSTUME_EXTRA_LAYER_LABELS: string[] = [
  'Cape / coat / extra layer',
  'Cape',
  'Cloak',
  'Overcoat',
  'Half-cape',
  'Shoulder scarf',
  'Poncho',
];

export const COSTUME_EXTRA_LAYER_CHIPS: string[] = [
  'heavy weathered wool half-cape draped asymmetrically over the left shoulder and pinned with a dull iron clasp',
  'knee-length oilcloth duster coat worn open, split up the back seam with rain-darkened hem',
  'frayed hooded linen travel cloak pushed back flat behind the shoulders, fastened across the chest with a rawhide cord',
  'long coarse-woven scarf wrapped once across the chest and falling down the right back side',
  'heavy waterproof hooded poncho folded open behind both shoulders showing the main torso front clearly',
  'layered tattered linen sash draped from the right shoulder diagonally across the back to the left hip',
  'none — clean silhouette showing full shoulders and back',
];

export const COSTUME_FOOTWEAR_CHIPS: string[] = [
  'Heavy worn dark-brown lace-up leather boots with mud-dusted lug soles and scuffed toe caps.',
  'Tall buckled riding boots in matte black calfskin, creased at the ankles with flat stacked soles.',
  'Mid-calf tactical field boots in matte charcoal suede and ballistic nylon with dusty rubber treads.',
  'Weathered oxblood leather cap-toe boots with frayed waxed laces and darkened heel counters.',
  'Sand-dusted high desert combat boots with matte brass speed hooks and worn crepe soles.',
  'Hand-stitched knee-high leather strap boots with reinforced heel caps and matte oiled finish.',
];

export const COSTUME_GLOVES_CHIPS: string[] = [
  'No gloves — bare hands fully visible.',
  'Fingerless worn dark-brown leather gloves leaving fingers bare and visible.',
  'Short wrist-length matte charcoal cloth gloves with worn leather palm grips.',
  'Thin battered black leather driving gloves fitting tightly over the hands.',
  'Wrapped raw linen hand bindings stopping at the knuckles with fingers bare and visible.',
];

export const COSTUME_PROP_LABELS: string[] = [
  'Weapon or prop',
  'Sidearm / holster',
  'Melee weapon',
  'Satchel / pack',
  'Tool / instrument',
  'Gear',
];

export const COSTUME_PROP_CHIPS: string[] = [
  'weathered leather crossbody satchel slung from the right shoulder resting snugly against the left hip',
  'empty worn leather sword scabbard strapped diagonally across the back from the right shoulder to the left hip',
  'matte canvas rucksack worn flat against the back with padded brown leather shoulder straps and dull brass buckles',
  'empty dark leather holster strapped vertically to the right hip belt with brass snap retainer',
  'rolled weathered canvas map tube strapped horizontally across the lower back waist belt',
  'compact field lantern clipped to the left rear belt loop with dull blackened wire cage',
  'coiled hemp rope and brass compass pouch clipped securely to the left hip strap',
];

export const COSTUME_WEAR_CHIPS: string[] = [
  'pale dust along boot soles and lower hems, scuffed elbows and knees, deep natural fabric creases, frayed thread at pockets, matte tarnished hardware',
  'mud splatters fading up the boots, darkened sweat/rain patches at the shoulders, creased leather folds, scratched buckle edges',
  'sun-faded shoulders and seams, dry desert grit in stitching, cracked leather belt edges, rubbed-matte metal corners',
  'heavy salt crust near hems, damp-darkened cuffs, pilling wool texture, oxidized dull fasteners, lived-in elbow wrinkles',
  'soot smudges across the forearms, grease marks near waist pouches, softened distressed seams, scuffed boot toes',
];

export const COSTUME_FRONT_PANEL_CHIPS: string[] = [
  'collar opening, chest closures, main garment drape, belt buckle, side pouches, prop strap path, bare hands, and full boots',
  'front jacket seams, layered vest/armour edges, full waist hardware, diagonal strap across torso, knees, and boot toes',
  'neckline dark cavity, button placket, central sash knot, pocket flaps, front hem wear, and grounded stance',
];

export const COSTUME_SIDE_PANEL_CHIPS: string[] = [
  'left shoulder layer drape, sleeve profile, forearm seams, side pouch thickness, prop hanging against the left hip, trouser taper, and full boot profile',
  'profile of the empty collar opening, shoulder armour curvature, belt thickness, back cloak overhang, and grounded heel-to-toe boots',
  'sleeve creases, left hip satchel/holster mounting, side coat vent split, and natural posture depth',
];

export const COSTUME_BACK_PANEL_CHIPS: string[] = [
  'empty rear collar line, shoulder seam stitching, full cape/coat back drape, rear belt pouches, cross-back strap or scabbard alignment, trouser back creases, and boot heels',
  'back yoke seam, rucksack straps and mounting points, center coat vent, waist adjuster tabs, and grounded heel soles',
  'clean back silhouette, shoulder blade wear, rear hem mud/dust, hip prop clearance, and symmetrical boot placement',
];

export function createDefaultCostumeState(): CostumeFormState {
  return {
    gender: 'woman',
    refTag: '@image1',
    heightAndBuild: '',
    skinTone: '',
    background: COSTUME_BACKGROUNDS[0],
    genre: '',
    role: '',
    outfitLook: '',
    matchHairColors: true,
    hairColors: '',
    materialFeel: COSTUME_MATERIAL_FEELS[0],
    mainGarmentLabel: 'Main garment',
    mainGarmentDetails: '',
    collar: '',
    armourLabel: 'Armour / layers',
    armourDetails: '',
    waist: '',
    extraLayerLabel: 'Cape / coat / extra layer',
    extraLayerDetails: '',
    footwear: '',
    gloves: 'No gloves — bare hands fully visible.',
    propLabel: 'Weapon or prop',
    propDetails: '',
    colors: '',
    wearAndTexture: '',
    frontPanel: '',
    sidePanel: '',
    backPanel: '',
  };
}

export function buildCostumePrompt(state: CostumeFormState): string {
  const possessiveBody = state.gender === 'woman' ? "WOMAN'S" : "MAN'S";
  const noun = state.gender === 'woman' ? 'WOMAN' : 'MAN';
  const pronPoss = state.gender === 'woman' ? 'HER' : 'HIS';
  const ref = cleanSpaces(state.refTag) || '@image1';

  const heightAndBuild = cleanSpaces(state.heightAndBuild) || '[HEIGHT AND BUILD]';
  const skinTone = cleanSpaces(state.skinTone) || '[SKIN TONE]';
  const bg = cleanSpaces(state.background) || 'Plain empty grey barren outdoor background.';
  const bgLine = bg.endsWith('.') ? bg : `${bg}.`;

  const roleCombined = cleanSpaces(
    [state.genre, state.role, state.outfitLook].filter(Boolean).join(' — ')
  );
  const styleText = roleCombined || '[THE CHARACTER\'S ROLE AND THE LOOK OF THE OUTFIT]';
  const hairColorsLine = state.matchHairColors
    ? ` The outfit uses the same colors as ${pronPoss} hair in ${ref}: ${cleanSpaces(state.hairColors) || '[COLOURS]'}.`
    : '';
  const materialFeel = cleanSpaces(state.materialFeel) || 'matte and rugged';
  const materialSentence = materialFeel.endsWith('.') ? materialFeel : `${materialFeel}.`;

  const mainLabel = cleanSpaces(state.mainGarmentLabel) || 'Main garment';
  const mainDetails = cleanSpaces(state.mainGarmentDetails) || '[CUT, FABRIC, COLOURS, DETAILS]';
  const collarText = cleanSpaces(state.collar) || '[COLLAR]';
  const armourLabel = cleanSpaces(state.armourLabel) || 'Armour / layers';
  const armourDetails = cleanSpaces(state.armourDetails);
  const waistText = cleanSpaces(state.waist) || '[BELT, SASH, POUCHES]';
  const extraLabel = cleanSpaces(state.extraLayerLabel) || 'Cape / coat / extra layer';
  const extraDetails = cleanSpaces(state.extraLayerDetails);
  const cap = (s: string) => (s.startsWith('[') ? s : s.charAt(0).toUpperCase() + s.slice(1));
  const footwearRaw = cleanSpaces(state.footwear) || '[FOOTWEAR]';
  const footwear = cap(footwearRaw.endsWith('.') ? footwearRaw : `${footwearRaw}.`);
  const glovesRaw = cleanSpaces(state.gloves) || '[GLOVES]';
  const gloves = cap(glovesRaw.endsWith('.') ? glovesRaw : `${glovesRaw}.`);
  const propLabel = cleanSpaces(state.propLabel) || 'Weapon or prop';
  const propDetails = cleanSpaces(state.propDetails);
  const colors = cleanSpaces(state.colors) || '[3-4 COLOURS ONLY]';
  const wear = cleanSpaces(state.wearAndTexture) || '[DUST, SCUFFS, CREASES]';

  const front = cleanSpaces(state.frontPanel) || '[WHAT MUST BE VISIBLE FROM THE FRONT]';
  const side = cleanSpaces(state.sidePanel) || '[WHAT MUST BE VISIBLE FROM THE SIDE]';
  const back = cleanSpaces(state.backPanel) || '[WHAT MUST BE VISIBLE FROM BEHIND]';

  const outfitLines = [
    `${mainLabel}: ${mainDetails.replace(/\.+$/, '')}.`,
    `Collar: ${collarText.replace(/\.+$/, '')}. Inside the collar is an empty dark opening.`,
    armourDetails
      ? `${armourLabel}: ${armourDetails.replace(/\.+$/, '')}.`
      : `${armourLabel}: [DETAILS].`,
    `Waist: ${waistText.replace(/\.+$/, '')}.`,
    extraDetails
      ? `${extraLabel}: ${extraDetails.replace(/\.+$/, '')}.`
      : `${extraLabel}: [DETAILS, WHICH SIDE].`,
    `${footwear} ${gloves}`,
    propDetails
      ? `${propLabel}: ${propDetails.replace(/\.+$/, '')}.`
      : `${propLabel}: [WHERE IT IS WORN, WHICH SHOULDER OR HIP].`,
    `Colors: ${colors.replace(/\.+$/, '')}.`,
    `Wear and texture everywhere: ${wear.replace(/\.+$/, '')}.`,
  ];

  return [
    `Generate a set of real photos of one complete outfit worn by a headless figure, laid out in three equal columns. A ${possessiveBody} body is inside the clothes and fills them naturally: ${heightAndBuild}. The head and neck are completely absent, as if erased. Above the collar there is only empty background, with clear space between the top of the outfit and the top edge of the frame. The image is NOT cropped at the neck. Both hands are visible and empty, with the same ${skinTone} as the ${noun} in ${ref}. ${bgLine} Soft, even, flat diffuse lighting. Shot on 35mm film.`,
    `Style: ${styleText.replace(/\.+$/, '')}.${hairColorsLine} A real, physically made film costume. ${materialSentence}`,
    'The outfit, identical in all panels:',
    ...outfitLines,
    'Panels:',
    `- Left, FRONT: facing the camera, standing relaxed and upright, arms hanging at the sides, ${front.replace(/\.+$/, '')}.`,
    `- Center, SIDE: turned 90 degrees, the LEFT side toward the camera, ${side.replace(/\.+$/, '')}.`,
    `- Right, BACK: facing directly away, ${back.replace(/\.+$/, '')}.`,
    'Each panel is a full-length shot: the whole figure fits with empty background above the collar and ground below the boots. All three panels at identical scale, same body and proportions in every panel. Real photograph, fine film grain. No CGI, no 3D render, no plastic, no glossy reflections. No head, no neck, no face, no hair in any panel. No logos, no lettering, no text.',
  ].join('\n');
}
