import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

export function usePagination(totalItems: number, itemsPerPage: number = 20) {
  const [searchParams, setSearchParams] = useSearchParams();

  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  const currentPage = useMemo(() => {
    const pageParam = searchParams.get('page');
    const page = pageParam ? parseInt(pageParam, 10) : 1;

    return page;
  }, [searchParams]);

  const goToPage = useCallback(
    (page: number) => {
      const newPage = Math.max(1, Math.min(page, totalPages));
      const currentDetails = searchParams.get('details');

      setSearchParams((prev) => {
        prev.set('page', newPage.toString());
        if (currentDetails) {
          prev.set('details', currentDetails);
        }

        return prev;
      });
    },
    [totalPages, setSearchParams, searchParams]
  );

  const resetPage = useCallback(() => {
    setSearchParams((prev) => {
      prev.set('page', '1');

      return prev;
    });
  }, [setSearchParams]);

  const getCurrentItems = useCallback(
    <T>(items: T[]): T[] => {
      let validPage = currentPage;
      const maxPage = Math.ceil(items.length / itemsPerPage);
      if (validPage > maxPage && maxPage > 0) {
        validPage = maxPage;
      }
      const startIndex = (validPage - 1) * itemsPerPage;

      return items.slice(startIndex, startIndex + itemsPerPage);
    },
    [currentPage, itemsPerPage]
  );

  return {
    currentPage,
    totalPages,
    goToPage,
    resetPage,
    getCurrentItems,
  };
}
