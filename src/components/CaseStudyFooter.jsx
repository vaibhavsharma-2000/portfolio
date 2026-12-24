import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Mail, ArrowUpRight, Copy, Check } from 'lucide-react';
import {
    CONTACT_EMAIL,
    CV_PREVIEW_URL,
    AVAILABILITY_TEXT,
    copyEmailToClipboard,
} from '../data/contact';

export default function CaseStudyFooter({ current, prev, next }) {
    const [copied, setCopied] = useState(false);
    const copyTimeoutRef = useRef(null);

    useEffect(() => {
        return () => {
            if (copyTimeoutRef.current) {
                clearTimeout(copyTimeoutRef.current);
            }
        };
    }, []);

    const handleCopyEmail = async () => {
        const ok = await copyEmailToClipboard();
        if (ok) {
            setCopied(true);
            if (copyTimeoutRef.current) {
                clearTimeout(copyTimeoutRef.current);
            }
            copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <footer
            className="w-full border-t border-white/[0.08] bg-[#08080a] text-white"
            aria-label="Case study navigation and contact"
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
                        className="group relative flex items-center gap-4 sm:gap-5 p-4 sm:p-5 rounded-2xl bg-white/[0.025] border border-white/[0.08] hover:bg-white/[0.05] transition-all duration-300 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                        style={{
                            '--card-accent': prev.accentColor,
                        }}
                    >
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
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
                                <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
                                <span>Previous Project</span>
                            </div>
                            <div className="flex items-center gap-2 min-w-0">
                                <span
                                    aria-hidden="true"
                                    className="w-2 h-2 rounded-full shrink-0"
                                    style={{ backgroundColor: prev.accentColor }}
                                />
                                <h3 className="font-serif text-xl sm:text-2xl text-white truncate">
                                    {prev.displayTitle}
                                </h3>
                            </div>
                            <p className="text-xs text-zinc-400 mt-1 truncate">
                                {prev.category}
                            </p>
                        </div>
                    </Link>

                    {/* Next Project Card */}
                    <Link
                        to={next.link}
                        className="group relative flex items-center justify-between gap-4 sm:gap-5 p-4 sm:p-5 rounded-2xl bg-white/[0.03] border transition-all duration-300 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                        style={{
                            borderColor: `${next.accentColor}38`,
                            '--card-accent': next.accentColor,
                        }}
                    >
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 opacity-40 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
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
                                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                            </div>
                            <div className="flex items-center gap-2 min-w-0">
                                <h3 className="font-serif text-xl sm:text-2xl text-white truncate">
                                    {next.displayTitle}
                                </h3>
                                <span
                                    aria-hidden="true"
                                    className="w-2 h-2 rounded-full shrink-0"
                                    style={{ backgroundColor: next.accentColor }}
                                />
                            </div>
                            <p className="text-xs text-zinc-400 mt-1 truncate">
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

                {/* Compact Conversion Footer */}
                <section
                    aria-label="Contact and CV actions"
                    className="mt-10 rounded-2xl bg-white/[0.025] border border-white/[0.08] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                    <div className="space-y-1.5">
                        <p className="text-xs text-zinc-400 flex items-center gap-2">
                            <span
                                aria-hidden="true"
                                className="w-2 h-2 rounded-full bg-emerald-400 shrink-0"
                            />
                            <span>{AVAILABILITY_TEXT}</span>
                        </p>
                        <h3 className="font-serif text-2xl sm:text-3xl text-white tracking-tight">
                            Interested in working together?
                        </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            aria-label={`Copy email address ${CONTACT_EMAIL}`}
                            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-11 rounded-full bg-zinc-900/90 border border-white/15 text-xs font-medium text-white hover:border-brand/60 hover:bg-zinc-800 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        >
                            {copied ? (
                                <Check className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
                            ) : (
                                <Copy className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                            )}
                            <span>{copied ? 'Copied' : 'Copy email'}</span>
                        </button>

                        <a
                            href={CV_PREVIEW_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Preview CV in new tab"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-11 rounded-full bg-white/[0.04] border border-white/15 text-xs font-medium text-zinc-200 hover:text-brand hover:border-brand/50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        >
                            <span>Preview CV</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>

                        <Link
                            to="/#contact"
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-11 rounded-full bg-brand hover:bg-amber-400 text-dark text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        >
                            <span>Send an inquiry</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                    </div>
                </section>

                {/* Bottom utility bar */}
                <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
                    <p className="font-mono uppercase tracking-[0.16em] text-[11px] text-zinc-500 text-center sm:text-left">
                        {current.title} · Designed by Vaibhav Sharma
                    </p>
                    <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-brand transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand rounded px-1.5 py-1"
                        aria-label={`Send email to ${CONTACT_EMAIL}`}
                    >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{CONTACT_EMAIL}</span>
                    </a>
                </div>
            </div>
        </footer>
    );
}
