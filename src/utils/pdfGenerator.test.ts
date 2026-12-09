import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBandProfilePdfBytes } from './pdfGenerator';

test('buildBandProfilePdfBytes produces a valid PDF 1.4 document with band info', () => {
  const bytes = buildBandProfilePdfBytes();
  assert.ok(bytes instanceof Uint8Array);
  assert.ok(bytes.length > 1000);

  const text = new TextDecoder('ascii').decode(bytes);
  assert.ok(text.startsWith('%PDF-1.4'));
  assert.ok(text.includes('NDC BAND'));
  assert.ok(text.includes('Nadia Putri'));
  assert.ok(text.includes('xref'));
  assert.ok(text.trimEnd().endsWith('%%EOF'));
});
