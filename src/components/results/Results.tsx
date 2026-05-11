import { Component } from 'react';
import CardList from '../card-list/CardList';
import LoadingSpinner from '../loading-spinner/LoadingSpinner';
import type { Pokemon } from '../../types';
import styles from './Results.module.scss';

interface ResultsProps {
  items: Pokemon[];
  isLoading: boolean;
  error: string | null;
}

class Results extends Component<ResultsProps> {
  render() {
    const { items, isLoading, error } = this.props;

    const renderState = () => {
      if (isLoading) return <LoadingSpinner />;
      if (error) return this.renderError();
      if (items.length === 0) return this.renderEmpty();
      return <CardList pokemons={items} />;
    };
    
    return <div className={styles.resultsContainer}>{renderState()}</div>;
  }
  
  renderError = () => (
    <div className={styles.errorContainer}>
      <div className={styles.errorIcon}>⚠️</div>
      <h3>Oops! Something went wrong</h3>
      <p>{this.props.error}</p>
      <p>Please try again.</p>
    </div>
  );
  
  renderEmpty = () => (
    <div className={styles.emptyContainer}>
      <div className={styles.emptyIcon}>🔍</div>
      <h3>No Pokemon found</h3>
      <p>Try a different search term!</p>
    </div>
  );
}

export default Results;