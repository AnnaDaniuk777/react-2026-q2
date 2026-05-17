import type { Pokemon } from '../../types/index';
import styles from './Card.module.scss';
interface CardProps {
  pokemon: Pokemon;
  onClick?: () => void;
}
function Card ({ pokemon, onClick }: CardProps) {
  return (
    <div className={styles.card} onClick={onClick}  role="button" tabIndex={0}>
        {pokemon.imageUrl && (
          <img
            src={pokemon.imageUrl}
            alt={pokemon.name}
            className={styles.image}
          />
        )}
        <h3 className={styles.name}>{pokemon.name}</h3>
        <p className={styles.description}>{pokemon.description}</p>
      </div>
    );
  }

export default Card;
