import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ThemeImage } from '../a11y/ThemeImage';

const designs = [
    { darkSrc: '/assets/verity/overview-dark.webp', lightSrc: '/assets/verity/overview-light.webp', darkWidth: 1920, darkHeight: 1218, lightWidth: 1920, lightHeight: 1222, title: 'Dashboard Overview' },
    { darkSrc: '/assets/verity/capital-dark.webp', lightSrc: '/assets/verity/capital-light.webp', darkWidth: 1920, darkHeight: 1315, lightWidth: 1920, lightHeight: 1320, title: 'Capital Management' },
    { darkSrc: '/assets/verity/fulfillment-dark.webp', lightSrc: '/assets/verity/fulfillment-light.webp', darkWidth: 1920, darkHeight: 1086, lightWidth: 1473, lightHeight: 836, title: 'Fulfillment Tracker' },
    { darkSrc: '/assets/verity/reach-dark.webp', lightSrc: '/assets/verity/reach-light.webp', darkWidth: 1920, darkHeight: 1470, lightWidth: 1920, lightHeight: 1475, title: 'Reach & Ad Performance' },
    { darkSrc: '/assets/verity/relation-dark.webp', lightSrc: '/assets/verity/relation-light.webp', darkWidth: 1920, darkHeight: 1249, lightWidth: 1920, lightHeight: 1254, title: 'Customer Relations' },
    { darkSrc: '/assets/verity/settings-dark.webp', lightSrc: '/assets/verity/settings-light.webp', darkWidth: 1463, darkHeight: 1025, lightWidth: 1920, lightHeight: 1350, title: 'General Settings' },
    { darkSrc: '/assets/verity/billings-dark.webp', lightSrc: '/assets/verity/billings-light.webp', darkWidth: 1920, darkHeight: 1620, lightWidth: 1920, lightHeight: 1626, title: 'Billings & Invoices' },
    { darkSrc: '/assets/verity/intelligence-dark.webp', lightSrc: '/assets/verity/intelligence-light.webp', darkWidth: 1920, darkHeight: 1738, lightWidth: 1920, lightHeight: 1744, title: 'Intelligence Reports' },
];

