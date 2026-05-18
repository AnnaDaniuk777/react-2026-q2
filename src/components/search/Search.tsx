import { useState, useCallback } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import styles from './Search.module.scss';

interface SearchProps {
  onSearch: (term: string) => void;
  onTestError: () => void;
  currentSearchTerm: string;
  onPageReset?: () => void;
}

function Search({
  onSearch,
  onTestError,
  currentSearchTerm,
  onPageReset,
}: SearchProps) {
  const [savedTerm, setSavedTerm] = useLocalStorage<string>('searchTerm', '');
  const [inputValue, setInputValue] = useState(savedTerm);
  const [isSearching, setIsSearching] = useState(false);
  const handleSearch = useCallback(() => {
    const trimmedTerm = inputValue.trim();

    if (trimmedTerm === currentSearchTerm.trim()) return;

    setSavedTerm(trimmedTerm);
    setIsSearching(true);
    onPageReset?.();
    onSearch(trimmedTerm);

    setTimeout(() => {
      setIsSearching(false);
    }, 100);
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
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search Pokemon..."
          className={styles.searchInput}
          disabled={isSearching}
        />
        {inputValue && (
          <button onClick={handleClear} className={styles.clearButton}>
            ✖
          </button>
        )}
        <button
          onClick={handleSearch}
          className={styles.searchButton}
          disabled={isSearching}
        >
          {isSearching ? '⏳' : '🔍'} Search
        </button>
      </div>
      <button onClick={onTestError} className={styles.testButton}>
        🧪 Test Error
      </button>
    </div>
  );
}

export default Search;
