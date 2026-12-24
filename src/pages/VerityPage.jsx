import { Toaster } from 'sonner';
import SEOHead from '../components/SEOHead';
import CaseStudyLayout from '../components/CaseStudyLayout';
import { Hero } from '../components/verity/Hero';
import { ProblemSection } from '../components/verity/ProblemSection';
import { DefineSection } from '../components/verity/DefineSection';
import { AISearch } from '../components/verity/AISearch';
import { DashboardShowcase } from '../components/verity/DashboardShowcase';
import { DesignSystemSection } from '../components/verity/DesignSystemSection';
import { OutcomeSection } from '../components/verity/OutcomeSection';
import { HighFidelitySection } from '../components/verity/HighFidelitySection';
import { ReflectionSection } from '../components/verity/ReflectionSection';
import { motion } from 'framer-motion';
import '../styles/verity.css';

const VERITY_SECTIONS = [
    { id: 'overview', label: 'Overview' },
    { id: 'problem', label: 'Problem' },
    { id: 'define', label: 'Define' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'ai-search', label: 'AI Search' },
    { id: 'design-system', label: 'Design System' },
    { id: 'outcome', label: 'Outcome' },
    { id: 'reflection', label: 'Reflection' },
];

const VERITY_JSON_LD = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": "Verity — AI-Driven SaaS Dashboard UX Case Study",
    "author": {
        "@type": "Person",
        "name": "Vaibhav Sharma",
        "url": "https://www.vaibhavsharma.de"
    },
    "description": "UX case study for Verity, an AI-driven decision engine and SaaS dashboard designed for high-end fashion merchants. Featuring user research, interactive prototypes, and design system development.",
    "url": "https://www.vaibhavsharma.de/work/verity",
    "dateCreated": "2026",
    "genre": "UX Case Study",
    "keywords": "Verity, SaaS dashboard, AI, UX case study, UX research, fashion, Figma, React, design system",
    "tools": ["Figma", "React", "Tailwind CSS", "Framer Motion"],
    "inLanguage": "en"
};

export default function VerityPage() {
    return (
        <CaseStudyLayout
            projectSlug="verity"
            sections={VERITY_SECTIONS}
            className="verity-page selection:bg-accent-fill selection:text-accent-on-fill"
        >
            <SEOHead
                title="Verity — AI-Driven SaaS Dashboard UX Case Study"
                description="UX case study for Verity, an AI-driven decision engine and SaaS dashboard designed for high-end fashion merchants. Featuring user research, interactive prototypes, and design system development."
                url="/work/verity"
                keywords="Verity, SaaS dashboard, AI, UX case study, UX research, fashion, Figma, React, Vaibhav Sharma"
                jsonLd={VERITY_JSON_LD}
            />

            {/* Toaster for AI Search feedback */}
            <Toaster
                theme="dark"
                position="top-right"
                offset="68px"
                toastOptions={{
                    style: {
                        background: 'var(--color-surface-elevated)',
                        border: '1px solid var(--color-accent-border)',
                        color: 'var(--color-text-primary)',
                        borderRadius: '16px',
                    },
                }}
            />

            {/* Page Sections */}
            <article>
                <div id="overview" className="scroll-mt-20">
                    <Hero />
                </div>
                <div id="problem" className="scroll-mt-20">
                    <ProblemSection />
                </div>
                <div id="define" className="scroll-mt-20">
                    <DefineSection />
                </div>

                {/* Phase 03: Consolidated Solutions Wrapper */}
                <section id="dashboard" className="bg-canvas pt-32 pb-0 relative scroll-mt-20">
                    <div className="max-w-7xl mx-auto px-8 md:px-20 mb-12 flex flex-col items-center text-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3 mb-6 justify-center"
                        >
                            <div className="w-8 h-[1px] bg-accent-text" />
                            <span className="text-accent-text font-bold tracking-[0.3em] uppercase text-xs">Phase 03 — Develop</span>
                            <div className="w-8 h-[1px] bg-accent-text" />
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="font-serif text-4xl md:text-6xl leading-tight text-text-primary mb-6"
                        >
                            The Complete Solution.
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-text-muted text-lg max-w-2xl leading-relaxed mx-auto"
                        >
                            From the executive dashboard to the logistics layer, every screen was built for clarity, speed, and quiet luxury.
                        </motion.p>
                    </div>

                    {/* 1. Dashboard Hub (Includes Fulfillment & Ecosystem now) */}
                    <DashboardShowcase />

                    {/* 4. Intelligence */}
                    <div id="ai-search" className="scroll-mt-20">
                        <AISearch />
                    </div>

                    {/* 5. System */}
                    <div id="design-system" className="scroll-mt-20">
                        <DesignSystemSection />
                    </div>
                </section>

                {/* Outcomes & Review */}
                <div id="outcome" className="scroll-mt-20">
                    <OutcomeSection />
                    <HighFidelitySection />
                </div>
                <div id="reflection" className="scroll-mt-20">
                    <ReflectionSection />
                </div>
            </article>
        </CaseStudyLayout>
    );
}

