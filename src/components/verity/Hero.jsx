import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Play } from 'lucide-react';
import { ActionPill } from '../ui';
import { getScrollBehavior } from '../../utils/motion';
import CaseStudySummary, { CaseStudySubtitle } from '../CaseStudySummary';

const FIGMA_SITE = 'https://yang-dull-27767610.figma.site/';

export function Hero() {
    const [protoOpen, setProtoOpen] = useState(false);
    const protoRef = useRef(null);

    return (
        <>
            {/* ── Hero Title ─────────────────────────────────────── */}
            <section className="pt-8 pb-10 md:pt-12 md:pb-14 px-6 sm:px-8 md:px-20 xl:pr-32 2xl:pr-20 relative overflow-hidden bg-canvas">
                <div className="max-w-7xl mx-auto w-full z-10">
                    {/* Eyebrow Pill */}
                    <div className="mb-4">
                        <motion.span
                            initial={{ y: 12 }}
                            animate={{ y: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="inline-block px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.18em] uppercase text-accent-text bg-accent-surface border border-accent-border"
                        >
                            SaaS Dashboard Design
                        </motion.span>
                    </div>

                    {/* Main Editorial Title */}
                    <motion.h1
                        initial={{ y: 16 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="font-serif font-medium text-text-primary text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-[0.02em] uppercase mb-3.5"
                    >
                        VERITY
                    </motion.h1>

                    <CaseStudySubtitle slug="verity" className="mb-6" />

                    {/* Action Buttons Row */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.7 }}
                        className="mb-8 flex items-center gap-3.5 flex-wrap"
                    >
                        <ActionPill
                            onClick={() => {
                                setProtoOpen(true);
                                setTimeout(() => protoRef.current?.scrollIntoView({ behavior: getScrollBehavior(), block: 'center' }), 100);
                            }}
                            variant="primary"
                            motionProps={{ whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 } }}
                            className="bg-accent-fill hover:bg-accent-fill-hover text-accent-on-fill text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-150"
                        >
                            <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                            Try Interactive Prototype
                        </ActionPill>

                        <ActionPill
                            href={FIGMA_SITE}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="secondary"
                            motionProps={{ whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 } }}
                            className="bg-surface-elevated hover:bg-surface-hover border-border-strong text-text-primary text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-150"
                        >
                            <ExternalLink className="w-3.5 h-3.5 text-text-primary" aria-hidden="true" />
                            Visit Live Website
                        </ActionPill>
                    </motion.div>

                    <CaseStudySummary slug="verity" className="mb-6" />

                    {/* Metadata Panel */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.7 }}
                        className="bg-surface border border-border-hairline rounded-xl px-6 py-6 md:px-8 md:py-7"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div>
                                <h2 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-text-primary mb-2.5">Role</h2>
                                <p className="text-[12px] leading-[1.6] tracking-[0.06em] uppercase text-text-secondary">
                                    UX Researcher &amp;<br />Lead Designer
                                </p>
                            </div>
                            <div>
                                <h2 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-text-primary mb-2.5">Timeline</h2>
                                <p className="text-[12px] leading-[1.6] tracking-[0.06em] uppercase text-text-secondary">
                                    2026
                                </p>
                            </div>
                            <div>
                                <h2 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-text-primary mb-2.5">Tools</h2>
                                <p className="text-[12px] leading-[1.6] tracking-[0.06em] uppercase text-text-secondary">
                                    Figma, React,<br />Tailwind, Framer Motion
                                </p>
                            </div>
                            <div>
                                <h2 className="text-[11px] font-semibold tracking-[0.16em] uppercase text-text-primary mb-2.5">Platform</h2>
                                <p className="text-[12px] leading-[1.6] tracking-[0.06em] uppercase text-text-secondary">
                                    SaaS Dashboard<br />Web App
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── Hero Visual: Browser frame with launch-to-reveal pattern ─── */}
            <section ref={protoRef} className="relative overflow-x-clip px-4 sm:px-8 md:px-20 pb-16 bg-canvas">
                <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 30 }}
                    whileInView={{ scale: 1, opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
                    className="max-w-[1160px] mx-auto w-full relative z-20"
                >
                    {/* Browser chrome */}
                    <div className="rounded-[20px] overflow-hidden border border-border-hairline shadow-elevation-lg">
                        {/* Top bar */}
                        <div className="flex items-center gap-2 px-3 sm:px-5 py-2.5 bg-surface-elevated border-b border-border-hairline min-w-0">
                            <div className="flex gap-1.5 shrink-0" aria-hidden="true">
                                <div className="w-3 h-3 rounded-full bg-status-danger/80" />
                                <div className="w-3 h-3 rounded-full bg-status-warning/80" />
                                <div className="w-3 h-3 rounded-full bg-status-success/80" />
                            </div>
                            <div className="flex-1 min-w-0 mx-1 sm:mx-4 bg-canvas rounded-lg px-2.5 sm:px-4 py-1.5 flex items-center gap-2 border border-border-hairline">
                                <div className="w-2 h-2 rounded-full bg-status-success shrink-0" aria-hidden="true" />
                                <span className="text-text-muted text-xs truncate min-w-0" data-allow-truncate="true">yang-dull-27767610.figma.site</span>
                            </div>
                            <ActionPill
                                href={FIGMA_SITE}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="ghost"
                                size="sm"
                                className="px-2.5 sm:px-3 text-text-muted hover:text-text-primary font-medium shrink-0"
                            >
                                <ExternalLink size={12} aria-hidden="true" />
                                Open
                            </ActionPill>
                        </div>

                        {/* Content area — gated behind a launch button */}
                        <div className="relative bg-surface min-h-[70vh] flex flex-col">
                            {!protoOpen ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="relative flex-1 flex flex-col items-center justify-center gap-6 p-6 text-center"
                                >
                                    <span className="relative text-5xl text-accent-text" aria-hidden="true">✦</span>
                                    <p className="relative text-text-secondary text-sm uppercase tracking-widest">
                                        Interactive Prototype
                                    </p>
                                    <motion.button
                                        type="button"
                                        onClick={() => setProtoOpen(true)}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="relative inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-accent-fill hover:bg-accent-fill-hover text-accent-on-fill font-semibold uppercase tracking-widest text-xs rounded-full transition-colors cursor-pointer"
                                    >
                                        <Play className="w-3 h-3 fill-current shrink-0" aria-hidden="true" />
                                        Launch Site
                                    </motion.button>
                                    <p className="relative text-text-muted text-xs uppercase tracking-widest">
                                        Loads an embedded Figma site
                                    </p>
                                </motion.div>
                            ) : (
                                <AnimatePresence>
                                    <motion.div
                                        key="iframe"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.6 }}
                                        className="relative flex-1 min-h-[70vh]"
                                    >
                                        <iframe
                                            src={FIGMA_SITE}
                                            title="VERITY — Live Figma Site"
                                            className="w-full h-[70vh] border-0"
                                            allow="fullscreen"
                                            sandbox="allow-scripts allow-same-origin allow-presentation"
                                            referrerPolicy="no-referrer"
                                        />
                                        {/* Close / dismiss button */}
                                        <ActionPill
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setProtoOpen(false);
                                            }}
                                            variant="secondary"
                                            size="sm"
                                            className="absolute top-3 right-3 z-50 bg-surface-elevated border-border-strong text-text-secondary hover:text-text-primary hover:bg-surface-hover uppercase tracking-wider"
                                        >
                                            <X size={12} aria-hidden="true" />
                                            Close
                                        </ActionPill>
                                    </motion.div>
                                </AnimatePresence>
                            )}
                        </div>
                    </div>

                    <p className="text-center text-text-muted text-xs uppercase tracking-widest mt-4">
                        {protoOpen
                            ? 'Interact directly above — or close to continue reading'
                            : 'Click Launch Site to interact with the full prototype'}
                    </p>
                </motion.div>
            </section>
        </>
    );
}
