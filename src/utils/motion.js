/**
 * Checks whether the user has enabled reduced motion at the OS/browser level.
 * Follows WCAG 2.2 Technique SCR40.
 */
export const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Returns 'auto' when reduced motion is active, otherwise 'smooth'.
 */
export const getScrollBehavior = () => (prefersReducedMotion() ? 'auto' : 'smooth');
