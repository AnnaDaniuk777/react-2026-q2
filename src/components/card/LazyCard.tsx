import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { toggleSelectItem } from '../../store/pokemonSlice';
import {
  useGetPokemonDetailQuery,
  extractErrorMessage,
} from '../../store/pokemonApi';
import Card from './Card';
import styles from './Card.module.scss';

interface LazyCardProps {
  name: string;
  onClick?: () => void;
}

function LazyCard({ name, onClick }: LazyCardProps) {
  const dispatch = useAppDispatch();
  const selectedItems = useAppSelector((state) => state.pokemon.selectedItems);
  const { data: pokemon, isFetching, error } = useGetPokemonDetailQuery(name);

  if (!pokemon) {
    return (
      <div className={styles.card}>
        <div className={styles.checkboxWrapper}>
          <input type="checkbox" disabled aria-label={`Select ${name}`} />
        </div>
        <div className={styles.imagePlaceholder} aria-hidden="true" />
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.description}>
          {error && !isFetching ? extractErrorMessage(error) : 'Loading...'}
        </p>
      </div>
    );
  }

  const isSelected = selectedItems.some((p) => p.name === pokemon.name);

  return (
    <Card
      pokemon={pokemon}
      onClick={onClick}
      isSelected={isSelected}
      onSelectChange={() => dispatch(toggleSelectItem(pokemon))}
    />
  );
}

export default LazyCard;
