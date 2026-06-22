import type { Pokemon } from '@/types';

export function buildCsv(pokemons: Pokemon[]): string {
  const headers = ['Name', 'Description', 'Image URL'];
  const rows = pokemons.map((p) => [p.name, p.description, p.imageUrl]);

  return [
    headers.join(','),
    ...rows.map((row) =>
      row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(',')
    ),
  ].join('\n');
}
