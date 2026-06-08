import CardList from '../card-list/CardList';
import LoadingSpinner from '../loading-spinner/LoadingSpinner';
import styles from './Results.module.scss';

interface ResultsProps {
  names: string[];
  isLoading: boolean;
  error: string | null;
  onPokemonClick?: (name: string) => void;
}

function Results({ names, isLoading, error, onPokemonClick }: ResultsProps) {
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
          <h3 className={styles.errorTitle}>Oops! Something went wrong</h3>
          <p className={styles.errorMessage}>{error}</p>
          <p className={styles.errorHint}>Please try again.</p>
        </div>
      </div>
    );
  }

  if (names.length === 0) {
    return (
      <div className={styles.resultsContainer}>
        <div className={styles.emptyContainer}>
          <div className={styles.emptyIcon}>🔍</div>
          <h3 className={styles.emptyTitle}>No Pokemon found</h3>
          <p className={styles.emptyMessage}>Try a different search term!</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.resultsContainer}>
      <CardList names={names} onPokemonClick={onPokemonClick} />
    </div>
  );
}

export default Results;
