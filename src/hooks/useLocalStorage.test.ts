import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns initial value when localStorage is empty', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'default'));

    expect(result.current[0]).toBe('default');
  });

  it('returns stored value from localStorage', () => {
    localStorage.setItem('test-key', JSON.stringify('stored-value'));

    const { result } = renderHook(() => useLocalStorage('test-key', 'default'));

    expect(result.current[0]).toBe('stored-value');
  });

  it('parses JSON values correctly', () => {
    const testObject = { name: 'test', id: 123 };
    localStorage.setItem('test-key', JSON.stringify(testObject));

    const { result } = renderHook(() => useLocalStorage('test-key', {}));

    expect(result.current[0]).toEqual(testObject);
  });

  it('updates localStorage when value is set', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'default'));

    act(() => {
      result.current[1]('new-value');
    });

    expect(result.current[0]).toBe('new-value');
    expect(localStorage.getItem('test-key')).toBe(JSON.stringify('new-value'));
  });

  it('works with different types', () => {
    const { result: stringResult } = renderHook(() =>
      useLocalStorage('string-key', '')
    );
    act(() => {
      stringResult.current[1]('hello');
    });
    expect(stringResult.current[0]).toBe('hello');

    const { result: numberResult } = renderHook(() =>
      useLocalStorage<number>('number-key', 0)
    );
    act(() => {
      numberResult.current[1](42);
    });
    expect(numberResult.current[0]).toBe(42);

    const { result: boolResult } = renderHook(() =>
      useLocalStorage<boolean>('bool-key', false)
    );
    act(() => {
      boolResult.current[1](true);
    });
    expect(boolResult.current[0]).toBe(true);

    const { result: arrayResult } = renderHook(() =>
      useLocalStorage<number[]>('array-key', [])
    );
    act(() => {
      arrayResult.current[1]([1, 2, 3]);
    });
    expect(arrayResult.current[0]).toEqual([1, 2, 3]);

    const { result: objectResult } = renderHook(() =>
      useLocalStorage<{ name: string; value: number }>('object-key', {
        name: '',
        value: 0,
      })
    );
    act(() => {
      objectResult.current[1]({ name: 'test', value: 123 });
    });
    expect(objectResult.current[0]).toEqual({ name: 'test', value: 123 });
  });

  it('handles JSON parse errors gracefully', () => {
    localStorage.setItem('invalid-key', 'invalid-json{');

    const { result } = renderHook(() =>
      useLocalStorage('invalid-key', 'default')
    );

    expect(result.current[0]).toBe('default');
  });

  it('preserves state between rerenders', () => {
    const { result, rerender } = renderHook(() =>
      useLocalStorage('test-key', 'default')
    );

    act(() => {
      result.current[1]('updated');
    });

    rerender();

    expect(result.current[0]).toBe('updated');
  });
});
