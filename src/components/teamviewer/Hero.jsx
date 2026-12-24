import { motion } from 'framer-motion';
import CaseStudySummary, { CaseStudySubtitle } from '../CaseStudySummary';

const toolkitData = [
    {
        category: 'Frameworks & Tests',
        icon: '📐',
        items: ['UEQ+', 'SUS', 'Mixed-Format Surveys', 'JTBD', 'ODI', "Nielsen's Heuristics"],
    },
    {
        category: 'Research Ops',
        icon: '🤖',
        items: ['AI Prompt Engineering', 'Data Pipeline Automation', 'Centralized Knowledge Management'],
    },
    {
        category: 'Execution',
        icon: '⚙️',
        items: ['Usability Testing', 'Prototyping Evaluation', 'Problem-Solution Matrices'],
    },
];

const meta = [
    { label: 'Role',      value: 'UX Research\nIntern' },
    { label: 'Timeline',  value: 'Sept 2025 –\nFeb 2026' },
    { label: 'Company',   value: 'TeamViewer\nGmbH' },
    { label: 'Duration',  value: '6 Months\nFull-Time' },
];

export function Hero() {
    const containerVariants = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
    };
    const itemVariants = {
        hidden:  { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
    };

    return (
        <section className="px-6 sm:px-8 md:px-20 xl:pr-32 2xl:pr-20 relative overflow-hidden bg-canvas">
            <div className="max-w-7xl mx-auto w-full z-10 pt-8 pb-12 md:pt-12 md:pb-16">

                {/* Eyebrow */}
                <motion.p
                    initial={{ x: -12 }}
                    animate={{ x: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="text-accent-text font-bold tracking-[0.28em] uppercase text-[11px] md:text-xs mb-4 flex items-center gap-3"
                >
                    <span className="inline-block w-8 h-[1px] bg-accent-text" aria-hidden="true" />
                    UX Research Internship · TeamViewer GmbH
                </motion.p>

                {/* Title */}
                <motion.h1
                    initial={{ y: 16 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight mb-3.5 text-text-primary"
                >
                    Team<span className="text-accent-text">Viewer</span>
                </motion.h1>

                <CaseStudySubtitle slug="teamviewer" className="mb-7" />

                <CaseStudySummary slug="teamviewer" className="mb-6" />

                {/* Metadata row */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-surface border border-border-hairline rounded-xl p-6 md:p-7 mb-12"
                >
                    {meta.map(({ label, value }) => (
                        <motion.div key={label} variants={itemVariants}>
                            <p className="text-accent-text text-xs font-bold tracking-[0.2em] uppercase mb-2">{label}</p>
                            {value.split('\n').map((line, i) => (
                                <p key={i} className="text-text-secondary text-sm tracking-wide">{line}</p>
                            ))}
                        </motion.div>
                    ))}
                </motion.div>

                {/* ── UX Toolkit ── */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className="flex items-center gap-4 mb-8">
                        <span className="text-text-muted text-xs font-bold tracking-[0.3em] uppercase">UX Toolkit</span>
                        <div className="flex-1 h-[1px] bg-border-hairline" />
                    </div>

                    <div className="space-y-6">
                        {toolkitData.map((group, gi) => (
                            <motion.div
                                key={gi}
                                initial={{ opacity: 0, x: -16 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.65 + gi * 0.12, duration: 0.5 }}
                                className="flex flex-col sm:flex-row sm:items-start gap-3"
                            >
                                {/* Category label */}
                                <div className="flex items-center gap-2 sm:min-w-[210px] md:min-w-[240px]">
                                    <span className="text-xl md:text-2xl" aria-hidden="true">{group.icon}</span>
                                    <span className="text-accent-text text-base md:text-lg font-bold tracking-wide">
                                        {group.category}
                                    </span>
                                </div>

                                {/* Pills */}
                                <div className="flex flex-wrap gap-2.5">
                                    {group.items.map((item, ii) => (
                                        <motion.span
                                            key={ii}
                                            initial={{ opacity: 0, scale: 0.85 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.7 + gi * 0.1 + ii * 0.04 }}
                                            className="toolkit-pill px-5 py-2.5 text-sm md:text-base font-medium text-text-secondary border border-border-hairline rounded-full bg-surface-elevated cursor-default"
                                        >
                                            {item}
                                        </motion.span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
