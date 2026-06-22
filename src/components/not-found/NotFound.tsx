import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import styles from './NotFound.module.scss';

async function NotFound() {
  const t = await getTranslations('NotFound');

  return (
    <div className={styles.notFound}>
      <h1>{t('code')}</h1>
      <h2>{t('title')}</h2>
      <p>{t('message')}</p>
      <Link href="/" className={styles.homeLink}>
        {t('home')}
      </Link>
    </div>
  );
}

export default NotFound;
