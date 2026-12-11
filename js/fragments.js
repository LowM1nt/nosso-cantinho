// Slots fixos e ordenados: JAR | DIM | SE | CRETO -> "JARDIM SECRETO".
export function validateVaultCombo(inputs, esperado) {
  const want = [esperado.fase1, esperado.fase2, esperado.fase3, esperado.fase4];
  return inputs.length === 4 && want.every((w, i) =>
    String(inputs[i] ?? '').trim().toUpperCase() === w.toUpperCase());
}
