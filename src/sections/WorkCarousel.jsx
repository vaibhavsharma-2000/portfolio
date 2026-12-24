import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
// Import local assets
import animindImg from "../assets/Animind.webp";
import brewQuestImg from "../assets/Brew-Quest-Light.webp";
import recypeImg from "../assets/RecyPeCase-study.webp";
import bahnAssistImg from "../assets/BahnAssist-Case-study.webp";
import portfolioImg from "../assets/My Portfolio cover.webp";
import teamviewerCoverImg from "../assets/teamviewer/teamviewer-cover-new.webp";
const verityImg = "/assets/verity/verity-cover.webp";

const BehanceIcon = ({ className }) => (
    <svg className={className} viewBox="0 -0.5 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path fillRule="evenodd" clipRule="evenodd" d="M5.5 12V6H8.5C10.1569 6 11.5 7.34315 11.5 9C11.5 10.6569 10.1569 12 8.5 12C10.1569 12 11.5 13.3431 11.5 15C11.5 16.6569 10.1569 18 8.5 18H5.5V12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path fillRule="evenodd" clipRule="evenodd" d="M19.5 15C19.5 13.3431 18.1569 12 16.5 12C14.8431 12 13.5 13.3431 13.5 15H19.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5.5 11.25C5.08579 11.25 4.75 11.5858 4.75 12C4.75 12.4142 5.08579 12.75 5.5 12.75V11.25ZM8.5 12.75C8.91421 12.75 9.25 12.4142 9.25 12C9.25 11.5858 8.91421 11.25 8.5 11.25V12.75ZM14.25 15C14.25 14.5858 13.9142 14.25 13.5 14.25C13.0858 14.25 12.75 14.5858 12.75 15L14.25 15ZM15.4295 17.8024L15.1619 18.5031L15.4295 17.8024ZM19.295 17.5C19.5712 17.1913 19.5447 16.7172 19.236 16.441C18.9273 16.1648 18.4532 16.1913 18.177 16.5L19.295 17.5ZM18.5 10.75C18.9142 10.75 19.25 10.4142 19.25 10C19.25 9.58579 18.9142 9.25 18.5 9.25V10.75ZM14.5 9.25C14.0858 9.25 13.75 9.58579 13.75 10C13.75 10.4142 14.0858 10.75 14.5 10.75V9.25ZM5.5 12.75H8.5V11.25H5.5V12.75ZM12.75 15C12.75 16.5548 13.7095 17.9483 15.1619 18.5031L15.6971 17.1018C14.8257 16.7689 14.25 15.9328 14.25 15L12.75 15ZM15.1619 18.5031C16.6143 19.0578 18.2584 18.6588 19.295 17.5L18.177 16.5C17.5551 17.1953 16.5686 17.4347 15.6971 17.1018L15.1619 18.5031ZM18.5 9.25H14.5V10.75H18.5V9.25Z" fill="currentColor" />
    </svg>
);

