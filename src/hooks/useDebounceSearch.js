import { useEffect, useState } from "react";

export default function useDebounceSearch(value, delayMs = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    // Reset the timer if `value` or `delayMs` changes before the delay finishes
    return () => clearTimeout(timerId);
  }, [value, delayMs]);

  return debouncedValue;
}
