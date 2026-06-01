import { useState, useCallback } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import styles from './Search.module.scss';

interface SearchProps {
  onSearch: (term: string) => void;
  onTestError: () => void;
  onRefresh: () => void;
  currentSearchTerm: string;
  onPageReset?: () => void;
}

function Search({
  onSearch,
  onTestError,
  onRefresh,
  currentSearchTerm,
  onPageReset,
}: SearchProps) {
  const [savedTerm, setSavedTerm] = useLocalStorage<string>('searchTerm', '');
  const [inputValue, setInputValue] = useState(savedTerm);

  const handleSearch = useCallback(() => {
    const trimmedTerm = inputValue.trim();

    if (trimmedTerm === currentSearchTerm.trim()) return;

    setSavedTerm(trimmedTerm);
    onPageReset?.();
    onSearch(trimmedTerm);
  }, [inputValue, currentSearchTerm, onSearch, onPageReset, setSavedTerm]);

  const handleClear = useCallback(() => {
    setInputValue('');
    setSavedTerm('');
    onPageReset?.();
    onSearch('');
  }, [onSearch, onPageReset, setSavedTerm]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
        handleSearch();
      }
    },
    [handleSearch]
  );

  return (
    <div className={styles.searchContainer}>
      <div className={styles.searchWrapper}>
        <div className={styles.inputWrapper}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search Pokemon..."
            className={styles.searchInput}
          />
          {inputValue && (
            <button
              onClick={handleClear}
              className={styles.clearButton}
              aria-label="Clear"
            >
              ✖
            </button>
          )}
        </div>
        <button onClick={handleSearch} className={styles.searchButton}>
          🔍 Search
        </button>
        <button onClick={onRefresh} className={styles.searchButton}>
          🔄 Refresh
        </button>
      </div>
      <button onClick={onTestError} className={styles.testButton}>
        🧪 Test Error
      </button>
    </div>
  );
}

export default Search;