const projects = [
    {
        id: 4,
        title: "ANIMIND",
        description: "A social sanctuary to catalog, review, and curate your personal anime odyssey.",
        image: animindImg,
        imageWidth: 1600,
        imageHeight: 1037,
        color: "#ba0000",
        link: "/work/animind",
        tags: ['UX Design', 'Front-end', 'UX Research'],
        category: "UX & Engineering",
    },
    {
        id: 7,
        title: "TEAMVIEWER",
        description: "Bridging qualitative research with scalable AI operations as a UX Research Intern.",
        badge: "Internship Report",
        image: teamviewerCoverImg,
        imageWidth: 1280,
        imageHeight: 720,
        color: "#4361EE",
        link: "/work/teamviewer",
        tags: ['UX Research', 'AI Prompt Engineering', 'Heuristic Evaluation'],
        category: "UX Research",
    },
    {
        id: 6,
        title: "VERITY",
        description: "The Dashboard for Quiet Luxury. An AI-driven decision engine for high-end fashion merchants.",
        image: verityImg,
        imageWidth: 1600,
        imageHeight: 1211,
        color: "#7B61FF",
        link: "/work/verity",
        tags: ['UX Design', 'SaaS Dashboard', 'AI'],
        category: "Full-Stack Design",
    },
    {
        id: 1,
        title: "BREWQUEST",
        description: "25+ Interviews bridging the homebrewing community.",
        image: brewQuestImg,
        imageWidth: 1600,
        imageHeight: 1166,
        color: "#FFC107",
        link: "/work/brewquest",
        tags: ['UX Research', 'UX Design', 'Figma'],
        category: "UX Research",
    },
    {
        id: 2,
        title: "RECY-PE",
        description: "AI algorithms optimizing recycled material sourcing.",
        image: recypeImg,
        imageWidth: 1600,
        imageHeight: 1019,
        color: "#8076A3",
        customButtons: [
            { label: "View Project", link: "https://www.behance.net/gallery/218546301/Recy-pe-AI-Solutions-for-Recyclers-(UX-Case-Study)", icon: ArrowUpRight }
        ],
        platform: "behance",
        tags: ['UX Research', 'UI Design', 'Product Strategy'],
        category: "Product Strategy",
    },
    {
        id: 5,
        title: "MY WEBSITE",
        description: "A personal portfolio website that brings all my work together.",
        image: portfolioImg,
        imageWidth: 1600,
        imageHeight: 878,
        color: "#FFC107",
        customButtons: [
            { label: "View Code", link: "https://github.com/vaibhavsharma-2000/portfolio", icon: Github }
        ],
        tags: ['UX Design', 'Front-end', 'Tailwind'],
        category: "Front-end Development",
    },
    {
        id: 3,
        title: "BAHN ASSIST",
        description: "Predictive delay alerts for DB station operators.",
        image: bahnAssistImg,
        imageWidth: 1008,
        imageHeight: 704,
        color: "#EF4444",
        customButtons: [
            { label: "View Project", link: "https://www.behance.net/gallery/208525545/DB-BahnAssist-(UX-Research-Wireframing-Prototyping)", icon: ArrowUpRight }
        ],
        platform: "behance",
        tags: ['UX Research', 'UI Design', 'Figma'],
        category: "UX Research",
    },
];

const FILTERS = [
    { id: "all", label: "All" },
    { id: "ux-research", label: "UX Research" },
    { id: "ux-design", label: "UX Design" },
    { id: "front-end", label: "Front-end" },
    { id: "ai-strategy", label: "AI & Strategy" },
];

const matchesFilter = (project, filterId) => {
    if (filterId === "all") return true;

    const searchableFields = [...project.tags, project.category].map((field) =>
        field.toLowerCase()
    );

    switch (filterId) {
        case "ux-research":
            return searchableFields.some((field) => field.includes("ux research"));
        case "ux-design":
            return searchableFields.some(
                (field) => field.includes("ux design") || field.includes("ui design")
            );
        case "front-end":
            return searchableFields.some((field) => field.includes("front-end"));
        case "ai-strategy":
            return searchableFields.some(
                (field) => /\bai\b/i.test(field) || field.includes("strategy")
            );
        default:
            return true;
    }
};

