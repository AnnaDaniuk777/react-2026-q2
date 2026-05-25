import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { unselectAll } from '../../store/pokemonSlice';
import type { Pokemon } from '../../types';
import styles from './Flyout.module.scss';

function Flyout() {
  const dispatch = useAppDispatch();
  const selectedItems = useAppSelector((state) => state.pokemon.selectedItems);
  const count = selectedItems.length;

  if (count === 0) {
    return null;
  }

  const generateCSV = (pokemons: Pokemon[]): string => {
    const headers = ['Name', 'Description', 'Image URL'];
    const rows = pokemons.map((p) => [p.name, p.description, p.imageUrl]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) =>
        row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(',')
      ),
    ].join('\n');

    return csvContent;
  };

  const handleDownload = () => {
    const csvContent = generateCSV(selectedItems);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${count}_items.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleUnselectAll = () => {
    dispatch(unselectAll());
  };

  return (
    <div className={styles.flyout}>
      <div className={styles.counter}>
        📦 Selected: <strong>{count}</strong> {count === 1 ? 'item' : 'items'}
      </div>
      <div className={styles.actions}>
        <button onClick={handleUnselectAll} className={styles.unselectButton}>
          ✖ Unselect all
        </button>
        <button onClick={handleDownload} className={styles.downloadButton}>
          📥 Download CSV
        </button>
      </div>
    </div>
  );
}

export default Flyout;
