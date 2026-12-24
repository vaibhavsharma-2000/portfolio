import { createElement, forwardRef } from 'react';
import { cn } from './cn';

/**
 * Clips horizontal motion overflow using overflow-x-clip without breaking
 * position: sticky descendants inside the section.
 */
const OverflowSafeSection = forwardRef(function OverflowSafeSection(
    { as = 'section', className, children, ...props },
    ref
) {
    return createElement(
        as,
        {
            ref,
            className: cn('overflow-x-clip', className),
            ...props,
        },
        children
    );
});

export default OverflowSafeSection;
