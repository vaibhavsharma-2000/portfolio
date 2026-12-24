import { motion } from 'framer-motion';

const insights = [
    {
        label: 'The Hidden Bleed',
        stat: '15–25%',
        statLabel: 'Invisible Commission',
        textClass: 'text-status-danger',
        barClass: 'bg-status-danger',
        description:
            'Selling on luxury marketplaces like Farfetch incurs 15–25% commissions that never appear in standard Shopify dashboards — silently eroding margins.',
    },
    {
        label: '"Wardrobing" Fraud',
        stat: '~30%',
        statLabel: 'Return Fraud Rate',
        textClass: 'text-status-warning',
        barClass: 'bg-status-warning',
        description:
            'Customers buy high-end items for photoshoots and return them. Standard "Return Rate" metrics hide this behavior entirely.',
    },
    {
        label: 'Disconnected Logic',
        stat: '0%',
        statLabel: 'Real-time Correlation',
        textClass: 'text-accent-text',
        barClass: 'bg-accent-fill',
        description:
            'Ad spend (Reach) is never correlated with Logistics (Fulfillment) in real-time. Merchants fly blind across every channel.',
    },
];

const waterfallRows = [
    { label: 'Gross Sales', value: '€100,000', pct: 100, textClass: 'text-status-success', barClass: 'bg-status-success' },
    { label: 'Returns & Fraud', value: '−€20,000', pct: 20, textClass: 'text-status-danger', barClass: 'bg-status-danger' },
    { label: 'Cost of Goods', value: '−€30,000', pct: 30, textClass: 'text-status-danger', barClass: 'bg-status-danger' },
    { label: 'Marketplace Fees', value: '−€15,000', pct: 15, textClass: 'text-status-danger', barClass: 'bg-status-danger', alert: true },
    { label: 'Gateway Fees', value: '−€2,000', pct: 2, textClass: 'text-status-warning', barClass: 'bg-status-warning' },
    { label: 'Net Profit', value: '€33,000', pct: 33, textClass: 'text-status-info', barClass: 'bg-status-info' },
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export function ProblemSection() {
    return (
        <section className="py-32 px-8 md:px-20 bg-canvas relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
                {/* Label */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 mb-6 justify-center"
                >
                    <div className="w-8 h-[1px] bg-status-danger" />
                    <span className="text-status-danger font-bold tracking-[0.3em] uppercase text-xs">Phase 01 — Discover</span>
                    <div className="w-8 h-[1px] bg-status-danger" />
                </motion.div>

                {/* Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-serif text-4xl md:text-6xl leading-tight mb-4 max-w-4xl text-text-primary"
                >
                    Luxury merchants are data-rich but truth-poor.
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-text-secondary text-lg max-w-2xl mb-20 leading-relaxed mx-auto"
                >
                    Based on real-world interviews with high-end designer clothing merchants — three critical blind spots emerged.
                </motion.p>

                {/* Insights Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24"
                >
                    {insights.map((insight, i) => (
                        <motion.div
                            key={i}
                            variants={cardVariants}
                            className="relative p-8 verity-card-dark group hover:border-border-strong transition-colors duration-500 text-left"
                        >
                            {/* Accent line */}
                            <div className={`absolute top-0 left-8 right-8 h-[2px] rounded-full ${insight.barClass} opacity-75`} />

                            <p className={`text-xs font-bold uppercase tracking-widest mb-6 ${insight.textClass}`}>
                                {insight.label}
                            </p>

                            <div className="mb-6">
                                <span className={`font-mono text-5xl font-bold ${insight.textClass}`}>
                                    {insight.stat}
                                </span>
                                <p className="text-text-muted text-xs uppercase tracking-widest mt-1">{insight.statLabel}</p>
                            </div>

                            <p className="text-text-secondary text-sm leading-relaxed">{insight.description}</p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Profit Waterfall Visualization */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-text-muted text-xs uppercase tracking-widest mb-3 font-bold">The True Cost of a Sale</p>
                        <h3 className="font-serif text-3xl md:text-4xl mb-6 leading-tight text-text-primary">
                            Every sale hides a story of silent deductions.
                        </h3>
                        <p className="text-text-secondary leading-relaxed text-base mb-6">
                            A merchant sees €10,000 in Shopify sales. What they <em>don't</em> see: after marketplace commissions, fraud returns, and gateway fees — their true pocket is barely €3,300.
                        </p>
                        <p className="text-text-muted text-sm leading-relaxed">
                            VERITY makes this visible at a glance — before a merchant ever makes their next spending decision.
                        </p>
                    </motion.div>

                    {/* CSS Waterfall Chart */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="verity-card-dark p-8"
                    >
                        <p className="text-xs text-text-muted uppercase tracking-widest font-bold mb-6">Net Profit Waterfall</p>
                        <div className="space-y-3">
                            {waterfallRows.map((row, i) => (
                                <div key={i} className="relative">
                                    <div className="flex items-center justify-between mb-1.5">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs text-text-secondary">{row.label}</span>
                                            {row.alert && (
                                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent-surface text-accent-text border border-accent-border font-bold uppercase tracking-wide">
                                                    AI Alert
                                                </span>
                                            )}
                                        </div>
                                        <span className={`font-mono text-xs font-bold ${row.textClass}`}>
                                            {row.value}
                                        </span>
                                    </div>
                                    <div className="h-2 bg-surface-elevated rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${row.pct}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, delay: i * 0.1, ease: 'easeOut' }}
                                            className={`h-full rounded-full ${row.barClass}`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* AI annotation */}
                        <div className="mt-6 flex items-start gap-3 p-3 bg-accent-surface border border-accent-border rounded-xl">
                            <div className="w-5 h-5 rounded-full bg-accent-fill flex items-center justify-center shrink-0 mt-0.5">
                                <span className="text-accent-on-fill text-[9px] font-bold">AI</span>
                            </div>
                            <p className="text-xs text-text-secondary leading-relaxed">
                                <span className="text-accent-text font-semibold">Insight: </span>
                                Marketplace fees spiked 5% vs. last month due to category reclassification.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
