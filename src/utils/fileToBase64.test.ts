import { describe, it, expect } from 'vitest';
import { fileToBase64 } from './fileToBase64';

describe('fileToBase64', () => {
  it('converts a File into a base64 data URL', async () => {
    const file = new File(['hello'], 'hello.txt', { type: 'text/plain' });
    const result = await fileToBase64(file);

    expect(result.startsWith('data:text/plain;base64,')).toBe(true);
    expect(result).toContain('aGVsbG8=');
  });

  it('works for a PNG image file', async () => {
    const file = new File([new Uint8Array([1, 2, 3])], 'a.png', {
      type: 'image/png',
    });

    const result = await fileToBase64(file);

    expect(result.startsWith('data:image/png;base64,')).toBe(true);
  });
});
