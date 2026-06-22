'use client';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleSelectItem } from '@/store/pokemonSlice';
import type { Pokemon } from '@/types';

interface CardCheckboxProps {
  pokemon: Pokemon;
}

function CardCheckbox({ pokemon }: CardCheckboxProps) {
  const dispatch = useAppDispatch();
  const isSelected = useAppSelector((state) =>
    state.pokemon.selectedItems.some((p) => p.name === pokemon.name)
  );

  return (
    <input
      type="checkbox"
      checked={isSelected}
      onChange={() => dispatch(toggleSelectItem(pokemon))}
      aria-label={`Select ${pokemon.name}`}
    />
  );
}

export default CardCheckbox;
