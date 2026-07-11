# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [0.2.0]

### Changed
- updatad `publish.yml`. npm latest is not stable hence revert to a more stable version 11: name: Update npm
                                run: npm install -g npm@11
- updated `README.md`
- updated `cli.js` fun lines


## [0.1.1]

### Removed
- provenance in package.json since npm can just use `npm publish`



## [0.1.0] - Initial release

### Added
- `isItEvenTho(number)` and `isItOddTho(number)`, with validation
  that throws `TypeError` for non-integer or unsafe-integer input.
- Dual CommonJS/ESM support via conditional `exports`.
- Hand-written TypeScript declarations (`src/index.d.ts`).
- CLI: `am-i-even-or-odd <number>` with a `--fun` easter-egg mode.
- Test suite using Node's built-in test runner, covering the checker
  functions and the CLI.
- MIT license, README, CI (GitHub Actions across Node 18/20/22), and
  a publish workflow using npm's OIDC trusted publishing.
