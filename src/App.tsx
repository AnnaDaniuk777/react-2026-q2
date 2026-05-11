import { Component } from 'react';
import Search from './components/search/Search';
import Results from './components/results/Results';
import { ApiService } from './services/api';
import type { Pokemon } from './types';
import styles from './App.module.scss';
interface AppState {
  pokemons: Pokemon[];
  isLoading: boolean;
  error: string | null;
  searchTerm: string;
  shouldThrowError: boolean;
}
class App extends Component<object, AppState> {
  state: AppState = {
    pokemons: [],
    isLoading: false,
    error: null,
    searchTerm: '',
    shouldThrowError: false,
  };

  async componentDidMount() {
    const savedTerm = localStorage.getItem('searchTerm') || '';
    await this.loadData(savedTerm);
  }

  componentDidUpdate() {
    if (this.state.shouldThrowError) {
      this.setState({ shouldThrowError: false });
      throw new Error('🧪 Test error! Caught by Error Boundary.');
    }
  }

  loadData = async (searchTerm: string) => {
    this.setState({ isLoading: true, error: null });
    
    try {
      const pokemons = await ApiService.searchPokemons(searchTerm);
      this.setState({ 
        pokemons, 
        isLoading: false,
        searchTerm: searchTerm,
        error: null,
      });
    } catch (error) {
      this.setState({ 
        error: error instanceof Error ? error.message : 'Failed to load',
        isLoading: false,
        pokemons: []
      });
    }
  };

  handleAction = (type: 'search' | 'error', term?: string) => {
    if (type === 'search' && term !== undefined) {
      this.loadData(term);
    } else if (type === 'error') {
      this.setState({ shouldThrowError: true });
    }
  };

  render() {
    return (
      <div className={styles.app}>
        <header className={styles.header}>
          <h1 className={styles.title}>⚡ PokeApp</h1>
          <p className={styles.subtitle}>Search and explore Pokémon</p>
        </header>

        <main className={styles.main}>
          <Search
            onSearch={(term) => this.handleAction('search', term)}
            onTestError={() => this.handleAction('error')}
            currentSearchTerm={this.state.searchTerm}
          />
          <Results
            items={this.state.pokemons}
            isLoading={this.state.isLoading}
            error={this.state.error}
          />
        </main>

        <footer className={styles.footer}>
          <p>Powered by PokeAPI</p>
        </footer>
      </div>
    );
  }
}

export default App;