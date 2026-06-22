'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { searchAction } from '@/lib/actions';
import styles from './Search.module.scss';

interface SearchProps {
  defaultValue: string;
}

function Search({ defaultValue }: SearchProps) {
  const t = useTranslations('Search');
  const router = useRouter();
  const [inputValue, setInputValue] = useState(defaultValue);
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Test error! Caught by the error boundary.');
  }

  const handleClear = () => {
    setInputValue('');
    router.push('/');
  };

  return (
    <form action={searchAction} className={styles.searchContainer}>
      <div className={styles.searchWrapper}>
        <div className={styles.inputWrapper}>
          <input
            type="text"
            name="q"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder={t('placeholder')}
            className={styles.searchInput}
          />
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className={styles.clearButton}
              aria-label={t('clear')}
            >
              ✖
            </button>
          )}
        </div>
        <button type="submit" className={styles.searchButton}>
          {t('search')}
        </button>
        <button
          type="button"
          onClick={() => router.refresh()}
          className={styles.searchButton}
        >
          {t('refresh')}
        </button>
      </div>
      <button
        type="button"
        onClick={() => setShouldThrow(true)}
        className={styles.testButton}
      >
        {t('testError')}
      </button>
    </form>
  );
}

export default Search;
