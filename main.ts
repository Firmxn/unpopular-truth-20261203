import { mkdirSync, writeFileSync } from 'node:fs';

const truth =
  "Most people don't want honest feedback; they want their bad idea handed back to them with a compliment.";
const outputPath = '/output/entry.txt';

mkdirSync('/output', { recursive: true });
writeFileSync(outputPath, truth, 'utf8');
