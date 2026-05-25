import type { Pokemon } from '../../types/index';
import styles from './Card.module.scss';

interface CardProps {
  pokemon: Pokemon;
  onClick?: () => void;
  isSelected?: boolean;
  onSelectChange?: (checked: boolean) => void;
}

function Card({ pokemon, onClick, isSelected, onSelectChange }: CardProps) {
  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelectChange?.(!isSelected);
  };

  const handleCardClick = () => {
    onClick?.();
  };

  return (
    <div
      className={styles.card}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
    >
      <div className={styles.checkboxWrapper}>
        <input
          type="checkbox"
          checked={isSelected || false}
          onChange={() => {}}
          onClick={handleCheckboxClick}
          aria-label={`Select ${pokemon.name}`}
        />
      </div>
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
