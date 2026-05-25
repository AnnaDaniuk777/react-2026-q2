import Card from '../card/Card';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { toggleSelectItem } from '../../store/pokemonSlice';
import type { Pokemon } from '../../types/index';
import styles from './CardList.module.scss';
interface CardListProps {
  pokemons: Pokemon[];
  onPokemonClick?: (pokemon: Pokemon) => void;
}

function CardList({ pokemons, onPokemonClick }: CardListProps) {
  const dispatch = useAppDispatch();
  const selectedItems = useAppSelector((state) => state.pokemon.selectedItems);

  const isSelected = (pokemon: Pokemon) => {
    return selectedItems.some((p) => p.name === pokemon.name);
  };

  const handleSelectChange = (pokemon: Pokemon) => {
    dispatch(toggleSelectItem(pokemon));
  };

  return (
    <div className={styles.cardList}>
      {pokemons.map((pokemon) => (
        <Card
          key={pokemon.name}
          pokemon={pokemon}
          onClick={() => onPokemonClick?.(pokemon)}
          isSelected={isSelected(pokemon)}
          onSelectChange={() => handleSelectChange(pokemon)}
        />
      ))}
    </div>
  );
}

export default CardList;
