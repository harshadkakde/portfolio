import { useEffect } from 'react';

interface KeyboardNavOptions {
  itemCount: number;
  selectedIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  onSelect: (index: number) => void;
  onEscape: () => void;
  disabled?: boolean;
}

export function useKeyboardNav({
  itemCount,
  selectedIndex,
  onChangeIndex,
  onSelect,
  onEscape,
  disabled = false,
}: KeyboardNavOptions) {
  useEffect(() => {
    if (disabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (isTyping) {
        if (event.key === 'Escape') {
          target.blur();
        }
        return;
      }

      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        event.preventDefault();
        onChangeIndex((selectedIndex + 1) % itemCount);
      } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        event.preventDefault();
        onChangeIndex((selectedIndex - 1 + itemCount) % itemCount);
      } else if (event.key === 'Enter') {
        if (target?.tagName === 'A' || target?.tagName === 'BUTTON') return;
        event.preventDefault();
        onSelect(selectedIndex);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        onEscape();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [disabled, itemCount, onChangeIndex, onEscape, onSelect, selectedIndex]);
}
