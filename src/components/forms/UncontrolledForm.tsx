import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { selectCountries } from '../../store/countriesSlice';
import { addSubmission } from '../../store/submissionsSlice';
import { createFormSchema } from '../../validation/formSchema';
import type { FormValues } from '../../validation/formSchema';
import { fileToBase64 } from '../../utils/fileToBase64';
import type { Gender } from '../../types/form';
import FieldError from './FieldError';
import PasswordStrength from './PasswordStrength';
import CountryDatalist from './CountryDatalist';
import { COUNTRY_LIST_ID, GENDER_OPTIONS } from './formOptions';
import styles from './form.module.css';

interface UncontrolledFormProps {
  onSuccess: () => void;
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

export default function UncontrolledForm({ onSuccess }: UncontrolledFormProps) {
  const dispatch = useAppDispatch();
  const countries = useAppSelector(selectCountries);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [password, setPassword] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const ageRaw = String(data.get('age') ?? '');

    const pictureInput = form.elements.namedItem(
      'picture'
    ) as HTMLInputElement | null;
    const pictureFile = pictureInput?.files?.[0];

    const candidate = {
      name: String(data.get('name') ?? ''),
      age: ageRaw === '' ? Number.NaN : Number(ageRaw),
      email: String(data.get('email') ?? ''),
      gender: String(data.get('gender') ?? ''),
      password: String(data.get('password') ?? ''),
      confirmPassword: String(data.get('confirmPassword') ?? ''),
      acceptTerms: data.get('acceptTerms') === 'on',
      picture: pictureFile,
      country: String(data.get('country') ?? ''),
    };

    const result = createFormSchema(countries).safeParse(candidate);

    if (!result.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FormValues | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    const picture = await fileToBase64(result.data.picture);

    dispatch(
      addSubmission({
        name: result.data.name,
        age: result.data.age,
        email: result.data.email,
        gender: result.data.gender as Gender,
        acceptTerms: result.data.acceptTerms,
        country: result.data.country,
        picture,
        source: 'uncontrolled',
      })
    );

    setErrors({});
    setPassword('');
    form.reset();
    onSuccess();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="uc-name">
          Name
        </label>
        <input className={styles.input} id="uc-name" name="name" type="text" />
        <FieldError message={errors.name} />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="uc-age">
          Age
        </label>
        <input
          className={styles.input}
          id="uc-age"
          name="age"
          type="number"
          min="0"
        />
        <FieldError message={errors.age} />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="uc-email">
          Email
        </label>
        <input
          className={styles.input}
          id="uc-email"
          name="email"
          type="email"
        />
        <FieldError message={errors.email} />
      </div>

      <fieldset className={styles.field}>
        <legend className={styles.label}>Gender</legend>
        <div className={styles.radioGroup}>
          {GENDER_OPTIONS.map((option) => (
            <label className={styles.radioLabel} key={option.value}>
              <input type="radio" name="gender" value={option.value} />
              {option.label}
            </label>
          ))}
        </div>
        <FieldError message={errors.gender} />
      </fieldset>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="uc-password">
          Password
        </label>
        <input
          className={styles.input}
          id="uc-password"
          name="password"
          type="password"
          onChange={(event) => setPassword(event.target.value)}
        />
        <PasswordStrength password={password} />
        <FieldError message={errors.password} />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="uc-confirm-password">
          Confirm password
        </label>
        <input
          className={styles.input}
          id="uc-confirm-password"
          name="confirmPassword"
          type="password"
        />
        <FieldError message={errors.confirmPassword} />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="uc-picture">
          Picture (PNG or JPEG)
        </label>
        <input
          className={styles.input}
          id="uc-picture"
          name="picture"
          type="file"
          accept="image/png,image/jpeg"
        />
        <FieldError message={errors.picture} />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="uc-country">
          Country
        </label>
        <input
          className={styles.input}
          id="uc-country"
          name="country"
          type="text"
          list={COUNTRY_LIST_ID}
          autoComplete="off"
        />
        <CountryDatalist />
        <FieldError message={errors.country} />
      </div>

      <div className={styles.field}>
        <label className={styles.checkboxLabel} htmlFor="uc-terms">
          <input id="uc-terms" name="acceptTerms" type="checkbox" />I accept the
          Terms and Conditions
        </label>
        <FieldError message={errors.acceptTerms} />
      </div>

      <div className={styles.actions}>
        <button className={styles.submit} type="submit">
          Submit
        </button>
      </div>
    </form>
  );
}
