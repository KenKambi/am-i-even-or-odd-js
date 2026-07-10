# Am I Even Or Odd 🤔

[![npm version](https://img.shields.io/npm/v/am-i-even-or-odd.svg)](https://www.npmjs.com/package/am-i-even-or-odd)
[![CI](https://github.com/KenKambi/am-i-even-or-odd-js/actions/workflows/ci.yml/badge.svg)](https://github.com/KenKambi/am-i-even-or-odd-js/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/KenKambi/am-i-even-or-odd-js/blob/main/LICENSE)

A tiny library that answers one simple question: is your number even,
or odd tho? The JavaScript sibling of the
[Python package](https://pypi.org/project/am-i-even-or-odd/) of the
same name, with camelCase function names to match JS conventions.

Yes, `n % 2 === 0` does the same thing. This package exists to be a
small, clean, well-tested example of a properly packaged and
published npm library — works from both CommonJS and ESM, ships
types, has a CLI, and has a sense of humor about it.

## Installation

```bash
npm install am-i-even-or-odd
```

## Usage

CommonJS:

```js
const { isItEvenTho, isItOddTho } = require('am-i-even-or-odd');

console.log(isItEvenTho(4)); // true
console.log(isItOddTho(5));  // true
```

ESM / TypeScript:

```js
import { isItEvenTho, isItOddTho } from 'am-i-even-or-odd';

console.log(isItEvenTho(4)); // true
console.log(isItOddTho(5));  // true
```

### Error handling

Only integers are accepted. Floats, strings, `null`, `undefined`,
booleans, `NaN`, and numbers outside JavaScript's safe integer range
all throw a `TypeError` with a message explaining why, rather than
silently returning a possibly-wrong answer:

```js
isItEvenTho(4.5);
// TypeError: expected an integer, got number (4.5). Non-integer
// values aren't supported to avoid ambiguity around what counts
// as 'even' or 'odd'.
```

## Command line

Installing the package also gives you a CLI:

```bash
$ npx am-i-even-or-odd 42
even

$ npx am-i-even-or-odd 7 --fun
7 is odd — it refuses to be split evenly, and honestly, respect.
```

`--fun` swaps the plain `even`/`odd` output for a random one-liner
with a bit more personality. Invalid input prints a usage error and
exits with a non-zero status code, so it plays nice in scripts.

## Development

```bash
git clone https://github.com/KenKambi/am-i-even-or-odd-js.git
cd am-i-even-or-odd-js
npm install
npm test
```

Contributions and issues are welcome — see the
[issue tracker](https://github.com/KenKambi/am-i-even-or-odd-js/issues).

## License

MIT — see [LICENSE](LICENSE).
