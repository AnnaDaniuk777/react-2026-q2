import { useState, useEffect, useCallback } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useSearchParams,
  Outlet,
  useOutletContext,
  useParams,
} from 'react-router-dom';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import LeftPanel from './components/left-panel/LeftPanel';
import RightPanel from './components/right-panel/RightPanel';
import About from './components/about/About';
import NotFound from './components/not-found/NotFound';
import DetailView from './components/detail-view/DetailView';
import EmptyDetails from './components/empty-details/EmptyDetails';
import { ApiService } from './services/api';
import { usePagination } from './hooks/usePagination';
import type { Pokemon } from './types';
import styles from './App.module.scss';

interface OutletContextType {
  onClose: () => void;
}

function MainLayout() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [shouldThrowError, setShouldThrowError] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { currentPage, totalPages, goToPage, resetPage, getCurrentItems } =
    usePagination(pokemons.length);
  const paginatedPokemons = getCurrentItems(pokemons);

  if (shouldThrowError) {
    setShouldThrowError(false);
    throw new Error('Test error! Caught by Error Boundary.');
  }

  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);

      try {
        const savedTerm = localStorage.getItem('searchTerm') || '';
        const fetchedPokemons = await ApiService.searchPokemons(savedTerm);
        setPokemons(fetchedPokemons);
        setSearchTerm(savedTerm);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load');
      } finally {
        setIsLoading(false);
      }
    };
    loadInitialData();
  }, []);

  const handleSearch = useCallback(
    async (term: string) => {
      setIsLoading(true);
      setError(null);

      try {
        const fetchedPokemons = await ApiService.searchPokemons(term);
        setPokemons(fetchedPokemons);
        setSearchTerm(term);
        resetPage();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load');
        setPokemons([]);
      } finally {
        setIsLoading(false);
      }
    },
    [resetPage]
  );

  const handleTestError = useCallback(() => {
    setShouldThrowError(true);
  }, []);

  const handlePokemonClick = useCallback(
    (pokemon: Pokemon) => {
      const page = searchParams.get('page') || '1';

      navigate(`/details/${pokemon.name.toLowerCase()}?page=${page}`);
    },
    [navigate, searchParams]
  );

  const handleCloseDetails = useCallback(() => {
    const page = searchParams.get('page') || '1';
    navigate(`/?page=${page}`);
  }, [navigate, searchParams]);

  const showPagination = !isLoading && pokemons.length > 0 && totalPages > 1;

  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <LeftPanel
          searchTerm={searchTerm}
          onSearch={handleSearch}
          onTestError={handleTestError}
          onPageReset={resetPage}
          paginatedPokemons={paginatedPokemons}
          isLoading={isLoading}
          error={error}
          onPokemonClick={handlePokemonClick}
          showPagination={showPagination}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={goToPage}
        />
        <RightPanel>
          <Outlet
            context={{ onClose: handleCloseDetails } as OutletContextType}
          />
        </RightPanel>
      </main>
      <Footer />
    </div>
  );
}

function PokemonDetailOutlet() {
  const { onClose } = useOutletContext<OutletContextType>();
  const { pokemonId } = useParams<{ pokemonId: string }>();
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page') || '1';

  console.log('PokemonDetailOutlet - pokemonId:', pokemonId, 'page:', page);

  if (!pokemonId) {
    return <EmptyDetails />;
  }

  return <DetailView pokemonId={pokemonId} onClose={onClose} />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<EmptyDetails />} />
          <Route path="details/:pokemonId" element={<PokemonDetailOutlet />} />
        </Route>
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
