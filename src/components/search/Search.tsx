import { Component } from 'react';
import styles from './Search.module.scss';

interface SearchProps {
  onSearch: (term: string) => void;
  onTestError: () => void;
  currentSearchTerm: string;
}

interface SearchState {
  inputValue: string;
  isSearching: boolean;
}

class Search extends Component<SearchProps, SearchState> {
  constructor(props: SearchProps) {
    super(props);
    const savedTerm = localStorage.getItem('searchTerm') || '';
    this.state = {
      inputValue: savedTerm,
      isSearching: false,
    };
  }

  handleSearchAction = (action: 'search' | 'clear') => {
    if (action === 'clear') {
      this.setState({ inputValue: '', isSearching: false });
      localStorage.setItem('searchTerm', '');
      this.props.onSearch('');
      return;
    }

    const trimmedTerm = this.state.inputValue.trim();
    const currentTerm = this.props.currentSearchTerm.trim();

    if (trimmedTerm === currentTerm) return;

    localStorage.setItem('searchTerm', trimmedTerm);
    this.setState({ isSearching: true });
    this.props.onSearch(trimmedTerm);

    setTimeout(() => {
      this.setState({ isSearching: false });
    }, 100);
  };

  render() {
    const { inputValue, isSearching } = this.state;

    return (
      <div className={styles.searchContainer}>
        <div className={styles.searchWrapper}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => this.setState({ inputValue: e.target.value })}
            onKeyDown={(e) =>
              e.key === 'Enter' && this.handleSearchAction('search')
            }
            placeholder="Search Pokemon..."
            className={styles.searchInput}
            disabled={isSearching}
          />
          {inputValue && (
            <button
              onClick={() => this.handleSearchAction('clear')}
              className={styles.clearButton}
            >
              ✖
            </button>
          )}
          <button
            onClick={() => this.handleSearchAction('search')}
            className={styles.searchButton}
            disabled={isSearching}
          >
            {isSearching ? '⏳' : '🔍'} Search
          </button>
        </div>
        <button onClick={this.props.onTestError} className={styles.testButton}>
          🧪 Test Error
        </button>
      </div>
    );
  }
}

export default Search;
