import { Component } from 'react';
import type { Pokemon } from '../../types/index';
import styles from './Card.module.scss';
interface CardProps {
    pokemon: Pokemon;
}
class Card extends Component<CardProps> {
    render() {
        const { pokemon } = this.props;

        return (
            <div className={styles.card}>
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
}

export default Card;
