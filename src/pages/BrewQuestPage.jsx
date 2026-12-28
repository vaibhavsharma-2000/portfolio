import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import CaseStudyLayout from '../components/CaseStudyLayout';
import CaseStudySummary, { CaseStudySubtitle } from '../components/CaseStudySummary';
import UserFlow from '../components/UserFlow';
import { ActionPill, OverflowSafeSection } from '../components/ui';
import sketch1 from '../assets/Sketch-BrewQuest 1.webp';
import sketch2 from '../assets/Sketch-BrewQuest 2.webp';
import hifiMockups from '../assets/BrewQuest HiFi mockups.webp';
import personaImg from '../assets/Persona-BrewQuest.webp';
import '../styles/brewquest.css';

const BREWQUEST_SECTIONS = [
    { id: 'overview', label: 'Overview' },
    { id: 'problem', label: 'Problem' },
    { id: 'research', label: 'Research' },
    { id: 'define', label: 'Define' },
    { id: 'color-scheme', label: 'Color Scheme' },
    { id: 'development', label: 'User Flow' },
    { id: 'sketching', label: 'Sketching' },
    { id: 'mockups', label: 'Mockups' },
];

const BREWQUEST_JSON_LD = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": "BrewQuest — UX Research & Design Case Study",
    "author": {
        "@type": "Person",
        "name": "Vaibhav Sharma",
        "url": "https://www.vaibhavsharma.de"
    },
    "description": "UX Research and Design case study for BrewQuest, a community app addressing Germany's fragmented homebrewing ecosystem. Featuring user interviews, personas, user flows, and high-fidelity Figma prototypes.",
    "url": "https://www.vaibhavsharma.de/work/brewquest",
    "dateCreated": "2024",
    "genre": "UX Case Study",
    "keywords": "BrewQuest, homebrewing app, UX case study, UX research, user interviews, personas, Figma, product design, Germany",
    "tools": ["Figma", "Google Forms", "Google Meet", "Notion"],
    "inLanguage": "en"
};

