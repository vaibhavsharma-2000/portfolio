import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CV_VIEW_URL } from '../components/ResumePreviewModal';

const FEATURED_WORK = [
    {
        title: 'ANIMIND',
        subtitle: 'UX & Engineering',
        to: '/work/animind',
    },
    {
        title: 'TEAMVIEWER',
        subtitle: 'UX Research · Internship Report',
        to: '/work/teamviewer',
    },
    {
        title: 'VERITY',
        subtitle: 'Full-Stack Design · AI',
        to: '/work/verity',
    },
];

const Hero = ({ onOpenCvPreview }) => {
    const shouldReduceMotion = useReducedMotion();

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (!element) return;
        const top = Math.max(0, element.getBoundingClientRect().top + window.scrollY - 80);
        window.scrollTo({
            top,
            behavior: shouldReduceMotion ? 'auto' : 'smooth',
        });
    };

    const handlePreviewCv = () => {
        if (onOpenCvPreview) {
            onOpenCvPreview();
        } else {
            window.open(CV_VIEW_URL, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <section className="relative min-h-screen w-full flex flex-col justify-between bg-[#0D0C0A] overflow-hidden pt-24 pb-5 px-5 sm:px-6 md:pt-28 md:pb-7">
            {/* Subtle Warm Amber Radial Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                    background:
                        'radial-gradient(ellipse 60% 35% at 50% 0%, rgba(255, 193, 7, 0.11) 0%, rgba(255, 193, 7, 0.03) 45%, transparent 75%)',
                }}
            />

            {/* Main Hero Content */}
            <div className="relative z-10 mx-auto my-auto flex w-full max-w-4xl flex-col items-center text-center py-4 sm:py-6">
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-4 sm:mb-5 inline-flex items-center rounded-full border border-brand/35 bg-brand/[0.06] px-4 py-1.5 backdrop-blur-sm"
                >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                        UX Designer &amp; Front-End Developer
                    </span>
                </motion.div>

                <h1 className="font-serif text-5xl sm:text-[64px] lg:text-[74px] font-medium leading-[1.03] tracking-[-0.02em] text-white">
                    <motion.span
                        className="block"
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                        Vaibhav
                    </motion.span>
                    <motion.span
                        className="block"
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                        Sharma
                    </motion.span>
                </h1>

                <p className="mt-4 sm:mt-5 max-w-3xl text-xs sm:text-[15px] font-normal tracking-wide text-stone-300/90 leading-relaxed">
                    Working Student UX Designer at PwC Deutschland · Stuttgart, Germany · MSc Usability Engineering
                </p>

                <p className="mt-2 max-w-xl text-xs sm:text-[15px] font-normal text-stone-400 leading-relaxed">
                    Bridging human-centered UX research, AI workflows, and front-end engineering.
                </p>

                {/* Actionable CTA Row */}
                <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                    <button
                        type="button"
                        onClick={() => scrollToSection('work')}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-6 py-2.5 text-xs font-bold tracking-wide text-[#11100E] hover:bg-amber-300 hover:shadow-[0_0_24px_rgba(255,193,7,0.3)] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                        <span>View Work</span>
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                        type="button"
                        onClick={handlePreviewCv}
                        className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 text-xs font-medium tracking-wide text-white hover:bg-white/[0.09] hover:border-white/25 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                        Preview CV
                    </button>

                    <button
                        type="button"
                        onClick={() => scrollToSection('contact')}
                        className="inline-flex min-h-11 items-center gap-1 rounded-full px-3.5 py-2 text-xs font-medium tracking-wide text-stone-300 hover:text-brand transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                        <span>Contact</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                </div>
            </div>

            {/* Selected Work Anchor Strip */}
            <div
                aria-label="Selected Work"
                className="relative z-10 mx-auto w-full max-w-4xl pt-4 sm:pt-6"
            >
                <div className="mb-2.5 sm:mb-3 flex items-center justify-center">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-stone-500">
                        Selected Work
                    </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3.5">
                    {FEATURED_WORK.map((project) => (
                        <Link
                            key={project.title}
                            to={project.to}
                            className="group relative flex flex-col justify-between rounded-xl border border-white/10 bg-[#151411]/80 px-4 py-3 sm:py-3.5 backdrop-blur-sm hover:border-brand/40 hover:bg-[#1B1915] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        >
                            <div className="flex items-start justify-between gap-2">
                                <h2 className="text-xs font-semibold tracking-[0.14em] text-white group-hover:text-brand transition-colors">
                                    {project.title}
                                </h2>
                                <ArrowUpRight
                                    className="h-3.5 w-3.5 shrink-0 text-stone-500 group-hover:text-brand transition-colors"
                                    aria-hidden="true"
                                />
                            </div>
                            <p className="mt-1 sm:mt-1.5 text-xs text-stone-400">
                                {project.subtitle}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;