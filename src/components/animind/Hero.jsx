import { motion as Motion, useReducedMotion } from "framer-motion";
import { Github, ArrowLeft } from "lucide-react";
import { ActionPill } from "../ui";
import CaseStudySummary, { CaseStudySubtitle } from "../CaseStudySummary";
import imgHeroDevices from "../../assets/animind/17fbb2d3c41305a9a293ceaaec5c03a1b3a7af5f.webp";

export function Hero() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <>
            {/* Hero Section - EXACTLY matching BrewQuest structure */}
            <section className="pt-8 pb-10 md:pt-12 md:pb-14 px-6 sm:px-8 md:px-20 xl:pr-32 2xl:pr-20 relative overflow-hidden">
                <div className="max-w-7xl mx-auto w-full z-10">
                    <Motion.h1
                        initial={{ y: 16 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.95] mb-3.5"
                    >
                        AniMind
                    </Motion.h1>

                    <CaseStudySubtitle slug="animind" className="mb-6" />

                    <Motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="mb-8 flex flex-wrap gap-3.5"
                    >
                        <ActionPill
                            href="https://animind-v2.vercel.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="outline"
                            className="text-[#e63946] border-[#e63946]/30 hover:bg-[#e63946]/10 uppercase tracking-widest"
                        >
                            View Live Project <ArrowLeft className="w-3 h-3 rotate-[135deg]" aria-hidden="true" />
                        </ActionPill>
                        <ActionPill
                            href="https://github.com/vaibhavsharma-2000/animind"
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="secondary"
                            className="bg-transparent text-white/60 border-white/20 hover:bg-white/10 uppercase tracking-widest"
                        >
                            View GitHub <Github className="w-3 h-3" aria-hidden="true" />
                        </ActionPill>
                    </Motion.div>

                    <CaseStudySummary slug="animind" className="mb-6" />

                    <Motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-xs sm:text-sm tracking-widest uppercase text-white/60 border-t border-white/10 pt-6"
                    >
                        <div>
                            <h3 className="text-white mb-2">Role</h3>
                            <p>Product Designer &<br />UX Researcher</p>
                        </div>
                        <div>
                            <h3 className="text-white mb-2">Timeline</h3>
                            <p>1 Week</p>
                        </div>
                        <div>
                            <h3 className="text-white mb-2">Tools</h3>
                            <p>Figma, React,<br />Gemini, Stitch</p>
                        </div>
                        <div>
                            <h3 className="text-white mb-2">Platform</h3>
                            <p>Web App<br />Responsive</p>
                        </div>
                    </Motion.div>
                </div>
            </section>

            {/* Hero Mockup - SEPARATE section like BrewQuest */}
            <section className="h-[80vh] flex items-center justify-center relative overflow-hidden">
                <Motion.div
                    initial={prefersReducedMotion ? false : { scale: 0.96, y: 12 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={
                        prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="w-full h-full flex items-center justify-center relative z-20 px-8"
                >
                    <img
                        src={imgHeroDevices}
                        alt="AniMind Devices Mockup"
                        width={1859}
                        height={1263}
                        decoding="sync"
                        fetchPriority="high"
                        className="max-w-5xl w-full h-auto object-contain drop-shadow-2xl"
                    />
                </Motion.div>

                {/* Background glow */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#e63946]/5 rounded-full blur-[120px]" />
                </div>
            </section>
        </>
    );
}

/* =============================================================================
   ORIGINAL CENTERED VERSION (for easy revert - copy this back)
   =============================================================================

import { motion } from "framer-motion";
import { Section } from "./Section";
import { Github, ExternalLink } from "lucide-react";
import imgHeroDevices from "../../assets/animind/17fbb2d3c41305a9a293ceaaec5c03a1b3a7af5f.png";

export function Hero() {
    return (
        <Section className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden pt-32 pb-20">
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#e63946]/5 rounded-full blur-[120px]" />
            </div>

            <div className="relative z-10 w-full flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center mb-16 space-y-6 flex flex-col items-center"
                >
                    <h1 className="text-6xl md:text-9xl font-serif tracking-tight leading-none text-white select-none">
                        AniMind
                    </h1>

                    <div className="flex flex-col md:flex-row gap-6 items-center mt-8">
                        <a
                            href="https://animind-v2.vercel.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-6 py-3 bg-[#e63946] hover:bg-[#ff4d6d] text-white font-bold uppercase tracking-widest text-sm rounded-full transition-colors"
                        >
                            View Live Project <ExternalLink className="w-4 h-4" />
                        </a>
                        <a
                            href="https://github.com/vaibhavsharma-2000/animind"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-widest text-sm rounded-full transition-colors border border-white/10"
                        >
                            View GitHub <Github className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24 w-full max-w-5xl border-y border-white/10 py-8"
                >
                    <div className="text-center md:text-left">
                        <h3 className="text-[#b0b0b0] text-sm uppercase tracking-widest mb-1">Role</h3>
                        <p className="text-white font-medium">Product Designer</p>
                        <p className="text-[#b0b0b0] text-sm">Research, UI, Prototyping</p>
                    </div>
                    <div className="text-center md:text-left">
                        <h3 className="text-[#b0b0b0] text-sm uppercase tracking-widest mb-1">Timeline</h3>
                        <p className="text-white font-medium">1 Week</p>
                        <p className="text-[#b0b0b0] text-sm">Design Sprint</p>
                    </div>
                    <div className="text-center md:text-left">
                        <h3 className="text-[#b0b0b0] text-sm uppercase tracking-widest mb-1">Tools</h3>
                        <p className="text-white font-medium">Figma, React</p>
                        <p className="text-[#b0b0b0] text-sm">Gemini, Google Stitch</p>
                    </div>
                    <div className="text-center md:text-left">
                        <h3 className="text-[#b0b0b0] text-sm uppercase tracking-widest mb-1">Platform</h3>
                        <p className="text-white font-medium">Web App</p>
                        <p className="text-[#b0b0b0] text-sm">Responsive</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full max-w-5xl mx-auto px-4"
                >
                    <img
                        src={imgHeroDevices}
                        alt="AniMind Devices Mockup"
                        className="w-full h-auto object-contain drop-shadow-2xl"
                    />
                </motion.div>
            </div>
        </Section>
    );
}

============================================================================= */
