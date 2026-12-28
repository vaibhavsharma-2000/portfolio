import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ChevronDown, List, Check } from 'lucide-react';
import { INTERNAL_CASE_STUDIES, getCaseStudyContext } from '../data/caseStudies';
import CaseStudyFooter from './CaseStudyFooter';
import { getScrollBehavior } from '../utils/motion';

const TOP_BAR_OFFSET = 72;

export default function CaseStudyLayout({
    projectSlug,
    sections = [],
    bgClassName = 'bg-canvas',
    className = '',
    beforeFooter = null,
    children,
}) {
    const { pathname } = useLocation();
    const { current, prev, next } = getCaseStudyContext(projectSlug);

    const [activeSection, setActiveSection] = useState(sections[0]?.id ?? '');
    const [progress, setProgress] = useState(0);
    const [projectsMenuOpen, setProjectsMenuOpen] = useState(false);
    const [sectionsMenuOpen, setSectionsMenuOpen] = useState(false);

    const projectsMenuRef = useRef(null);
    const sectionsMenuRef = useRef(null);

    // Reset scroll position to top whenever navigating between case study routes
    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, [pathname]);

    // Scroll progress + scroll-spy active section tracking
    useEffect(() => {
        const updateOnScroll = () => {
            const doc = document.documentElement;
            const maxScroll = doc.scrollHeight - window.innerHeight;
            const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
            setProgress(pct);

            if (!sections.length) return;

            // If near the very bottom of the document, highlight the final section
            if (maxScroll > 0 && window.scrollY >= maxScroll - 48) {
                setActiveSection(sections[sections.length - 1].id);
                return;
            }

            const threshold = 180;
            let currentId = sections[0].id;

            for (let i = sections.length - 1; i >= 0; i--) {
                const el = document.getElementById(sections[i].id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= threshold) {
                        currentId = sections[i].id;
                        break;
                    }
                }
            }

            setActiveSection(currentId);
        };

        const frameId = window.requestAnimationFrame(updateOnScroll);
        window.addEventListener('scroll', updateOnScroll, { passive: true });
        window.addEventListener('resize', updateOnScroll, { passive: true });
        return () => {
            window.cancelAnimationFrame(frameId);
            window.removeEventListener('scroll', updateOnScroll);
            window.removeEventListener('resize', updateOnScroll);
        };
    }, [sections, pathname]);

    // Close popovers on outside click or Escape key
    useEffect(() => {
        const handlePointerDown = (event) => {
            if (projectsMenuRef.current && !projectsMenuRef.current.contains(event.target)) {
                setProjectsMenuOpen(false);
            }
            if (sectionsMenuRef.current && !sectionsMenuRef.current.contains(event.target)) {
                setSectionsMenuOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setProjectsMenuOpen(false);
                setSectionsMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const scrollToSection = useCallback((id) => {
        const el = document.getElementById(id);
        if (!el) return;

        const targetTop = el.getBoundingClientRect().top + window.scrollY - TOP_BAR_OFFSET;
        window.scrollTo({
            top: Math.max(0, targetTop),
            behavior: getScrollBehavior(),
        });
        setActiveSection(id);
        setSectionsMenuOpen(false);
    }, []);

    const activeSectionObj = sections.find((s) => s.id === activeSection) ?? sections[0];

    return (
        <div
            data-theme={projectSlug}
            className={`${bgClassName} min-h-screen text-text-primary relative overflow-x-clip ${className}`}
            style={{ '--case-accent': 'var(--color-accent-text)' }}
        >
            {/* Persistent Translucent Top Navigation Bar */}
            <header className="fixed top-0 inset-x-0 z-50 bg-canvas/85 backdrop-blur-md border-b border-border-hairline">
                <div className="max-w-[1280px] mx-auto px-2 sm:px-6 md:px-10 min-h-14 py-2 flex items-center justify-between gap-1.5 sm:gap-2">
                    {/* Left: Back to Work */}
                    <Link
                        to="/#work"
                        aria-label="Back to Work"
                        className="inline-flex items-center gap-1 sm:gap-2 text-xs font-medium tracking-wide text-text-secondary hover:text-text-primary transition-colors shrink-0 rounded-full px-1.5 sm:px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                    >
                        <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span className="hidden sm:inline">Back to Work</span>
                        <span className="sm:hidden">Work</span>
                    </Link>

                    {/* Center: Active Project Title */}
                    <div className="hidden md:flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] text-text-secondary select-none">
                        <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-accent-text"
                        />
                        <span>{current.title}</span>
                    </div>

                    {/* Right: Mobile/Tablet Section Picker, Projects Switcher, Contact */}
                    <nav aria-label="Case study controls" className="flex items-center gap-1 sm:gap-2.5 min-w-0">
                        {/* Compact Section Dropdown (< xl) */}
                        {sections.length > 0 && (
                            <div ref={sectionsMenuRef} className="relative xl:hidden min-w-0">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSectionsMenuOpen((open) => !open);
                                        setProjectsMenuOpen(false);
                                    }}
                                    aria-expanded={sectionsMenuOpen}
                                    aria-haspopup="menu"
                                    aria-label="Jump to section"
                                    className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-full text-xs font-medium text-text-secondary bg-surface-elevated border border-border-hairline hover:bg-surface-hover hover:text-text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-fill max-w-[82px] sm:max-w-[160px] overflow-hidden"
                                >
                                    <List className="w-3.5 h-3.5 shrink-0" style={{ color: current.accentColor }} aria-hidden="true" />
                                    <span className="truncate" data-allow-truncate="true">{activeSectionObj?.label ?? 'Sections'}</span>
                                    <ChevronDown
                                        className={`w-3.5 h-3.5 text-text-muted shrink-0 transition-transform duration-200 ${sectionsMenuOpen ? 'rotate-180' : ''}`}
                                        aria-hidden="true"
                                    />
                                </button>

                                {sectionsMenuOpen && (
                                    <div
                                        role="menu"
                                        aria-label="Case study sections"
                                        className="fixed inset-x-3 top-16 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-56 rounded-2xl bg-surface-elevated/95 backdrop-blur-xl border border-border-strong shadow-elevation-lg p-1.5 z-50"
                                    >
                                        <div className="px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-text-muted">
                                            On this page
                                        </div>
                                        <div className="max-h-[60vh] overflow-y-auto">
                                            {sections.map((section) => {
                                                const isActive = activeSection === section.id;
                                                return (
                                                    <a
                                                        key={section.id}
                                                        href={`#${section.id}`}
                                                        role="menuitem"
                                                        aria-current={isActive ? 'location' : undefined}
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            scrollToSection(section.id);
                                                        }}
                                                        className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-fill ${
                                                            isActive
                                                                ? 'bg-surface-hover font-medium text-text-primary'
                                                                : 'text-text-muted hover:bg-surface-hover hover:text-text-primary'
                                                        }`}
                                                    >
                                                        <span className="truncate">{section.label}</span>
                                                        {isActive && (
                                                            <span
                                                                aria-hidden="true"
                                                                className="w-1.5 h-1.5 rounded-full shrink-0"
                                                                style={{ backgroundColor: current.accentColor }}
                                                            />
                                                        )}
                                                    </a>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Projects Switcher Dropdown */}
                        <div ref={projectsMenuRef} className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setProjectsMenuOpen((open) => !open);
                                    setSectionsMenuOpen(false);
                                }}
                                aria-expanded={projectsMenuOpen}
                                aria-haspopup="menu"
                                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-medium text-text-secondary bg-surface-elevated border border-border-hairline hover:bg-surface-hover hover:text-text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-fill"
                            >
                                <span>Projects</span>
                                <ChevronDown
                                    className={`w-3.5 h-3.5 text-text-muted transition-transform duration-200 ${projectsMenuOpen ? 'rotate-180' : ''}`}
                                    aria-hidden="true"
                                />
                            </button>

                            {projectsMenuOpen && (
                                <div
                                    role="menu"
                                    aria-label="Case studies"
                                    className="absolute right-0 mt-2 w-64 rounded-2xl bg-surface-elevated/95 backdrop-blur-xl border border-border-strong shadow-elevation-lg p-1.5 z-50"
                                >
                                    <div className="px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-text-muted">
                                        Case Studies
                                    </div>
                                    {INTERNAL_CASE_STUDIES.map((study) => {
                                        const isCurrent = study.slug === current.slug;
                                        return (
                                            <Link
                                                key={study.slug}
                                                to={study.link}
                                                role="menuitem"
                                                aria-current={isCurrent ? 'page' : undefined}
                                                onClick={() => setProjectsMenuOpen(false)}
                                                className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-fill ${
                                                    isCurrent
                                                        ? 'bg-surface-hover text-text-primary'
                                                        : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                                                }`}
                                            >
                                                <div className="flex items-center gap-2.5 min-w-0">
                                                    <span
                                                        aria-hidden="true"
                                                        className="w-2 h-2 rounded-full shrink-0"
                                                        style={{ backgroundColor: study.accentColor }}
                                                    />
                                                    <div className="min-w-0">
                                                        <div className="text-xs font-medium truncate">
                                                            {study.displayTitle}
                                                        </div>
                                                        <div className="text-[11px] text-text-muted truncate">
                                                            {study.category}
                                                        </div>
                                                    </div>
                                                </div>
                                                {isCurrent && (
                                                    <Check
                                                        className="w-3.5 h-3.5 shrink-0"
                                                        style={{ color: study.accentColor }}
                                                        aria-hidden="true"
                                                    />
                                                )}
                                            </Link>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        {/* Contact Shortcut Pill */}
                        <Link
                            to="/#contact"
                            className="inline-flex items-center px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium text-text-primary bg-surface-elevated border border-border-strong hover:bg-surface-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-fill"
                        >
                            Contact
                        </Link>
                    </nav>
                </div>

                {/* Reading Progress Bar */}
                <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/[0.04] pointer-events-none"
                >
                    <div
                        data-testid="reading-progress-bar"
                        className="h-full bg-accent-text transition-[width] duration-75 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </header>

            {/* Sticky Right-Edge Section Jump Index (Desktop xl+) */}
            {sections.length > 0 && (
                <aside
                    aria-label="Case Study Sections"
                    className="hidden xl:flex fixed right-4 2xl:right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end pointer-events-auto"
                >
                    <nav className="relative pr-3 border-r border-border-hairline flex flex-col items-end gap-2.5 py-1">
                        {sections.map((section) => {
                            const isActive = activeSection === section.id;
                            return (
                                <a
                                    key={section.id}
                                    href={`#${section.id}`}
                                    aria-current={isActive ? 'location' : undefined}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollToSection(section.id);
                                    }}
                                    className={`relative text-[11px] tracking-wide transition-colors rounded px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                                        isActive
                                            ? 'font-medium text-accent-text'
                                            : 'font-normal text-text-muted hover:text-text-secondary'
                                    }`}
                                >
                                    <span>{section.label}</span>
                                    {isActive && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute -right-[13px] top-1/2 -translate-y-1/2 w-[2px] h-3.5 rounded-full bg-accent-text"
                                        />
                                    )}
                                </a>
                            );
                        })}
                    </nav>
                </aside>
            )}

            {/* Main Case Study Content */}
            <main className="pt-14">
                {children}
            </main>

            {/* Optional Project-Specific Footer Slot (e.g. AniMind live app & GitHub links) */}
            {beforeFooter}

            {/* Unified Previous / Next Project Pager Footer */}
            <CaseStudyFooter current={current} prev={prev} next={next} />
        </div>
    );
}
