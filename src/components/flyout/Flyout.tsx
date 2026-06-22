'use client';

import { useTranslations } from 'next-intl';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { unselectAll } from '@/store/pokemonSlice';
import styles from './Flyout.module.scss';

function Flyout() {
  const t = useTranslations('Flyout');
  const dispatch = useAppDispatch();
  const selectedItems = useAppSelector((state) => state.pokemon.selectedItems);
  const count = selectedItems.length;

  if (count === 0) {
    return null;
  }

  return (
    <div className={styles.flyout}>
      <div className={styles.counter}>
        {t('selected')} <strong>{count}</strong>{' '}
        {count === 1 ? t('item') : t('items')}
      </div>
      <div className={styles.actions}>
        <button
          type="button"
          onClick={() => dispatch(unselectAll())}
          className={styles.unselectButton}
        >
          {t('unselectAll')}
        </button>
        <form action="/api/csv" method="post">
          <input
            type="hidden"
            name="items"
            value={JSON.stringify(selectedItems)}
          />
          <button type="submit" className={styles.downloadButton}>
            {t('downloadCsv')}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Flyout;
