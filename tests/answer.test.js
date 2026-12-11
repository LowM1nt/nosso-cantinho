import { test } from 'node:test';
import assert from 'node:assert/strict';
import { answerMatches } from '../js/engine/answer.js';

test('ignores accents/case/spaces', () => {
  assert.equal(answerMatches('  Jardim ', 'jardim'), true);
  assert.equal(answerMatches('HELLO KITTY', 'hello kitty'), true);
});
test('accepts a list of valid answers', () => {
  assert.equal(answerMatches('quatro', ['quatro', '4']), true);
  assert.equal(answerMatches('errado', ['quatro', '4']), false);
});
test('non-string input is safe', () => {
  assert.equal(answerMatches(null, 'x'), false);
});
