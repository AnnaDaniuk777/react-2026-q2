import Search from '../search/Search';
import Results from '../results/Results';
import Pagination from '../pagination/Pagination';
import styles from './LeftPanel.module.scss';

interface LeftPanelProps {
  searchTerm: string;
  onSearch: (term: string) => void;
  onTestError: () => void;
  onRefresh: () => void;
  onPageReset: () => void;
  paginatedNames: string[];
  isLoading: boolean;
  error: string | null;
  onPokemonClick: (name: string) => void;
  showPagination: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function LeftPanel({
  searchTerm,
  onSearch,
  onTestError,
  onRefresh,
  onPageReset,
  paginatedNames,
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
        onRefresh={onRefresh}
        currentSearchTerm={searchTerm}
        onPageReset={onPageReset}
      />
      <Results
        names={paginatedNames}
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
