import { useRef, useEffect, useLayoutEffect, useState } from 'react';
import { useAnimationFrame, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

/**
 * Accessible infinite-scroll marquee using Framer Motion's useAnimationFrame.
 *
 * Implements WCAG 2.2 SC 2.2.2 (Pause, Stop, Hide) with a visible, keyboard-accessible
 * Pause/Play control and respects prefers-reduced-motion. Renders the primary list inside
 * a named region (ARIA20) and hides decorative separators and the cloned looping track
 * from assistive technology (SC 1.3.1).
 *
 * Props:
 *  items       – array of strings
 *  speed       – pixels per second (default 50)
 *  reverse     – reverse direction
 *  separator   – decorative separator character between items
 *  label       – descriptive region/control label (e.g. "Skills", "AI tools")
 *  className   – optional wrapper className
 */

const Marquee = ({
    items = [],
    speed = 50,
    reverse = false,
    separator = "·",
    label = "Scrolling items",
    className = "",
}) => {
    const viewportRef = useRef(null);
    const trackRef = useRef(null);
    const primaryListRef = useRef(null);
    const xRef = useRef(0);
    const [trackWidth, setTrackWidth] = useState(0);

    const prefersReducedMotion = useReducedMotion();
    const [userPaused, setUserPaused] = useState(null);
    const isPaused = userPaused ?? Boolean(prefersReducedMotion);
    const [showCloneWhenPaused, setShowCloneWhenPaused] = useState(false);
    const wasPausedRef = useRef(isPaused);

    // Measure the primary list width for seamless wraparound
    useEffect(() => {
        const listEl = primaryListRef.current;
        if (!listEl) return;

        const updateWidth = () => {
            setTrackWidth(listEl.getBoundingClientRect().width);
        };

        updateWidth();

        if (typeof ResizeObserver !== 'undefined') {
            const observer = new ResizeObserver(updateWidth);
            observer.observe(listEl);
            return () => observer.disconnect();
        }

        window.addEventListener('resize', updateWidth);
        return () => window.removeEventListener('resize', updateWidth);
    }, [items]);

    // Sync transform offset <-> native scrollLeft on Pause / Play so the ticker
    // freezes at its exact visual position, allows manual horizontal scrolling
    // while paused, and resumes from the exact offset without jumping.
    useLayoutEffect(() => {
        if (isPaused === wasPausedRef.current) return;
        wasPausedRef.current = isPaused;

        const trackEl = trackRef.current;
        const viewportEl = viewportRef.current;
        if (!trackEl || !viewportEl) return;

        if (isPaused) {
            const offset = Math.max(0, -xRef.current);
            trackEl.style.transform = 'none';
            viewportEl.scrollLeft = offset;
        } else {
            const currentScroll = viewportEl.scrollLeft;
            viewportEl.scrollLeft = 0;
            const normalizedOffset =
                trackWidth > 0 ? currentScroll % trackWidth : currentScroll;
            xRef.current = normalizedOffset === 0 ? 0 : -normalizedOffset;
            trackEl.style.transform = `translate3d(${xRef.current}px, 0, 0)`;
        }
    }, [isPaused, trackWidth]);

    // Animate using rAF for silky-smooth motion when not paused
    useAnimationFrame((_, delta) => {
        if (isPaused || !trackRef.current || trackWidth === 0) return;

        const pxPerFrame = (speed * delta) / 1000;
        xRef.current += reverse ? pxPerFrame : -pxPerFrame;

        // Keep xRef in (-trackWidth, 0] for seamless wraparound in both directions
        if (xRef.current <= -trackWidth) {
            xRef.current += trackWidth;
        } else if (xRef.current > 0) {
            xRef.current -= trackWidth;
        }

        trackRef.current.style.transform = `translate3d(${xRef.current}px, 0, 0)`;
    });

    const handleTogglePause = () => {
        const nextPaused = !isPaused;
        if (nextPaused) {
            setShowCloneWhenPaused(xRef.current < 0);
        } else {
            setShowCloneWhenPaused(false);
        }
        setUserPaused(nextPaused);
    };

    const hideClonedTrack = isPaused && !showCloneWhenPaused;

    return (
        <div
            role="region"
            aria-label={label}
            className={`relative flex items-center gap-3 ${className}`}
        >
            <div className="relative flex-1 min-w-0">
                {/* Fade edges — shown while scrolling so paused manual scroll stays crisp */}
                {!isPaused && (
                    <>
                        <div
                            aria-hidden="true"
                            className="absolute inset-y-0 left-0 w-16 md:w-28 z-10 pointer-events-none"
                            style={{ background: 'linear-gradient(90deg, var(--color-canvas), transparent)' }}
                        />
                        <div
                            aria-hidden="true"
                            className="absolute inset-y-0 right-0 w-16 md:w-28 z-10 pointer-events-none"
                            style={{ background: 'linear-gradient(270deg, var(--color-canvas), transparent)' }}
                        />
                    </>
                )}

                {/* Viewport container — switches to manual horizontal scroll & selectable text when paused */}
                <div
                    ref={viewportRef}
                    tabIndex={isPaused ? 0 : undefined}
                    className={
                        isPaused
                            ? 'overflow-x-auto select-text rounded-md'
                            : 'overflow-hidden select-none'
                    }
                >
                    {/* Scrolling track — using will-change and translate3d for GPU compositing */}
                    <div
                        ref={trackRef}
                        className="flex items-center whitespace-nowrap py-4 will-change-transform w-max"
                    >
                        <ul
                            ref={primaryListRef}
                            className="flex items-center gap-6 md:gap-8 pr-6 md:pr-8 shrink-0 list-none m-0 p-0"
                        >
                            {items.map((item, i) => (
                                <li key={i} className="flex items-center gap-6 md:gap-8 shrink-0">
                                    <span className="text-text-secondary text-sm md:text-base font-sans font-medium tracking-wide uppercase">
                                        {item}
                                    </span>
                                    <span
                                        className="text-accent-text text-xs"
                                        aria-hidden="true"
                                    >
                                        {separator}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        {/* Cloned track for seamless visual looping — hidden from assistive technology and keyboard focus */}
                        <div
                            aria-hidden="true"
                            className={`flex items-center gap-6 md:gap-8 pr-6 md:pr-8 shrink-0 select-none ${
                                hideClonedTrack ? 'hidden' : ''
                            }`}
                        >
                            {items.map((item, i) => (
                                <span
                                    key={`clone-${i}`}
                                    className="flex items-center gap-6 md:gap-8 shrink-0"
                                >
                                    <span className="text-text-secondary text-sm md:text-base font-sans font-medium tracking-wide uppercase">
                                        {item}
                                    </span>
                                    <span className="text-accent-text text-xs">{separator}</span>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <button
                type="button"
                onClick={handleTogglePause}
                aria-label={isPaused ? `Play ${label} marquee` : `Pause ${label} marquee`}
                className="shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-full border border-border-strong bg-surface-elevated hover:bg-surface-hover hover:border-accent-border text-text-secondary hover:text-text-primary text-xs font-sans font-medium uppercase tracking-wider transition-colors cursor-pointer"
            >
                {isPaused ? (
                    <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Play</span>
                    </>
                ) : (
                    <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause</span>
                    </>
                )}
            </button>
        </div>
    );
};

export default Marquee;
