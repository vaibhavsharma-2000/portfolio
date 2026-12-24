import { motion, useReducedMotion } from 'framer-motion';

const CV_DOWNLOAD_URL =
    'https://drive.google.com/uc?export=download&id=12n5l42mpqFmr74iw_JX_Sy4fkp2iIoSt';

const Hero = () => {
    const prefersReducedMotion = useReducedMotion();

    const handleViewWork = (e) => {
        const workSection = document.getElementById('work');
        if (workSection) {
            e.preventDefault();
            window.scrollTo({
                top: workSection.offsetTop - 80,
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
            });
        }
    };

    const fadeUpVariants = prefersReducedMotion
        ? {
              hidden: { opacity: 1, y: 0 },
              visible: { opacity: 1, y: 0 },
          }
        : {
              hidden: { opacity: 0, y: 16 },
              visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
              },
          };

    const containerVariants = prefersReducedMotion
        ? {
              hidden: { opacity: 1 },
              visible: { opacity: 1 },
          }
        : {
              hidden: { opacity: 0 },
              visible: {
                  opacity: 1,
                  transition: {
                      staggerChildren: 0.08,
                  },
              },
          };

    return (
        <section
            className="relative bg-dark overflow-hidden"
            style={{
                background:
                    'radial-gradient(circle at 50% 25%, rgba(255, 193, 7, 0.07) 0%, rgba(10, 10, 10, 0) 62%), #0a0a0a',
            }}
        >
            <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center justify-center px-6 pt-28 pb-10 sm:pt-32 sm:pb-12 text-center">
                <motion.div
                    initial={prefersReducedMotion ? false : 'hidden'}
                    animate="visible"
                    variants={containerVariants}
                    className="flex flex-col items-center"
                >
                    <motion.span
                        variants={fadeUpVariants}
                        className="mb-5 inline-flex items-center rounded-full border border-brand/40 bg-brand/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand backdrop-blur-sm"
                    >
                        UX Designer &amp; Front-end Developer
                    </motion.span>

                    <motion.h1
                        variants={fadeUpVariants}
                        className="font-serif text-5xl sm:text-6xl md:text-[4.25rem] font-semibold tracking-tight text-white leading-[1.05]"
                        aria-label="Vaibhav Sharma - UX Designer, Front-end Developer, and Product Manager"
                    >
                        Vaibhav Sharma
                    </motion.h1>

                    <motion.p
                        variants={fadeUpVariants}
                        className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-stone-300 font-normal"
                    >
                        UX Designer &amp; Working Student at PwC Deutschland in Stuttgart. Designing
                        research-backed products in Figma and React.
                    </motion.p>

                    <motion.div
                        variants={fadeUpVariants}
                        className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
                    >
                        <a
                            href="#work"
                            onClick={handleViewWork}
                            className="rounded-full bg-brand px-6 py-2.5 text-xs font-semibold tracking-wide text-dark transition hover:brightness-110 shadow-lg shadow-brand/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        >
                            View Work
                        </a>
                        <a
                            href={CV_DOWNLOAD_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 text-xs font-semibold tracking-wide text-stone-200 transition hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                            aria-label="Download CV as PDF"
                        >
                            Download CV
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
