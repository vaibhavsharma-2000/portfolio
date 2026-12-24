import { motion } from "framer-motion";
import { Github, ArrowLeft } from "lucide-react";
import { ActionPill } from "../ui";
import CaseStudySummary, { CaseStudySubtitle } from "../CaseStudySummary";
import imgHeroDevices from "../../assets/animind/17fbb2d3c41305a9a293ceaaec5c03a1b3a7af5f.webp";

export function Hero() {
    return (
        <>
            {/* Hero Section */}
            <section className="pt-8 pb-10 md:pt-12 md:pb-14 px-6 sm:px-8 md:px-20 xl:pr-32 2xl:pr-20 relative overflow-hidden bg-canvas">
                <div className="max-w-7xl mx-auto w-full z-10">
                    <motion.h1
                        initial={{ y: 16 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.95] mb-3.5 text-text-primary"
                    >
                        AniMind
                    </motion.h1>

                    <CaseStudySubtitle slug="animind" className="mb-6" />

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="mb-8 flex flex-wrap gap-3.5"
                    >
                        <ActionPill
                            href="https://animind-v2.vercel.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="primary"
                            className="text-accent-on-fill bg-accent-fill hover:bg-accent-fill-hover uppercase tracking-widest"
                        >
                            View Live Project <ArrowLeft className="w-3 h-3 rotate-[135deg]" aria-hidden="true" />
                        </ActionPill>
                        <ActionPill
                            href="https://github.com/vaibhavsharma-2000/animind"
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="secondary"
                            className="text-text-primary bg-surface-elevated border-border-strong hover:bg-surface-hover uppercase tracking-widest"
                        >
                            View GitHub <Github className="w-3 h-3" aria-hidden="true" />
                        </ActionPill>
                    </motion.div>

                    <CaseStudySummary slug="animind" className="mb-6" />

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-xs sm:text-sm tracking-widest uppercase text-text-secondary bg-surface border border-border-hairline rounded-xl p-6 md:p-7"
                    >
                        <div>
                            <h3 className="text-text-primary font-semibold mb-2">Role</h3>
                            <p>Product Designer &amp;<br />UX Researcher</p>
                        </div>
                        <div>
                            <h3 className="text-text-primary font-semibold mb-2">Timeline</h3>
                            <p>1 Week</p>
                        </div>
                        <div>
                            <h3 className="text-text-primary font-semibold mb-2">Tools</h3>
                            <p>Figma, React,<br />Gemini, Stitch</p>
                        </div>
                        <div>
                            <h3 className="text-text-primary font-semibold mb-2">Platform</h3>
                            <p>Web App<br />Responsive</p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Hero Mockup */}
            <section className="h-[80vh] flex items-center justify-center relative overflow-hidden bg-canvas">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="w-full h-full flex items-center justify-center relative z-20 px-8"
                >
                    <img
                        src={imgHeroDevices}
                        alt="AniMind Devices Mockup"
                        width={1859}
                        height={1263}
                        decoding="async"
                        fetchPriority="high"
                        className="max-w-5xl w-full h-auto object-contain drop-shadow-2xl"
                    />
                </motion.div>
            </section>
        </>
    );
}
