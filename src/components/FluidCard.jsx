import { forwardRef } from 'react';
import { cn } from './ui/cn';

/**
 * Reusable fluid card primitive that separates clipped decorative layers
 * (glows, borders, background icons) from in-flow text content so cards
 * expand naturally under 200% text resize, 320px reflow, and WCAG 1.4.12
 * text spacing overrides without clipping text or controls.
 */
const FluidCard = forwardRef(function FluidCard(
    {
        as = 'div',
        className,
        contentClassName,
        decorative,
        children,
        ...props
    },
    ref
) {
    const Tag = as;

    return (
        <Tag
            ref={ref}
            className={cn('fluid-card-surface @container', className)}
            {...props}
        >
            {decorative ? (
                <div className="fluid-card-clip" aria-hidden="true">
                    {decorative}
                </div>
            ) : null}
            <div className={cn('fluid-content flex-1 flex flex-col', contentClassName)}>
                {children}
            </div>
        </Tag>
    );
});

export { FluidCard };
export default FluidCard;
