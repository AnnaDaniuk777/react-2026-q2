export type FormSource = 'uncontrolled' | 'react-hook-form';

export type Gender = 'male' | 'female' | 'other';

export interface Submission {
  id: string;
  name: string;
  age: number;
  email: string;
  gender: Gender;
  acceptTerms: boolean;
  country: string;
  picture: string;
  source: FormSource;
  createdAt: number;
}
