import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { CV_PREVIEW_URL } from '../data/contact';
import { INTERNAL_CASE_STUDIES } from '../data/caseStudies';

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
        <div data-theme="home" className="min-h-screen bg-canvas text-text-primary font-sans antialiased flex flex-col justify-between selection:bg-accent-fill selection:text-accent-on-fill">
            <SEOHead
                title="404 — Page Not Found"
                description="The page you requested could not be found on Vaibhav Sharma's UX design portfolio. Return to the homepage or explore featured case studies."
                url={requestedPath}
                robots="noindex, nofollow"
            />

            {/* Floating Glass Top Navigation Pill */}
            <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-5 sm:px-6 py-2.5 w-[calc(100%-2rem)] sm:w-auto max-w-5xl gap-4 lg:gap-6 bg-surface/85 backdrop-blur-md rounded-full border border-border-hairline shadow-elevation-md">
                <Link
                    to="/"
                    className="font-serif text-lg sm:text-[22px] leading-tight text-text-primary hover:text-accent-text whitespace-nowrap tracking-tight font-bold transition-colors duration-200"
                >
                    Vaibhav Sharma
                </Link>

                <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5">
                    {NAV_LINKS.map((item) => (
                        <Link
                            key={item.label}
                            to={item.to}
                            className="text-xs font-medium uppercase tracking-[0.1em] text-text-secondary hover:text-text-primary transition-colors duration-200 whitespace-nowrap"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-3 shrink-0">
                    <a
                        href={CV_PREVIEW_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Preview CV in new tab"
                        title="Preview CV"
                        className="inline-flex items-center justify-center bg-accent-fill hover:bg-accent-fill-hover text-accent-on-fill text-xs uppercase tracking-[0.1em] font-bold px-4 py-1.5 rounded-full transition-all duration-200 active:scale-95 whitespace-nowrap"
                    >
                        CV
                    </a>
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
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent-text">
                        404 ERROR
                    </p>

                    <h1 className="font-serif text-4xl sm:text-5xl md:text-[56px] md:leading-[64px] font-medium tracking-[-0.02em] text-text-primary">
                        Page not found.
                    </h1>

                    <p className="text-base sm:text-lg leading-relaxed text-text-secondary max-w-xl mx-auto">
                        The link you followed may be broken or the case study may have moved. Jump back to the portfolio or explore a featured project below.
                    </p>

                    <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                        <Link
                            to="/"
                            className="inline-flex items-center justify-center gap-2 bg-accent-fill hover:bg-accent-fill-hover text-accent-on-fill text-sm font-bold tracking-[0.04em] px-6 py-3 rounded-full transition-all duration-200 active:scale-95"
                        >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>Back to Home</span>
                        </Link>

                        <Link
                            to="/#work"
                            className="inline-flex items-center justify-center bg-surface-elevated hover:bg-surface-hover text-text-primary border border-border-strong text-sm font-medium tracking-[0.04em] px-6 py-3 rounded-full backdrop-blur-md transition-all duration-200 active:scale-95"
                        >
                            <span>Explore Work</span>
                        </Link>
                    </div>
                </section>

                {/* Featured Case Studies */}
                <section
                    aria-labelledby="featured-case-studies-heading"
                    className="w-full mt-10 sm:mt-12 pt-10 sm:pt-12 border-t border-border-hairline"
                >
                    <div className="mb-8">
                        <h2
                            id="featured-case-studies-heading"
                            className="text-xs font-medium uppercase tracking-[0.12em] text-text-muted"
                        >
                            FEATURED CASE STUDIES
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {INTERNAL_CASE_STUDIES.map((study) => (
                            <Link
                                key={study.slug}
                                to={study.link}
                                className="group bg-surface hover:bg-surface-elevated border border-border-hairline hover:border-accent-border rounded-xl p-6 flex flex-col justify-between min-h-[140px] transition-all duration-200"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <h3 className="font-serif text-xl font-semibold text-text-primary group-hover:text-accent-text transition-colors duration-200">
                                        {study.displayTitle}
                                    </h3>
                                    <ArrowUpRight
                                        className="w-4 h-4 text-text-muted group-hover:text-accent-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0 mt-1"
                                        aria-hidden="true"
                                    />
                                </div>
                                <p className="text-sm text-text-secondary mt-4">
                                    {study.category}
                                </p>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-canvas border-t border-border-hairline w-full">
                <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-text-muted">
                        © 2026 Vaibhav Sharma. All rights reserved.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
                        {NAV_LINKS.map((item) => (
                            <Link
                                key={`footer-${item.label}`}
                                to={item.to}
                                className="text-xs text-text-secondary hover:text-text-primary transition-colors duration-200"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </footer>
        </div>
    );
}
