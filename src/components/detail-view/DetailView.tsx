import { useAppDispatch } from '../../store/hooks';
import {
  useGetPokemonDetailQuery,
  pokemonApi,
  extractErrorMessage,
  TAGS,
} from '../../store/pokemonApi';
import styles from './DetailView.module.scss';

interface DetailViewProps {
  pokemonId: string;
  onClose: () => void;
}

function DetailView({ pokemonId, onClose }: DetailViewProps) {
  const dispatch = useAppDispatch();
  const {
    data: pokemon,
    isFetching,
    error,
    refetch,
  } = useGetPokemonDetailQuery(pokemonId);

  const handleRefresh = () => {
    dispatch(
      pokemonApi.util.invalidateTags([{ type: TAGS.DETAIL, id: pokemonId }])
    );
    refetch();
  };

  if (isFetching) {
    return (
      <div className={styles.detailView}>
        <div className={styles.loading}>Loading details...</div>
      </div>
    );
  }

  if (error || !pokemon) {
    const message = error ? extractErrorMessage(error) : 'Pokemon not found';

    return (
      <div className={styles.detailView}>
        <div className={styles.error}>{message}</div>
        <button onClick={onClose} className={styles.closeButton}>
          Close
        </button>
      </div>
    );
  }

  return (
    <div className={styles.detailView}>
      <div className={styles.topBar}>
        <button onClick={handleRefresh} className={styles.refreshButton}>
          🔄 Refresh
        </button>
        <button onClick={onClose} className={styles.closeButton}>
          ✖ Close
        </button>
      </div>
      <div className={styles.content}>
        {pokemon.imageUrl && (
          <img
            src={pokemon.imageUrl}
            alt={pokemon.name}
            className={styles.image}
          />
        )}
        <h2>{pokemon.name}</h2>
        <p className={styles.description}>{pokemon.description}</p>
      </div>
    </div>
  );
}

export default DetailView;
