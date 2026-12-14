import { useState } from 'react'

/**
 * Custom hook scaffold for persisting React state in window.localStorage.
 *
 * TODO (Practice):
 * 1. Initialize state lazily by reading and JSON.parsing `localStorage.getItem(key)`.
 * 2. Handle invalid JSON or unavailable storage safely with try/catch.
 * 3. Sync updates back to `localStorage.setItem(key, JSON.stringify(nextValue))`.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue)

  const setValue = (value: T | ((prev: T) => T)) => {
    void key
    setStoredValue((prev) => (value instanceof Function ? value(prev) : value))
  }

  return [storedValue, setValue] as const
}
