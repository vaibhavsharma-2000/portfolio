import { motion } from 'framer-motion';
import { BookOpen, Search, Users } from 'lucide-react';

export function ReflectionSection() {
    return (
        <section className="py-32 px-8 md:px-20 bg-canvas relative overflow-hidden border-t border-border-hairline">
            <div className="max-w-7xl mx-auto relative z-10">
                {/* Reflection Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-10"
                >
                    <div>
                        <h3 className="font-serif text-3xl mb-6 text-text-primary">Reflections</h3>
                        <div className="space-y-4 text-text-secondary text-sm leading-relaxed">
                            <p>
                                The hardest design decision in VERITY wasn't visual. It was about <span className="text-text-primary font-medium">what to leave out</span>. Luxury merchants drown in dashboards that show everything. My research revealed that they don't need more data; they need fewer, higher-confidence signals. Every metric in this system earned its place through a specific user story, not a feature checklist.
                            </p>
                            <p>
                                The dual-mode design system (dark for focused evening analysis, light for morning business review) came directly from contextual inquiry. Merchants described reviewing numbers at night on personal devices. That insight shaped the entire color architecture. Dark mode isn't a trend choice here; it's a usage-context response.
                            </p>
                            <p>
                                If I were to iterate further, I'd run a diary study with 8 to 10 merchants over two weeks. The current designs are grounded in interview data, but longitudinal observation would reveal habitual patterns, like whether the "morning profit check" is truly the first action, or if there's an unspoken step we haven't designed for yet.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-text-muted mb-5">What I'd Explore Next</h4>
                        {[
                            { title: 'Diary Study with Merchants', desc: 'Two-week longitudinal study to validate daily usage patterns and uncover latent needs', iconClass: 'text-status-success', icon: BookOpen },
                            { title: 'Accessibility Audit', desc: 'WCAG 2.1 AA compliance pass covering contrast ratios, screen reader flows, and keyboard navigation', iconClass: 'text-accent-text', icon: Search },
                            { title: 'Usability Testing at Scale', desc: 'Moderated sessions with 12+ luxury brand managers to validate information hierarchy', iconClass: 'text-status-warning', icon: Users },
                        ].map((next, i) => {
                            const Icon = next.icon;
                            return (
                                <div key={i} className="flex gap-4 p-4 bg-surface rounded-2xl border border-border-hairline group hover:border-border-strong transition-colors duration-300 hover:bg-surface-elevated">
                                    <div className="relative shrink-0 mt-0.5 w-10 h-10 flex items-center justify-center rounded-xl bg-surface-elevated border border-border-hairline group-hover:border-border-strong transition-colors duration-300">
                                        {Icon && <Icon size={18} className={next.iconClass} />}
                                    </div>
                                    <div>
                                        <p className="text-text-primary font-semibold text-sm">{next.title}</p>
                                        <p className="text-text-secondary text-xs mt-1">{next.desc}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="mt-20 flex flex-col md:flex-row items-center justify-between gap-6 p-8 verity-card-dark rounded-[32px] border border-border-hairline bg-surface"
                >
                    <div className="text-center md:text-left">
                        <p className="font-serif text-2xl mb-1 text-text-primary">Experience the interface</p>
                        <p className="text-text-secondary text-sm">Interactive prototype active on the live site</p>
                    </div>
                    <a
                        href="https://yang-dull-27767610.figma.site/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-accent-fill text-accent-on-fill font-bold rounded-full hover:bg-accent-fill-hover transition-colors duration-300 shadow-elevation-md whitespace-nowrap"
                    >
                        Open live site
                        <span>↗</span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
