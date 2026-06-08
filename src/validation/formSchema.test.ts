import { describe, it, expect } from 'vitest';
import { createFormSchema, MAX_FILE_SIZE_BYTES } from './formSchema';

const COUNTRIES = ['Ukraine', 'Poland', 'Germany'];

const validPng = () =>
  new File([new Uint8Array([1, 2, 3])], 'avatar.png', { type: 'image/png' });

const buildValid = () => ({
  name: 'Anna',
  age: 28,
  email: 'anna@example.com',
  gender: 'female',
  password: 'Abc123!x',
  confirmPassword: 'Abc123!x',
  acceptTerms: true,
  picture: validPng(),
  country: 'Ukraine',
});

const schema = createFormSchema(COUNTRIES);

function getErrors(candidate: unknown): Record<string, string> {
  const result = schema.safeParse(candidate);
  if (result.success) return {};
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = String(issue.path[0]);
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

describe('createFormSchema', () => {
  it('accepts a fully valid submission', () => {
    expect(schema.safeParse(buildValid()).success).toBe(true);
  });

  it('requires the name to start with an uppercase letter', () => {
    expect(getErrors({ ...buildValid(), name: 'anna' }).name).toBe(
      'First letter must be uppercase'
    );
    expect(getErrors({ ...buildValid(), name: '' }).name).toBe(
      'Name is required'
    );
  });

  it('rejects negative, fractional and non-numeric ages', () => {
    expect(getErrors({ ...buildValid(), age: -1 }).age).toBe(
      'Age cannot be negative'
    );
    expect(getErrors({ ...buildValid(), age: 1.5 }).age).toBe(
      'Age must be a whole number'
    );
    expect(getErrors({ ...buildValid(), age: Number.NaN }).age).toBe(
      'Age must be a number'
    );
    expect(getErrors({ ...buildValid(), age: 'abc' }).age).toBe(
      'Age must be a number'
    );
  });

  it('rejects invalid emails', () => {
    expect(getErrors({ ...buildValid(), email: 'nope' }).email).toBe(
      'Please enter a valid email'
    );
  });

  it('requires a gender selection', () => {
    expect(getErrors({ ...buildValid(), gender: '' }).gender).toBe(
      'Please select your gender'
    );
  });

  it('requires the Terms checkbox', () => {
    expect(getErrors({ ...buildValid(), acceptTerms: false }).acceptTerms).toBe(
      'You must accept the Terms and Conditions'
    );
  });

  it('reports mismatched passwords on the confirm field', () => {
    expect(
      getErrors({ ...buildValid(), confirmPassword: 'different' })
        .confirmPassword
    ).toBe('Passwords do not match');
  });

  it('validates the picture type and size', () => {
    const wrongType = new File(['x'], 'a.gif', { type: 'image/gif' });
    expect(getErrors({ ...buildValid(), picture: wrongType }).picture).toBe(
      'Only PNG and JPEG images are allowed'
    );

    const tooBig = new File(
      [new Uint8Array(MAX_FILE_SIZE_BYTES + 1)],
      'big.png',
      { type: 'image/png' }
    );
    expect(getErrors({ ...buildValid(), picture: tooBig }).picture).toContain(
      'or smaller'
    );

    expect(getErrors({ ...buildValid(), picture: undefined }).picture).toBe(
      'Please upload an image'
    );
  });

  it('only accepts a country from the provided list', () => {
    expect(getErrors({ ...buildValid(), country: 'Atlantis' }).country).toBe(
      'Please choose a country from the list'
    );
  });
});
