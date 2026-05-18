import { useEffect, useState } from 'react';
import { ApiService } from '../../services/api';
import type { Pokemon } from '../../types/index';
import styles from './DetailView.module.scss';

interface DetailViewProps {
  pokemonId: string;
  onClose: () => void;
}

function DetailView({ pokemonId, onClose }: DetailViewProps) {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPokemonDetails = async () => {
      setIsLoading(true);
      setError(null);

      try {
        console.log('Fetching details for:', pokemonId);
        const pokemons = await ApiService.searchPokemons(pokemonId);

        if (pokemons.length > 0) {
          setPokemon(pokemons[0]);
        } else {
          setError('Pokemon not found');
        }
      } catch (err) {
        console.error('Error fetching Pokemon:', err);
        setError('Failed to load Pokemon details');
      } finally {
        setIsLoading(false);
      }
    };

    if (pokemonId) {
      fetchPokemonDetails();
    }
  }, [pokemonId]);

  const handleClose = () => {
    onClose();
  };

  if (isLoading) {
    return (
      <div className={styles.detailView}>
        <div className={styles.loading}>Loading details...</div>
      </div>
    );
  }

  if (error || !pokemon) {
    return (
      <div className={styles.detailView}>
        <div className={styles.error}>{error || 'Pokemon not found'}</div>
        <button onClick={handleClose} className={styles.closeButton}>
          Close
        </button>
      </div>
    );
  }

  return (
    <div className={styles.detailView}>
      <button onClick={handleClose} className={styles.closeButton}>
        ✖ Close
      </button>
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
