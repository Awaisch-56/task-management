import { renderHook, act } from '@testing-library/react';
import { useDebounce } from '../useDebounce';

jest.useFakeTimers();

describe('useDebounce hook', () => {
  it('returns initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('value', 500));
    expect(result.current).toBe('value');
  });

  it('updates value after delay', () => {
    let value = 'a';
    const { result, rerender } = renderHook(() => useDebounce(value, 500));

    value = 'b';
    rerender();

    expect(result.current).toBe('a');

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(result.current).toBe('b');
  });

  afterAll(() => {
    jest.useRealTimers();
  });
});
