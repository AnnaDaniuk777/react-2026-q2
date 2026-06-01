import { useState, useCallback, useEffect } from 'react';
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
import { Provider } from 'react-redux';
import { store } from './store';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { setSearchTerm } from './store/pokemonSlice';
import {
  useSearchPokemonsQuery,
  pokemonApi,
  extractErrorMessage,
} from './store/pokemonApi';
import { ThemeProvider } from './components/theme-provider/ThemeProvider';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import LeftPanel from './components/left-panel/LeftPanel';
import RightPanel from './components/right-panel/RightPanel';
import About from './components/about/About';
import NotFound from './components/not-found/NotFound';
import DetailView from './components/detail-view/DetailView';
import EmptyDetails from './components/empty-details/EmptyDetails';
import Flyout from './components/flyout/Flyout';
import { usePagination } from './hooks/usePagination';
import { useLocalStorage } from './hooks/useLocalStorage';
import styles from './App.module.scss';

interface OutletContextType {
  onClose: () => void;
}

function MainLayout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [savedTerm] = useLocalStorage('searchTerm', '');
  const [shouldThrowError, setShouldThrowError] = useState(false);

  const searchTerm = useAppSelector((state) => state.pokemon.searchTerm);

  useEffect(() => {
    dispatch(setSearchTerm(savedTerm));
  }, [dispatch, savedTerm]);

  const {
    data: names = [],
    isFetching,
    error,
    refetch,
  } = useSearchPokemonsQuery(searchTerm);

  const { currentPage, totalPages, goToPage, resetPage, getCurrentItems } =
    usePagination(names.length);
  const paginatedNames = getCurrentItems(names);

  if (shouldThrowError) {
    setShouldThrowError(false);
    throw new Error('Test error! Caught by Error Boundary.');
  }

  const handleSearch = useCallback(
    (term: string) => {
      dispatch(setSearchTerm(term));
      resetPage();
    },
    [dispatch, resetPage]
  );

  const handleRefresh = useCallback(() => {
    dispatch(pokemonApi.util.invalidateTags(['PokemonList', 'PokemonDetail']));
    refetch();
  }, [dispatch, refetch]);

  const handleTestError = useCallback(() => {
    setShouldThrowError(true);
  }, []);

  const handlePokemonClick = useCallback(
    (name: string) => {
      const page = searchParams.get('page') || '1';
      navigate(`/details/${name.toLowerCase()}?page=${page}`);
    },
    [navigate, searchParams]
  );

  const handleCloseDetails = useCallback(() => {
    const page = searchParams.get('page') || '1';
    navigate(`/?page=${page}`);
  }, [navigate, searchParams]);

  const errorMessage = error ? extractErrorMessage(error) : null;

  const showPagination = !isFetching && names.length > 0 && totalPages > 1;

  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <LeftPanel
          searchTerm={searchTerm}
          onSearch={handleSearch}
          onTestError={handleTestError}
          onRefresh={handleRefresh}
          onPageReset={resetPage}
          paginatedNames={paginatedNames}
          isLoading={isFetching}
          error={errorMessage}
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
      <Flyout />
      <Footer />
    </div>
  );
}

function PokemonDetailOutlet() {
  const { onClose } = useOutletContext<OutletContextType>();
  const { pokemonId } = useParams<{ pokemonId: string }>();

  if (!pokemonId) {
    return <EmptyDetails />;
  }

  return <DetailView pokemonId={pokemonId} onClose={onClose} />;
}

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<EmptyDetails />} />
              <Route
                path="details/:pokemonId"
                element={<PokemonDetailOutlet />}
              />
            </Route>
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
