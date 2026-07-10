/**
 * Returns true if `number` is even.
 *
 * @throws {TypeError} if `number` is not a safe integer.
 */
export function isItEvenTho(number: number): boolean;

/**
 * Returns true if `number` is odd.
 *
 * @throws {TypeError} if `number` is not a safe integer.
 */
export function isItOddTho(number: number): boolean;

/** The installed package version, e.g. "0.1.0". */
export const version: string;

declare const _default: {
  isItEvenTho: typeof isItEvenTho;
  isItOddTho: typeof isItOddTho;
  version: string;
};
export default _default;
