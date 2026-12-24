import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import UserFlow from '../components/UserFlow';
import sketch1 from '../assets/Sketch-BrewQuest 1.webp';
import sketch2 from '../assets/Sketch-BrewQuest 2.webp';
import hifiMockups from '../assets/BrewQuest HiFi mockups.webp';
import personaImg from '../assets/Persona-BrewQuest.webp';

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
        <div className="bg-[#0a0a0a] min-h-screen text-white selection:bg-[#FFC107] selection:text-black">
            <SEOHead
                title="BrewQuest — UX Research & Design Case Study"
                description="A comprehensive UX Research & Design case study for BrewQuest, an app addressing Germany's fragmented homebrewing community. User interviews, personas, flows, and Figma prototypes."
                keywords="BrewQuest, homebrewing app, UX case study, UX research, user interviews, personas, Figma, product design, Germany, Vaibhav Sharma"
                url="/work/brewquest"
                ogType="article"
                jsonLd={BREWQUEST_JSON_LD}
            />
            {/* Navigation - Floating Back Button */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="fixed top-8 left-8 z-50"
            >
                <Link to="/#work">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-border-control hover:bg-white/20 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span className="text-sm font-bold tracking-widest uppercase">Back to Work</span>
                    </motion.button>
                </Link>
            </motion.div>

            {/* Hero Section */}
            <section className="min-h-screen flex flex-col justify-center px-8 md:px-20 relative overflow-hidden">
                <div className="max-w-7xl mx-auto w-full z-10 mt-20">
                    <motion.h1
                        initial={{ y: 16 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="font-serif text-6xl md:text-8xl lg:text-9xl mb-8"
                    >
                        BrewQuest
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="mb-12"
                    >
                        <a
                            href="https://www.behance.net/gallery/224541349/BrewQuest-UX-Design-Project"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-[#FFC107] border border-[#FFC107]/30 px-6 py-2 rounded-full hover:bg-[#FFC107]/10 transition-colors uppercase tracking-widest text-xs font-bold"
                        >
                            View on Behance <ArrowLeft className="w-3 h-3 rotate-135" />
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm tracking-widest uppercase text-white/60 border-t border-white/10 pt-8"
                    >
                        <div>
                            <h3 className="text-white mb-2">Role</h3>
                            <p>UX Research &<br />Lead Designer</p>
                        </div>
                        <div>
                            <h3 className="text-white mb-2">Timeline</h3>
                            <p>2024</p>
                        </div>
                        <div>
                            <h3 className="text-white mb-2">Tools</h3>
                            <p>Figma, Google Meet,<br />Google Forms, Notion</p>
                        </div>
                        <div>
                            <h3 className="text-white mb-2">Team</h3>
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
                    <div className="relative w-[320px] h-[650px] border-[14px] border-[#1a1a1a] rounded-[3rem] bg-black shadow-2xl overflow-hidden ring-1 ring-white/10">
                        {/* Dynamic Notch/Island */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100px] h-[26px] bg-[#1a1a1a] rounded-b-[1rem] z-30 flex items-center justify-center">
                            <div className="w-16 h-1.5 bg-neutral-800 rounded-full opacity-50" />
                        </div>

                        {/* Figma Embed Container */}
                        <div className="w-full h-full bg-[#050505] flex flex-col items-center justify-center">
                            {!isPrototypeLoaded ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex flex-col items-center p-8 text-center"
                                >
                                    <span className="text-text-muted text-4xl mb-6" aria-hidden="true">🍺</span>
                                    <p className="text-white/60 text-sm mb-6 uppercase tracking-widest">Interactive Prototype</p>
                                    <motion.button
                                        onClick={() => setIsPrototypeLoaded(true)}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="px-6 py-3 bg-[#FFC107] text-black font-bold uppercase tracking-widest text-xs rounded-full shadow-[0_0_20px_rgba(255,193,7,0.3)] hover:shadow-[0_0_30px_rgba(255,193,7,0.5)] transition-shadow"
                                    >
                                        Load Prototype
                                    </motion.button>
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
                {/* Background Glow */}
                <div className="absolute inset-0 bg-amber-500/10 blur-[150px] mix-blend-screen z-0" />
            </section>

            {/* THE PROBLEM section */}
            <section className="py-32 px-8 md:px-20 bg-[#0a0a0a] relative">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-[#FFC107] font-bold tracking-widest uppercase mb-4 block"
                        >
                            The Problem
                        </motion.span>
                        <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
                            Germany’s beer culture: 8.4 billion liters consumed annually, yet homebrewing remains fragmented.
                        </h2>
                        <p className="text-lg text-white/60 leading-relaxed">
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
                                className="select-none pointer-events-none"
                            >
                                <svg viewBox="0 0 320 192" className="w-72 md:w-80 h-44 md:h-48 overflow-visible" role="presentation">
                                    <text
                                        x="50%"
                                        y="82%"
                                        textAnchor="middle"
                                        fill="rgba(255, 255, 255, 0.05)"
                                        className="font-bold"
                                        style={{ fontSize: '192px', fontFamily: 'inherit' }}
                                    >
                                        8.4
                                    </text>
                                </svg>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="absolute inset-0 flex items-center justify-center text-6xl md:text-8xl font-serif text-[#FFC107]"
                            >
                                8.4B
                            </motion.div>
                            <p className="text-center text-text-muted mt-4 tracking-widest uppercase">Liters / Year</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* THE RESEARCH section */}
            <section className="py-32 px-8 md:px-20 bg-[#111] relative overflow-hidden">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-20">
                        <motion.span className="text-[#FFC107] font-bold tracking-widest uppercase mb-4 block">The Research</motion.span>
                        <h2 className="text-4xl md:text-5xl font-serif mb-8">Discover Phase</h2>
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="p-8 bg-white/5 rounded-2xl border border-white/5 flex-1">
                                <h3 className="text-2xl font-bold mb-2">User Surveys</h3>
                                <p className="text-white/60">Gathering insights from Brewers to validate whether the features we envisioned are aligned with the target audience's needs.</p>
                            </div>
                            <div className="p-8 bg-white/5 rounded-2xl border border-white/5 flex-1">
                                <h3 className="text-2xl font-bold mb-2">25+ Interviews</h3>
                                <p className="text-white/60">In-depth conversations with novice and expert brewers.</p>
                            </div>
                        </div>
                    </div>

                    {/* Research Results */}
                    <div className="mt-20">
                        <h3 className="text-3xl md:text-4xl font-serif mb-8 text-white/90">User Research Results</h3>
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="p-8 bg-white/5 rounded-2xl border border-white/5 flex-1">
                                <h3 className="text-2xl font-bold mb-4">Key Insights</h3>
                                <p className="text-white/60 leading-relaxed">
                                    Interviews revealed strong interest in a personalized beer discovery tool, event notifications, and a beginner-friendly brewing community with recipe sharing and mentorship.
                                </p>
                            </div>
                            <div className="p-8 bg-white/5 rounded-2xl border border-white/5 flex-1">
                                <h3 className="text-2xl font-bold mb-4">Feature Validation</h3>
                                <p className="text-white/60 leading-relaxed">
                                    Survey results confirmed enthusiasm for discovery, events, and community features, while food pairing suggestions received low interest and were excluded from the final design.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-32 px-8 md:px-20 bg-[#0a0a0a]">
                <div className="max-w-5xl mx-auto">
                    <div className="mb-16">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-[#FFC107] font-bold tracking-widest uppercase mb-4 block"
                        >
                            The Definition
                        </motion.span>
                        <h2 className="text-4xl md:text-5xl font-serif">Define Phase</h2>
                    </div>

                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        className="bg-[#1a1a1a] rounded-[2.5rem] p-8 md:p-12 border border-white/5 flex flex-col md:flex-row gap-12 relative overflow-hidden"
                    >
                        {/* Visual */}
                        <div className="w-full md:w-1/3 aspect-[3/4] bg-neutral-800 rounded-2xl relative overflow-hidden group">
                            <img
                                src={personaImg}
                                alt="Lukas Weber - User Persona"
                                width={1073}
                                height={1600}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-95% object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#FFC107]/20 to-transparent opacity-60" />
                        </div>

                        {/* Details */}
                        <div className="flex-1 flex flex-col justify-center">
                            <span className="text-[#FFC107] font-bold tracking-widest uppercase mb-6">User Persona</span>
                            <h2 className="text-4xl font-serif mb-2">Lukas Weber</h2>
                            <p className="text-white/50 text-sm uppercase tracking-widest mb-8">Age 34 • Software Engineer • Munich</p>

                            <div className="space-y-8">
                                <div>
                                    <h4 className="text-lg font-bold mb-2 text-white/90">Goals</h4>
                                    <p className="text-white/60">Wants to find local brewing events effortlessly and connect with peers without scouring multiple forums.</p>
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold mb-2 text-white/90">Frustrations</h4>
                                    <p className="text-white/60">"Information is too fragmented. I spend more time searching for events than actually brewing or attending them."</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* COLOR SCHEME section */}
            <section className="py-32 px-8 md:px-20 bg-[#111] relative overflow-hidden">
                <div className="max-w-5xl mx-auto">
                    <h3 className="text-3xl md:text-4xl font-serif mb-12">Color Scheme</h3>

                    <div className="flex flex-col md:flex-row gap-16">
                        <div className="md:w-1/3">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="p-8 bg-white/5 rounded-2xl border border-white/5"
                            >
                                <p className="text-white/60 leading-relaxed text-sm">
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
                                className="flex items-start gap-8 border-b border-white/10 pb-10"
                            >
                                <div className="flex gap-3 shrink-0">
                                    <div className="w-14 h-14 rounded-xl bg-[#F8BD00] shadow-lg shadow-amber-500/10" title="#F8BD00" />
                                    <div className="w-14 h-14 rounded-xl bg-[#FDD85C] shadow-lg shadow-amber-300/10" title="#FDD85C" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-2 text-white">Yellow</h4>
                                    <p className="text-white/60 text-sm leading-relaxed">Represents energy and warmth, mirroring the passion of brewing and making key UI elements stand out.</p>
                                </div>
                            </motion.div>

                            {/* White */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="flex items-start gap-8 border-b border-white/10 pb-10"
                            >
                                <div className="flex gap-3 shrink-0">
                                    <div className="w-14 h-14 rounded-xl bg-[#FFFFFF] border border-white/10" title="#FFFFFF" />
                                    <div className="w-14 h-14 rounded-xl bg-[#D9D9D9] border border-white/10" title="#D9D9D9" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-2 text-white">White</h4>
                                    <p className="text-white/60 text-sm leading-relaxed">Provides clarity and simplicity, ensuring a clean, modern, and highly user-friendly interface.</p>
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
                                    <div className="w-14 h-14 rounded-xl bg-[#000000] border border-white/10" title="#000000" />
                                    <div className="w-14 h-14 rounded-xl bg-[#3D3D3D] border border-white/10" title="#3D3D3D" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-2 text-white">Black & Gray</h4>
                                    <p className="text-white/60 text-sm leading-relaxed">Adds depth and tradition, reinforcing brewing heritage while maintaining strong contrast for superior readability.</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* DEVELOPMENT PHASE section */}
            <section className="py-32 px-8 md:px-20 bg-[#0a0a0a]">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-16">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-[#FFC107] font-bold tracking-widest uppercase mb-4 block"
                        >
                            The Implementation
                        </motion.span>
                        <h2 className="text-4xl md:text-5xl font-serif">Development Phase</h2>
                    </div>

                    <div className="mb-12">
                        <h3 className="text-3xl md:text-4xl font-serif mb-8 text-white/90">User Flow</h3>
                        <UserFlow />
                    </div>
                </div>
            </section>

            {/* SKETCHING SECTION */}
            <section className="py-32 px-8 md:px-20 bg-[#111] relative">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-12">
                        <h3 className="text-3xl md:text-4xl font-serif mb-8 text-white/90">Sketching</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="bg-neutral-800 rounded-3xl overflow-hidden shadow-2xl border border-white/5"
                        >
                            <img src={sketch1} alt="Early ideation sketch 1" width={922} height={1430} loading="lazy" decoding="async" className="w-full h-auto object-cover opacity-90 contrast-85 brightness-95 hover:opacity-100 hover:contrast-100 transition-all duration-300" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                            className="bg-neutral-800 rounded-3xl overflow-hidden shadow-2xl border border-white/5"
                        >
                            <img src={sketch2} alt="Early ideation sketch 2" width={960} height={1420} loading="lazy" decoding="async" className="w-full h-auto object-cover opacity-90 contrast-85 brightness-95 hover:opacity-100 hover:contrast-100 transition-all duration-300" />
                        </motion.div>
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 1 }}
                        className="text-text-muted text-sm mt-8 text-center italic font-medium"
                    >
                        Early ideation focusing on beer discovery and community logic
                    </motion.p>
                </div>
            </section>

            {/* HI-FI MOCKUPS SECTION */}
            <section className="py-32 px-8 md:px-20 bg-[#0a0a0a]">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-12">
                        <h3 className="text-3xl md:text-4xl font-serif mb-8 text-white/90">High-Fidelity Mockups</h3>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, type: "spring", bounce: 0.3 }}
                        className="relative max-h-[85vh] overflow-y-auto rounded-[2rem] border border-white/5 bg-[#1a1a1a] shadow-2xl scrollbar-hide group"
                    >

                        <img
                            src={hifiMockups}
                            alt="BrewQuest High-Fidelity Mockups"
                            width={1098}
                            height={2400}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto contrast-85 brightness-95 transition-all duration-500"
                        />
                    </motion.div>
                </div>
            </section>

            <div className="h-40" />
        </div>
    );
};

export default BrewQuestPage;
