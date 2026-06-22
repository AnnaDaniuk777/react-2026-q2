import Search from '@/components/search/Search';
import Results from '@/components/results/Results';
import Pagination from '@/components/pagination/Pagination';
import type { Pokemon } from '@/types';
import styles from './LeftPanel.module.scss';

interface LeftPanelProps {
  query: string;
  page: number;
  totalPages: number;
  pokemons: Pokemon[];
  details: string;
}

function LeftPanel({
  query,
  page,
  totalPages,
  pokemons,
  details,
}: LeftPanelProps) {
  return (
    <div className={styles.leftPanel}>
      <Search defaultValue={query} />
      <Results pokemons={pokemons} query={query} page={page} />
      {totalPages > 1 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          query={query}
          details={details}
        />
      )}
    </div>
  );
}

export default LeftPanel;
