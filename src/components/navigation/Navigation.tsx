'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useTheme } from '@/hooks/useTheme';
import LocaleSwitcher from '@/components/locale-switcher/LocaleSwitcher';
import styles from './Navigation.module.scss';

function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const t = useTranslations('Nav');

  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.navLink}>
        {t('home')}
      </Link>
      <Link href="/about" className={styles.navLink}>
        {t('about')}
      </Link>
      <button onClick={toggleTheme} className={styles.themeButton}>
        {theme === 'light' ? t('dark') : t('light')}
      </button>
      <LocaleSwitcher />
    </nav>
  );
}

export default Navigation;
