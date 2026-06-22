import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import type { Pokemon } from '@/types';
import { buildHomeHref } from '@/lib/search-params';
import CardCheckbox from './CardCheckbox';
import styles from './Card.module.scss';

interface CardProps {
  pokemon: Pokemon;
  query: string;
  page: number;
}

function Card({ pokemon, query, page }: CardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.checkboxWrapper}>
        <CardCheckbox pokemon={pokemon} />
      </div>
      <Link
        href={buildHomeHref({ q: query, page, details: pokemon.name })}
        className={styles.cardLink}
      >
        {pokemon.imageUrl && (
          <Image
            src={pokemon.imageUrl}
            alt={pokemon.name}
            width={110}
            height={110}
            className={styles.image}
          />
        )}
        <h3 className={styles.name}>{pokemon.name}</h3>
        <p className={styles.description}>{pokemon.description}</p>
      </Link>
    </div>
  );
}

export default Card;
