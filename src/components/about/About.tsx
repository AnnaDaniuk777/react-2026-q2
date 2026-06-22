import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import styles from './About.module.scss';

async function About() {
  const t = await getTranslations('About');

  return (
    <div className={styles.about}>
      <Link href="/" className={styles.backLink}>
        {t('back')}
      </Link>

      <h2>{t('title')}</h2>

      <div className={styles.content}>
        <p>{t('intro')}</p>

        <h3>{t('authorTitle')}</h3>
        <p>
          {t('createdBy')}{' '}
          <a
            href="https://github.com/AnnaDaniuk777"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.externalLink}
          >
            {t('authorName')}
          </a>
        </p>

        <h3>{t('courseTitle')}</h3>
        <p>
          <a
            href="https://rs.school/courses/reactjs"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.externalLink}
          >
            {t('courseName')}
          </a>
        </p>

        <h3>{t('techTitle')}</h3>
        <ul>
          <li>{t('tech.next')}</li>
          <li>{t('tech.react')}</li>
          <li>{t('tech.intl')}</li>
          <li>{t('tech.ts')}</li>
          <li>{t('tech.scss')}</li>
        </ul>
      </div>
    </div>
  );
}

export default About;
