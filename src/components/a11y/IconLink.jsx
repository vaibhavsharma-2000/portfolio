export function IconLink({
    label,
    children,
    as = 'a',
    ...props
}) {
    if (import.meta.env?.DEV && (typeof label !== 'string' || label.trim().length === 0)) {
        console.warn('IconLink requires a non-empty "label" prop for accessibility.');
    }

    const Component = as;

    return (
        <Component
            aria-label={label}
            {...props}
        >
            <span aria-hidden="true" className="inline-flex items-center justify-center">
                {children}
            </span>
        </Component>
    );
}
