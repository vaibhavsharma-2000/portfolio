import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Play } from 'lucide-react';

const FIGMA_SITE = 'https://yang-dull-27767610.figma.site/';

export function Hero() {
    const [protoOpen, setProtoOpen] = useState(false);
    const protoRef = useRef(null);

    return (
        <>
            {/* ── Hero Title ─────────────────────────────────────── */}
            <section className="min-h-screen flex flex-col justify-center px-8 md:px-12 relative overflow-hidden bg-canvas">
                <div className="max-w-[1160px] mx-auto w-full z-10 py-24">
                    {/* Eyebrow Pill */}
                    <div className="mb-7">
                        <motion.span
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-block px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.18em] uppercase text-accent-text bg-accent-surface border border-accent-border"
                        >
                            SaaS Dashboard Design
                        </motion.span>
                    </div>

                    {/* Main Editorial Title */}
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
                        className="font-serif font-medium text-text-primary text-6xl sm:text-7xl md:text-[88px] leading-[0.95] tracking-[0.02em] uppercase mb-9"
                    >
                        VERITY
                    </motion.h1>

                    {/* Action Buttons Row */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.7 }}
                        className="mb-16 flex items-center gap-4 flex-wrap"
                    >
                        <motion.button
                            onClick={() => {
                                setProtoOpen(true);
                                setTimeout(() => protoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
                            }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="inline-flex items-center gap-2.5 px-6 py-3 bg-accent-fill hover:bg-accent-fill-hover text-accent-on-fill text-[11px] font-semibold uppercase tracking-[0.12em] rounded-full transition-colors duration-150 cursor-pointer"
                        >
                            <Play className="w-3 h-3 fill-current" />
                            Try Interactive Prototype
                        </motion.button>

                        <motion.a
                            href={FIGMA_SITE}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="inline-flex items-center gap-2.5 px-6 py-3 bg-surface-elevated hover:bg-surface-hover border border-border-strong text-text-primary text-[11px] font-semibold uppercase tracking-[0.12em] rounded-full transition-colors duration-150"
                        >
                            <ExternalLink className="w-3.5 h-3.5 text-text-primary" />
                            Visit Live Website
                        </motion.a>
                    </motion.div>

                    {/* Metadata Panel */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.7 }}
                        className="bg-surface border border-border-hairline rounded-xl px-7 py-7 md:px-9 md:py-8"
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
            <section ref={protoRef} className="relative overflow-hidden px-8 md:px-12 pb-16 bg-canvas">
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
                        <div className="flex items-center gap-2 px-5 py-3.5 bg-surface-elevated border-b border-border-hairline">
                            <div className="flex gap-1.5" aria-hidden="true">
                                <div className="w-3 h-3 rounded-full bg-status-danger/80" />
                                <div className="w-3 h-3 rounded-full bg-status-warning/80" />
                                <div className="w-3 h-3 rounded-full bg-status-success/80" />
                            </div>
                            <div className="flex-1 mx-4 bg-canvas rounded-lg px-4 py-1.5 flex items-center gap-2 border border-border-hairline">
                                <div className="w-2 h-2 rounded-full bg-status-success" aria-hidden="true" />
                                <span className="text-text-muted text-xs">yang-dull-27767610.figma.site</span>
                            </div>
                            <a
                                href={FIGMA_SITE}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 text-text-muted hover:text-text-primary transition-colors text-xs"
                            >
                                <ExternalLink size={12} />
                                Open
                            </a>
                        </div>

                        {/* Content area — gated behind a launch button */}
                        <div className="relative bg-surface" style={{ height: '70vh' }}>
                            {!protoOpen ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="absolute inset-0 flex flex-col items-center justify-center gap-6"
                                >
                                    <span className="relative text-5xl text-accent-text" aria-hidden="true">✦</span>
                                    <p className="relative text-text-secondary text-sm uppercase tracking-widest">
                                        Interactive Prototype
                                    </p>
                                    <motion.button
                                        onClick={() => setProtoOpen(true)}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="relative inline-flex items-center gap-2 px-7 py-3.5 bg-accent-fill hover:bg-accent-fill-hover text-accent-on-fill font-semibold uppercase tracking-widest text-xs rounded-full transition-colors cursor-pointer"
                                    >
                                        <Play className="w-3 h-3 fill-current" />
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
                                        className="absolute inset-0"
                                    >
                                        <iframe
                                            src={FIGMA_SITE}
                                            title="VERITY — Live Figma Site"
                                            className="w-full h-full border-0"
                                            allow="fullscreen"
                                        />
                                        {/* Close / dismiss button */}
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setProtoOpen(false);
                                            }}
                                            className="absolute top-3 right-3 z-50 flex items-center gap-1.5 px-3 py-1.5 bg-surface-elevated border border-border-strong rounded-full text-text-secondary hover:text-text-primary hover:bg-surface-hover text-xs font-bold uppercase tracking-wider transition-colors"
                                        >
                                            <X size={12} />
                                            Close
                                        </button>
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
