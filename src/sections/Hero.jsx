const Hero = () => {
    return (
        <section
            className="relative min-h-screen flex items-center justify-center bg-dark overflow-hidden px-6 pt-28 pb-16"
            style={{
                backgroundImage:
                    'radial-gradient(ellipse 65% 40% at 50% 0%, rgba(120, 92, 24, 0.16) 0%, rgba(42, 34, 14, 0.08) 45%, rgba(10, 10, 10, 0) 100%)',
            }}
        >
            <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
                {/* Role badge */}
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#1a1608]/70 border border-brand/35 mb-7">
                    <span className="text-brand text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase">
                        UX Designer &amp; Front-End Developer
                    </span>
                </div>

                {/* Primary serif headline */}
                <h1
                    className="font-serif text-white text-5xl sm:text-7xl md:text-[5.25rem] font-normal leading-[1.03] tracking-[-0.02em] mb-7"
                    aria-label="Vaibhav Sharma - UX Designer, Front-end Developer, and Product Manager"
                >
                    <span className="block">Vaibhav</span>
                    <span className="block">Sharma</span>
                </h1>

                {/* Editorial subtitle */}
                <p className="text-[#d8d8d2] text-base sm:text-lg font-normal leading-relaxed max-w-xl mx-auto mb-9">
                    UX Designer &amp; Working Student at PwC Deutschland in Stuttgart, crafting research-led products with Figma and React.
                </p>

                <p className="sr-only">
                    UX Designer, Front-end Developer, and Product Manager based in Germany. Specializing in user research, Figma, React, UI/UX design, and human-centered product design.
                </p>

                {/* Action buttons */}
                <div className="flex flex-wrap items-center justify-center gap-4">
                    <a
                        href="#work"
                        className="px-7 py-3.5 rounded-full bg-brand hover:bg-[#ffca28] text-dark text-sm font-semibold tracking-wide transition-colors shadow-[0_4px_20px_rgba(255,193,7,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                        Explore Selected Work
                    </a>
                    <a
                        href="#about"
                        className="px-7 py-3.5 rounded-full bg-[#161510]/80 hover:bg-[#22211a] text-white border border-white/20 text-sm font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                        About Me
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;