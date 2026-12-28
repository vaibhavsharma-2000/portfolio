import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Manages scroll position on SPA route transitions inside BrowserRouter:
 * - Resets scroll to (0, 0) with instant behavior on pathname changes without a hash,
 *   overriding global `scroll-behavior: smooth`.
 * - Scrolls to hash targets (e.g. `/#work`, `/#contact`) after route mount.
 */
export default function ScrollManager() {
    const { pathname, hash, key } = useLocation();

    useEffect(() => {
        if (!hash) {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            return;
        }

        let id;
        try {
            id = decodeURIComponent(hash.slice(1));
        } catch {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            return;
        }

        if (!id) {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            return;
        }

        const prefersReducedMotion =
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const scrollBehavior = prefersReducedMotion ? 'instant' : 'smooth';

        let cancelled = false;
        let frameId = null;
        let timerId = null;
        let attempts = 0;
        const maxAttempts = 12;

        const scrollToTarget = () => {
            if (cancelled) return;

            const target = document.getElementById(id);
            if (target) {
                target.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
                return;
            }

            attempts += 1;
            if (attempts < maxAttempts) {
                timerId = window.setTimeout(() => {
                    frameId = window.requestAnimationFrame(scrollToTarget);
                }, 50);
            } else {
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            }
        };

        // Wait a frame after route mount so layout and sticky sections are measured cleanly
        frameId = window.requestAnimationFrame(() => {
            frameId = window.requestAnimationFrame(scrollToTarget);
        });

        return () => {
            cancelled = true;
            if (frameId !== null) window.cancelAnimationFrame(frameId);
            if (timerId !== null) window.clearTimeout(timerId);
        };
    }, [pathname, hash, key]);

    return null;
}
