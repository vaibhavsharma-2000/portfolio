import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';

const CV_DOWNLOAD_URL =
    'https://drive.google.com/uc?export=download&id=12n5l42mpqFmr74iw_JX_Sy4fkp2iIoSt';

const FEATURED_CASE_STUDIES = [
    {
        title: 'ANIMIND',
        summary: 'UX & Engineering · Social anime cataloging platform',
        to: '/work/animind',
    },
    {
        title: 'TEAMVIEWER',
        summary: 'UX Research · Scalable AI operations internship report',
        to: '/work/teamviewer',
    },
    {
        title: 'VERITY',
        summary: 'Full-Stack Design · AI decision engine for fashion merchants',
        to: '/work/verity',
    },
    {
        title: 'BREWQUEST',
        summary: 'UX Research · 25+ interviews bridging homebrewers',
        to: '/work/brewquest',
    },
];

export default function NotFoundPage() {
    const location = useLocation();
    const requestedPath = location.pathname || '/';

    return (
        <div className="min-h-screen bg-canvas text-text-primary font-sans antialiased flex flex-col selection:bg-accent-surface selection:text-accent-text">
            <SEOHead
                title="404 — Page Not Found"
                description="The page you requested could not be found on Vaibhav Sharma's UX design portfolio. Return to the homepage or explore featured case studies."
                url={requestedPath}
                robots="noindex, nofollow"
            />

            {/* Minimal Top Navigation Bar */}
            <header className="sticky top-0 z-50 w-full bg-surface/85 backdrop-blur-md border-b border-border-hairline">
                <nav
                    aria-label="Recovery navigation"
                    className="flex items-center justify-between w-full max-w-7xl mx-auto px-6 md:px-12 py-4"
                >
                    <Link
                        to="/"
                        className="text-lg font-medium tracking-tight text-text-primary hover:text-accent-text transition-colors duration-200"
                    >
                        Vaibhav Sharma
                    </Link>

                    <div className="flex items-center gap-6">
                        <Link
                            to="/"
                            className="text-xs sm:text-sm font-medium tracking-wide text-text-secondary hover:text-text-primary transition-colors duration-200 active:scale-95"
                        >
                            Back to Home
                        </Link>
                        <a
                            href={CV_DOWNLOAD_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Download CV as PDF"
                            title="Download CV"
                            className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-accent-fill text-accent-on-fill text-xs sm:text-sm font-semibold hover:bg-accent-fill-hover transition-all duration-200 active:scale-95"
                        >
                            CV
                        </a>
                    </div>
                </nav>
            </header>

            {/* Main Recovery Content */}
            <main className="flex-1 w-full max-w-5xl mx-auto px-6 md:px-12 py-16 md:py-24 flex flex-col items-center">
                {/* Hero Recovery Section */}
                <section className="w-full max-w-2xl mx-auto text-center flex flex-col items-center">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-text mb-5">
                        404 · PAGE NOT FOUND
                    </span>

                    <h1 className="font-serif text-4xl sm:text-5xl md:text-[56px] md:leading-[64px] tracking-[-0.02em] text-text-primary mb-6">
                        This page moved or does not exist.
                    </h1>

                    <p className="text-base md:text-lg leading-relaxed text-text-secondary max-w-xl mb-8">
                        The link you followed may be outdated or mistyped. Jump straight back into the portfolio or open a case study below.
                    </p>

                    {/* Requested Path Pill */}
                    <div className="inline-flex items-center max-w-full px-4 py-1.5 rounded-full bg-surface-elevated border border-border-hairline mb-10">
                        <code
                            className="block max-w-full truncate font-mono text-sm text-text-secondary"
                            title={requestedPath}
                        >
                            {requestedPath}
                        </code>
                    </div>

                    {/* Action Row */}
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent-fill text-accent-on-fill text-sm font-semibold hover:bg-accent-fill-hover transition-all duration-200 active:scale-95"
                        >
                            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                            <span>Back to Home</span>
                        </Link>

                        <Link
                            to="/#contact"
                            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-surface-elevated border border-border-strong text-text-primary text-sm font-medium hover:bg-surface-hover transition-all duration-200 active:scale-95"
                        >
                            Contact Vaibhav
                        </Link>
                    </div>
                </section>

                {/* Subtle Divider */}
                <div className="w-full h-px bg-border-hairline my-14 md:my-20" />

                {/* Featured Case Studies Recovery Section */}
                <section aria-labelledby="featured-case-studies-heading" className="w-full">
                    <div className="mb-8">
                        <h2
                            id="featured-case-studies-heading"
                            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-muted"
                        >
                            FEATURED CASE STUDIES
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {FEATURED_CASE_STUDIES.map((study) => (
                            <Link
                                key={study.to}
                                to={study.to}
                                className="group relative flex flex-col justify-between p-6 rounded-xl bg-surface border border-border-hairline hover:bg-surface-elevated hover:border-accent-border transition-all duration-200"
                            >
                                <div className="flex items-start justify-between gap-4 mb-3">
                                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent-text">
                                        {study.title}
                                    </span>
                                    <ArrowUpRight
                                        className="w-4 h-4 text-text-muted group-hover:text-accent-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                                        aria-hidden="true"
                                    />
                                </div>
                                <p className="text-[15px] leading-relaxed text-text-secondary">
                                    {study.summary}
                                </p>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}
