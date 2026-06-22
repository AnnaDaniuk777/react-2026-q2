import { getTranslations } from 'next-intl/server';
import Navigation from '@/components/navigation/Navigation';
import styles from './Header.module.scss';

async function Header() {
  const t = await getTranslations('Header');

  return (
    <header className={styles.header}>
      <Navigation />
      <h1 className={styles.title}>{t('title')}</h1>
      <p className={styles.subtitle}>{t('subtitle')}</p>
    </header>
  );
}

export default Header;
