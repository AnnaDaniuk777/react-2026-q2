import { Component } from 'react';
import Card from '../card/Card';
import type { Pokemon } from '../../types/index';
import styles from './CardList.module.scss';
interface CardListProps {
    pokemons: Pokemon[];
}
class CardList extends Component<CardListProps> {
    render() {
        const { pokemons } = this.props;

        return (
            <div className={styles.cardList}>
                {pokemons.map((pokemon) => (
                <Card key={pokemon.name} pokemon={pokemon} />
                ))}
            </div>
        );
    }
}

export default CardList;
