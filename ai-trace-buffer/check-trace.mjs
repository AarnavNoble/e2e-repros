// Shows how the Buffer tool result was written to .e2e/ai-trace.json.
import { readFileSync } from 'node:fs';

const trace = readFileSync('.e2e/ai-trace.json', 'utf8');
const count = (text) => trace.split(text).length - 1;
const bytes = '\\"data\\":[65,80,73,95,84,79,75,69,78,61';
console.log('step output as a byte array:', count(`\\"output\\":{\\"type\\":\\"Buffer\\",${bytes}`));
console.log('step output as "[binary 24 bytes omitted]":', count('\\"output\\":\\"[binary 24 bytes omitted]\\"'));
console.log('tool result in the next prompt as a byte array:', count(`\\"value\\":{\\"type\\":\\"Buffer\\",${bytes}`));
