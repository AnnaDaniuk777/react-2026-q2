import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { usePagination } from './usePagination';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>{children}</BrowserRouter>
);

describe('usePagination', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/');
  });

  it('returns correct total pages', () => {
    const { result } = renderHook(() => usePagination(100, 20), { wrapper });
    expect(result.current.totalPages).toBe(5);
  });

  it('returns 1 total page for empty items', () => {
    const { result } = renderHook(() => usePagination(0, 20), { wrapper });
    expect(result.current.totalPages).toBe(1);
  });

  it('returns 1 total page for items less than itemsPerPage', () => {
    const { result } = renderHook(() => usePagination(15, 20), { wrapper });
    expect(result.current.totalPages).toBe(1);
  });

  it('initializes currentPage as 1 when no page param', () => {
    const { result } = renderHook(() => usePagination(100, 20), { wrapper });
    expect(result.current.currentPage).toBe(1);
  });

  it('goToPage updates current page', () => {
    const { result } = renderHook(() => usePagination(100, 20), { wrapper });

    act(() => {
      result.current.goToPage(3);
    });

    expect(result.current.currentPage).toBe(3);
  });

  it('goToPage does not go below page 1', () => {
    const { result } = renderHook(() => usePagination(100, 20), { wrapper });

    act(() => {
      result.current.goToPage(0);
    });

    expect(result.current.currentPage).toBe(1);
  });

  it('goToPage does not go above totalPages', () => {
    const { result } = renderHook(() => usePagination(100, 20), { wrapper });

    act(() => {
      result.current.goToPage(10);
    });

    expect(result.current.currentPage).toBe(5);
  });

  it('resetPage sets current page to 1', () => {
    const { result } = renderHook(() => usePagination(100, 20), { wrapper });

    act(() => {
      result.current.goToPage(3);
    });
    expect(result.current.currentPage).toBe(3);

    act(() => {
      result.current.resetPage();
    });
    expect(result.current.currentPage).toBe(1);
  });

  it('getCurrentItems returns correct slice of items', () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const { result } = renderHook(() => usePagination(items.length, 3), {
      wrapper,
    });

    const currentItems = result.current.getCurrentItems(items);
    expect(currentItems).toEqual([1, 2, 3]);

    act(() => {
      result.current.goToPage(2);
    });

    const nextItems = result.current.getCurrentItems(items);
    expect(nextItems).toEqual([4, 5, 6]);
  });

  it('getCurrentItems returns empty array for empty items', () => {
    const { result } = renderHook(() => usePagination(0, 20), { wrapper });
    const currentItems = result.current.getCurrentItems([]);
    expect(currentItems).toEqual([]);
  });
});
