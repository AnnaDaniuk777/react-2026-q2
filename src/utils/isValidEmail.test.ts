import { describe, it, expect } from 'vitest';
import { isValidEmail } from './isValidEmail';

describe('isValidEmail', () => {
  it('accepts a basic valid email', () => {
    expect(isValidEmail('anna@example.com')).toBe(true);
    expect(isValidEmail('a.b@sub.domain.org')).toBe(true);
  });

  it('rejects an empty string', () => {
    expect(isValidEmail('')).toBe(false);
  });

  it('rejects emails without exactly one "@"', () => {
    expect(isValidEmail('annaexample.com')).toBe(false);
    expect(isValidEmail('anna@@example.com')).toBe(false);
    expect(isValidEmail('a@b@c.com')).toBe(false);
  });

  it('rejects an empty local part', () => {
    expect(isValidEmail('@example.com')).toBe(false);
  });

  it('rejects a domain without a dot', () => {
    expect(isValidEmail('anna@example')).toBe(false);
  });

  it('rejects domains with empty labels', () => {
    expect(isValidEmail('anna@example.')).toBe(false);
    expect(isValidEmail('anna@.com')).toBe(false);
    expect(isValidEmail('anna@a..com')).toBe(false);
  });
});
