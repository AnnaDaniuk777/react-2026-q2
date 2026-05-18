import CardList from '../card-list/CardList';
import LoadingSpinner from '../loading-spinner/LoadingSpinner';
import type { Pokemon } from '../../types';
import styles from './Results.module.scss';

interface ResultsProps {
  items: Pokemon[];
  isLoading: boolean;
  error: string | null;
  onPokemonClick?: (pokemon: Pokemon) => void;
}

function Results({ items, isLoading, error, onPokemonClick }: ResultsProps) {
  if (isLoading) {
    return (
      <div className={styles.resultsContainer}>
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.resultsContainer}>
        <div className={styles.errorContainer}>
          <div className={styles.errorIcon}>⚠️</div>
          <h3>Oops! Something went wrong</h3>
          <p>{error}</p>
          <p>Please try again.</p>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className={styles.resultsContainer}>
        <div className={styles.emptyContainer}>
          <div className={styles.emptyIcon}>🔍</div>
          <h3>No Pokemon found</h3>
          <p>Try a different search term!</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.resultsContainer}>
      <CardList pokemons={items} onPokemonClick={onPokemonClick} />
    </div>
  );
}

export default Results;
