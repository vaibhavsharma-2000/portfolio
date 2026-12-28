import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { CV_PREVIEW_URL } from '../data/contactConstants';
import { INTERNAL_CASE_STUDIES } from '../data/caseStudies';
import { ActionPill, TouchTarget } from '../components/ui';

const NAV_LINKS = [
    { label: 'Home', to: '/#home' },
    { label: 'About', to: '/#about' },
    { label: 'Experience', to: '/#experience' },
    { label: 'Work', to: '/#work' },
    { label: 'Skills', to: '/#skills' },
    { label: 'AI', to: '/#ai-process' },
    { label: 'Articles', to: '/#articles' },
    { label: 'Contact', to: '/#contact' },
];

export default function NotFoundPage() {
    const location = useLocation();
    const requestedPath = location.pathname || '/';

    return (
        <div className="min-h-screen bg-[#131314] text-[#e5e2e3] font-sans antialiased flex flex-col justify-between selection:bg-brand selection:text-dark">
            <SEOHead
                title="404 — Page Not Found"
                description="The page you requested could not be found on Vaibhav Sharma's UX design portfolio. Return to the homepage or explore featured case studies."
                url={requestedPath}
                robots="noindex, nofollow"
            />

            {/* Floating Glass Top Navigation Pill */}
            <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-4 sm:px-6 py-2 w-[calc(100%-2rem)] sm:w-auto max-w-5xl gap-4 lg:gap-6 bg-[#201f20]/80 backdrop-blur-md rounded-full border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
                <TouchTarget
                    as={Link}
                    to="/"
                    compact
                    className="font-serif text-lg sm:text-[22px] leading-tight text-white hover:text-brand whitespace-nowrap tracking-tight font-bold rounded px-1"
                >
                    Vaibhav Sharma
                </TouchTarget>

                <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
                    {NAV_LINKS.map((item) => (
                        <TouchTarget
                            key={item.label}
                            as={Link}
                            to={item.to}
                            compact
                            className="text-xs font-medium uppercase tracking-[0.1em] text-[#d8c3ad]/80 hover:text-white whitespace-nowrap px-2.5 rounded"
                        >
                            {item.label}
                        </TouchTarget>
                    ))}
                </nav>

                <div className="flex items-center gap-3 shrink-0">
                    <ActionPill
                        href={CV_PREVIEW_URL}
                        variant="primary"
                        size="sm"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Preview CV in new tab"
                        title="Preview CV"
                        className="bg-brand hover:bg-amber-300 text-dark text-xs uppercase tracking-[0.1em] font-bold active:scale-95 whitespace-nowrap"
                    >
                        CV
                    </ActionPill>
                </div>
            </header>

            {/* Main Recovery Content */}
            <main
                id="main-content"
                tabIndex={-1}
                className="flex-1 flex flex-col justify-center items-center w-full max-w-7xl mx-auto px-6 sm:px-8 pt-32 sm:pt-36 pb-16 sm:pb-20 outline-none"
            >
                {/* Editorial Recovery Block */}
                <section className="w-full max-w-2xl mx-auto text-center space-y-6 py-8 sm:py-12">
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-brand">
                        404 ERROR
                    </p>

                    <h1 className="font-serif text-4xl sm:text-5xl md:text-[56px] md:leading-[64px] font-medium tracking-[-0.02em] text-white">
                        Page not found.
                    </h1>

                    <p className="text-base sm:text-lg leading-relaxed text-[#d8c3ad]/85 max-w-xl mx-auto">
                        The link you followed may be broken or the case study may have moved. Jump back to the portfolio or explore a featured project below.
                    </p>

                    <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                        <ActionPill
                            as={Link}
                            to="/"
                            variant="primary"
                            size="lg"
                            className="bg-brand hover:bg-amber-300 text-dark text-sm font-bold tracking-[0.04em] px-6 py-3 active:scale-95"
                        >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>Back to Home</span>
                        </ActionPill>

                        <ActionPill
                            as={Link}
                            to="/#work"
                            variant="secondary"
                            size="lg"
                            className="bg-[#201f20]/70 hover:bg-[#2a2a2b] text-white border-white/15 hover:border-white/30 text-sm font-medium tracking-[0.04em] px-6 py-3 backdrop-blur-md active:scale-95"
                        >
                            <span>Explore Work</span>
                        </ActionPill>
                    </div>
                </section>

                {/* Featured Case Studies */}
                <section
                    aria-labelledby="featured-case-studies-heading"
                    className="w-full mt-10 sm:mt-12 pt-10 sm:pt-12 border-t border-white/10"
                >
                    <div className="mb-8">
                        <h2
                            id="featured-case-studies-heading"
                            className="text-xs font-medium uppercase tracking-[0.12em] text-[#d8c3ad]/80"
                        >
                            FEATURED CASE STUDIES
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {INTERNAL_CASE_STUDIES.map((study) => (
                            <Link
                                key={study.slug}
                                to={study.link}
                                className="group bg-[#1c1b1c] hover:bg-[#242325] border border-white/10 hover:border-brand/40 rounded-xl p-6 flex flex-col justify-between min-h-[140px] transition-all duration-200"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <h3 className="font-serif text-xl font-semibold text-white group-hover:text-brand transition-colors duration-200">
                                        {study.displayTitle}
                                    </h3>
                                    <ArrowUpRight
                                        className="w-4 h-4 text-[#d8c3ad]/75 group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0 mt-1"
                                        aria-hidden="true"
                                    />
                                </div>
                                <p className="text-sm text-[#d8c3ad]/75 mt-4">
                                    {study.category}
                                </p>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-[#131314] border-t border-white/10 w-full">
                <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-[#d8c3ad]/75">
                        © 2026 Vaibhav Sharma. All rights reserved.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
                        {NAV_LINKS.map((item) => (
                            <TouchTarget
                                key={`footer-${item.label}`}
                                as={Link}
                                to={item.to}
                                className="px-2.5 text-xs text-[#d8c3ad]/75 hover:text-white rounded"
                            >
                                {item.label}
                            </TouchTarget>
                        ))}
                    </div>
                </div>
            </footer>
        </div>
    );
}
