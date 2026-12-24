import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

const tokens = [
    { label: 'Background', darkClass: 'bg-canvas', darkCode: 'bg-canvas', lightClass: 'bg-zinc-100', lightCode: 'bg-zinc-100' },
    { label: 'Card', darkClass: 'bg-surface-elevated', darkCode: 'bg-surface-elevated', lightClass: 'bg-white', lightCode: 'bg-white' },
    { label: 'Accent', darkClass: 'bg-accent-fill', darkCode: 'bg-accent-fill', lightClass: 'bg-accent-fill', lightCode: 'bg-accent-fill' },
    { label: 'Success', darkClass: 'bg-status-success', darkCode: 'bg-status-success', lightClass: 'bg-emerald-700', lightCode: 'bg-emerald-700' },
    { label: 'Alert', darkClass: 'bg-status-danger', darkCode: 'bg-status-danger', lightClass: 'bg-red-700', lightCode: 'bg-red-700' },
];

export function DesignSystemSection() {
    const [isDark, setIsDark] = useState(true);

    return (
        <section className="py-32 px-8 md:px-20 bg-canvas relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Label */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 mb-6"
                >
                    <div className="w-8 h-[1px] bg-status-warning" />
                    <span className="text-status-warning font-bold tracking-[0.3em] uppercase text-xs">Design System</span>
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-serif text-4xl md:text-6xl leading-tight mb-4 text-text-primary"
                >
                    Adaptive by Design.
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-text-secondary text-lg mb-16 max-w-2xl leading-relaxed"
                >
                    VERITY ships with a dual-mode system: a deep dark UI built for focus, and a clean light UI for daytime business review. Both modes are fully built in Figma with component-level overrides.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                    {/* Left: Toggle + Live preview */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        {/* Mode toggle */}
                        <div className="flex items-center gap-4 mb-8">
                            <button
                                type="button"
                                onClick={() => setIsDark(true)}
                                className={`min-h-11 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${isDark
                                    ? 'bg-accent-fill text-accent-on-fill shadow-elevation-sm'
                                    : 'bg-surface-elevated text-text-muted border border-border-hairline hover:bg-surface-hover hover:text-text-primary'
                                    }`}
                            >
                                <Moon size={15} />
                                Dark Mode
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsDark(false)}
                                className={`min-h-11 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${!isDark
                                    ? 'bg-accent-fill text-accent-on-fill shadow-elevation-sm'
                                    : 'bg-surface-elevated text-text-muted border border-border-hairline hover:bg-surface-hover hover:text-text-primary'
                                    }`}
                            >
                                <Sun size={15} />
                                Light Mode
                            </button>
                        </div>

                        {/* Live Card Preview */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={isDark ? 'dark' : 'light'}
                                initial={{ opacity: 0, scale: 0.97 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                transition={{ duration: 0.3 }}
                                className={`rounded-2xl overflow-hidden p-6 border ${isDark
                                    ? 'bg-surface border-border-hairline'
                                    : 'bg-zinc-100 border-zinc-200'
                                    }`}
                            >
                                {/* Mini dashboard card */}
                                <div
                                    className={`rounded-2xl p-5 mb-4 border ${isDark
                                        ? 'bg-surface-elevated border-border-hairline shadow-elevation-md'
                                        : 'bg-white border-zinc-200 shadow-sm'
                                        }`}
                                >
                                    <p className={`text-[10px] uppercase tracking-widest font-bold mb-3 ${isDark ? 'text-text-muted' : 'text-zinc-600'}`}>
                                        True Profit Card
                                    </p>
                                    <p className={`font-mono text-2xl font-bold mb-1 ${isDark ? 'text-status-success' : 'text-emerald-700'}`}>
                                        €33,000
                                    </p>
                                    <p className={`text-xs ${isDark ? 'text-text-muted' : 'text-zinc-600'}`}>Net profit after all deductions</p>
                                    <div className={`mt-4 h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-surface-hover' : 'bg-zinc-200'}`}>
                                        <div className={`h-full rounded-full ${isDark ? 'bg-status-success' : 'bg-emerald-700'}`} style={{ width: '33%' }} />
                                    </div>
                                </div>

                                {/* Sidebar pill preview */}
                                <div className="flex items-center gap-3">
                                    <div
                                        className={`w-10 rounded-2xl flex flex-col items-center py-3 gap-3 border ${isDark
                                            ? 'bg-surface-elevated border-border-hairline shadow-elevation-sm'
                                            : 'bg-white border-zinc-200 shadow-sm'
                                            }`}
                                    >
                                        {[0, 1, 2, 3].map((j) => (
                                            <div
                                                key={j}
                                                className={`w-4 h-4 rounded-md ${j === 0
                                                    ? 'bg-accent-fill'
                                                    : isDark ? 'bg-surface-hover' : 'bg-zinc-200'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <div className={`rounded-xl p-3 border ${isDark ? 'bg-surface-elevated border-border-hairline' : 'bg-white border-zinc-200'}`}>
                                            <p className={`text-[9px] font-bold uppercase tracking-wider ${isDark ? 'text-status-danger' : 'text-red-700'}`}>Marketplace Fees</p>
                                            <p className={`font-mono text-sm font-bold ${isDark ? 'text-status-danger' : 'text-red-700'}`}>-€2,100</p>
                                        </div>
                                        <div className={`rounded-xl p-3 border ${isDark ? 'bg-surface-elevated border-border-hairline' : 'bg-white border-zinc-200'}`}>
                                            <p className={`text-[9px] font-bold uppercase tracking-wider ${isDark ? 'text-text-muted' : 'text-zinc-600'}`}>Return Rate</p>
                                            <p className={`font-mono text-sm font-bold ${isDark ? 'text-text-primary' : 'text-zinc-900'}`}>12.4%</p>
                                        </div>
                                    </div>
                                </div>

                                <p className={`mt-4 text-center text-[9px] uppercase tracking-widest font-bold ${isDark ? 'text-text-muted' : 'text-zinc-600'}`}>
                                    {isDark ? '— Dark Mode —' : '— Light Mode —'}
                                </p>
                            </motion.div>
                        </AnimatePresence>

                        {/* Effect specs */}
                        <div className="mt-8">
                            <p className="text-xs font-bold uppercase tracking-widest text-text-muted mb-4">Visual Effects</p>
                            <div className="space-y-2">
                                {[
                                    { mode: 'Dark', name: 'Elevated Surface Cards', spec: 'surface elevation · 1px hairline border · crisp contrast' },
                                    { mode: 'Light', name: 'Flat + Drop Shadow', spec: 'subtle elevation shadow · crisp zinc hairline border' },
                                ].map((fx, i) => (
                                    <div key={i} className="flex gap-3 p-3 bg-surface rounded-xl border border-border-hairline">
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-accent-text shrink-0 mt-0.5 w-10">{fx.mode}</span>
                                        <div>
                                            <p className="text-text-primary text-sm font-medium">{fx.name}</p>
                                            <p className="text-text-muted text-[11px] leading-relaxed">{fx.spec}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Token table */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        {/* Color tokens */}
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-text-muted mb-4">Color Tokens</p>
                            <div className="space-y-3">
                                {tokens.map((token, i) => (
                                    <div key={i} className="flex items-center gap-4">
                                        <div className="flex gap-2">
                                            <div
                                                className={`w-12 h-12 rounded-lg border border-border-strong ${token.darkClass}`}
                                                title={`Dark: ${token.darkCode}`}
                                            />
                                            <div
                                                className={`w-12 h-12 rounded-lg border border-border-strong ${token.lightClass}`}
                                                title={`Light: ${token.lightCode}`}
                                            />
                                        </div>
                                        <div>
                                            <p className="text-text-primary text-sm font-medium">{token.label}</p>
                                            <p className="text-text-muted text-xs font-mono">{isDark ? token.darkCode : token.lightCode}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Typography */}
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-text-muted mb-4 pt-10">Typography</p>
                            <div className="space-y-4">
                                <div className="verity-card-dark p-6">
                                    <div className="flex justify-between items-end mb-4 pb-4 border-b border-border-hairline">
                                        <div>
                                            <p className="font-sans text-3xl font-semibold text-text-primary">SF Pro Display</p>
                                            <p className="text-text-muted text-xs mt-1">Primary Face · Headings & UI</p>
                                        </div>
                                        <div className="text-right">
                                            <span className="px-2 py-1 bg-surface-elevated border border-border-hairline rounded text-xs text-text-secondary font-mono">Aa</span>
                                        </div>
                                    </div>

                                    {/* Type Scale Visual */}
                                    <div className="space-y-3">
                                        <div className="flex items-baseline justify-between group">
                                            <p className="text-text-primary text-2xl font-bold">Headline 1</p>
                                            <p className="text-text-muted text-xs font-mono group-hover:text-accent-text transition-colors">48px / Bold</p>
                                        </div>
                                        <div className="flex items-baseline justify-between group">
                                            <p className="text-text-primary text-xl font-semibold">Headline 2</p>
                                            <p className="text-text-muted text-xs font-mono group-hover:text-accent-text transition-colors">32px / Semibold</p>
                                        </div>
                                        <div className="flex items-baseline justify-between group">
                                            <p className="text-text-secondary text-base">Body Text</p>
                                            <p className="text-text-muted text-xs font-mono group-hover:text-accent-text transition-colors">16px / Regular</p>
                                        </div>
                                        <div className="flex items-baseline justify-between group">
                                            <p className="text-text-secondary text-xs uppercase tracking-widest font-bold">Caption / Label</p>
                                            <p className="text-text-muted text-xs font-mono group-hover:text-accent-text transition-colors">12px / Bold / Caps</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="verity-card-dark p-4 flex items-center justify-between">
                                    <div>
                                        <p className="font-mono text-lg text-status-success">JetBrains Mono</p>
                                        <p className="text-text-muted text-xs mt-1">Data Tables & Financials</p>
                                    </div>
                                    <div className="text-right space-y-1">
                                        <p className="text-text-secondary text-xs font-mono">1,234.56</p>
                                        <p className="text-status-danger text-xs font-mono">-12.5%</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
