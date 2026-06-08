import { describe, it, expect } from 'vitest';
import {
  countSatisfied,
  getPasswordChecks,
  getPasswordStrength,
} from './passwordStrength';

describe('getPasswordChecks', () => {
  it('detects each character category', () => {
    expect(getPasswordChecks('aB3!')).toEqual({
      hasNumber: true,
      hasUppercase: true,
      hasLowercase: true,
      hasSpecial: true,
    });
  });

  it('reports missing categories', () => {
    expect(getPasswordChecks('abc')).toEqual({
      hasNumber: false,
      hasUppercase: false,
      hasLowercase: true,
      hasSpecial: false,
    });
  });
});

describe('countSatisfied', () => {
  it('counts the number of satisfied requirements', () => {
    expect(countSatisfied(getPasswordChecks(''))).toBe(0);
    expect(countSatisfied(getPasswordChecks('aB3!'))).toBe(4);
  });
});

describe('getPasswordStrength', () => {
  it('returns "empty" for an empty password', () => {
    expect(getPasswordStrength('')).toBe('empty');
  });

  it('returns "weak" when 0–1 requirements are met', () => {
    expect(getPasswordStrength('aaaa')).toBe('weak');
  });

  it('returns "medium" when 2–3 requirements are met', () => {
    expect(getPasswordStrength('aB3')).toBe('medium');
  });

  it('returns "strong" when all 4 requirements are met', () => {
    expect(getPasswordStrength('aB3!xyz')).toBe('strong');
  });
});
