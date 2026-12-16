import fs from 'fs';
import './buildPart15.mjs';

const p15 = JSON.parse(fs.readFileSync('./scripts/mapP15.json', 'utf8'));

// Check how many genres and roles we have
const genres = Object.keys(p15);
console.log(`Total genres compiled: ${genres.length}`);
let totalRoles = 0;
for (const g of genres) {
  const roleCount = Object.keys(p15[g]).length;
  totalRoles += roleCount;
  console.log(`  - ${g}: ${roleCount} roles`);
}
console.log(`Total roles compiled: ${totalRoles}`);

// Read header from characterData.ts up to GENRE_DATA_MAP
const existing = fs.readFileSync('./data/characterData.ts', 'utf8');
const splitMarker = 'export const GENRE_DATA_MAP: Record<string, Record<string, RoleData>> =';
const headerIndex = existing.indexOf(splitMarker);

if (headerIndex === -1) {
  throw new Error('Could not find split marker in characterData.ts');
}

const header = existing.substring(0, headerIndex);

const fullFile = `${header}export const GENRE_DATA_MAP: Record<string, Record<string, RoleData>> = ${JSON.stringify(p15, null, 2)};\n`;

fs.writeFileSync('./data/characterData.ts', fullFile);
console.log('Successfully wrote updated /data/characterData.ts!');
