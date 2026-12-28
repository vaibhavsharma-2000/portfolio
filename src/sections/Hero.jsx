import { motion, useReducedMotion } from 'framer-motion';

const Hero = () => {
    const prefersReducedMotion = useReducedMotion();
    return (
        <section className="relative h-[115vh] bg-canvas overflow-hidden">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center">

                {/* --- BACKGROUND SWEEP ANIMATION --- */}
                <motion.div
                    initial={{ y: '-100%' }}
                    animate={{ y: '0%' }}
                    transition={{
                        duration: 1.5,
                        ease: [0.22, 1, 0.36, 1] // Expo out
                    }}
                    className="absolute inset-0 z-0 bg-gradient-to-b from-accent-surface via-canvas to-canvas"
                />

                {/* --- HERO CONTENT --- */}
                <div className="relative z-10 text-center px-6">
                    <div>
                        <motion.span
                            initial={{ y: 12 }}
                            animate={{ y: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="inline-block mb-6 px-3.5 py-1.5 border border-accent-border rounded-full text-[12px] uppercase tracking-widest text-accent-text font-bold bg-accent-surface backdrop-blur-sm"
                        >
                            UX Designer & Front-end Developer
                        </motion.span>
                        <h1 className="text-5xl md:text-8xl font-serif text-text-primary tracking-tighter leading-none mb-2" aria-label="Vaibhav Sharma - UX Designer, Front-end Developer, and Product Manager">
                            <motion.span
                                className="block"
                                initial={{ y: 16 }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            >
                                Vaibhav
                            </motion.span>
                            <motion.span
                                className="block"
                                initial={{ y: 16 }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            >
                                Sharma
                            </motion.span>
                        </h1>
                        <p className="sr-only">UX Designer, Front-end Developer, and Product Manager based in Germany. Specializing in user research, Figma, React, UI/UX design, and human-centered product design.</p>
                    </div>
                </div>

                {/* --- SCROLL INDICATOR --- */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 text-text-muted flex flex-col items-center gap-2"
                >
                    <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Scroll</span>
                    <motion.div
                        aria-hidden="true"
                        className="w-[1px] h-12 bg-gradient-to-b from-transparent via-text-muted to-transparent"
                        animate={
                            prefersReducedMotion
                                ? { scaleY: 1, opacity: 0.5 }
                                : {
                                    scaleY: [1, 1.5, 1],
                                    opacity: [0.4, 1, 0.4]
                                }
                        }
                        transition={
                            prefersReducedMotion
                                ? { duration: 0 }
                                : {
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }
                        }
                    />
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;