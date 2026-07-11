#!/usr/bin/env node
'use strict';

const { isItEvenTho } = require('../src/checker.js');

const EVEN_FUN_LINES = [
  "{n} is even. We checked. Twice. Happy now!?",
  "{n} is even. Forever will be",
  "{n} is even. Obviously...",
  "{n} is even. No plot twists today.",
  "{n} is even. That's low-key satisfying.",
  "{n} is even. As expected. Very demure.",
  "{n} is odd! Kidding it's obviously EVEN.",
  "{n} is even. It's literally divisible by 2. Be serious.",
  "{n} is even Steven",
  "{n} is even. Congratulations, I guess."
];

const ODD_FUN_LINES = [
  "{n} is odd. It really said 'I'm built different.'",
  "{n} is odd. The remainder is literally one.",
  "{n} is odd. We checked. Happy now?",
  "{n} is odd. Not like the other numbers.",
  "{n} is odd. Kinda looks so.",
  "{n} is odd. Bro thinks he's special.",
  "{n} is odd. We all saw this coming.",
  "{n} is even! Kidding it's obviously ODD",
  "{n} is odd. Congratulations, I guess.",
  "{n} is odd. Kinda sus."
];

function pickRandom(lines) {
  return lines[Math.floor(Math.random() * lines.length)];
}

function formatResult(number, even, fun) {
  if (!fun) return even ? 'even' : 'odd';
  const template = pickRandom(even ? EVEN_FUN_LINES : ODD_FUN_LINES);
  return template.replace('{n}', number);
}

function printUsage(stream) {
  stream.write(
    [
      'Usage: am-i-even-or-odd <number> [--fun]',
      '',
      'Find out, once and for all, whether a number is even or odd.',
      '',
      'Options:',
      '  --fun       respond with a bit more personality',
      '  -h, --help  show this help message',
      '',
    ].join('\n')
  );
}

function main(argv) {
  const args = argv.slice(2);

  if (args.includes('-h') || args.includes('--help') || args.length === 0) {
    printUsage(args.length === 0 ? process.stderr : process.stdout);
    return args.length === 0 ? 2 : 0;
  }

  const fun = args.includes('--fun');
  const positional = args.filter((a) => a !== '--fun' && a !== '-h' && a !== '--help');

  if (positional.length !== 1) {
    process.stderr.write(`am-i-even-or-odd: error: expected exactly one number, got ${positional.length}\n`);
    printUsage(process.stderr);
    return 2;
  }

  const raw = positional[0];
  const number = Number(raw);

  if (!Number.isInteger(number) || raw.trim() === '') {
    process.stderr.write(`am-i-even-or-odd: error: invalid integer value: '${raw}'\n`);
    return 2;
  }

  try {
    const even = isItEvenTho(number);
    process.stdout.write(formatResult(number, even, fun) + '\n');
    return 0;
  } catch (err) {
    process.stderr.write(`am-i-even-or-odd: error: ${err.message}\n`);
    return 2;
  }
}

if (require.main === module) {
  process.exit(main(process.argv));
}

module.exports = { main, formatResult };
