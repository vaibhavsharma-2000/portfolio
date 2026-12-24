import { motion } from 'framer-motion';
import { TrendingUp, Shield, Star, Clock, Sparkles, Bell } from 'lucide-react';

const businessOutcomes = [
    {
        stat: '15%',
        label: 'Lift in Net Margins',
        description: 'By surfacing hidden marketplace commissions and gateway fees in a real-time waterfall, merchants stopped scaling unprofitable ad campaigns.',
        textClass: 'text-status-success',
        barClass: 'bg-status-success',
        icon: TrendingUp,
    },
    {
        stat: '30%',
        label: 'Drop in Margin Leak',
        description: 'Through correlating returns with specific couriers and customer profiles, merchants flagged transit damage and serial wardrobing loops within days.',
        textClass: 'text-status-danger',
        barClass: 'bg-status-danger',
        icon: Shield,
    },
    {
        stat: '25%',
        label: 'Higher VIP Retention',
        description: 'Replacing generic email blasts with proactive, AI-triggered alerts for VIP milestones turned passive customer data into high-converting outreach.',
        textClass: 'text-accent-text',
        barClass: 'bg-accent-fill',
        icon: Star,
    },
];

const uxOutcomes = [
    {
        stat: '30s',
        label: 'Decision Time Slashed',
        description: "Replacing 4 dispersed Shopify/Ad dashboards with a single 'True Profit' waterfall allowed merchants to authorize daily budgets instantly.",
        textClass: 'text-status-info',
        barClass: 'bg-status-info',
        icon: Clock,
    },
    {
        stat: '100%',
        label: 'Zero-Click Discovery',
        description: 'The anticipatory intelligence layer surfaces anomalous return spikes automatically, eliminating the need to dig through complex filter trees.',
        textClass: 'text-status-warning',
        barClass: 'bg-status-warning',
        icon: Sparkles,
    },
    {
        stat: 'Daily',
        label: 'Proactive Engagement',
        description: 'Clienteling shifted from end-of-month manual segmentation to daily automated triggers, completely transforming VIP customer interactions.',
        textClass: 'text-accent-text',
        barClass: 'bg-accent-fill',
        icon: Bell,
    },
];

const OutcomeCard = ({ outcome, delay }) => {
    const Icon = outcome.icon;
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.7 }}
            className="verity-card-dark p-8 group hover:border-border-strong transition-colors duration-300 cursor-default relative overflow-hidden"
        >
            {/* Subtle top hairline accent on hover */}
            <div className={`absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${outcome.barClass}`} />

            {/* Icon */}
            <div className="relative mb-8 w-12 h-12 flex items-center justify-center rounded-xl bg-surface-elevated border border-border-hairline group-hover:border-border-strong transition-colors duration-300">
                {Icon && <Icon size={22} className={outcome.textClass} />}
            </div>

            <div className="mb-4">
                <span className={`font-mono text-5xl font-bold block leading-none ${outcome.textClass}`}>
                    {outcome.stat}
                </span>
                <p className="text-text-primary font-bold text-base mt-2 leading-tight uppercase tracking-wide">
                    {outcome.label}
                </p>
            </div>

            <p className="text-text-secondary text-sm leading-relaxed">{outcome.description}</p>
        </motion.div>
    );
};

export function OutcomeSection() {
    return (
        <section className="py-32 px-8 md:px-20 bg-canvas relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
                {/* Phase 04 Label */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 mb-6 justify-center"
                >
                    <div className="w-8 h-[1px] bg-status-success" />
                    <span className="text-status-success font-bold tracking-[0.3em] uppercase text-xs">Phase 04 — Deliver</span>
                    <div className="w-8 h-[1px] bg-status-success" />
                </motion.div>

                {/* Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-serif text-4xl md:text-6xl leading-tight mb-4 text-center text-text-primary"
                >
                    Outcomes.
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-text-secondary text-lg mb-20 max-w-2xl leading-relaxed mx-auto text-center"
                >
                    Measured against the three Jobs to Be Done that defined the design brief.
                </motion.p>

                {/* --- Row 1: Business Impact --- */}
                <div className="w-full mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3 mb-8 w-full justify-start md:justify-center"
                    >
                        <span className="text-text-muted font-bold tracking-[0.2em] uppercase text-xs">Business Impact</span>
                        <div className="h-[1px] flex-1 md:flex-none md:w-32 bg-border-hairline" />
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
                        {businessOutcomes.map((outcome, i) => (
                            <OutcomeCard key={i} outcome={outcome} delay={i * 0.15} />
                        ))}
                    </div>
                </div>

                {/* --- Row 2: UX Impact --- */}
                <div className="w-full">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3 mb-8 w-full justify-start md:justify-center"
                    >
                        <span className="text-text-muted font-bold tracking-[0.2em] uppercase text-xs">UX Impact</span>
                        <div className="h-[1px] flex-1 md:flex-none md:w-32 bg-border-hairline" />
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
                        {uxOutcomes.map((outcome, i) => (
                            <OutcomeCard key={i} outcome={outcome} delay={i * 0.15 + 0.3} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

