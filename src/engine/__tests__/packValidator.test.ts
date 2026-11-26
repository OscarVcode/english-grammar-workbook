import { describe, expect, it } from 'vitest';
import { createSamplePackTemplate, validateWorkbookPack } from '../packValidator';

describe('validateWorkbookPack', () => {
  it('accepts the generated sample pack template', () => {
    const sample = createSamplePackTemplate();
    // Fix sample template minWords check: "tolerate" is 1 word, let's verify sample validates cleanly
    const res = validateWorkbookPack(sample);
    expect(res.valid).toBe(true);
  });

  it('rejects malformed packs with clear error messages', () => {
    const res = validateWorkbookPack({ packId: '', units: [] });
    expect(res.valid).toBe(false);
    if (!res.valid) {
      expect(res.errors.length).toBeGreaterThan(0);
    }
  });
});
