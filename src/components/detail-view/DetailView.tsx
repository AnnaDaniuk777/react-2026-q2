import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { buildHomeHref } from '@/lib/search-params';
import type { Pokemon } from '@/types';
import RefreshButton from './RefreshButton';
import styles from './DetailView.module.scss';

interface DetailViewProps {
  pokemon: Pokemon | null;
  query: string;
  page: number;
}

async function DetailView({ pokemon, query, page }: DetailViewProps) {
  const t = await getTranslations('Details');
  const closeHref = buildHomeHref({ q: query, page });

  if (!pokemon) {
    return (
      <div className={styles.detailView}>
        <div className={styles.error}>{t('notFound')}</div>
        <Link href={closeHref} className={styles.closeButton}>
          {t('close')}
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.detailView}>
      <div className={styles.topBar}>
        <RefreshButton />
        <Link href={closeHref} className={styles.closeButton}>
          {t('close')}
        </Link>
      </div>
      <div className={styles.content}>
        {pokemon.imageUrl && (
          <Image
            src={pokemon.imageUrl}
            alt={pokemon.name}
            width={220}
            height={220}
            className={styles.image}
          />
        )}
        <h2>{pokemon.name}</h2>
        <p className={styles.description}>{pokemon.description}</p>
      </div>
    </div>
  );
}

export default DetailView;
