import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from './cn';

const variantStyles = {
    primary: 'bg-accent-fill text-accent-on-fill hover:bg-accent-fill-hover',
    secondary: 'bg-surface-elevated border border-border-hairline text-text-primary hover:bg-surface-hover hover:border-border-strong',
    outline: 'border border-accent-border text-accent-text hover:bg-accent-surface',
    ghost: 'text-text-secondary hover:text-text-primary hover:bg-surface-hover',
};

const sizeStyles = {
    sm: 'min-h-11 min-w-11 px-4 text-xs',
    md: 'min-h-11 min-w-11 px-6 text-xs',
    lg: 'min-h-11 min-w-11 px-7 text-sm',
};

const ActionPill = forwardRef(function ActionPill(
    {
        as,
        href,
        variant = 'primary',
        size = 'md',
        motionProps,
        className,
        children,
        type,
        ...props
    },
    ref
) {
    const isMotion = Boolean(motionProps);
    const Component = as || (href ? (isMotion ? motion.a : 'a') : (isMotion ? motion.button : 'button'));

    const classes = cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-200 select-none cursor-pointer',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
        variantStyles[variant],
        sizeStyles[size],
        className
    );

    const extraProps = {};
    if (!href && (Component === 'button' || Component === motion.button)) {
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
            {...(motionProps || {})}
            {...props}
        >
            {children}
        </Component>
    );
});

export default ActionPill;
