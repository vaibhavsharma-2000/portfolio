import { motion, useReducedMotion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';

const PARAGRAPHS = [
    "I design by understanding people first, whether that's through a deep-dive research session or a conversation over a meal I've just cooked. With a foundation in Psychology and an MSc in Usability Engineering, I look past the visual layer to solve for human behavior and system logic.",
    "I am a firm believer that the future of design is not found in static prototypes but in living, working applications. I've recently started working as a Working Student in UX Design at PwC Deutschland in Stuttgart, supporting internal design and research efforts alongside AI-driven workflows.",
    "When I'm not at my desk, you'll likely find me traveling to gain new perspectives or cooking with the same trial and error logic I use in design. I'm an outgoing collaborator who believes the best products and the best stories are built together.",
];

const HIGHLIGHT_WORDS = new Set([
    "psychology", "usability", "engineering", "human", "behavior", "system",
    "logic", "deep-dive", "research", "pwc", "deutschland", "stuttgart",
    "ai-driven", "workflows", "product", "impact", "design",
    "prototypes", "applications", "collaborator", "perspectives",
    "trial", "error",
]);

const Bridge = () => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            id="about"
            aria-label="About me"
            className="relative bg-[#0a0a0a] pb-16 md:pb-24"
        >
            <SectionHeader title="About me" />

            <div className="mx-auto max-w-4xl px-6 md:px-12 text-center">
                <div className="space-y-6 md:space-y-8 text-base md:text-xl font-sans leading-[1.8] tracking-tight">
                    {PARAGRAPHS.map((paragraph, pIdx) => (
                        <motion.p
                            key={pIdx}
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: shouldReduceMotion ? 0 : 0.45,
                                delay: shouldReduceMotion ? 0 : pIdx * 0.08,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="text-white/90 font-medium"
                        >
                            {paragraph.split(' ').map((word, wIdx, arr) => {
                                const cleanWord = word.toLocaleLowerCase().replace(/[.,]/g, '');
                                const isHighlight = HIGHLIGHT_WORDS.has(cleanWord);
                                return (
                                    <span key={`${pIdx}-${wIdx}`}>
                                        <span className={isHighlight ? 'text-[#FFC107] font-bold' : undefined}>
                                            {word}
                                        </span>
                                        {wIdx < arr.length - 1 ? ' ' : ''}
                                    </span>
                                );
                            })}
                        </motion.p>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Bridge;
