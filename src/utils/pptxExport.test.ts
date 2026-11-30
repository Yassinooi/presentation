import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildPresentationDeck } from './pptxExport';

test('buildPresentationDeck creates a valid 8-slide PPTX archive', async () => {
  const imgPath = path.resolve(
    process.cwd(),
    'src/assets/images/multivariate_classification_visual_1796067208097.jpg'
  );
  let heroImageDataUrl: string | null = null;
  if (fs.existsSync(imgPath)) {
    const b64 = fs.readFileSync(imgPath).toString('base64');
    heroImageDataUrl = `data:image/jpeg;base64,${b64}`;
  }

  const pres = buildPresentationDeck({ heroImageDataUrl });
  const buffer = (await pres.write({ outputType: 'nodebuffer' })) as Buffer;

  // Verify ZIP/OOXML magic header ("PK")
  assert.ok(Buffer.isBuffer(buffer));
  assert.ok(buffer.length > 10000);
  assert.equal(buffer[0], 0x50);
  assert.equal(buffer[1], 0x4b);

  // Verify all 8 slides exist inside the archive directory entries
  const rawText = buffer.toString('latin1');
  for (let i = 1; i <= 8; i++) {
    assert.ok(
      rawText.includes(`ppt/slides/slide${i}.xml`),
      `Missing slide ${i} XML in generated PPTX`
    );
  }
  assert.equal(rawText.includes('ppt/slides/slide9.xml'), false);
});
