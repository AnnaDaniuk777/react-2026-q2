import { getTranslations } from 'next-intl/server';
import CardList from '@/components/card-list/CardList';
import type { Pokemon } from '@/types';
import styles from './Results.module.scss';

interface ResultsProps {
  pokemons: Pokemon[];
  query: string;
  page: number;
}

async function Results({ pokemons, query, page }: ResultsProps) {
  const t = await getTranslations('Results');

  if (pokemons.length === 0) {
    return (
      <div className={styles.resultsContainer}>
        <div className={styles.emptyContainer}>
          <div className={styles.emptyIcon}>🔍</div>
          <h3 className={styles.emptyTitle}>{t('emptyTitle')}</h3>
          <p className={styles.emptyMessage}>{t('emptyMessage')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.resultsContainer}>
      <CardList pokemons={pokemons} query={query} page={page} />
    </div>
  );
}

export default Results;
