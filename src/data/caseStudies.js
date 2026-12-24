import animindImg from '../assets/Animind.webp';
import brewQuestImg from '../assets/Brew-Quest-Light.webp';
import teamviewerCoverImg from '../assets/teamviewer/teamviewer-cover-new.webp';

const verityImg = '/assets/verity/verity-cover.webp';

export const INTERNAL_CASE_STUDIES = [
    {
        id: 4,
        slug: 'animind',
        title: 'ANIMIND',
        displayTitle: 'AniMind',
        description: 'A social sanctuary to catalog, review, and curate your personal anime odyssey.',
        image: animindImg,
        imageWidth: 1600,
        imageHeight: 1037,
        color: '#ba0000',
        accentColor: '#FF8593',
        dotClass: 'bg-status-danger',
        tagClass: 'border-status-danger/40 text-status-danger',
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
        imageWidth: 1280,
        imageHeight: 720,
        color: '#4361EE',
        accentColor: '#93B4FF',
        dotClass: 'bg-status-info',
        tagClass: 'border-status-info/40 text-status-info',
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
        imageWidth: 1600,
        imageHeight: 1211,
        color: '#7B61FF',
        accentColor: '#C4B5FD',
        dotClass: 'bg-status-info',
        tagClass: 'border-status-info/40 text-status-info',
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
        imageWidth: 1600,
        imageHeight: 1166,
        color: '#FFC107',
        accentColor: '#FCD34D',
        dotClass: 'bg-accent-fill',
        tagClass: 'border-accent-border text-accent-text',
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
