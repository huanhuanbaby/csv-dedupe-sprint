// Judged-text entry: the program below is the entry. This file writes
// it to /output/entry.txt (the gate allows 1-1000 characters); the same
// text is kept beside it as main.mjs so it can be run directly.

import { mkdirSync, writeFileSync } from 'node:fs';

const program = `import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

// One pass over whole lines. The header is just the first line, so the
// same Set prints it once and drops any later copy; first occurrence
// wins, order is kept, and a CR before LF stays part of the line, so
// CRLF rows compare and write back unchanged.
const id = readdirSync('/input').find((f) => f.endsWith('.in')).slice(0, -3);
const lines = readFileSync(\`/input/\${id}.in\`, 'utf8').split('\\n');
if (lines.at(-1) === '') lines.pop(); // trailing empty line / final newline

const seen = new Set();
const kept = [];
for (const line of lines) {
  const before = seen.size;
  seen.add(line); // one hash lookup per row, not has() + add()
  if (seen.size > before) kept.push(line);
}
// Every line ends in a newline; empty input stays empty.
writeFileSync(\`/output/\${id}.out\`, kept.length ? kept.join('\\n') + '\\n' : '');
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', program);