export function HighFidelitySection() {
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [hasLoadedLightMode, setHasLoadedLightMode] = useState(false);
    const [activeIndex, setActiveIndex] = useState(null);
    const lastTriggerRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();

    const isLightboxOpen = activeIndex !== null;
    const activeDesign = isLightboxOpen ? designs[activeIndex] : null;

    const handleOpenLightbox = (index, triggerEl) => {
        lastTriggerRef.current = triggerEl;
        setActiveIndex(index);
    };

    const handleCloseLightbox = useCallback(() => {
        setActiveIndex(null);
    }, []);

    const handlePrevious = useCallback(() => {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + designs.length) % designs.length));
    }, []);

    const handleNext = useCallback(() => {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % designs.length));
    }, []);

    useEffect(() => {
        if (!isLightboxOpen) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                handlePrevious();
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                handleNext();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isLightboxOpen, handlePrevious, handleNext]);

    const overlayTransition = prefersReducedMotion ? { duration: 0 } : { duration: 0.2 };
    const contentTransition = prefersReducedMotion
        ? { duration: 0 }
        : { duration: 0.28, ease: [0.22, 1, 0.36, 1] };

    return (
        <section className="py-32 px-4 md:px-12 bg-[#050505] relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-black to-[#050505] pointer-events-none" />

            <div className="max-w-[1400px] mx-auto relative z-10">
                <Motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20 text-center"
                >
                    <h2 className="font-serif text-4xl md:text-6xl text-white mb-6">High Fidelity Designs.</h2>
                    <p className="text-white/40 max-w-2xl mx-auto mb-10">
                        A comprehensive design system applied across 8 distinct modules, ensuring consistency in data visualization and interaction patterns.
                    </p>

                    {/* Dark/Light Mode Toggle */}
                    <div className="flex items-center justify-center">
                        <div className="relative flex items-center bg-[#1a1a1a] rounded-full p-1 border border-white/10 shadow-inner">
                            {/* Sliding pill background */}
                            <Motion.div
                                className="absolute left-1 top-1 bottom-1 w-[calc(50%-4px)] bg-[#333] rounded-full shadow-md z-0"
                                animate={{ x: isDarkMode ? 0 : '100%' }}
                                transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 30 }}
                            />

                            <button
                                type="button"
                                onClick={() => setIsDarkMode(true)}
                                className={`relative z-10 min-h-11 px-6 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 w-32 cursor-pointer ${isDarkMode ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
                            >
                                Dark Mode
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setHasLoadedLightMode(true);
                                    setIsDarkMode(false);
                                }}
                                className={`relative z-10 min-h-11 px-6 py-2.5 rounded-full text-sm font-medium transition-colors duration-300 w-32 cursor-pointer ${!isDarkMode ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
                            >
                                Light Mode
                            </button>
                        </div>
                    </div>
                </Motion.div>

                {/* Creative 2-Column Grid (Staggered) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 items-start">
                    {designs.map((design, i) => (
                        <Motion.div
                            key={design.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                            className={`relative ${i % 2 === 1 ? 'md:mt-24' : ''}`}
                        >
                            <button
                                type="button"
                                onClick={(event) => handleOpenLightbox(i, event.currentTarget)}
                                aria-label={`Expand ${design.title} (${isDarkMode ? 'Dark Mode' : 'Light Mode'})`}
                                className="group block w-full text-left rounded-[20px] overflow-hidden border border-white/10 hover:border-white/20 shadow-2xl bg-[#111] transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B61FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                            >
                                <div className="relative overflow-hidden bg-[#111] aspect-[16/10]">
                                    <div
                                        className={`absolute inset-0 w-full h-full transition-colors duration-500 ${design.title === 'Fulfillment Tracker'
                                            ? (isDarkMode ? 'bg-[#0a0a0a]' : 'bg-[#f8f9fa]')
                                            : 'bg-transparent'
                                            }`}
                                    >
                                        <ThemeImage
                                            darkSrc={design.darkSrc}
                                            lightSrc={design.lightSrc}
                                            darkAlt={`${design.title} — Dark Mode`}
                                            lightAlt={`${design.title} — Light Mode`}
                                            darkWidth={design.darkWidth}
                                            darkHeight={design.darkHeight}
                                            lightWidth={design.lightWidth}
                                            lightHeight={design.lightHeight}
                                            isDarkMode={isDarkMode}
                                            hasLoadedLightMode={hasLoadedLightMode}
                                            className={`absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-[1.02] ${design.title === 'Fulfillment Tracker' ? 'object-contain' : 'object-cover object-top'
                                                }`}
                                        />
                                    </div>
                                </div>

                                {/* Always-visible caption bar */}
                                <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#121215] border-t border-white/10">
                                    <div className="min-w-0">
                                        <p className="text-white font-serif text-lg md:text-xl leading-snug truncate">
                                            {design.title}
                                        </p>
                                        <p className="text-white/50 text-[11px] font-mono uppercase tracking-wider mt-0.5">
                                            {String(i + 1).padStart(2, '0')} · {isDarkMode ? 'Dark Mode' : 'Light Mode'}
                                        </p>
                                    </div>
                                    <span
                                        aria-hidden="true"
                                        className="inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-medium text-white/90 group-hover:bg-[#7B61FF]/20 group-hover:border-[#7B61FF]/40 group-hover:text-white transition-colors shrink-0"
                                    >
                                        <Maximize2 size={14} />
                                        <span>Expand</span>
                                    </span>
                                </div>
                            </button>
                        </Motion.div>
                    ))}
                </div>
            </div>

            {/* Accessible Full-Resolution Lightbox */}
            <Dialog.Root
                open={isLightboxOpen}
                onOpenChange={(open) => {
                    if (!open) handleCloseLightbox();
                }}
            >
                <AnimatePresence>
                    {activeDesign && (
                        <Dialog.Portal forceMount key="verity-gallery-lightbox">
                            <Dialog.Overlay asChild forceMount>
                                <Motion.div
                                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                                    transition={overlayTransition}
                                    className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-md data-[state=closed]:pointer-events-none"
                                />
                            </Dialog.Overlay>
                            <Dialog.Content
                                asChild
                                forceMount
                                aria-modal="true"
                                onCloseAutoFocus={(event) => {
                                    event.preventDefault();
                                    lastTriggerRef.current?.focus();
                                }}
                            >
                                <Motion.div
                                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                                    transition={contentTransition}
                                    onClick={(event) => {
                                        if (event.target === event.currentTarget) {
                                            handleCloseLightbox();
                                        }
                                    }}
                                    className="fixed inset-0 z-[101] flex flex-col items-center justify-center p-4 sm:p-6 md:p-10 focus:outline-none data-[state=closed]:pointer-events-none"
                                >
                                    <div className="w-full max-w-6xl max-h-[92vh] flex flex-col rounded-2xl bg-[#111114]/95 border border-white/12 shadow-2xl overflow-hidden">
                                        {/* Lightbox Header */}
                                        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 bg-[#16161a] shrink-0">
                                            <div className="min-w-0">
                                                <Dialog.Title className="font-serif text-lg sm:text-xl text-white truncate">
                                                    {activeDesign.title}
                                                </Dialog.Title>
                                                <Dialog.Description className="text-xs font-mono text-white/55 mt-0.5">
                                                    Screen {activeIndex + 1} of {designs.length} · {isDarkMode ? 'Dark Mode' : 'Light Mode'} · Use Left and Right arrow keys to navigate or Escape to close.
                                                </Dialog.Description>
                                            </div>
                                            <Dialog.Close asChild>
                                                <button
                                                    type="button"
                                                    aria-label="Close lightbox"
                                                    className="min-h-11 min-w-11 px-3 rounded-xl bg-white/[0.06] border border-white/10 text-white/90 hover:bg-white/15 hover:text-white transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B61FF]"
                                                >
                                                    <X size={18} aria-hidden="true" />
                                                    <span className="hidden sm:inline text-xs font-medium">Close</span>
                                                </button>
                                            </Dialog.Close>
                                        </div>

                                        {/* Full Uncropped Image Viewport */}
                                        <div className={`flex-1 min-h-0 flex items-center justify-center p-3 sm:p-6 overflow-hidden ${isDarkMode ? 'bg-[#08080a]' : 'bg-[#f4f5f7]'}`}>
                                            <img
                                                src={isDarkMode ? activeDesign.darkSrc : activeDesign.lightSrc}
                                                alt={`${activeDesign.title} — ${isDarkMode ? 'Dark Mode' : 'Light Mode'}`}
                                                width={isDarkMode ? activeDesign.darkWidth : activeDesign.lightWidth}
                                                height={isDarkMode ? activeDesign.darkHeight : activeDesign.lightHeight}
                                                decoding="async"
                                                className="max-w-full max-h-[68vh] sm:max-h-[72vh] w-auto h-auto object-contain rounded-lg shadow-xl"
                                            />
                                        </div>

                                        {/* Lightbox Navigation Footer */}
                                        <div className="flex items-center justify-between gap-3 px-5 py-3 border-t border-white/10 bg-[#16161a] shrink-0">
                                            <button
                                                type="button"
                                                onClick={handlePrevious}
                                                aria-label="Previous screen"
                                                className="min-h-11 min-w-11 px-4 rounded-xl bg-white/[0.06] border border-white/10 text-white/90 hover:bg-[#7B61FF]/20 hover:border-[#7B61FF]/40 hover:text-white transition-colors inline-flex items-center justify-center gap-2 text-xs font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B61FF]"
                                            >
                                                <ChevronLeft size={16} aria-hidden="true" />
                                                <span>Previous</span>
                                            </button>

                                            <span className="text-xs font-mono text-white/60">
                                                {String(activeIndex + 1).padStart(2, '0')} / {String(designs.length).padStart(2, '0')}
                                            </span>

                                            <button
                                                type="button"
                                                onClick={handleNext}
                                                aria-label="Next screen"
                                                className="min-h-11 min-w-11 px-4 rounded-xl bg-white/[0.06] border border-white/10 text-white/90 hover:bg-[#7B61FF]/20 hover:border-[#7B61FF]/40 hover:text-white transition-colors inline-flex items-center justify-center gap-2 text-xs font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B61FF]"
                                            >
                                                <span>Next</span>
                                                <ChevronRight size={16} aria-hidden="true" />
                                            </button>
                                        </div>
                                    </div>
                                </Motion.div>
                            </Dialog.Content>
                        </Dialog.Portal>
                    )}
                </AnimatePresence>
            </Dialog.Root>
        </section>
    );
}
