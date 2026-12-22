const test = require('node:test');
const assert = require('node:assert');
const { isValidNote } = require('../utils/validateNote');

test('accepts a real title and content', () => {
  assert.strictEqual(isValidNote('Hello', 'World'), true);
});

test('rejects a title longer than 100 characters', () => {
  assert.strictEqual(isValidNote('a'.repeat(101), 'World'), false);
});
test('rejects a title longer than 100 characters', () => {
  assert.strictEqual(isValidNote('a'.repeat(100), 'World'), false);
});


test('for a missing title ', () =>{
   assert.strictEqual(isValidNote('', 'world' ), false);
});


 test('if title has only space  with x ' , ()=>{
    assert.strictEqual(isValidNote('  ' , 'x') , false)
 });

 test('Hi with undefined, expecting false' , ()=>{
   assert.strictEqual(isValidNote('Hi'), false)
 });