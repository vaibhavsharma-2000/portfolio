import { useRef, useState, useCallback } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight, Github, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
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

const GAP_FRACTION = 0.03;

/* ─── Single Rolodex Card ─── */
const RolodexCard = ({ project, index, scrollYProgress, total, isActive }) => {
    // Each card gets a segment with dead space (gap) between cards
    // Layout: [enter flip][hold][exit flip][gap][next card...]
    const usablePerCard = (1 - GAP_FRACTION * (total - 1)) / total;
    const start = index * (usablePerCard + GAP_FRACTION);
    const end = start + usablePerCard;

    const enterEnd = start + usablePerCard * 0.2;    // 20% of card time for enter flip
    const exitStart = end - usablePerCard * 0.2;     // 20% of card time for exit flip

    // 3D Rolodex flip — NO fade, fully visible at all angles
    // Enter: rotateX 90° → 0° | Hold: 0° | Exit: 0° → -90°
    const rotateX = useTransform(
        scrollYProgress,
        [start, enterEnd, exitStart, end],
        [90, 0, 0, -90]
    );

    // Visibility: hard on/off (no fade) — card appears at start, disappears at end
    // Use a step function: invisible outside range, fully visible inside
    const visibility = useTransform(
        scrollYProgress,
        [start - 0.001, start, end, end + 0.001],
        [0, 1, 1, 0]
    );

    const getLink = () => {
        if (project.customButtons) return project.customButtons[0].link;
        return project.link;
    };

    const isExternal = !!project.customButtons;
    const linkProps = isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {};

    return (
        <motion.div
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${total}: ${project.title}`}
            aria-hidden={!isActive}
            inert={!isActive}
            style={{
                rotateX,
                opacity: visibility,
                visibility: isActive ? "visible" : "hidden",
                pointerEvents: isActive ? "auto" : "none",
                transformOrigin: "center center",
            }}
            className="absolute inset-0 flex flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#141414] shadow-2xl"
        >
            {/* Image Wrapper - Centered and Contained */}
            <div className="absolute inset-0 p-8 md:p-12 lg:p-16 flex items-center justify-center">
                <img
                    src={project.image}
                    alt={project.title}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="max-w-full max-h-full w-auto h-auto object-contain rounded-xl shadow-2xl"
                />
            </div>

            {/* Bottom Gradient for text readability */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent pointer-events-none" />

            {/* Behance Badge */}
            {project.platform === "behance" && (
                <div className="absolute top-5 right-5 z-20">
                    <div className="bg-black/50 backdrop-blur-md p-2 rounded-full border border-white/20 shadow-lg">
                        <BehanceIcon className="w-5 h-5 text-white" />
                    </div>
                </div>
            )}

            {/* Custom Badge */}
            {project.badge && (
                <div className="absolute top-5 right-5 md:top-6 md:right-6 z-20">
                    <div className="bg-black/40 backdrop-blur-md px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-white/10 flex items-center shadow-xl">
                        <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full mr-2" style={{ backgroundColor: project.color }} />
                        <span className="text-[8px] md:text-[9px] font-bold text-white/80 uppercase tracking-widest">
                            {project.badge}
                        </span>
                    </div>
                </div>
            )}

            {/* Card Content */}
            <div className="relative z-20 flex flex-col md:flex-row w-full items-end justify-between p-6 md:p-10 lg:p-12 gap-6">
                <div className="flex-1">


                    {/* Title */}
                    <h3 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-2 leading-tight">
                        {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-white/60 text-sm md:text-base max-w-md leading-relaxed hidden md:block">
                        {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-4">
                        {project.tags.map((tag, i) => (
                            <span
                                key={i}
                                style={{ borderColor: `${project.color}50`, color: `${project.color}` }}
                                className="px-3 py-1 text-[8px] md:text-[9px] font-bold uppercase tracking-widest border rounded-full bg-black/30 backdrop-blur-sm"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* CTA Button */}
                <a
                    href={getLink()}
                    tabIndex={isActive ? 0 : -1}
                    {...linkProps}
                    className="group/btn flex items-center gap-3 rounded-full bg-white px-6 md:px-8 py-3 md:py-4 text-sm font-bold text-black uppercase tracking-wider transition-all hover:bg-brand hover:scale-105 hover:shadow-[0_0_25px_rgba(255,193,7,0.3)] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
                    aria-label={`${project.customButtons ? project.customButtons[0].label : "Explore Case Study"} — ${project.title}`}
                >
                    {project.customButtons ? project.customButtons[0].label : "Explore Case Study"}
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden="true" />
                </a>
            </div>
        </motion.div>
    );
};

/* ─── Main Section ─── */
export default function WorkCarousel() {
    const containerRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const total = projects.length;
    const usablePerCard = (1 - GAP_FRACTION * (total - 1)) / total;
    const step = usablePerCard + GAP_FRACTION;

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const nextIndex = Math.min(
            total - 1,
            Math.max(0, Math.floor((latest + GAP_FRACTION / 2) / step))
        );
        setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
    });

    const scrollToProject = useCallback(
        (targetIndex) => {
            const clamped = Math.min(total - 1, Math.max(0, targetIndex));
            setActiveIndex(clamped);

            const container = containerRef.current;
            if (!container) return;

            const rect = container.getBoundingClientRect();
            const containerTop = window.scrollY + rect.top;
            const scrollableDistance = Math.max(0, container.offsetHeight - window.innerHeight);
            const targetProgress = clamped * step + usablePerCard * 0.5;
            const targetY = containerTop + targetProgress * scrollableDistance;

            window.scrollTo({
                top: targetY,
                behavior: "smooth",
            });
        },
        [step, total, usablePerCard]
    );

    const activeProject = projects[activeIndex] || projects[0];

    return (
        <section
            ref={containerRef}
            id="work"
            aria-roledescription="carousel"
            aria-label="Work and Projects"
            className="relative bg-[#0a0a0a]"
            style={{ height: `${(projects.length + 1) * 100}vh` }}
        >
            {/* The Sticky Viewport — locks to screen while user scrolls */}
            <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden">

                {/* Section Header */}
                <div className="absolute top-0 w-full z-30 pointer-events-none">
                    <SectionHeader title="Work & Projects" />
                </div>

                {/* Live announcement for assistive technology */}
                <div className="sr-only" aria-live="polite" aria-atomic="true">
                    {`Showing project ${activeIndex + 1} of ${total}: ${activeProject.title}`}
                </div>

                {/* Layer 2: The 3D Card Stack */}
                <div
                    className="relative z-10 w-[92vw] md:w-[85vw] lg:w-full lg:max-w-5xl aspect-[3/4] md:aspect-video mt-28 md:mt-32"
                    style={{ perspective: '1200px' }}
                >
                    {projects.map((project, index) => (
                        <RolodexCard
                            key={project.id}
                            project={project}
                            index={index}
                            scrollYProgress={scrollYProgress}
                            total={total}
                            isActive={activeIndex === index}
                        />
                    ))}
                </div>

                {/* Keyboard-accessible Carousel Controls */}
                <div className="relative z-30 mt-5 flex items-center gap-4 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10">
                    <button
                        type="button"
                        onClick={() => scrollToProject(activeIndex - 1)}
                        disabled={activeIndex === 0}
                        aria-label="Previous project"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white/80 hover:text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        <span className="hidden sm:inline">Prev</span>
                    </button>

                    <span className="text-xs font-mono text-white/60 tabular-nums" aria-hidden="true">
                        {activeIndex + 1} / {total}
                    </span>

                    <button
                        type="button"
                        onClick={() => scrollToProject(activeIndex + 1)}
                        disabled={activeIndex === total - 1}
                        aria-label="Next project"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white/80 hover:text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                        <span className="hidden sm:inline">Next</span>
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                </div>

                {/* Slide Indicator Buttons */}
                <div
                    role="group"
                    aria-label="Choose a project slide"
                    className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 flex flex-col gap-2.5 z-30"
                >
                    {projects.map((project, index) => {
                        const isCurrent = activeIndex === index;
                        return (
                            <button
                                key={project.id}
                                type="button"
                                onClick={() => scrollToProject(index)}
                                aria-label={`Show project ${index + 1}: ${project.title}`}
                                aria-current={isCurrent ? "true" : undefined}
                                className="p-1.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                            >
                                <span
                                    aria-hidden="true"
                                    className={`block w-2 h-2 rounded-full bg-brand transition-all duration-300 ${
                                        isCurrent ? "opacity-100 scale-125 shadow-[0_0_8px_#FFC107]" : "opacity-25 scale-75 hover:opacity-60"
                                    }`}
                                />
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
