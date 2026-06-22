import { getTranslations } from 'next-intl/server';
import styles from './Footer.module.scss';

async function Footer() {
  const t = await getTranslations('Footer');

  return (
    <footer className={styles.footer}>
      <p>{t('poweredBy')}</p>
    </footer>
  );
}

export default Footer;
