'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { isItEvenTho, isItOddTho } = require('../src/checker.js');

test('even numbers', () => {
  assert.equal(isItEvenTho(2), true);
  assert.equal(isItEvenTho(12), true);
  assert.equal(isItEvenTho(3), false);
});

test('odd numbers', () => {
  assert.equal(isItOddTho(3), true);
  assert.equal(isItOddTho(13), true);
  assert.equal(isItOddTho(0), false);
});

test('zero is even', () => {
  assert.equal(isItEvenTho(0), true);
  assert.equal(isItOddTho(0), false);
});

test('negative numbers', () => {
  assert.equal(isItEvenTho(-4), true);
  assert.equal(isItOddTho(-3), true);
  assert.equal(isItEvenTho(-3), false);
});

test('non-integer input throws TypeError', () => {
  const badValues = [4.5, '4', null, undefined, [4], {}, NaN, Infinity, true, false];
  for (const bad of badValues) {
    assert.throws(() => isItEvenTho(bad), TypeError);
    assert.throws(() => isItOddTho(bad), TypeError);
  }
});

test('unsafe integers throw TypeError', () => {
  const tooBig = Number.MAX_SAFE_INTEGER + 2;
  assert.throws(() => isItEvenTho(tooBig), TypeError);
});
