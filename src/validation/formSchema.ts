import { z } from 'zod';
import { isValidEmail } from '../utils/isValidEmail';

export const MAX_FILE_SIZE_MB = 2;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
export const ACCEPTED_IMAGE_TYPES = ['image/png', 'image/jpeg'] as const;

const GENDERS = ['male', 'female', 'other'] as const;

function startsWithUppercase(value: string): boolean {
  const first = value.charAt(0);
  if (first === '') return false;
  return first === first.toUpperCase() && first !== first.toLowerCase();
}

export const createFormSchema = (countries: string[]) =>
  z
    .object({
      name: z
        .string()
        .min(1, 'Name is required')
        .refine(startsWithUppercase, 'First letter must be uppercase'),

      age: z
        .number({ invalid_type_error: 'Age must be a number' })
        .min(0, 'Age cannot be negative')
        .int('Age must be a whole number'),

      email: z
        .string()
        .min(1, 'Email is required')
        .refine(isValidEmail, 'Please enter a valid email'),

      gender: z
        .string()
        .refine(
          (value) => (GENDERS as readonly string[]).includes(value),
          'Please select your gender'
        ),

      password: z.string().min(1, 'Password is required'),

      confirmPassword: z.string().min(1, 'Please confirm your password'),

      acceptTerms: z
        .boolean()
        .refine((value) => value, 'You must accept the Terms and Conditions'),

      picture: z
        .instanceof(File, { message: 'Please upload an image' })
        .refine((file) => file.size > 0, 'Please upload an image')
        .refine(
          (file) => file.size <= MAX_FILE_SIZE_BYTES,
          `Image must be ${MAX_FILE_SIZE_MB} MB or smaller`
        )
        .refine(
          (file) =>
            (ACCEPTED_IMAGE_TYPES as readonly string[]).includes(file.type),
          'Only PNG and JPEG images are allowed'
        ),

      country: z
        .string()
        .min(1, 'Country is required')
        .refine(
          (value) => countries.includes(value),
          'Please choose a country from the list'
        ),
    })
    .superRefine((data, ctx) => {
      if (data.password !== data.confirmPassword) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Passwords do not match',
          path: ['confirmPassword'],
        });
      }
    });

export type FormSchema = ReturnType<typeof createFormSchema>;
export type FormValues = z.infer<FormSchema>;
