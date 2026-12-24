export const CASE_STUDY_SUMMARIES = {
    brewquest: {
        slug: 'brewquest',
        subtitle:
            'Community-driven homebrewing app uniting beer discovery, local events, and recipe sharing for German hobby brewers.',
        problem:
            'Despite 8.4B liters of annual beer consumption in Germany, hobby brewers face scattered forums with no central hub for local events or discovery.',
        contribution:
            'Led 25+ brewer interviews, user surveys, persona definition, user flows, and high-fidelity interactive Figma prototypes.',
        outcome:
            'Validated core discovery, events, and mentorship features while cutting low-interest food pairings into a focused mobile prototype.',
        accentColor: '#FFC107',
    },
    animind: {
        slug: 'animind',
        subtitle:
            'Platform-agnostic anime discovery web app using visual "vibe" search to break through streaming silos.',
        problem:
            'Streaming walled gardens bias recommendations while rigid text tags fail to help viewers find anime spotted in short social clips.',
        contribution:
            'Owned end-to-end UX research, visual vibe search UX, Figma design system, and responsive React front-end implementation.',
        outcome:
            'Shipped a live responsive React MVP on Vercel in a 1-week sprint, validating visual vibe search over text-only databases.',
        accentColor: '#e63946',
    },
    verity: {
        slug: 'verity',
        subtitle:
            'AI decision engine helping luxury fashion merchants uncover hidden marketplace fees and protect net margins.',
        problem:
            'Luxury merchants lose 15–25% to invisible marketplace commissions and return fraud across disconnected Shopify and ad tools.',
        contribution:
            'Led merchant interviews, information architecture, True Profit waterfall dashboard design, and the React interactive prototype.',
        outcome:
            '15% lift in net margins, 30% drop in margin leak, and 30-second daily budget decisions in a unified command view.',
        accentColor: '#7B61FF',
        outcomeAccentColor: '#27F59F',
    },
    teamviewer: {
        slug: 'teamviewer',
        subtitle:
            '6-month UX Research internship bridging rigorous qualitative research with scalable AI operations at TeamViewer GmbH.',
        problem:
            'Manual multi-hour feedback analysis, subjective prototype debates, and siloed research reports slowed UX decisions across teams.',
        contribution:
            "Built 3 AI research pipelines, evaluated flagship prototypes with Nielsen's Heuristics, and ran ODI user interviews with enterprise IT admins.",
        outcome:
            'Delivered 4 initiatives automating weekly feedback analysis, standardizing A–F prototype grading, and launching a self-service UXRchive AI agent.',
        accentColor: '#4361EE',
    },
};

export function getCaseStudySummary(slug) {
    return CASE_STUDY_SUMMARIES[slug] ?? null;
}
