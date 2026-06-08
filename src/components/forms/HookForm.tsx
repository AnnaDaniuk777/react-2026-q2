import { useMemo } from 'react';
import { useForm, useWatch, Controller } from 'react-hook-form';
import type { DefaultValues } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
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

interface HookFormProps {
  onSuccess: () => void;
}

const DEFAULT_VALUES: DefaultValues<FormValues> = {
  name: '',
  email: '',
  gender: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false,
  country: '',
};

export default function HookForm({ onSuccess }: HookFormProps) {
  const dispatch = useAppDispatch();
  const countries = useAppSelector(selectCountries);
  const schema = useMemo(() => createFormSchema(countries), [countries]);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isValid },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: DEFAULT_VALUES,
  });

  const password = useWatch({ control, name: 'password' }) ?? '';

  const onSubmit = handleSubmit(async (values) => {
    const picture = await fileToBase64(values.picture);

    dispatch(
      addSubmission({
        name: values.name,
        age: values.age,
        email: values.email,
        gender: values.gender as Gender,
        acceptTerms: values.acceptTerms,
        country: values.country,
        picture,
        source: 'react-hook-form',
      })
    );

    reset();
    onSuccess();
  });

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="rhf-name">
          Name
        </label>
        <input
          className={styles.input}
          id="rhf-name"
          type="text"
          {...register('name')}
        />
        <FieldError message={errors.name?.message} />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="rhf-age">
          Age
        </label>
        <input
          className={styles.input}
          id="rhf-age"
          type="number"
          min="0"
          {...register('age', { valueAsNumber: true })}
        />
        <FieldError message={errors.age?.message} />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="rhf-email">
          Email
        </label>
        <input
          className={styles.input}
          id="rhf-email"
          type="email"
          {...register('email')}
        />
        <FieldError message={errors.email?.message} />
      </div>

      <fieldset className={styles.field}>
        <legend className={styles.label}>Gender</legend>
        <div className={styles.radioGroup}>
          {GENDER_OPTIONS.map((option) => (
            <label className={styles.radioLabel} key={option.value}>
              <input
                type="radio"
                value={option.value}
                {...register('gender')}
              />
              {option.label}
            </label>
          ))}
        </div>
        <FieldError message={errors.gender?.message} />
      </fieldset>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="rhf-password">
          Password
        </label>
        <input
          className={styles.input}
          id="rhf-password"
          type="password"
          {...register('password')}
        />
        <PasswordStrength password={password} />
        <FieldError message={errors.password?.message} />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="rhf-confirm-password">
          Confirm password
        </label>
        <input
          className={styles.input}
          id="rhf-confirm-password"
          type="password"
          {...register('confirmPassword')}
        />
        <FieldError message={errors.confirmPassword?.message} />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="rhf-picture">
          Picture (PNG or JPEG)
        </label>
        {}
        <Controller
          control={control}
          name="picture"
          render={({ field: { onChange, onBlur, ref, name } }) => (
            <input
              className={styles.input}
              id="rhf-picture"
              type="file"
              accept="image/png,image/jpeg"
              name={name}
              ref={ref}
              onBlur={onBlur}
              onChange={(event) => onChange(event.target.files?.[0])}
            />
          )}
        />
        <FieldError message={errors.picture?.message} />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="rhf-country">
          Country
        </label>
        <input
          className={styles.input}
          id="rhf-country"
          type="text"
          list={COUNTRY_LIST_ID}
          autoComplete="off"
          {...register('country')}
        />
        <CountryDatalist />
        <FieldError message={errors.country?.message} />
      </div>

      <div className={styles.field}>
        <label className={styles.checkboxLabel} htmlFor="rhf-terms">
          <input id="rhf-terms" type="checkbox" {...register('acceptTerms')} />I
          accept the Terms and Conditions
        </label>
        <FieldError message={errors.acceptTerms?.message} />
      </div>

      <div className={styles.actions}>
        <button className={styles.submit} type="submit" disabled={!isValid}>
          Submit
        </button>
      </div>
    </form>
  );
}
