import Card from '../card/Card';
import type { Pokemon } from '../../types/index';
import styles from './CardList.module.scss';
interface CardListProps {
  pokemons: Pokemon[];
  onPokemonClick?: (pokemon: Pokemon) => void;
}
function CardList({ pokemons, onPokemonClick }: CardListProps) {
  return (
    <div className={styles.cardList}>
      {pokemons.map((pokemon) => (
        <Card
          key={pokemon.name}
          pokemon={pokemon}
          onClick={() => onPokemonClick?.(pokemon)}
        />
      ))}
    </div>
  );
}

export default CardList;
