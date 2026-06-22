import { setRequestLocale } from 'next-intl/server';
import {
  searchPokemonNames,
  getPokemonList,
  getPokemonDetail,
} from '@/lib/pokemon';
import LeftPanel from '@/components/left-panel/LeftPanel';
import RightPanel from '@/components/right-panel/RightPanel';
import DetailView from '@/components/detail-view/DetailView';
import EmptyDetails from '@/components/empty-details/EmptyDetails';
import Flyout from '@/components/flyout/Flyout';
import styles from './home.module.scss';

const ITEMS_PER_PAGE = 20;

const firstValue = (value: string | string[] | undefined): string =>
  Array.isArray(value) ? (value[0] ?? '') : (value ?? '');

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function HomePage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const sp = await searchParams;
  const query = firstValue(sp.q).trim();
  const details = firstValue(sp.details);
  const requestedPage = Math.max(1, Number(firstValue(sp.page)) || 1);

  const names = await searchPokemonNames(query);
  const totalPages = Math.max(1, Math.ceil(names.length / ITEMS_PER_PAGE));
  const page = Math.min(requestedPage, totalPages);
  const start = (page - 1) * ITEMS_PER_PAGE;
  const pageNames = names.slice(start, start + ITEMS_PER_PAGE);
  const pokemons = await getPokemonList(pageNames);

  const selected = details ? await getPokemonDetail(details) : null;

  return (
    <>
      <div className={styles.main}>
        <LeftPanel
          query={query}
          page={page}
          totalPages={totalPages}
          pokemons={pokemons}
          details={details}
        />
        <RightPanel>
          {details ? (
            <DetailView pokemon={selected} query={query} page={page} />
          ) : (
            <EmptyDetails />
          )}
        </RightPanel>
      </div>
      <Flyout />
    </>
  );
}