const ProjectCard = ({ project, prefersReducedMotion }) => {
    const isExternal = Boolean(project.customButtons);
    const href = isExternal ? project.customButtons[0].link : project.link;
    const ctaLabel = isExternal ? project.customButtons[0].label : "Explore Case Study";
    const CtaIcon = isExternal ? project.customButtons[0].icon : ArrowUpRight;

    const ctaClasses =
        "mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-brand transition-colors hover:text-[#ffd54f] group/cta w-fit";

    return (
        <motion.article
            layout={!prefersReducedMotion}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.25, ease: "easeOut" }}
            className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#14130e]/90 transition-all duration-200 hover:border-brand/40 hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.75)] ${
                prefersReducedMotion ? "" : "hover:-translate-y-1"
            }`}
        >
            {/* Thumbnail */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1b1914]">
                <img
                    src={project.image}
                    alt={`${project.title} project thumbnail`}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className={`h-full w-full object-cover ${
                        prefersReducedMotion
                            ? ""
                            : "transition-transform duration-300 group-hover:scale-105"
                    }`}
                />

                {project.platform === "behance" && (
                    <div
                        className="absolute top-3 right-3 rounded-full border border-white/20 bg-black/60 p-1.5 backdrop-blur-md shadow-lg"
                        title="Hosted on Behance"
                    >
                        <BehanceIcon className="h-4 w-4 text-white" />
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-serif text-xl font-bold tracking-wide text-white">
                            {project.title}
                        </h3>
                        {project.badge && (
                            <span className="rounded-full border border-brand/35 bg-brand/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand">
                                {project.badge}
                            </span>
                        )}
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-stone-400 line-clamp-2">
                        {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-stone-300"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {isExternal ? (
                    <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={ctaClasses}
                        aria-label={`${ctaLabel} — ${project.title}`}
                    >
                        <span>{ctaLabel}</span>
                        <CtaIcon
                            className={`h-3.5 w-3.5 ${
                                prefersReducedMotion
                                    ? ""
                                    : "transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                            }`}
                            aria-hidden="true"
                        />
                    </a>
                ) : (
                    <Link
                        to={href}
                        className={ctaClasses}
                        aria-label={`${ctaLabel} — ${project.title}`}
                    >
                        <span>{ctaLabel}</span>
                        <CtaIcon
                            className={`h-3.5 w-3.5 ${
                                prefersReducedMotion
                                    ? ""
                                    : "transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                            }`}
                            aria-hidden="true"
                        />
                    </Link>
                )}
            </div>
        </motion.article>
    );
};

export default function WorkCarousel() {
    const [activeFilter, setActiveFilter] = useState("all");
    const prefersReducedMotion = useReducedMotion();

    const filteredProjects = useMemo(
        () => projects.filter((project) => matchesFilter(project, activeFilter)),
        [activeFilter]
    );

    const activeFilterLabel =
        FILTERS.find((filter) => filter.id === activeFilter)?.label ?? "All";

    return (
        <section
            id="work"
            aria-label="Work and Projects"
            className="relative scroll-mt-24 bg-dark py-12 md:py-16"
        >
            <div className="mx-auto max-w-6xl px-6">
                {/* Header & Interactive Filter Chips */}
                <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                            Work &amp; Projects
                        </h2>
                        <p
                            aria-live="polite"
                            className="mt-1.5 text-xs tracking-wide text-stone-400"
                        >
                            Showing {filteredProjects.length} of {projects.length} projects
                            {activeFilter !== "all" ? ` in ${activeFilterLabel}` : ""}
                        </p>
                    </div>

                    <div
                        role="group"
                        aria-label="Filter projects by role"
                        className="flex flex-wrap items-center gap-2"
                    >
                        {FILTERS.map((filter) => {
                            const isActive = activeFilter === filter.id;
                            const count = projects.filter((project) =>
                                matchesFilter(project, filter.id)
                            ).length;

                            return (
                                <button
                                    key={filter.id}
                                    type="button"
                                    aria-pressed={isActive}
                                    onClick={() => setActiveFilter(filter.id)}
                                    className={`rounded-full px-4 py-1.5 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                                        isActive
                                            ? "bg-brand font-semibold text-dark"
                                            : "border border-white/10 bg-[#14130e]/80 font-medium text-stone-300 hover:border-white/25 hover:text-white"
                                    }`}
                                >
                                    {filter.label}
                                    {isActive ? ` (${count})` : ""}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Responsive Multi-Column Project Grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            prefersReducedMotion={prefersReducedMotion}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
