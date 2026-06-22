import { getTranslations } from 'next-intl/server';
import styles from './EmptyDetails.module.scss';

async function EmptyDetails() {
  const t = await getTranslations('Details');

  return (
    <div className={styles.emptyDetails}>
      <p>{t('empty')}</p>
    </div>
  );
}

export default EmptyDetails;
