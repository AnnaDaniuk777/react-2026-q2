import Search from '../search/Search';
import Results from '../results/Results';
import Pagination from '../pagination/Pagination';
import type { Pokemon } from '../../types';
import styles from './LeftPanel.module.scss';

interface LeftPanelProps {
  searchTerm: string;
  onSearch: (term: string) => void;
  onTestError: () => void;
  onPageReset: () => void;
  paginatedPokemons: Pokemon[];
  isLoading: boolean;
  error: string | null;
  onPokemonClick: (pokemon: Pokemon) => void;
  showPagination: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function LeftPanel({
  searchTerm,
  onSearch,
  onTestError,
  onPageReset,
  paginatedPokemons,
  isLoading,
  error,
  onPokemonClick,
  showPagination,
  currentPage,
  totalPages,
  onPageChange,
}: LeftPanelProps) {
  return (
    <div className={styles.leftPanel}>
      <Search
        onSearch={onSearch}
        onTestError={onTestError}
        currentSearchTerm={searchTerm}
        onPageReset={onPageReset}
      />
      <Results
        items={paginatedPokemons}
        isLoading={isLoading}
        error={error}
        onPokemonClick={onPokemonClick}
      />
      {showPagination && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
}

export default LeftPanel;
