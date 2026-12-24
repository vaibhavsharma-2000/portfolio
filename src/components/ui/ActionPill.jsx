import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from './cn';

const variantStyles = {
    primary: 'bg-brand text-dark hover:shadow-[0_0_20px_rgba(255,193,7,0.4)]',
    secondary: 'bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20',
    outline: 'border border-brand/30 text-brand hover:bg-brand/10',
    ghost: 'text-white/70 hover:text-white hover:bg-white/5',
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
