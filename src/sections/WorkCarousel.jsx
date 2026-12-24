import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Github } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { INTERNAL_CASE_STUDIES } from "../data/caseStudies";
// Import local assets for external projects
import recypeImg from "../assets/RecyPeCase-study.webp";
import bahnAssistImg from "../assets/BahnAssist-Case-study.webp";
import portfolioImg from "../assets/My Portfolio cover.webp";

const externalProjects = [
    {
        id: 2,
        title: "RECY-PE",
        description: "AI algorithms optimizing recycled material sourcing.",
        image: recypeImg,
        imageWidth: 1600,
        imageHeight: 1019,
        color: "#8076A3",
        link: "https://www.behance.net/gallery/218546301/Recy-pe-AI-Solutions-for-Recyclers-(UX-Case-Study)",
        platform: "behance",
        ctaLabel: "View on Behance",
        tags: ["UX Research", "UI Design", "Product Strategy"],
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
        link: "https://github.com/vaibhavsharma-2000/portfolio",
        platform: "github",
        ctaLabel: "View Code",
        tags: ["UX Design", "Front-end", "Tailwind"],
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
        link: "https://www.behance.net/gallery/208525545/DB-BahnAssist-(UX-Research-Wireframing-Prototyping)",
        platform: "behance",
        ctaLabel: "View on Behance",
        tags: ["UX Research", "UI Design", "Figma"],
        category: "UX Research",
    },
];

const projects = [
    ...INTERNAL_CASE_STUDIES.map((study) => ({
        ...study,
        isExternal: false,
        destinationBadge: study.badge
            ? `Case Study · ${study.badge.replace(/\s*Report$/i, "")}`
            : "Case Study",
        ctaLabel: "Explore Case Study",
    })),
    ...externalProjects.map((project) => ({
        ...project,
        isExternal: true,
        destinationBadge: project.platform === "github" ? "GitHub" : "Behance",
    })),
];

const CATEGORY_ORDER = [
    "All",
    "UX Research",
    "UX & Engineering",
    "Full-Stack Design",
    "Product Strategy",
    "Front-end Development",
];

const categories = CATEGORY_ORDER.filter(
    (category) =>
        category === "All" || projects.some((project) => project.category === category)
);

function ProjectCard({ project }) {
    const isGitHub = project.platform === "github";

    const ctaContent = (
        <>
            {isGitHub && <Github className="w-4 h-4 shrink-0" aria-hidden="true" />}
            <span>{project.ctaLabel}</span>
            {!isGitHub && (
                <ArrowUpRight
                    className="w-4 h-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover/btn:translate-x-0.5 motion-safe:group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                />
            )}
        </>
    );

    const ctaClassName = project.isExternal
        ? "group/btn inline-flex w-full min-h-11 items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase rounded-full bg-transparent text-zinc-100 border border-white/20 hover:border-white/50 hover:bg-white/5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        : "group/btn inline-flex w-full min-h-11 items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold tracking-[0.08em] uppercase rounded-full bg-white text-zinc-950 hover:bg-brand transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

    return (
        <article className="group relative flex flex-col justify-between rounded-2xl bg-[#121215] border border-white/10 overflow-hidden transition-all duration-300 motion-safe:hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.75)]">
            <div>
                {/* Card Thumbnail & Top-Right Destination Badge */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                    <img
                        src={project.image}
                        alt={`${project.title} project preview`}
                        width={project.imageWidth}
                        height={project.imageHeight}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="h-full w-full object-cover object-center transition-transform duration-500 motion-safe:group-hover:scale-105"
                    />
                    <span
                        className={
                            project.isExternal
                                ? "absolute top-3.5 right-3.5 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase rounded-full bg-zinc-950/85 backdrop-blur-md text-zinc-200 border border-white/20"
                                : "absolute top-3.5 right-3.5 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase rounded-full bg-zinc-950/85 backdrop-blur-md text-amber-300 border border-amber-400/30"
                        }
                    >
                        {project.destinationBadge}
                    </span>
                </div>

                {/* Card Content */}
                <div className="p-6 pb-4">
                    <h3 className="font-serif text-2xl font-semibold tracking-tight text-white">
                        {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        {project.description}
                    </p>

                    {/* Discipline Tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] uppercase rounded-full bg-white/[0.04] text-zinc-300 border border-white/15"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Card Footer Action */}
            <div className="px-6 pb-6 pt-2">
                {project.isExternal ? (
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={ctaClassName}
                        aria-label={`${project.ctaLabel} — ${project.title} (opens in new tab)`}
                    >
                        {ctaContent}
                    </a>
                ) : (
                    <Link
                        to={project.link}
                        className={ctaClassName}
                        aria-label={`${project.ctaLabel} — ${project.title}`}
                    >
                        {ctaContent}
                    </Link>
                )}
            </div>
        </article>
    );
}

export default function WorkCarousel() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects = useMemo(() => {
        if (activeCategory === "All") return projects;
        return projects.filter((project) => project.category === activeCategory);
    }, [activeCategory]);

    return (
        <section
            id="work"
            aria-label="Work and Projects"
            className="relative bg-[#0a0a0a] pb-24 scroll-mt-20"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                {/* Section Header */}
                <SectionHeader
                    title="Work & Projects"
                    className="pt-4 pb-8 md:pt-6 md:pb-10"
                />

                {/* Category Filter Bar */}
                <div
                    role="group"
                    aria-label="Filter projects by discipline"
                    className="mb-10 md:mb-12 flex flex-wrap items-center justify-center gap-2.5"
                >
                    {categories.map((category) => {
                        const isActive = activeCategory === category;
                        const count =
                            category === "All"
                                ? projects.length
                                : projects.filter((project) => project.category === category).length;

                        return (
                            <button
                                key={category}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() => setActiveCategory(category)}
                                className={
                                    isActive
                                        ? "min-h-10 px-4 py-2 text-xs font-semibold tracking-wide rounded-full bg-brand text-dark border border-brand transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                                        : "min-h-10 px-4 py-2 text-xs font-medium tracking-wide rounded-full bg-white/[0.03] text-zinc-300 border border-white/10 hover:border-white/25 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                                }
                            >
                                {isActive ? `${category} (${count})` : category}
                            </button>
                        );
                    })}
                </div>

                {/* Live status announcement for assistive technology */}
                <div className="sr-only" aria-live="polite" aria-atomic="true">
                    {`Showing ${filteredProjects.length} ${filteredProjects.length === 1 ? "project" : "projects"} in ${activeCategory}`}
                </div>

                {/* Responsive Project Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {filteredProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
}
