import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { isItEvenTho, isItOddTho, version } = require('./index.js');

export { isItEvenTho, isItOddTho, version };
export default { isItEvenTho, isItOddTho, version };
