import { useState, useCallback } from 'react';

/**
 * Shared WAI-ARIA combobox keyboard navigation hook.
 * Manages active option index and ArrowUp/ArrowDown/Home/End/Enter/Escape keys.
 */
export function useComboboxKeyboard({
    itemCount,
    isOpen,
    onOpen,
    onClose,
    onSelect,
    onSubmit,
}) {
    const [activeIndex, setActiveIndex] = useState(-1);

    const resetActiveIndex = useCallback(() => {
        setActiveIndex(-1);
    }, []);

    const handleKeyDown = useCallback(
        (event) => {
            if (event.key === 'ArrowDown') {
                event.preventDefault();
                if (!isOpen) {
                    onOpen?.();
                    setActiveIndex(itemCount > 0 ? 0 : -1);
                } else if (itemCount > 0) {
                    setActiveIndex((prev) => (prev + 1) % itemCount);
                }
                return;
            }

            if (event.key === 'ArrowUp') {
                event.preventDefault();
                if (!isOpen) {
                    onOpen?.();
                    setActiveIndex(itemCount > 0 ? itemCount - 1 : -1);
                } else if (itemCount > 0) {
                    setActiveIndex((prev) => (prev <= 0 ? itemCount - 1 : prev - 1));
                }
                return;
            }

            if (event.key === 'Home' && isOpen && itemCount > 0) {
                event.preventDefault();
                setActiveIndex(0);
                return;
            }

            if (event.key === 'End' && isOpen && itemCount > 0) {
                event.preventDefault();
                setActiveIndex(itemCount - 1);
                return;
            }

            if (event.key === 'Enter') {
                if (isOpen && activeIndex >= 0 && activeIndex < itemCount) {
                    event.preventDefault();
                    onSelect?.(activeIndex);
                    setActiveIndex(-1);
                } else {
                    onSubmit?.();
                }
                return;
            }

            if (event.key === 'Escape') {
                event.preventDefault();
                setActiveIndex(-1);
                onClose?.();
            }
        },
        [activeIndex, isOpen, itemCount, onClose, onOpen, onSelect, onSubmit]
    );

    return {
        activeIndex,
        setActiveIndex,
        resetActiveIndex,
        handleKeyDown,
    };
}

export default useComboboxKeyboard;
