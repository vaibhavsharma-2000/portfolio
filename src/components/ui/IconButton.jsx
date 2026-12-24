import { forwardRef } from 'react';
import { cn } from './cn';

const variantStyles = {
    glass: 'bg-white/[0.06] border border-white/10 text-white hover:bg-white/10 hover:text-white',
    ghost: 'text-white/80 hover:text-white hover:bg-white/10',
    solid: 'bg-brand text-dark hover:bg-brand/90',
};

const IconButton = forwardRef(function IconButton(
    {
        as,
        href,
        variant = 'glass',
        className,
        children,
        type,
        ...props
    },
    ref
) {
    const Component = as || (href ? 'a' : 'button');

    const classes = cn(
        'inline-flex items-center justify-center w-11 h-11 min-w-11 min-h-11 rounded-full transition-colors duration-200 shrink-0 cursor-pointer',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
        variantStyles[variant],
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

export default IconButton;
