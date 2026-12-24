import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from './cn';

const FilterPill = forwardRef(function FilterPill(
    {
        active = false,
        layoutId,
        activePillClassName,
        transition = { type: 'spring', stiffness: 350, damping: 30 },
        className,
        children,
        type = 'button',
        ...props
    },
    ref
) {
    return (
        <button
            ref={ref}
            type={type}
            aria-pressed={active}
            className={cn(
                'group relative inline-flex items-center justify-center min-h-11 min-w-11 px-4 md:px-5 py-2.5 md:py-3 rounded-full font-mono text-[10px] md:text-xs tracking-widest uppercase transition-all duration-300 whitespace-nowrap cursor-pointer',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-fill',
                active ? 'text-text-primary' : 'text-text-muted hover:text-text-primary',
                className
            )}
            {...props}
        >
            <span className="relative z-10 inline-flex items-center gap-2 transition-colors duration-300">
                {children}
            </span>
            {active && layoutId && (
                <motion.div
                    layoutId={layoutId}
                    className={cn(
                        'absolute inset-0 bg-surface-hover rounded-full border border-border-strong',
                        activePillClassName
                    )}
                    transition={transition}
                />
            )}
        </button>
    );
});

export default FilterPill;
