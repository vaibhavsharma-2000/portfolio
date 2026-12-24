import animindImg from '../assets/Animind.png';
import brewQuestImg from '../assets/Brew-Quest-Light.png';
import teamviewerCoverImg from '../assets/teamviewer/teamviewer-cover-new.png';

const verityImg = '/assets/verity/verity-cover.png';

export const INTERNAL_CASE_STUDIES = [
    {
        id: 4,
        slug: 'animind',
        title: 'ANIMIND',
        displayTitle: 'AniMind',
        description: 'A social sanctuary to catalog, review, and curate your personal anime odyssey.',
        image: animindImg,
        color: '#ba0000',
        accentColor: '#e63946',
        link: '/work/animind',
        tags: ['UX Design', 'Front-end', 'UX Research'],
        category: 'UX & Engineering',
    },
    {
        id: 7,
        slug: 'teamviewer',
        title: 'TEAMVIEWER',
        displayTitle: 'TeamViewer',
        description: 'Bridging qualitative research with scalable AI operations as a UX Research Intern.',
        badge: 'Internship Report',
        image: teamviewerCoverImg,
        color: '#4361EE',
        accentColor: '#4361EE',
        link: '/work/teamviewer',
        tags: ['UX Research', 'AI Prompt Engineering', 'Heuristic Evaluation'],
        category: 'UX Research',
    },
    {
        id: 6,
        slug: 'verity',
        title: 'VERITY',
        displayTitle: 'Verity',
        description: 'The Dashboard for Quiet Luxury. An AI-driven decision engine for high-end fashion merchants.',
        image: verityImg,
        color: '#7B61FF',
        accentColor: '#7B61FF',
        link: '/work/verity',
        tags: ['UX Design', 'SaaS Dashboard', 'AI'],
        category: 'Full-Stack Design',
    },
    {
        id: 1,
        slug: 'brewquest',
        title: 'BREWQUEST',
        displayTitle: 'BrewQuest',
        description: '25+ Interviews bridging the homebrewing community.',
        image: brewQuestImg,
        color: '#FFC107',
        accentColor: '#FFC107',
        link: '/work/brewquest',
        tags: ['UX Research', 'UX Design', 'Figma'],
        category: 'UX Research',
    },
];

export function getCaseStudyContext(slug) {
    const index = INTERNAL_CASE_STUDIES.findIndex((study) => study.slug === slug);
    const safeIndex = index === -1 ? 0 : index;
    const total = INTERNAL_CASE_STUDIES.length;

    return {
        current: INTERNAL_CASE_STUDIES[safeIndex],
        prev: INTERNAL_CASE_STUDIES[(safeIndex - 1 + total) % total],
        next: INTERNAL_CASE_STUDIES[(safeIndex + 1) % total],
    };
}
