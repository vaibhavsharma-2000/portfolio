import { Fragment } from 'react';
import SectionHeader from '../components/SectionHeader';

const paragraphs = [
    "I design by understanding people first, whether that's through a deep-dive research session or a conversation over a meal I've just cooked. With a foundation in Psychology and an MSc in Usability Engineering, I look past the visual layer to solve for human behavior and system logic.",
    "I am a firm believer that the future of design is not found in static prototypes but in living, working applications. I've recently started working as a Working Student in UX Design at PwC Deutschland in Stuttgart, supporting internal design and research efforts alongside AI-driven workflows.",
    "When I'm not at my desk, you'll likely find me traveling to gain new perspectives or cooking with the same trial and error logic I use in design. I'm an outgoing collaborator who believes the best products and the best stories are built together."
];

const highlightWords = new Set([
    "psychology", "usability", "engineering", "human", "behavior", "system",
    "logic", "deep-dive", "research", "pwc", "deutschland", "stuttgart",
    "ai-driven", "workflows", "product", "impact", "design",
    "prototypes", "applications", "collaborator", "perspectives",
    "trial", "error"
]);

const Bridge = () => {
    return (
        <section
            id="about"
            className="relative bg-dark scroll-mt-24 pb-20 md:pb-28"
        >
            <SectionHeader title="About me" />

            <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
                <div className="text-base md:text-xl font-sans leading-[1.8] tracking-tight text-white/90 font-medium">
                    {paragraphs.map((paragraph, pIdx) => {
                        const words = paragraph.split(" ");
                        return (
                            <p key={pIdx} className="mb-8 md:mb-10 last:mb-0">
                                {words.map((word, i) => {
                                    const cleanWord = word.toLocaleLowerCase().replace(/[.,]/g, "");
                                    const isHighlight = highlightWords.has(cleanWord);
                                    const trailingSpace = i < words.length - 1 ? " " : "";

                                    return (
                                        <Fragment key={`${pIdx}-${i}`}>
                                            {isHighlight ? (
                                                <span className="text-brand font-bold">{word}</span>
                                            ) : (
                                                word
                                            )}
                                            {trailingSpace}
                                        </Fragment>
                                    );
                                })}
                            </p>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Bridge;
