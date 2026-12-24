import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Mail, ArrowUpRight } from 'lucide-react';

export default function CaseStudyFooter({ current, prev, next }) {
    return (
        <footer
            className="w-full border-t border-white/[0.08] bg-[#08080a] text-white"
            aria-label="Case study navigation"
        >
            <div className="max-w-[1040px] 2xl:max-w-[1200px] mx-auto px-6 md:px-10 py-14 md:py-16">
                {/* Section eyebrow */}
                <div className="flex items-center justify-between gap-4 mb-8">
                    <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500">
                        Continue Exploring
                    </span>
                    <Link
                        to="/#work"
                        className="text-xs font-medium text-zinc-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded px-1.5 py-0.5"
                    >
                        All Projects
                    </Link>
                </div>

                {/* Previous / Next Project Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                    {/* Previous Project Card */}
                    <Link
                        to={prev.link}
                        className="group relative flex items-center gap-4 sm:gap-5 p-4 sm:p-5 rounded-2xl bg-white/[0.025] border border-white/[0.08] hover:bg-white/[0.05] transition-all duration-300 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                        style={{
                            '--card-accent': prev.accentColor,
                        }}
                    >
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                            style={{
                                background: `radial-gradient(420px circle at 0% 50%, ${prev.accentColor}18, transparent 70%)`,
                            }}
                        />
                        <div className="relative z-10 w-20 h-16 sm:w-24 sm:h-[72px] rounded-xl overflow-hidden bg-black/60 border border-white/10 shrink-0 flex items-center justify-center p-1.5">
                            <img
                                src={prev.image}
                                alt={`${prev.displayTitle} cover preview`}
                                loading="lazy"
                                className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
                            />
                        </div>
                        <div className="relative z-10 min-w-0 flex-1">
                            <div className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-400 group-hover:text-zinc-200 transition-colors mb-1.5">
                                <ArrowLeft className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
                                <span>Previous Project</span>
                            </div>
                            <div className="flex items-center gap-2 min-w-0">
                                <span
                                    aria-hidden="true"
                                    className="w-2 h-2 rounded-full shrink-0"
                                    style={{ backgroundColor: prev.accentColor }}
                                />
                                <h3 className="font-serif text-xl sm:text-2xl text-white break-words">
                                    {prev.displayTitle}
                                </h3>
                            </div>
                            <p className="text-xs text-zinc-400 mt-1 break-words">
                                {prev.category}
                            </p>
                        </div>
                    </Link>

                    {/* Next Project Card */}
                    <Link
                        to={next.link}
                        className="group relative flex items-center justify-between gap-4 sm:gap-5 p-4 sm:p-5 rounded-2xl bg-white/[0.03] border transition-all duration-300 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                        style={{
                            borderColor: `${next.accentColor}38`,
                            '--card-accent': next.accentColor,
                        }}
                    >
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 rounded-2xl overflow-hidden opacity-40 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                            style={{
                                background: `radial-gradient(420px circle at 100% 50%, ${next.accentColor}22, transparent 70%)`,
                            }}
                        />
                        <div className="relative z-10 min-w-0 flex-1 text-left">
                            <div
                                className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] mb-1.5 transition-colors"
                                style={{ color: next.accentColor }}
                            >
                                <span>Next Project</span>
                                <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                            </div>
                            <div className="flex items-center gap-2 min-w-0">
                                <h3 className="font-serif text-xl sm:text-2xl text-white break-words">
                                    {next.displayTitle}
                                </h3>
                                <span
                                    aria-hidden="true"
                                    className="w-2 h-2 rounded-full shrink-0"
                                    style={{ backgroundColor: next.accentColor }}
                                />
                            </div>
                            <p className="text-xs text-zinc-400 mt-1 break-words">
                                {next.category}
                            </p>
                        </div>
                        <div className="relative z-10 w-20 h-16 sm:w-24 sm:h-[72px] rounded-xl overflow-hidden bg-black/60 border border-white/10 shrink-0 flex items-center justify-center p-1.5">
                            <img
                                src={next.image}
                                alt={`${next.displayTitle} cover preview`}
                                loading="lazy"
                                className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
                            />
                        </div>
                    </Link>
                </div>

                {/* Bottom utility bar with Contact shortcut */}
                <div className="mt-10 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
                    <p className="font-mono uppercase tracking-[0.16em] text-[11px] text-zinc-500 text-center sm:text-left break-words">
                        {current.title} · Designed by Vaibhav Sharma
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <a
                            href="mailto:vb.vaibhav99@gmail.com"
                            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded px-1.5 py-1"
                        >
                            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>vb.vaibhav99@gmail.com</span>
                        </a>
                        <Link
                            to="/#contact"
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-medium text-zinc-100 bg-white/[0.08] border border-white/[0.14] hover:bg-white/[0.14] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                        >
                            <span>Contact</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
