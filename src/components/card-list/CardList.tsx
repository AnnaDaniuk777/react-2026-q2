import Card from '@/components/card/Card';
import type { Pokemon } from '@/types';
import styles from './CardList.module.scss';

interface CardListProps {
  pokemons: Pokemon[];
  query: string;
  page: number;
}

function CardList({ pokemons, query, page }: CardListProps) {
  return (
    <div className={styles.cardList}>
      {pokemons.map((pokemon) => (
        <Card key={pokemon.name} pokemon={pokemon} query={query} page={page} />
      ))}
    </div>
  );
}

export default CardList;
