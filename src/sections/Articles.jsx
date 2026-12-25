import { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';
import { ScrollRegion } from '../components/ui';

const publications = [
    {
        id: "pub-1",
        title: "Does social networking usage impact body self-image in late adolescents?",
        reference: "Published in Mukt Shabd Journal, XIII(I), 1191-1202 (2024). DOI: 10.0014.MSJ.2024.V1311.0086781.12127.",
        description: "This research investigates the psychological impact of social networking on adolescent body image, leveraging quantitative methods and statistical analysis.",
        fullUrl: "https://drive.google.com/file/d/13rB0KUVFGhyOwCRZHVTHAiTwMQxmqQGT/view?usp=sharing"
    },
    {
        id: "pub-2",
        title: "“Letterboxd for Anime” in 3 days: The Reality of Building with Gemini, Stitch, and Antigravity.",
        reference: "Published on Medium (2026).",
        description: "A candid retrospective on building 'Animind'— a vibe-based anime discovery platform in under a week. This article breaks down how a UX Designer leveraged AI tools like Gemini and Antigravity to ship a full-stack application, exploring the reality of the AI-assisted design-to-code workflow.",
        fullUrl: "https://medium.com/@vaibhavsharmaux/letterboxd-for-anime-in-a-week-the-reality-of-building-with-gemini-stitch-and-antigravity-2a8d9743be29"
    },
    {
        id: "pub-3",
        title: "I Leaked My API Key So You Don't Have To: The Reality of \"Vibe Coding\"",
        reference: "Published on Medium (2026).",
        description: "A candid look at the hidden pitfalls of AI \"vibe coding,\" from leaked API keys to hallucinated code. It highlights why human technical literacy remains essential to cross the finish line.",
        fullUrl: "https://medium.com/@vaibhavsharmaux/i-leaked-my-api-key-so-you-dont-have-to-the-reality-of-vibe-coding-859c05046fef"
    },
    /* 
    HOW TO ADD A NEW ARTICLE:
    1. Copy the template object below.
    2. Paste it after the last article object above.
    3. Update the fields:
        - id: Must be unique (e.g., "pub-2")
        - title: The headline of your research/article
        - reference: Journal name, volume, year, DOI, etc.
        - description: A short abstract or summary (appears in the modal)
        - fullUrl: Link to the PDF or publication website
    
    TEMPLATE:
    {
        id: "pub-x",
        title: "Your Future Article Title",
        reference: "Journal Name, Vol(Issue), Page Range (Year). DOI: XXXX",
        description: "Your abstract goes here. Describe the core investigation, methods, and findings in 1-3 sentences.",
        fullUrl: "https://your-link-here.com"
    },
    */
];

const MagneticButton = ({ children, url }) => {
    const ref = useRef(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        const centerX = left + width / 2;
        const centerY = top + height / 2;
        const distanceX = clientX - centerX;
        const distanceY = clientY - centerY;

        const magneticPower = 0.4;
        mouseX.set(distanceX * magneticPower);
        mouseY.set(distanceY * magneticPower);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <motion.a
            ref={ref}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x, y }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand text-dark font-sans font-bold rounded-full transition-shadow duration-300 hover:shadow-[0_0_25px_rgba(255,193,7,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
        >
            {children}
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                <path d="M3.64645 11.3536C3.45118 11.5488 3.45118 11.8655 3.64645 12.0607C3.84171 12.2559 4.15829 12.2559 4.35355 12.0607L3.64645 11.3536ZM11.1213 4.87868C11.1213 4.60254 10.8975 4.37868 10.6213 4.37868L6.12132 4.37868C5.84518 4.37868 5.62132 4.60254 5.62132 4.87868C5.62132 5.15482 5.84518 5.37868 6.12132 5.37868L10.1213 5.37868L10.1213 9.37868C10.1213 9.65482 10.3452 9.87868 10.6213 9.87868C10.8975 9.87868 11.1213 9.65482 11.1213 9.37868L11.1213 4.87868ZM4.35355 12.0607L10.9749 5.43934L10.2678 4.73223L3.64645 11.3536L4.35355 12.0607Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
        </motion.a>
    );
};

const Articles = () => {
    const [selectedId, setSelectedId] = useState(null);
    const triggerRef = useRef(null);
    const selectedPub = publications.find(p => p.id === selectedId);

    const handleOpen = (id, triggerEl) => {
        triggerRef.current = triggerEl;
        setSelectedId(id);
    };

    return (
        <section className="pb-24 px-6 md:px-12 bg-dark">
            <div className="max-w-5xl mx-auto">
                {/* List */}
                <div className="space-y-12">
                    {publications.map((pub) => (
                        <motion.article
                            key={pub.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="border-b border-white/5 pb-12"
                        >
                            <button
                                type="button"
                                onClick={(e) => handleOpen(pub.id, e.currentTarget)}
                                aria-haspopup="dialog"
                                className="w-full text-left group cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4 focus-visible:ring-offset-dark"
                            >
                                <span className="flex items-start gap-4">
                                    <span aria-hidden="true" className="mt-2 w-2 h-2 rounded-full bg-brand flex-shrink-0 shadow-[0_0_8px_#FFC107]" />
                                    <span className="block text-[18px] md:text-[24px] font-sans font-medium text-white group-hover:text-brand group-focus-visible:text-brand transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(255,193,7,0.3)] leading-tight max-w-4xl">
                                        {pub.title}
                                    </span>
                                </span>
                                <span className="mt-4 ml-6 flex flex-col md:flex-row md:items-center gap-4 text-neutral-500 text-sm font-sans">
                                    <span>{pub.reference.split('.')[0]}</span>
                                    <span aria-hidden="true" className="hidden md:block w-1.5 h-1.5 rounded-full bg-white/10" />
                                    <span className="text-neutral-600">Click to read more</span>
                                </span>
                            </button>
                        </motion.article>
                    ))}
                </div>

                {/* Modal View */}
                <Dialog.Root
                    open={Boolean(selectedPub)}
                    onOpenChange={(open) => {
                        if (!open) setSelectedId(null);
                    }}
                >
                    <AnimatePresence>
                        {selectedPub && (
                            <Dialog.Portal forceMount key={selectedPub.id}>
                                <Dialog.Overlay asChild forceMount>
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md data-[state=closed]:pointer-events-none"
                                    />
                                </Dialog.Overlay>
                                <div className="fixed inset-0 z-[101] flex items-center justify-center px-4 py-8 pointer-events-none">
                                    <Dialog.Content
                                        asChild
                                        forceMount
                                        aria-modal="true"
                                        onCloseAutoFocus={(event) => {
                                            event.preventDefault();
                                            triggerRef.current?.focus();
                                        }}
                                    >
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.96, y: 12 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.96, y: 12 }}
                                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                            className="pointer-events-auto data-[state=closed]:pointer-events-none w-full max-w-[360px] sm:max-w-2xl max-h-[85dvh] bg-[#181818]/95 backdrop-blur-xl border border-white/10 rounded-[28px] shadow-2xl flex flex-col overflow-hidden focus:outline-none"
                                        >
                                            {/* Pinned Header */}
                                            <div className="px-6 pt-6 pb-5 md:px-10 md:pt-8 md:pb-6 border-b border-white/10 flex items-start justify-between gap-4 shrink-0">
                                                <Dialog.Title asChild>
                                                    <h3 className="text-[22px] md:text-3xl font-sans font-bold tracking-tight text-white leading-[1.25] pr-2">
                                                        {selectedPub.title}
                                                    </h3>
                                                </Dialog.Title>
                                                <Dialog.Close asChild>
                                                    <motion.button
                                                        type="button"
                                                        aria-label="Close publication details"
                                                        whileHover={{ rotate: 90 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/10 text-neutral-300 hover:bg-white/15 hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
                                                    >
                                                        <svg
                                                            width="18"
                                                            height="18"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            aria-hidden="true"
                                                        >
                                                            <line x1="18" y1="6" x2="6" y2="18" />
                                                            <line x1="6" y1="6" x2="18" y2="18" />
                                                        </svg>
                                                    </motion.button>
                                                </Dialog.Close>
                                            </div>

                                            {/* Scrollable Middle Body */}
                                            <ScrollRegion
                                                orientation="vertical"
                                                label="Publication details"
                                                className="modal-scroll-body px-6 py-5 md:px-10 md:py-6 flex-1 min-h-0"
                                            >
                                                <div className="bg-[#222222] border border-white/10 rounded-2xl p-4">
                                                    <p className="text-brand text-[11px] font-semibold tracking-[0.14em] uppercase">
                                                        Reference
                                                    </p>
                                                    <p className="text-neutral-300 italic font-sans text-sm md:text-base mt-1.5 leading-relaxed">
                                                        {selectedPub.reference}
                                                    </p>
                                                </div>

                                                <div className="mt-6">
                                                    <p className="text-neutral-400 font-sans text-[11px] font-semibold tracking-[0.16em] uppercase mb-3">
                                                        Abstract
                                                    </p>
                                                    <Dialog.Description asChild>
                                                        <p className="text-neutral-200 font-sans text-[15px] md:text-lg leading-[1.6] font-normal">
                                                            {selectedPub.description}
                                                        </p>
                                                    </Dialog.Description>
                                                </div>
                                            </ScrollRegion>

                                            {/* Pinned Footer */}
                                            <div className="px-6 pt-4 pb-5 md:px-10 md:py-6 border-t border-white/10 flex flex-col items-center shrink-0">
                                                <MagneticButton url={selectedPub.fullUrl}>
                                                    View Full Publication
                                                </MagneticButton>
                                                <p className="text-neutral-500 text-xs mt-3 tracking-wide font-sans">
                                                    Press Esc to close
                                                </p>
                                            </div>
                                        </motion.div>
                                    </Dialog.Content>
                                </div>
                            </Dialog.Portal>
                        )}
                    </AnimatePresence>
                </Dialog.Root>
            </div>
        </section>
    );
};

export default Articles;
