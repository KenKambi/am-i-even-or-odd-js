'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

const CLI_PATH = path.join(__dirname, '..', 'bin', 'cli.js');

function runCli(args) {
  try {
    const stdout = execFileSync('node', [CLI_PATH, ...args], { encoding: 'utf8' });
    return { stdout, code: 0 };
  } catch (err) {
    return { stdout: err.stdout, stderr: err.stderr, code: err.status };
  }
}

test('cli: even plain', () => {
  const { stdout, code } = runCli(['4']);
  assert.equal(stdout.trim(), 'even');
  assert.equal(code, 0);
});

test('cli: odd plain', () => {
  const { stdout, code } = runCli(['7']);
  assert.equal(stdout.trim(), 'odd');
  assert.equal(code, 0);
});

test('cli: negative number', () => {
  const { stdout, code } = runCli(['-4']);
  assert.equal(stdout.trim(), 'even');
  assert.equal(code, 0);
});

test('cli: fun mode mentions the number', () => {
  const { stdout, code } = runCli(['4', '--fun']);
  assert.equal(code, 0);
  assert.match(stdout, /4/);
  assert.notEqual(stdout.trim(), 'even');
});

test('cli: fun mode odd', () => {
  const { stdout, code } = runCli(['7', '--fun']);
  assert.equal(code, 0);
  assert.match(stdout, /7/);
  assert.notEqual(stdout.trim(), 'odd');
});

test('cli: invalid input exits non-zero', () => {
  const { code, stderr } = runCli(['banana']);
  assert.notEqual(code, 0);
  assert.ok(stderr && stderr.length > 0);
});

test('cli: no args exits non-zero', () => {
  const { code, stderr } = runCli([]);
  assert.notEqual(code, 0);
  assert.ok(stderr && stderr.length > 0);
});
