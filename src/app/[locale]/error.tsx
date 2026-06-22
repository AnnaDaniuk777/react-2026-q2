'use client';

import { useTranslations } from 'next-intl';
import styles from './error.module.scss';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  const t = useTranslations('Error');

  return (
    <div className={styles.errorFallback}>
      <div className={styles.errorIcon}>😢</div>
      <h2 className={styles.errorTitle}>{t('title')}</h2>
      <p className={styles.errorMessage}>{error.message}</p>
      <button onClick={reset} className={styles.resetButton}>
        {t('reset')}
      </button>
    </div>
  );
}
