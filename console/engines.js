
const MARVEL_DATA = {
  characters: ['Iron Man', 'Captain America', 'Thor', 'Spider-Man', 'Black Widow', 'Hulk', 'Deadpool', 'Loki'],
  tasks: ['waiting at the DMV', 'assembling IKEA furniture', 'doing laundry', 'grocery shopping', 'mowing the lawn'],
  environments: ['suburban living room', 'crowded subway', 'local laundromat', 'messy kitchen'],
  atmospheres: ['Humdrum Tuesday afternoon', 'Harsh fluorescent lighting', 'Moody rainy evening']
};

const NATURE_DATA = {
  species: ['Siberian Tiger', 'Snow Leopard', 'Great White Shark', 'Bald Eagle', 'Polar Bear', 'Capybara'],
  behaviors: ['Stalking through undergrowth', 'Breaching waves', 'Soaring on updrafts', 'Playing in snow'],
  habitats: ['Amazonian rainforest', 'Arctic tundra', 'Coral reef', 'Himalayan peaks'],
  lighting: ['Golden hour rim light', 'Dappled sunlight', 'Bioluminescent glow']
};

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const generateMarvelBatch = (count = 20) => {
  const batch = [];
  for (let i = 0; i < count; i++) {
    const char = getRandom(MARVEL_DATA.characters);
    const task = getRandom(MARVEL_DATA.tasks);
    const env = getRandom(MARVEL_DATA.environments);
    const vibe = getRandom(MARVEL_DATA.atmospheres);
    batch.push(`videos[${i}] = "- CHARACTER: ${char} - TASK: ${task} - ENVIRONMENT: ${env} - ATMOSPHERE: ${vibe}";`);
  }
  return batch.join('\n');
};

export const generateNatureBatch = (count = 20) => {
  const batch = [];
  for (let i = 0; i < count; i++) {
    const spec = getRandom(NATURE_DATA.species);
    const bhv = getRandom(NATURE_DATA.behaviors);
    const hab = getRandom(NATURE_DATA.habitats);
    const light = getRandom(NATURE_DATA.lighting);
    batch.push(`videos[${i}] = "- SPECIES: ${spec} - BEHAVIOR: ${bhv} - HABITAT: ${hab} - LIGHTING: ${light}";`);
  }
  return batch.join('\n');
};
