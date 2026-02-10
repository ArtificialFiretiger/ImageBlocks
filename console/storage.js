
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'blocks.json');

const defaultData = {
  blocks: [
    {
      id: 'default_1',
      title: 'Cinematic Lighting',
      content: 'cinematic lighting, volumetric god rays, high contrast',
      tag: 'Lighting',
      subTag: 'Cinematic',
      createdAt: Date.now()
    }
  ],
  history: []
};

export const loadData = () => {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2));
    return defaultData;
  }
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return defaultData;
  }
};

export const saveData = (data) => {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
};

export const addBlock = (block) => {
  const data = loadData();
  const newBlock = {
    ...block,
    id: `block_${Date.now()}`,
    createdAt: Date.now()
  };
  data.blocks.push(newBlock);
  saveData(data);
  return newBlock;
};

export const deleteBlock = (id) => {
  const data = loadData();
  data.blocks = data.blocks.filter(b => b.id !== id);
  saveData(data);
};
