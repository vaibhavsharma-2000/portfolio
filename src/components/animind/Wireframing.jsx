import { motion } from "framer-motion";
import { Section } from "./Section";
import { Layout, Palette } from "lucide-react";
import imgStitch from "../../assets/animind/be5cb8f5470717d0a58ea9e22499f7ed8868546e.webp";
import imgFigma from "../../assets/animind/3243a4c00fea99ea662a044198bb309715cfe842.webp";

export function Wireframing() {
    return (
        <Section className="bg-surface border-t border-border-hairline">
            <div className="mb-20 text-center">
                <h2 className="text-accent-text text-sm font-bold tracking-widest uppercase mb-4">
                    05 — Wireframing & Refinement
                </h2>
                <h3 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
                    From Blank Canvas to Design System
                </h3>
                <p className="text-text-secondary max-w-2xl mx-auto text-lg">
                    Using Google Stitch for speed and Figma for consistency.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Phase A */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-surface-elevated p-8 rounded-xl border border-border-hairline flex flex-col h-full"
                >
                    <div className="w-12 h-12 rounded-full bg-surface flex items-center justify-center text-accent-text mb-6 border border-border-hairline shrink-0">
                        <Layout className="w-6 h-6" />
                    </div>

                    <h4 className="text-xl font-bold text-text-primary mb-2">Phase A: Rapid Wireframing</h4>
                    <span className="text-xs font-mono text-text-muted uppercase tracking-widest mb-6 block">Google Stitch</span>

                    <p className="text-text-secondary mb-6 leading-relaxed">
                        To solve the "Blank Canvas" paralysis, I used Google Stitch to generate initial high-fidelity layouts based on my user flow.
                    </p>

                    <div className="space-y-4 mb-8">
                        <div>
                            <span className="text-text-primary font-bold text-sm block mb-1">The Value</span>
                            <p className="text-text-secondary text-sm font-light">
                                It provided immediate structural ideas for the "Data Dossier" page layout and predictive heatmaps for user attention.
                            </p>
                        </div>
                        <div>
                            <span className="text-text-primary font-bold text-sm block mb-1">The Limitation</span>
                            <p className="text-text-secondary text-sm font-light">
                                The AI output lacked consistency. It generated conflicting navigation patterns across different pages (e.g., a "Netflix-style" home page vs. a "dashboard" profile page).
                            </p>
                        </div>
                    </div>

                    <div className="mt-auto w-full">
                        <div className="rounded-lg overflow-hidden border border-border-hairline shadow-elevation-md relative group w-full">
                            <img src={imgStitch} alt="Google Stitch Wireframes" width={1917} height={1047} loading="lazy" decoding="async" className="w-full h-auto opacity-90 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 bg-gradient-to-t from-canvas/50 to-transparent pointer-events-none" />
                        </div>
                    </div>
                </motion.div>

                {/* Phase B */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-surface-elevated p-8 rounded-xl border border-border-hairline flex flex-col h-full"
                >
                    <div className="w-12 h-12 rounded-full bg-surface flex items-center justify-center text-accent-text mb-6 border border-border-hairline shrink-0">
                        <Palette className="w-6 h-6" />
                    </div>

                    <h4 className="text-xl font-bold text-text-primary mb-2">Phase B: Systemizing in Figma</h4>
                    <span className="text-xs font-mono text-text-muted uppercase tracking-widest mb-6 block">Figma Refinement</span>

                    <p className="text-text-secondary mb-6 leading-relaxed">
                        I imported the Stitch concepts into Figma to establish a cohesive visual language.
                    </p>

                    <div className="space-y-4 mb-8">
                        <div>
                            <span className="text-text-primary font-bold text-sm block mb-1">Refinement</span>
                            <p className="text-text-secondary text-sm font-light">
                                I standardized the navigation, typography scales (Outfit), and the "Cyberpunk Red" color palette to ensure brand consistency across all screens.
                            </p>
                        </div>
                        <div>
                            <span className="text-text-primary font-bold text-sm block mb-1">The Output</span>
                            <p className="text-text-secondary text-sm font-light">
                                A polished high-fidelity mockup that served as the "Source of Truth" for the development phase.
                            </p>
                        </div>
                    </div>

                    <div className="mt-auto">
                        <div className="rounded-lg overflow-hidden border border-border-hairline shadow-elevation-md relative group w-full">
                            <img src={imgFigma} alt="Figma Design System" width={1912} height={1128} loading="lazy" decoding="async" className="w-full h-auto opacity-90 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 bg-gradient-to-t from-canvas/50 to-transparent pointer-events-none" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}
