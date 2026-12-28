import { motion as Motion, useReducedMotion } from 'framer-motion';
import { getCaseStudySummary } from '../data/caseStudySummaries';

export function CaseStudySubtitle({ slug, summary: summaryProp, className = '' }) {
    const prefersReducedMotion = useReducedMotion();
    const summary = summaryProp ?? getCaseStudySummary(slug);
    if (!summary?.subtitle) return null;

    return (
        <Motion.p
            initial={prefersReducedMotion ? false : { y: 12 }}
            animate={{ y: 0 }}
            transition={
                prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
            }
            className={`max-w-3xl text-sm sm:text-[15px] font-normal leading-relaxed text-zinc-300/90 ${className}`}
            data-testid="case-study-subtitle"
        >
            {summary.subtitle}
        </Motion.p>
    );
}

export default function CaseStudySummary({ slug, summary: summaryProp, className = '' }) {
    const prefersReducedMotion = useReducedMotion();
    const summary = summaryProp ?? getCaseStudySummary(slug);
    if (!summary) return null;

    const accentColor = summary.accentColor;
    const outcomeColor = summary.outcomeAccentColor ?? accentColor;

    return (
        <Motion.div
            initial={prefersReducedMotion ? false : { y: 16 }}
            animate={{ y: 0 }}
            transition={
                prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
            }
            className={`grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 border-t border-white/10 ${className}`}
            data-testid="case-study-summary"
        >
            <article className="py-4 md:py-5 md:pr-7">
                <h2
                    className="text-[10px] font-semibold uppercase tracking-[0.16em]"
                    style={{ color: accentColor }}
                >
                    Problem
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-zinc-300/90">
                    {summary.problem}
                </p>
            </article>

            <article className="py-4 md:px-7 md:py-5">
                <h2
                    className="text-[10px] font-semibold uppercase tracking-[0.16em]"
                    style={{ color: accentColor }}
                >
                    My Contribution
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-zinc-300/90">
                    {summary.contribution}
                </p>
            </article>

            <article
                className="border-t-2 py-4 md:-mt-[1px] md:py-5 md:pl-7"
                style={{ borderTopColor: accentColor }}
            >
                <h2
                    className="text-[10px] font-semibold uppercase tracking-[0.16em]"
                    style={{ color: outcomeColor }}
                >
                    Headline Outcome
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-zinc-200">
                    {summary.outcome}
                </p>
            </article>
        </Motion.div>
    );
}
