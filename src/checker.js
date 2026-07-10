'use strict';

/**
 * Throws a clear TypeError if `number` isn't a safe integer.
 *
 * Mirrors the Python package's validation: only whole numbers are
 * accepted. Floats, strings, booleans, NaN, and anything outside the
 * safe integer range are rejected rather than silently coerced.
 *
 * @param {unknown} number
 * @returns {void}
 */
function validate(number) {
  if (typeof number !== 'number' || !Number.isInteger(number)) {
    const received = typeof number === 'number' ? number : JSON.stringify(number);
    throw new TypeError(
      `expected an integer, got ${typeof number} (${received}). ` +
        "Non-integer values aren't supported to avoid ambiguity around " +
        "what counts as 'even' or 'odd'."
    );
  }
  if (!Number.isSafeInteger(number)) {
    throw new TypeError(
      `${number} is outside the range JavaScript can represent exactly ` +
        `as an integer (±${Number.MAX_SAFE_INTEGER}). Consider using a ` +
        'BigInt-aware check instead.'
    );
  }
}

/**
 * Returns true if `number` is even.
 *
 * @param {number} number - the whole number to check.
 * @returns {boolean}
 * @throws {TypeError} if `number` is not a safe integer.
 */
function isItEvenTho(number) {
  validate(number);
  return number % 2 === 0;
}

/**
 * Returns true if `number` is odd.
 *
 * @param {number} number - the whole number to check.
 * @returns {boolean}
 * @throws {TypeError} if `number` is not a safe integer.
 */
function isItOddTho(number) {
  validate(number);
  return number % 2 !== 0;
}

module.exports = { isItEvenTho, isItOddTho };
