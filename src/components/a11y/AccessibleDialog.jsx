import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';

const FOCUSABLE_SELECTOR = [
    'a[href]',
    'area[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusableElements(container) {
    if (!container) return [];
    return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (el) => el.getClientRects().length > 0 && el.getAttribute('aria-hidden') !== 'true'
    );
}

/**
 * Accessible modal dialog primitive with:
 * - role="dialog", aria-modal="true", aria-labelledby / aria-label
 * - Portal rendering to document.body with background `inert` + `aria-hidden="true"`
 * - Tab / Shift+Tab focus trap
 * - Escape key and backdrop click dismissal
 * - Automatic focus restoration to the triggering element on close
 * - Labeled native close button
 */
export function AccessibleDialog({
    onClose,
    labelledBy,
    ariaLabel,
    closeLabel = 'Close dialog',
    children,
    containerClassName = 'fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8',
    backdropClassName = 'absolute inset-0 bg-dark/80 backdrop-blur-sm',
    panelClassName = 'relative w-full max-w-4xl bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-8 md:p-16 overflow-hidden shadow-2xl',
    closeButtonClassName = 'absolute top-8 right-8 text-neutral-400 hover:text-white transition-colors p-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
    panelLayoutId,
    closeButtonMotionProps = { whileHover: { rotate: 90 } },
    closeIcon,
    panelInitial,
    panelAnimate,
    panelExit,
    panelTransition,
}) {
    const dialogRef = useRef(null);
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        const previouslyFocused = document.activeElement;
        const root = document.getElementById('root');
        const prevInert = root?.hasAttribute('inert') ?? false;
        const prevAriaHidden = root?.getAttribute('aria-hidden') ?? null;

        if (root) {
            root.setAttribute('inert', '');
            root.setAttribute('aria-hidden', 'true');
        }

        // Move initial focus inside the dialog
        const dialogNode = dialogRef.current;
        if (dialogNode) {
            const focusables = getFocusableElements(dialogNode);
            if (focusables.length > 0) {
                focusables[0].focus();
            } else {
                dialogNode.focus();
            }
        }

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                onCloseRef.current?.();
                return;
            }

            if (event.key === 'Tab') {
                const container = dialogRef.current;
                if (!container) return;

                const focusables = getFocusableElements(container);
                if (focusables.length === 0) {
                    event.preventDefault();
                    container.focus();
                    return;
                }

                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                const active = document.activeElement;

                if (event.shiftKey) {
                    if (active === first || !container.contains(active)) {
                        event.preventDefault();
                        last.focus();
                    }
                } else if (active === last || !container.contains(active)) {
                    event.preventDefault();
                    first.focus();
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown, true);

        return () => {
            document.removeEventListener('keydown', handleKeyDown, true);

            // Restore background interactivity BEFORE restoring focus
            if (root) {
                if (!prevInert) {
                    root.removeAttribute('inert');
                }
                if (prevAriaHidden === null) {
                    root.removeAttribute('aria-hidden');
                } else {
                    root.setAttribute('aria-hidden', prevAriaHidden);
                }
            }

            if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
                previouslyFocused.focus();
            }
        };
    }, []);

    const dialogContent = (
        <div className={containerClassName}>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={onClose}
                className={backdropClassName}
                aria-hidden="true"
            />

            <motion.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={labelledBy}
                aria-label={!labelledBy ? ariaLabel : undefined}
                tabIndex={-1}
                layoutId={panelLayoutId}
                initial={panelInitial}
                animate={panelAnimate}
                exit={panelExit}
                transition={panelTransition}
                className={`${panelClassName} focus:outline-none`}
            >
                <motion.button
                    type="button"
                    onClick={onClose}
                    aria-label={closeLabel}
                    className={closeButtonClassName}
                    {...closeButtonMotionProps}
                >
                    {closeIcon || (
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden="true"
                        >
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    )}
                </motion.button>

                {children}
            </motion.div>
        </div>
    );

    return createPortal(dialogContent, document.body);
}

export default AccessibleDialog;
