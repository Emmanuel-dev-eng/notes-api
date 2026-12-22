const test = require('node:test');
const assert = require('node:assert');
const { isValidNote } = require('../utils/validateNote');

test('accepts a real title and content', () => {
  assert.strictEqual(isValidNote('Hello', 'World'), true);
});

test('rejects a title longer than 100 characters', () => {
  assert.strictEqual(isValidNote('a'.repeat(101), 'World'), false);
});