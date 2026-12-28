import { motion } from "framer-motion";
import { Section } from "./Section";
import { Globe, Eye, Instagram, HelpCircle } from "lucide-react";

export function ProblemSpace() {
    return (
        <Section className="relative bg-surface border-t border-border-hairline">
            <div className="@container">
                <div className="grid grid-cols-1 @4xl:grid-cols-12 gap-8 @4xl:gap-16">
                    {/* Header */}
                    <div className="@4xl:col-span-5 min-w-0">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="@4xl:sticky @4xl:top-32 min-w-0"
                        >
                            <h2 className="text-accent-text text-sm font-bold tracking-widest uppercase mb-4 break-words">
                                01 — The Problem Space
                            </h2>
                            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary leading-tight mb-8 break-words [overflow-wrap:anywhere]">
                                Escaping the Algorithmic Walled Garden
                            </h3>
                            <p className="text-text-secondary text-lg font-light leading-relaxed break-words">
                                Why current discovery tools are biased and fragmented?
                            </p>
                        </motion.div>
                    </div>

                    {/* Content Cards */}
                    <div className="@4xl:col-span-7 min-w-0 space-y-8">
                        <ProblemCard
                            icon={<Globe className="w-6 h-6 text-accent-text" />}
                            title="The Platform Bias"
                            description="Streaming algorithms are designed to keep you inside their app. Netflix won't recommend a Crunchyroll exclusive, creating a 'Walled Garden.' Users need an unbiased, platform-agnostic guide that recommends the best content regardless of who owns the license."
                        />

                        <ProblemCard
                            icon={<Eye className="w-6 h-6 text-accent-text" />}
                            title="Text Tags vs. Visual Vibes"
                            description="Rigid tags like 'Sci-Fi' fail to capture aesthetic atmosphere. A user looking for the gritty, hand-drawn look of Cowboy Bebop gets recommended the glossy 3D Trigun Stampede just because they share a tag. Text search lacks visual nuance."
                        />

                        <ProblemCard
                            icon={<Instagram className="w-6 h-6 text-accent-text" />}
                            title="The 'Instagram Reel' Gap"
                            description="Social media feeds users striking anime clips without context. Users find an art style they love but lack the vocabulary to search for it, leading to a discovery dead end."
                        />

                        <ProblemCard
                            icon={<HelpCircle className="w-6 h-6 text-text-primary" />}
                            title="The Challenge (HMW)"
                            highlight
                            description="How might we create a centralized, unbiased discovery platform that breaks down streaming silos, while allowing users to discover content based on aesthetic preference rather than just text?"
                        />
                    </div>
                </div>
            </div>
        </Section>
    );
}

function ProblemCard({ icon, title, description, highlight = false }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`p-6 sm:p-8 rounded-xl border min-w-0 ${highlight
                ? "bg-surface-elevated border-accent-border shadow-elevation-md"
                : "bg-canvas border-border-hairline"
                }`}
        >
            <div className="flex flex-col sm:flex-row items-start gap-4 min-w-0">
                <div className={`p-3 rounded-lg shrink-0 ${highlight ? "bg-accent-surface" : "bg-surface-elevated"}`}>
                    {icon}
                </div>
                <div className="min-w-0 flex-1">
                    <h4 className="text-xl font-bold text-text-primary mb-2 break-words">{title}</h4>
                    <p className="text-text-secondary font-light leading-relaxed break-words">{description}</p>
                </div>
            </div>
        </motion.div>
    );
}
