import { forwardRef } from 'react';
import { cn } from './cn';

/**
 * Lightweight 44x44px touch-target primitive for visually compact links and
 * indicator controls. Enforces Apple HIG / WCAG 2.2 minimum hit area on the
 * interactive element itself while keeping visual chrome minimal.
 */
const TouchTarget = forwardRef(function TouchTarget(
    {
        as,
        href,
        compact = false,
        className,
        children,
        type,
        ...props
    },
    ref
) {
    const Component = as || (href ? 'a' : 'button');

    const classes = cn(
        'inline-flex items-center justify-center min-h-11 min-w-11 transition-colors duration-200 cursor-pointer',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
        compact && '-my-2',
        className
    );

    const extraProps = {};
    if (!href && Component === 'button') {
        extraProps.type = type || 'button';
    }
    if (href) {
        extraProps.href = href;
    }

    return (
        <Component
            ref={ref}
            className={classes}
            {...extraProps}
            {...props}
        >
            {children}
        </Component>
    );
});

export default TouchTarget;
