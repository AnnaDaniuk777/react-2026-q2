import styles from './form.module.css';

interface FieldErrorProps {
  message?: string;
}

export default function FieldError({ message }: FieldErrorProps) {
  return (
    <p className={styles.error} role="alert" aria-live="polite">
      {}
      {message ?? ' '}
    </p>
  );
}
