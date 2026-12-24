import { useRef, useState } from "react";
import { Section } from "./Section";
import { Code, Play, Terminal, ExternalLink } from "lucide-react";
import imgAntigravity from "../../assets/animind/a9ee5152eb2c86bb7f932a8e814bb0cbcb9cd1b7.webp";

export function HighFidelity() {
    const containerRef = useRef(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            setMousePosition({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
            });
        }
    };

    return (
        <Section className="bg-canvas">
            {/* Header Section */}
            <div className="mb-20 text-center">
                <h2 className="text-accent-text text-sm font-bold tracking-widest uppercase mb-4">
                    07 — High-Fidelity Prototyping
                </h2>
                <h3 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
                    Validating with Code
                </h3>
                <p className="text-text-secondary leading-relaxed text-lg max-w-2xl mx-auto">
                    Using "Vibe Coding" to bridge the gap between design and reality.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                {/* Left Column Content */}
                <div>
                    <div className="space-y-8">
                        <div>
                            <h4 className="text-text-primary text-xl font-bold mb-2">The Gap in Static Design</h4>
                            <p className="text-text-secondary font-light leading-relaxed">
                                Figma established the visual hierarchy, but static mocks couldn't validate the intelligence of the application. I transitioned to React to stress-test the complex logic that flat designs can't simulate.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-text-primary text-xl font-bold mb-2">The "Code as Design" Approach</h4>
                            <p className="text-text-secondary font-light leading-relaxed mb-4">
                                Using my Figma mockups as the blueprint, I utilized Google Antigravity to build a functional prototype. This allowed me to fine-tune the UX in the browser:
                            </p>
                            <ul className="space-y-4 pl-4 border-l border-border-hairline">
                                <li>
                                    <strong className="text-text-primary block text-sm">Real-Time Data Orchestration</strong>
                                    <span className="text-text-secondary font-light">
                                        I integrated the Gemini AI and AniList APIs to verify that visual inputs actually translated into accurate, high-quality anime recommendations, ensuring the "Vibe Search" delivered on its user promise.
                                    </span>
                                </li>
                                <li>
                                    <strong className="text-text-primary block text-sm">Motion Physics</strong>
                                    <span className="text-text-secondary font-light">
                                        I iterated on the "Spotlight" hero animation using Framer Motion, smoothing out the easing curves to ensure the "System Scan" effect felt organic, not robotic.
                                    </span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-surface p-6 rounded-lg border border-border-hairline">
                            <h4 className="text-accent-text font-bold text-sm uppercase tracking-widest mb-2">The Result</h4>
                            <p className="text-text-secondary font-light text-sm italic mb-4">
                                "A fully responsive, deployed application that functions exactly as designed—proving that Vibe Coding is a powerful, viable pathway for designers to build the products they envision without relying solely on developer handoffs."
                            </p>

                            <div className="pt-2 border-t border-border-hairline">
                                <a
                                    href="https://animind-v2.vercel.app"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="min-h-11 py-2.5 rounded-lg inline-flex items-center gap-2 text-accent-text text-sm font-bold uppercase tracking-widest hover:text-text-primary transition-colors group w-fit"
                                >
                                    Check out the live site
                                    <ExternalLink className="w-4 h-4 transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Interactive Demo Area */}
                <div className="sticky top-24 space-y-8">
                    {/* Spotlight Demo */}
                    <div>
                        <div className="relative mb-4">
                            <div className="absolute -top-4 -left-4 bg-surface-elevated border border-border-hairline px-4 py-2 rounded-full flex items-center gap-2 z-20 shadow-elevation-md">
                                <Code className="w-4 h-4 text-accent-text" />
                                <span className="text-xs text-text-primary font-mono uppercase">Live Interaction Demo</span>
                            </div>
                        </div>

                        <div
                            ref={containerRef}
                            onMouseMove={handleMouseMove}
                            className="w-full aspect-square md:aspect-video bg-surface rounded-xl border border-border-hairline relative overflow-hidden group cursor-crosshair shadow-elevation-lg"
                        >
                            {/* Subtle interactive pointer highlight */}
                            <div
                                className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
                                style={{
                                    background: `radial-gradient(480px circle at ${mousePosition.x}px ${mousePosition.y}px, var(--color-accent-surface), transparent 45%)`
                                }}
                            />

                            {/* Content to Reveal */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center p-8 border border-border-hairline bg-canvas/90 rounded-2xl max-w-xs shadow-elevation-md">
                                    <div className="w-12 h-12 bg-accent-fill text-accent-on-fill rounded-full mx-auto mb-4 flex items-center justify-center shadow-elevation-sm">
                                        <Play className="w-6 h-6 ml-1" />
                                    </div>
                                    <h4 className="text-text-primary font-bold mb-2">System Scan</h4>
                                    <p className="text-xs text-text-secondary">Hover to test the spotlight physics.</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 text-center">
                            <p className="text-text-muted text-xs uppercase tracking-widest">Framer Motion • React • Tailwind</p>
                        </div>
                    </div>

                    {/* Antigravity Image */}
                    <div className="relative">
                        <div className="absolute -top-3 -right-3 bg-surface-elevated border border-border-hairline px-3 py-1 rounded-md flex items-center gap-2 z-20 shadow-elevation-md">
                            <Terminal className="w-3 h-3 text-accent-text" />
                            <span className="text-[10px] text-text-primary font-mono uppercase">Antigravity Editor</span>
                        </div>
                        <div className="bg-surface p-1 rounded-xl border border-border-hairline overflow-hidden">
                            <img src={imgAntigravity} alt="Google Antigravity Editor" width={1916} height={1157} loading="lazy" decoding="async" className="w-full h-auto rounded-lg opacity-90 hover:opacity-100 transition-opacity" />
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}
