import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ChevronDown, List, Check } from 'lucide-react';
import { INTERNAL_CASE_STUDIES, getCaseStudyContext } from '../data/caseStudies';
import CaseStudyFooter from './CaseStudyFooter';
import { ActionPill } from './ui';
import { getScrollBehavior } from '../utils/motion';

const TOP_BAR_OFFSET = 72;

export default function CaseStudyLayout({
    projectSlug,
    sections = [],
    bgClassName = 'bg-[#0a0a0a]',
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
            className={`${bgClassName} min-h-screen text-white relative overflow-x-clip ${className}`}
            style={{ '--case-accent': current.accentColor }}
        >
            {/* Persistent Translucent Top Navigation Bar */}
            <header className="fixed top-0 inset-x-0 z-50 bg-[#0a0a0d]/85 backdrop-blur-md border-b border-white/[0.08]">
                <div className="max-w-[1280px] mx-auto px-2 sm:px-6 md:px-10 min-h-16 py-2 flex items-center justify-between gap-1 sm:gap-2">
                    {/* Left: Back to Work */}
                    <ActionPill
                        as={Link}
                        to="/#work"
                        variant="ghost"
                        size="sm"
                        aria-label="Back to Work"
                        className="gap-1 sm:gap-2 px-2 sm:px-3 text-xs font-medium tracking-wide text-zinc-200 hover:text-white hover:bg-white/5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                    >
                        <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span className="hidden sm:inline">Back to Work</span>
                        <span className="sm:hidden">Work</span>
                    </ActionPill>

                    {/* Center: Active Project Title */}
                    <div className="hidden md:flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-300 select-none">
                        <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: current.accentColor }}
                        />
                        <span>{current.title}</span>
                    </div>

                    {/* Right: Mobile/Tablet Section Picker, Projects Switcher, Contact */}
                    <nav aria-label="Case study controls" className="flex items-center gap-1 sm:gap-2 min-w-0 shrink-0">
                        {/* Compact Section Dropdown (< xl) */}
                        {sections.length > 0 && (
                            <div ref={sectionsMenuRef} className="relative xl:hidden min-w-0">
                                <ActionPill
                                    type="button"
                                    variant="secondary"
                                    size="sm"
                                    onClick={() => {
                                        setSectionsMenuOpen((open) => !open);
                                        setProjectsMenuOpen(false);
                                    }}
                                    aria-expanded={sectionsMenuOpen}
                                    aria-haspopup="menu"
                                    aria-label="Jump to section"
                                    className="gap-1 sm:gap-1.5 px-2 sm:px-3 text-xs font-medium text-zinc-200 bg-[#161616]/90 border-white/15 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 max-w-[76px] min-[360px]:max-w-[96px] sm:max-w-[160px] overflow-hidden"
                                >
                                    <List className="w-3.5 h-3.5 shrink-0" style={{ color: current.accentColor }} aria-hidden="true" />
                                    <span className="truncate" data-allow-truncate="true">{activeSectionObj?.label ?? 'Sections'}</span>
                                    <ChevronDown
                                        className={`w-3.5 h-3.5 text-zinc-400 shrink-0 transition-transform duration-200 ${sectionsMenuOpen ? 'rotate-180' : ''}`}
                                        aria-hidden="true"
                                    />
                                </ActionPill>

                                {sectionsMenuOpen && (
                                    <div
                                        role="menu"
                                        aria-label="Case study sections"
                                        className="fixed inset-x-3 top-[66px] sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-56 rounded-2xl bg-[#161616]/95 backdrop-blur-xl border border-white/15 shadow-2xl p-2 z-50"
                                    >
                                        <div className="px-3 pt-1.5 pb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">
                                            On this page
                                        </div>
                                        <div className="max-h-[60vh] overflow-y-auto flex flex-col gap-0.5">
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
                                                        className={`flex items-center justify-between gap-2 min-h-11 px-3 py-2.5 rounded-xl text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                                                            isActive
                                                                ? 'bg-white/10 font-medium text-white'
                                                                : 'text-zinc-300 hover:bg-white/5 hover:text-white'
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
                            <ActionPill
                                type="button"
                                variant="secondary"
                                size="sm"
                                onClick={() => {
                                    setProjectsMenuOpen((open) => !open);
                                    setSectionsMenuOpen(false);
                                }}
                                aria-expanded={projectsMenuOpen}
                                aria-haspopup="menu"
                                className="gap-1 sm:gap-1.5 px-2 sm:px-3.5 text-xs font-medium text-zinc-200 bg-[#161616]/90 border-white/15 hover:bg-white/10 hover:text-white shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                            >
                                <span>Projects</span>
                                <ChevronDown
                                    className={`w-3.5 h-3.5 text-zinc-400 shrink-0 transition-transform duration-200 ${projectsMenuOpen ? 'rotate-180' : ''}`}
                                    aria-hidden="true"
                                />
                            </ActionPill>

                            {projectsMenuOpen && (
                                <div
                                    role="menu"
                                    aria-label="Case studies"
                                    className="absolute right-0 mt-2 w-64 rounded-2xl bg-[#111116]/95 backdrop-blur-xl border border-white/[0.12] shadow-2xl p-1.5 z-50"
                                >
                                    <div className="px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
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
                                                className={`flex items-center justify-between gap-3 min-h-11 px-3 py-2.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                                                    isCurrent
                                                        ? 'bg-white/[0.08] text-white'
                                                        : 'text-zinc-300 hover:bg-white/[0.05] hover:text-white'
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
                                                        <div className="text-[11px] text-zinc-500 truncate">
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
                        <ActionPill
                            as={Link}
                            to="/#contact"
                            variant="secondary"
                            size="sm"
                            className="px-2.5 sm:px-3.5 text-xs font-medium text-white bg-white/10 border-white/15 hover:bg-white/15 hover:text-white shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                        >
                            Contact
                        </ActionPill>
                    </nav>
                </div>

                {/* Reading Progress Bar */}
                <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/[0.04] pointer-events-none"
                >
                    <div
                        data-testid="reading-progress-bar"
                        className="h-full transition-[width] duration-75 ease-out"
                        style={{
                            width: `${progress}%`,
                            backgroundColor: current.accentColor,
                            boxShadow: `0 0 10px ${current.accentColor}cc`,
                        }}
                    />
                </div>
            </header>

            {/* Sticky Right-Edge Section Jump Index (Desktop xl+) */}
            {sections.length > 0 && (
                <aside
                    aria-label="Case Study Sections"
                    className="hidden xl:flex fixed right-4 2xl:right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end pointer-events-auto"
                >
                    <nav className="relative pr-3 border-r border-white/[0.12] flex flex-col items-end gap-2.5 py-1">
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
                                            ? 'font-medium'
                                            : 'font-normal text-zinc-500 hover:text-zinc-300'
                                    }`}
                                    style={isActive ? { color: current.accentColor } : undefined}
                                >
                                    <span>{section.label}</span>
                                    {isActive && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute -right-[13px] top-1/2 -translate-y-1/2 w-[2px] h-3.5 rounded-full"
                                            style={{
                                                backgroundColor: current.accentColor,
                                                boxShadow: `0 0 8px ${current.accentColor}`,
                                            }}
                                        />
                                    )}
                                </a>
                            );
                        })}
                    </nav>
                </aside>
            )}

            {/* Main Case Study Content */}
            <main className="pt-16">
                {children}
            </main>

            {/* Optional Project-Specific Footer Slot (e.g. AniMind live app & GitHub links) */}
            {beforeFooter}

            {/* Unified Previous / Next Project Pager Footer */}
            <CaseStudyFooter current={current} prev={prev} next={next} />
        </div>
    );
}
