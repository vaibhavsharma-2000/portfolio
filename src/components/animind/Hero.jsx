import { motion } from "motion/react";
import { Github, ArrowLeft } from "lucide-react";
import imgHeroDevices from "../../assets/animind/17fbb2d3c41305a9a293ceaaec5c03a1b3a7af5f.png";

export function Hero() {
    return (
        <>
            {/* Hero Section */}
            <section className="min-h-screen flex flex-col justify-center px-8 md:px-20 relative overflow-hidden bg-canvas">
                <div className="max-w-7xl mx-auto w-full z-10 mt-20">
                    <motion.h1
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="font-serif text-6xl md:text-8xl lg:text-9xl mb-8 text-text-primary"
                    >
                        AniMind
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="mb-12 flex flex-wrap gap-4"
                    >
                        <a
                            href="https://animind-v2.vercel.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-accent-on-fill bg-accent-fill hover:bg-accent-fill-hover px-6 py-2.5 rounded-full transition-colors uppercase tracking-widest text-xs font-bold"
                        >
                            View Live Project <ArrowLeft className="w-3 h-3 rotate-[135deg]" />
                        </a>
                        <a
                            href="https://github.com/vaibhavsharma-2000/animind"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-text-primary bg-surface-elevated border border-border-strong px-6 py-2.5 rounded-full hover:bg-surface-hover transition-colors uppercase tracking-widest text-xs font-bold"
                        >
                            View GitHub <Github className="w-3 h-3" />
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm tracking-widest uppercase text-text-secondary bg-surface border border-border-hairline rounded-xl p-7 md:p-8"
                    >
                        <div>
                            <h3 className="text-text-primary font-semibold mb-2">Role</h3>
                            <p>Product Designer &amp;<br />UX Researcher</p>
                        </div>
                        <div>
                            <h3 className="text-text-primary font-semibold mb-2">Timeline</h3>
                            <p>1 Week</p>
                        </div>
                        <div>
                            <h3 className="text-text-primary font-semibold mb-2">Tools</h3>
                            <p>Figma, React,<br />Gemini, Stitch</p>
                        </div>
                        <div>
                            <h3 className="text-text-primary font-semibold mb-2">Platform</h3>
                            <p>Web App<br />Responsive</p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Hero Mockup */}
            <section className="h-[80vh] flex items-center justify-center relative overflow-hidden bg-canvas">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="w-full h-full flex items-center justify-center relative z-20 px-8"
                >
                    <img
                        src={imgHeroDevices}
                        alt="AniMind Devices Mockup"
                        className="max-w-5xl w-full h-auto object-contain drop-shadow-2xl"
                    />
                </motion.div>
            </section>
        </>
    );
}
