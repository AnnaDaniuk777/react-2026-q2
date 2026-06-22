import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { buildHomeHref } from '@/lib/search-params';
import styles from './Pagination.module.scss';

interface PaginationProps {
  page: number;
  totalPages: number;
  query: string;
  details: string;
}

async function Pagination({
  page,
  totalPages,
  query,
  details,
}: PaginationProps) {
  const t = await getTranslations('Pagination');

  const hasPrevious = page > 1;
  const hasNext = page < totalPages;

  return (
    <div className={styles.pagination}>
      {hasPrevious ? (
        <Link
          href={buildHomeHref({ q: query, page: page - 1, details })}
          className={styles.pageButton}
        >
          {t('previous')}
        </Link>
      ) : (
        <span className={`${styles.pageButton} ${styles.disabled}`}>
          {t('previous')}
        </span>
      )}

      <span className={styles.pageInfo}>
        {t('pageInfo', { current: page, total: totalPages })}
      </span>

      {hasNext ? (
        <Link
          href={buildHomeHref({ q: query, page: page + 1, details })}
          className={styles.pageButton}
        >
          {t('next')}
        </Link>
      ) : (
        <span className={`${styles.pageButton} ${styles.disabled}`}>
          {t('next')}
        </span>
      )}
    </div>
  );
}

export default Pagination;
