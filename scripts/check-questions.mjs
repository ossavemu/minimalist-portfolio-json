// Checks the Boss Rush quiz banks: shape, duplicates, and that the right answer
// cannot be guessed by picking the longest (or the shortest) option.
// Run with `npm run check:questions` (Node 23.6+ strips the TypeScript types).
import { readFileSync } from 'node:fs';
import { SENIOR_BANK } from '../src/constants/questions-senior.ts';

// questions.ts imports other modules, so read its BANK literal as data instead.
const source = readFileSync(new URL('../src/constants/questions.ts', import.meta.url), 'utf8');
const literalStart = source.indexOf('= {', source.indexOf('const BANK')) + 2;
const literalEnd = source.indexOf('\n};', literalStart) + 2;
const MAIN_BANKS = new Function(`return ${source.slice(literalStart, literalEnd)}`)();

const EXPECTED = 200;
// Chance is 1 in 4; allow a little noise above it.
const MAX_TELL_SHARE = 0.3;
const MAX_QUESTION = 140;
const MAX_OPTION = 45;

const problems = [];
if (SENIOR_BANK.length !== EXPECTED) problems.push(`expected ${EXPECTED} entries, found ${SENIOR_BANK.length}`);

const seen = new Set();
const tells = { en: { longest: 0, shortest: 0 }, es: { longest: 0, shortest: 0 } };
SENIOR_BANK.forEach((entry, index) => {
  for (const language of ['en', 'es']) {
    const row = entry[language];
    const where = `#${index} ${language}`;
    if (!Array.isArray(row) || row.length !== 5 || row.some((text) => typeof text !== 'string' || !text.trim())) {
      problems.push(`${where}: needs a question and 4 non-empty options`);
      continue;
    }
    const [question, ...options] = row;
    if (new Set(options).size !== options.length) problems.push(`${where}: repeated option`);
    if (question.length > MAX_QUESTION) problems.push(`${where}: question over ${MAX_QUESTION} characters`);
    if (options.some((option) => option.length > MAX_OPTION))
      problems.push(`${where}: option over ${MAX_OPTION} characters`);
    if (language === 'es' && !question.startsWith('¿')) problems.push(`${where}: Spanish question must open with ¿`);
    const key = `${language}:${question.toLowerCase()}`;
    if (seen.has(key)) problems.push(`${where}: duplicate question`);
    seen.add(key);
    const lengths = options.map((option) => option.length);
    const [right, ...wrong] = lengths;
    if (wrong.every((length) => right > length)) tells[language].longest += 1;
    if (wrong.every((length) => right < length)) tells[language].shortest += 1;
  }
});

for (const language of ['en', 'es']) {
  for (const kind of ['longest', 'shortest']) {
    const share = tells[language][kind] / SENIOR_BANK.length;
    if (share > MAX_TELL_SHARE) {
      problems.push(`${language}: the right answer is the ${kind} option in ${Math.round(share * 100)}% of entries`);
    }
  }
}

// The three main bosses: same length tell rule, 45 questions each.
for (const [boss, bank] of Object.entries(MAIN_BANKS)) {
  if (bank.length !== 45) problems.push(`${boss}: expected 45 entries, found ${bank.length}`);
  for (const language of ['en', 'es']) {
    let longest = 0;
    let shortest = 0;
    for (const entry of bank) {
      const [right, ...wrong] = entry[language].slice(1).map((option) => option.length);
      if (wrong.every((length) => right > length)) longest += 1;
      if (wrong.every((length) => right < length)) shortest += 1;
    }
    for (const [kind, count] of [
      ['longest', longest],
      ['shortest', shortest],
    ]) {
      if (count / bank.length > MAX_TELL_SHARE) {
        problems.push(`${boss} ${language}: the right answer is the ${kind} option in ${count} of ${bank.length}`);
      }
    }
    console.log(`${boss} ${language}: right is longest ${longest}, shortest ${shortest}`);
  }
}

const summary = ['en', 'es']
  .map((language) => `${language}: right is longest ${tells[language].longest}, shortest ${tells[language].shortest}`)
  .join(' | ');
console.log(`${SENIOR_BANK.length} senior questions. ${summary}`);
if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('OK');
