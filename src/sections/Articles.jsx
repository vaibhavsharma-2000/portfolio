import { useState, useRef, lazy, Suspense } from 'react';
import { motion as Motion } from 'framer-motion';

const ArticleModal = lazy(() => import('./ArticleModal'));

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

const Articles = () => {
    const [selectedId, setSelectedId] = useState(null);
    const [hasOpenedModal, setHasOpenedModal] = useState(false);
    const triggerRef = useRef(null);
    const selectedPub = publications.find(p => p.id === selectedId);

    const handleOpen = (id, triggerEl) => {
        triggerRef.current = triggerEl;
        setHasOpenedModal(true);
        setSelectedId(id);
    };

    return (
        <section className="pb-24 px-6 md:px-12 bg-dark">
            <div className="max-w-5xl mx-auto">
                {/* List */}
                <div className="space-y-12">
                    {publications.map((pub) => (
                        <Motion.article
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
                        </Motion.article>
                    ))}
                </div>

                {/* Lazy Modal View */}
                {(hasOpenedModal || selectedPub) && (
                    <Suspense fallback={null}>
                        <ArticleModal
                            selectedPub={selectedPub}
                            onClose={() => setSelectedId(null)}
                            triggerRef={triggerRef}
                        />
                    </Suspense>
                )}
            </div>
        </section>
    );
};

export default Articles;
