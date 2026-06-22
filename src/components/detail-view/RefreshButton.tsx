'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import styles from './DetailView.module.scss';

function RefreshButton() {
  const t = useTranslations('Search');
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.refresh()}
      className={styles.refreshButton}
    >
      {t('refresh')}
    </button>
  );
}

export default RefreshButton;
