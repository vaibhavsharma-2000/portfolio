import { motion, useReducedMotion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';

const paragraphs = [
    "I design by understanding people first, whether that's through a deep-dive research session or a conversation over a meal I've just cooked. With a foundation in Psychology and an MSc in Usability Engineering, I look past the visual layer to solve for human behavior and system logic.",
    "I am a firm believer that the future of design is not found in static prototypes but in living, working applications. I've recently started working as a Working Student in UX Design at PwC Deutschland in Stuttgart, supporting internal design and research efforts alongside AI-driven workflows.",
    "When I'm not at my desk, you'll likely find me traveling to gain new perspectives or cooking with the same trial and error logic I use in design. I'm an outgoing collaborator who believes the best products and the best stories are built together.",
];

const highlightWords = new Set([
    'psychology',
    'usability',
    'engineering',
    'human',
    'behavior',
    'system',
    'logic',
    'deep-dive',
    'research',
    'pwc',
    'deutschland',
    'stuttgart',
    'ai-driven',
    'workflows',
    'product',
    'impact',
    'design',
    'prototypes',
    'applications',
    'collaborator',
    'perspectives',
    'trial',
    'error',
]);

const renderHighlightedParagraph = (paragraph) => {
    const words = paragraph.split(' ');
    return words.map((word, index) => {
        const cleanWord = word.toLowerCase().replace(/[.,]/g, '');
        const isHighlight = highlightWords.has(cleanWord);
        return (
            <span key={index}>
                <span className={isHighlight ? 'text-brand font-semibold' : 'text-white/90'}>
                    {word}
                </span>
                {index < words.length - 1 ? ' ' : ''}
            </span>
        );
    });
};

const Bridge = () => {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section id="about" aria-label="About me" className="relative scroll-mt-24 bg-dark pb-16 md:pb-24">
            <SectionHeader title="About me" />

            <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5, ease: 'easeOut' }}
                className="mx-auto max-w-4xl px-6 md:px-12 text-center"
            >
                <div className="space-y-6 md:space-y-8 text-base md:text-xl font-sans leading-[1.8] tracking-tight">
                    {paragraphs.map((paragraph, index) => (
                        <p key={index}>{renderHighlightedParagraph(paragraph)}</p>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Bridge;
