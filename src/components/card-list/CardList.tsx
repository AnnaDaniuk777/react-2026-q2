import LazyCard from '../card/LazyCard';
import styles from './CardList.module.scss';

interface CardListProps {
  names: string[];
  onPokemonClick?: (name: string) => void;
}

function CardList({ names, onPokemonClick }: CardListProps) {
  return (
    <div className={styles.cardList}>
      {names.map((name) => (
        <LazyCard
          key={name}
          name={name}
          onClick={() => onPokemonClick?.(name)}
        />
      ))}
    </div>
  );
}

export default CardList;
