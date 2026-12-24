export function IconButton({
    label,
    children,
    as = 'button',
    type = 'button',
    ...props
}) {
    if (import.meta.env?.DEV && (typeof label !== 'string' || label.trim().length === 0)) {
        console.warn('IconButton requires a non-empty "label" prop for accessibility.');
    }

    const Component = as;

    return (
        <Component
            type={type}
            aria-label={label}
            {...props}
        >
            <span aria-hidden="true" className="inline-flex items-center justify-center">
                {children}
            </span>
        </Component>
    );
}