const BrewQuestPage = () => {
    const [isPrototypeLoaded, setIsPrototypeLoaded] = useState(false);

    return (
        <CaseStudyLayout
            projectSlug="brewquest"
            sections={BREWQUEST_SECTIONS}
            className="selection:bg-accent-fill selection:text-accent-on-fill"
        >
            <SEOHead
                title="BrewQuest — UX Research & Design Case Study"
                description="A comprehensive UX Research & Design case study for BrewQuest, an app addressing Germany's fragmented homebrewing community. User interviews, personas, flows, and Figma prototypes."
                keywords="BrewQuest, homebrewing app, UX case study, UX research, user interviews, personas, Figma, product design, Germany, Vaibhav Sharma"
                url="/work/brewquest"
                ogType="article"
                jsonLd={BREWQUEST_JSON_LD}
            />
            {/* Hero Section */}
            <section id="overview" className="pt-8 pb-10 md:pt-12 md:pb-14 px-6 sm:px-8 md:px-20 xl:pr-32 2xl:pr-20 relative scroll-mt-20">
                <div className="max-w-7xl mx-auto w-full z-10">
                    <motion.h1
                        initial={{ y: 16 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="font-serif text-[clamp(2.5rem,4vw+1.5rem,5.5rem)] leading-[0.98] break-words mb-3.5"
                    >
                        BrewQuest
                    </motion.h1>

                    <CaseStudySubtitle slug="brewquest" className="mb-6" />

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="mb-8"
                    >
                        <ActionPill
                            href="https://www.behance.net/gallery/224541349/BrewQuest-UX-Design-Project"
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="outline"
                            className="text-accent-text border-accent-border bg-accent-surface hover:bg-surface-hover uppercase tracking-widest"
                        >
                            View on Behance <ArrowLeft className="w-3 h-3 rotate-135" aria-hidden="true" />
                        </ActionPill>
                    </motion.div>

                    <CaseStudySummary slug="brewquest" className="mb-6" />

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-xs sm:text-sm tracking-widest uppercase text-text-secondary bg-surface border border-border-hairline rounded-xl p-6 md:p-7"
                    >
                        <div>
                            <h3 className="text-text-primary font-semibold mb-2">Role</h3>
                            <p>UX Research &<br />Lead Designer</p>
                        </div>
                        <div>
                            <h3 className="text-text-primary font-semibold mb-2">Timeline</h3>
                            <p>2024</p>
                        </div>
                        <div>
                            <h3 className="text-text-primary font-semibold mb-2">Tools</h3>
                            <p>Figma, Google Meet,<br />Google Forms, Notion</p>
                        </div>
                        <div>
                            <h3 className="text-text-primary font-semibold mb-2">Team</h3>
                            <p>Team BrewQuest <br></br>- University Project</p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Hero Mockup Parallax */}
            <section className="h-[80vh] flex items-center justify-center relative overflow-hidden">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="w-full h-full flex items-center justify-center relative z-20"
                >
                    {/* iPhone Frame */}
                    <div className="relative w-[320px] h-[650px] border-[14px] border-surface-elevated rounded-[3rem] bg-canvas shadow-elevation-lg overflow-hidden ring-1 ring-border-hairline">
                        {/* Dynamic Notch/Island */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100px] h-[26px] bg-surface-elevated rounded-b-[1rem] z-30 flex items-center justify-center">
                            <div className="w-16 h-1.5 bg-surface-hover rounded-full" />
                        </div>

                        {/* Figma Embed Container */}
                        <div className="w-full h-full bg-canvas flex flex-col items-center justify-center">
                            {!isPrototypeLoaded ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex flex-col items-center p-8 text-center"
                                >
                                    <span className="text-text-muted text-4xl mb-6" aria-hidden="true">🍺</span>
                                    <p className="text-text-secondary text-sm mb-6 uppercase tracking-widest">Interactive Prototype</p>
                                    <ActionPill
                                        onClick={() => setIsPrototypeLoaded(true)}
                                        variant="primary"
                                        motionProps={{ whileHover: { scale: 1.03 }, whileTap: { scale: 0.97 } }}
                                        className="bg-accent-fill hover:bg-accent-fill-hover text-accent-on-fill uppercase tracking-widest shadow-elevation-sm transition-colors"
                                    >
                                        Load Prototype
                                    </ActionPill>
                                </motion.div>
                            ) : (
                                <iframe
                                    className="w-full h-full animate-in fade-in duration-1000"
                                    title="BrewQuest Prototype"
                                    src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FWazGPjEhPbaiOhz3u1GPpu%2FARPA%3Fnode-id%3D487-748%26p%3Df%26viewport%3D401%252C421%252C0.13%26t%3DQu18AfE1HaBlRfza-0%26scaling%3Dscale-down%26content-scaling%3Dfixed%26starting-point-node-id%3D487%253A750%26show-proto-sidebar%3D1"
                                    allowFullScreen
                                    sandbox="allow-scripts allow-same-origin allow-presentation"
                                    referrerPolicy="no-referrer"
                                    style={{ border: 'none' }}
                                />
                            )}
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* THE PROBLEM section */}
            <section id="problem" className="py-32 px-8 md:px-20 bg-canvas relative scroll-mt-20">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-accent-text font-bold tracking-widest uppercase mb-4 block"
                        >
                            The Problem
                        </motion.span>
                        <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
                            Germany’s beer culture: 8.4 billion liters consumed annually, yet homebrewing remains fragmented.
                        </h2>
                        <p className="text-lg text-text-secondary leading-relaxed">
                            Despite a rich history, hobby brewers face a disconnected ecosystem. Information is scattered across outdated forums, and local communities lack a centralized platform for discovery and exchange.
                        </p>
                    </div>

                    {/* Counter Animation */}
                    <div className="flex items-center justify-center">
                        <div className="relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, type: "spring" }}
                                viewport={{ once: true }}
                                aria-hidden="true"
                                className="text-[12rem] font-bold text-text-primary/5 leading-none"
                            >
                                8.4
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="absolute inset-0 flex items-center justify-center text-6xl md:text-8xl font-serif text-accent-text"
                            >
                                8.4B
                            </motion.div>
                            <p className="text-center text-text-muted mt-4 tracking-widest uppercase">Liters / Year</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* THE RESEARCH section */}
            <section id="research" className="py-32 px-8 md:px-20 bg-surface relative overflow-hidden border-y border-border-hairline scroll-mt-20">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-20">
                        <motion.span className="text-accent-text font-bold tracking-widest uppercase mb-4 block">The Research</motion.span>
                        <h2 className="text-4xl md:text-5xl font-serif mb-8">Discover Phase</h2>
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="p-8 bg-surface-elevated rounded-2xl border border-border-hairline flex-1">
                                <h3 className="text-2xl font-bold mb-2">User Surveys</h3>
                                <p className="text-text-secondary">Gathering insights from Brewers to validate whether the features we envisioned are aligned with the target audience's needs.</p>
                            </div>
                            <div className="p-8 bg-surface-elevated rounded-2xl border border-border-hairline flex-1">
                                <h3 className="text-2xl font-bold mb-2">25+ Interviews</h3>
                                <p className="text-text-secondary">In-depth conversations with novice and expert brewers.</p>
                            </div>
                        </div>
                    </div>

                    {/* Research Results */}
                    <div className="mt-20">
                        <h3 className="text-3xl md:text-4xl font-serif mb-8 text-text-primary">User Research Results</h3>
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="p-8 bg-surface-elevated rounded-2xl border border-border-hairline flex-1">
                                <h3 className="text-2xl font-bold mb-4">Key Insights</h3>
                                <p className="text-text-secondary leading-relaxed">
                                    Interviews revealed strong interest in a personalized beer discovery tool, event notifications, and a beginner-friendly brewing community with recipe sharing and mentorship.
                                </p>
                            </div>
                            <div className="p-8 bg-surface-elevated rounded-2xl border border-border-hairline flex-1">
                                <h3 className="text-2xl font-bold mb-4">Feature Validation</h3>
                                <p className="text-text-secondary leading-relaxed">
                                    Survey results confirmed enthusiasm for discovery, events, and community features, while food pairing suggestions received low interest and were excluded from the final design.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="define" className="py-32 px-8 md:px-20 bg-canvas scroll-mt-20">
                <div className="max-w-5xl mx-auto">
                    <div className="mb-16">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-accent-text font-bold tracking-widest uppercase mb-4 block"
                        >
                            The Definition
                        </motion.span>
                        <h2 className="text-4xl md:text-5xl font-serif">Define Phase</h2>
                    </div>

                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        className="bg-surface rounded-[2.5rem] p-8 md:p-12 border border-border-hairline flex flex-col md:flex-row gap-12 relative overflow-hidden"
                    >
                        {/* Visual */}
                        <div className="w-full md:w-1/3 aspect-[3/4] bg-surface-elevated rounded-2xl relative overflow-hidden group">
                            <img
                                src={personaImg}
                                alt="Lukas Weber - User Persona"
                                width={1073}
                                height={1600}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-95% object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-accent-surface to-transparent opacity-60" />
                        </div>

                        {/* Details */}
                        <div className="flex-1 flex flex-col justify-center">
                            <span className="text-accent-text font-bold tracking-widest uppercase mb-6">User Persona</span>
                            <h2 className="text-4xl font-serif mb-2">Lukas Weber</h2>
                            <p className="text-text-muted text-sm uppercase tracking-widest mb-8">Age 34 • Software Engineer • Munich</p>

                            <div className="space-y-8">
                                <div>
                                    <h4 className="text-lg font-bold mb-2 text-text-primary">Goals</h4>
                                    <p className="text-text-secondary">Wants to find local brewing events effortlessly and connect with peers without scouring multiple forums.</p>
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold mb-2 text-text-primary">Frustrations</h4>
                                    <p className="text-text-secondary">"Information is too fragmented. I spend more time searching for events than actually brewing or attending them."</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* COLOR SCHEME section */}
            <section id="color-scheme" className="py-32 px-8 md:px-20 bg-surface relative overflow-hidden border-y border-border-hairline scroll-mt-20">
                <div className="max-w-5xl mx-auto">
                    <h3 className="text-3xl md:text-4xl font-serif mb-12">Color Scheme</h3>

                    <div className="flex flex-col md:flex-row gap-16">
                        <div className="md:w-1/3">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="p-8 bg-surface-elevated rounded-2xl border border-border-hairline"
                            >
                                <p className="text-text-secondary leading-relaxed text-sm">
                                    I chose colors that echo the warmth of beer culture—inviting and familiar. This palette ensures a clean, modern aesthetic while maintaining high accessibility and intuitive navigation.
                                </p>
                            </motion.div>
                        </div>

                        <div className="flex-1 space-y-10">
                            {/* Yellow */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-start gap-8 border-b border-border-hairline pb-10"
                            >
                                <div className="flex gap-3 shrink-0">
                                    <div className="w-14 h-14 rounded-xl bg-accent-fill border border-border-hairline" title="Primary Amber" />
                                    <div className="w-14 h-14 rounded-xl bg-accent-text border border-border-hairline" title="Soft Gold" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-2 text-text-primary">Yellow</h4>
                                    <p className="text-text-secondary text-sm leading-relaxed">Represents energy and warmth, mirroring the passion of brewing and making key UI elements stand out.</p>
                                </div>
                            </motion.div>

                            {/* White */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="flex items-start gap-8 border-b border-border-hairline pb-10"
                            >
                                <div className="flex gap-3 shrink-0">
                                    <div className="w-14 h-14 rounded-xl bg-text-primary border border-border-hairline" title="Primary White" />
                                    <div className="w-14 h-14 rounded-xl bg-text-secondary border border-border-hairline" title="Soft Neutral" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-2 text-text-primary">White</h4>
                                    <p className="text-text-secondary text-sm leading-relaxed">Provides clarity and simplicity, ensuring a clean, modern, and highly user-friendly interface.</p>
                                </div>
                            </motion.div>

                            {/* Black */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="flex items-start gap-8"
                            >
                                <div className="flex gap-3 shrink-0">
                                    <div className="w-14 h-14 rounded-xl bg-canvas border border-border-strong" title="Canvas Black" />
                                    <div className="w-14 h-14 rounded-xl bg-surface-hover border border-border-strong" title="Elevated Charcoal" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-2 text-text-primary">Black & Gray</h4>
                                    <p className="text-text-secondary text-sm leading-relaxed">Adds depth and tradition, reinforcing brewing heritage while maintaining strong contrast for superior readability.</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* DEVELOPMENT PHASE section */}
            <section id="development" className="py-32 px-8 md:px-20 bg-canvas scroll-mt-20">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-16">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-accent-text font-bold tracking-widest uppercase mb-4 block"
                        >
                            The Implementation
                        </motion.span>
                        <h2 className="text-4xl md:text-5xl font-serif">Development Phase</h2>
                    </div>

                    <div className="mb-12">
                        <h3 className="text-3xl md:text-4xl font-serif mb-8 text-text-primary">User Flow</h3>
                        <UserFlow />
                    </div>
                </div>
            </section>

            {/* SKETCHING SECTION */}
            <OverflowSafeSection id="sketching" className="py-32 px-8 md:px-20 bg-surface relative border-y border-border-hairline scroll-mt-20">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-12">
                        <h3 className="text-3xl md:text-4xl font-serif mb-8 text-text-primary">Sketching</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="bg-surface-elevated rounded-3xl overflow-hidden shadow-elevation-md border border-border-hairline"
                        >
                            <img src={sketch1} alt="Early ideation sketch 1" width={922} height={1430} loading="lazy" decoding="async" className="w-full h-auto object-cover opacity-90 contrast-85 brightness-95 hover:opacity-100 hover:contrast-100 transition-all duration-300" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                            className="bg-surface-elevated rounded-3xl overflow-hidden shadow-elevation-md border border-border-hairline"
                        >
                            <img src={sketch2} alt="Early ideation sketch 2" width={960} height={1420} loading="lazy" decoding="async" className="w-full h-auto object-cover opacity-90 contrast-85 brightness-95 hover:opacity-100 hover:contrast-100 transition-all duration-300" />
                        </motion.div>
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15, duration: 0.4 }}
                        className="text-text-muted text-sm mt-8 text-center italic font-medium"
                    >
                        Early ideation focusing on beer discovery and community logic
                    </motion.p>
                </div>
            </OverflowSafeSection>

            {/* HI-FI MOCKUPS SECTION */}
            <section id="mockups" className="py-32 px-8 md:px-20 bg-canvas scroll-mt-20">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-12">
                        <h3 className="text-3xl md:text-4xl font-serif mb-8 text-text-primary">High-Fidelity Mockups</h3>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{ duration: 1, type: "spring", bounce: 0.3 }}
                        className="relative overflow-hidden rounded-[2rem] border border-border-hairline bg-surface shadow-elevation-lg group"
                    >

                        <img
                            src={hifiMockups}
                            alt="BrewQuest High-Fidelity Mockups"
                            width={1098}
                            height={2400}
                            loading="lazy"
                            decoding="async"
                            className="block w-full h-auto contrast-85 brightness-95 transition-all duration-500"
                        />
                    </motion.div>
                </div>
            </section>
        </CaseStudyLayout>
    );
};

export default BrewQuestPage;
