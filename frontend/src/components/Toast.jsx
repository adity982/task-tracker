import { useEffect } from 'react';

/**
 * Self-dismissing toast. The parent passes a new `key` per toast,
 * so React remounts it and the timer restarts cleanly.
 */
export default function Toast({ message, type = 'success', onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 3000);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className={`toast toast-${type}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}
