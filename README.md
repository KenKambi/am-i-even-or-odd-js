# Am I Even Or Odd 

[![npm version](https://img.shields.io/npm/v/am-i-even-or-odd.svg)](https://www.npmjs.com/package/am-i-even-or-odd)
[![CI](https://github.com/KenKambi/am-i-even-or-odd-js/actions/workflows/ci.yml/badge.svg)](https://github.com/KenKambi/am-i-even-or-odd-js/actions/workflows/ci.yml)
[![NPM Downloads](https://img.shields.io/npm/dt/am-i-even-or-odd.svg)](https://www.npmjs.com/package/am-i-even-or-odd)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/KenKambi/am-i-even-or-odd-js/blob/main/LICENSE)

Is your number even or odd tho? 

Yes, `n % 2 === 0` does the same thing. 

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

## Command line

Installing the package also gives you a CLI:

```bash
$ npx am-i-even-or-odd 42
even

$ npx am-i-even-or-odd 7 --fun
7 is even! Kidding it's obviously ODD.
```

`--fun` swaps the plain `even`/`odd` output for a random one-liner
with a bit more personality. Invalid input prints a usage error and
exits with a non-zero status code, so it plays nice in scripts.

## Error handling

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
