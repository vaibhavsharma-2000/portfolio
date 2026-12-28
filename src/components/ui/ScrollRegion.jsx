import { createElement, forwardRef } from 'react';
import { cn } from './cn';

const ORIENTATION_CLASSES = {
    vertical: 'overflow-y-auto',
    horizontal: 'overflow-x-auto',
    both: 'overflow-auto',
};

/**
 * Keyboard-accessible scrollable region primitive (WCAG 2.2 SC 2.1.1 G202 & SC 2.4.7 C40/C45).
 * Applies tabIndex={0}, role="region", an accessible name, directional overflow,
 * and an unclipped inset focus-visible indicator.
 */
const ScrollRegion = forwardRef(function ScrollRegion(
    {
        as = 'div',
        orientation = 'vertical',
        label,
        'aria-label': ariaLabel,
        'aria-labelledby': ariaLabelledBy,
        tabIndex = 0,
        role = 'region',
        className,
        children,
        ...props
    },
    ref
) {
    const resolvedAriaLabel = label ?? ariaLabel;

    if (import.meta.env?.DEV && !resolvedAriaLabel && !ariaLabelledBy) {
        console.warn(
            'ScrollRegion requires an accessible name via `label`, `aria-label`, or `aria-labelledby`.'
        );
    }

    const overflowClass = ORIENTATION_CLASSES[orientation] ?? ORIENTATION_CLASSES.vertical;

    return createElement(
        as,
        {
            ref,
            tabIndex,
            role,
            'aria-label': resolvedAriaLabel,
            'aria-labelledby': ariaLabelledBy,
            className: cn(overflowClass, 'focus-ring-inset', className),
            ...props,
        },
        children
    );
});

export default ScrollRegion;
