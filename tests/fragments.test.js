import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateVaultCombo } from '../js/fragments.js';

const esperado = { fase1: 'JAR', fase2: 'DIM', fase3: 'SE', fase4: 'CRETO' };

test('accepts correct slots (case/space-insensitive)', () => {
  assert.equal(validateVaultCombo([' jar ', 'dim', 'Se', 'creto'], esperado), true);
});

test('rejects wrong or out-of-order entries', () => {
  assert.equal(validateVaultCombo(['DIM', 'JAR', 'SE', 'CRETO'], esperado), false);
  assert.equal(validateVaultCombo(['JAR', 'DIM', 'SE', ''], esperado), false);
});
