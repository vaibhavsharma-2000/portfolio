import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, DollarSign, TrendingUp, Users, BarChart3, Package, Target, Sparkles, Layers } from 'lucide-react';
import { toast } from 'sonner';

const suggestions = [
    { icon: DollarSign, label: "What's my true profit this week?", iconClass: 'bg-status-success/15 text-status-success' },
    { icon: TrendingUp, label: 'Compare Google vs Meta ROAS', iconClass: 'bg-accent-surface text-accent-text' },
    { icon: Users, label: 'Identify at-risk VIP customers', iconClass: 'bg-status-warning/15 text-status-warning' },
    { icon: BarChart3, label: 'Show top performing creatives', iconClass: 'bg-status-info/15 text-status-info' },
    { icon: Package, label: 'Analyze return rate trends', iconClass: 'bg-status-danger/15 text-status-danger' },
    { icon: Target, label: 'Forecast Q2 revenue', iconClass: 'bg-status-success/15 text-status-success' },
];

export function AISearch() {
    const [isFocused, setIsFocused] = useState(false);
    const [value, setValue] = useState('');
    const inputRef = useRef(null);

    const handleSuggestionClick = (label) => {
        setValue('');
        setIsFocused(false);
        inputRef.current?.blur();
        toast('Verity AI is thinking...', {
            description: `Analyzing: "${label}"`,
            duration: 3000,
        });
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && value.trim()) {
            toast('Verity AI is thinking...', {
                description: `Analyzing: "${value}"`,
                duration: 3000,
            });
            setValue('');
        }
        if (e.key === 'Escape') {
            setIsFocused(false);
            inputRef.current?.blur();
        }
    };

    return (
        <section className="py-32 px-8 md:px-20 bg-surface relative overflow-hidden">
            <div className="max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 mb-6"
                >
                    <div className="w-8 h-[1px] bg-accent-text" />
                    <span className="text-accent-text font-bold tracking-[0.3em] uppercase text-xs">Intelligence Layer</span>
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-serif text-4xl md:text-6xl leading-tight mb-4 text-text-primary"
                >
                    Intelligence, on Demand.
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-text-secondary text-lg mb-16 leading-relaxed"
                >
                    A global command center that predicts intent. The search bar reveals AI-powered actions when focused, eliminating the need to navigate between dashboards.
                </motion.p>

                {/* Interactive Search Demo */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="relative"
                >
                    {/* Context label */}
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-text-muted text-xs uppercase tracking-widest font-bold">↓ Try it: click the search bar</p>
                        <div className="flex items-center gap-1.5 text-text-muted text-xs font-mono">
                            <kbd className="px-2 py-0.5 rounded bg-surface-elevated border border-border-hairline text-text-secondary">⌘K</kbd>
                            <span>to focus</span>
                        </div>
                    </div>

                    {/* Search Bar */}
                    <div className="relative group transition-all duration-300">
                        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                            <Search
                                size={18}
                                className={`transition-colors duration-300 ${isFocused ? 'text-accent-text' : 'text-text-muted'}`}
                            />
                        </div>

                        <input
                            ref={inputRef}
                            type="text"
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            onKeyDown={handleKeyDown}
                            placeholder="Ask Verity to analyze..."
                            className={`w-full h-14 md:h-16 bg-surface-elevated border pl-14 pr-20 text-text-primary placeholder:text-text-muted focus:outline-none transition-all duration-300 font-mono text-base ${isFocused
                                ? 'rounded-t-2xl rounded-b-none border-accent-border border-b-transparent bg-surface-hover shadow-elevation-md'
                                : 'rounded-2xl border-border-hairline hover:border-border-strong'
                                }`}
                        />

                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                            <div className="px-2 py-1 rounded-lg bg-surface border border-border-hairline text-[10px] text-text-muted font-mono">
                                {isFocused ? 'ESC' : '⌘K'}
                            </div>
                        </div>
                    </div>

                    {/* Dropdown */}
                    <AnimatePresence>
                        {isFocused && !value && (
                            <motion.div
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.15 }}
                                className="absolute left-0 right-0 top-full rounded-b-2xl border border-t-0 border-accent-border bg-surface-elevated z-50 overflow-hidden shadow-elevation-lg"
                            >
                                {/* Dropdown header */}
                                <div className="px-5 pt-4 pb-2 flex items-center gap-2">
                                    <Sparkles size={12} className="text-accent-text" />
                                    <span className="text-[10px] text-text-muted uppercase tracking-[0.2em] font-bold">
                                        Try asking Verity AI
                                    </span>
                                </div>

                                {/* Suggestions */}
                                <div className="px-2 pb-2 space-y-0.5">
                                    {suggestions.map((suggestion, i) => (
                                        <button
                                            key={i}
                                            onMouseDown={(e) => {
                                                e.preventDefault();
                                                handleSuggestionClick(suggestion.label);
                                            }}
                                            className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-left transition-all duration-150 hover:bg-surface-hover group/item"
                                        >
                                            <div
                                                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/item:scale-110 ${suggestion.iconClass}`}
                                            >
                                                <suggestion.icon size={15} />
                                            </div>
                                            <span className="text-sm text-text-secondary group-hover/item:text-text-primary transition-colors font-mono">
                                                {suggestion.label}
                                            </span>
                                            <span className="ml-auto text-[10px] text-text-muted font-mono opacity-0 group-hover/item:opacity-100 transition-opacity">
                                                Enter
                                            </span>
                                        </button>
                                    ))}
                                </div>

                                {/* Footer */}
                                <div className="px-5 py-3 flex items-center justify-between border-t border-border-hairline bg-surface">
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full bg-status-success" />
                                        <span className="text-[10px] text-text-muted font-mono">
                                            Powered by Verity Intelligence
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <kbd className="px-1.5 py-0.5 rounded bg-surface-elevated border border-border-hairline text-[10px] text-text-secondary font-mono">Tab</kbd>
                                        <span className="text-[10px] text-text-muted">to navigate</span>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>

                {/* Technical note */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    {[
                        { title: 'Flattened Architecture', desc: 'Replaces deep, multi-level menus with a global command layer, letting users jump directly to insights.', icon: Layers },
                        { title: 'Anticipatory Design', desc: 'Contextual suggestions appear before typing, predicting high-value Jobs To Be Done to reduce cognitive load.', icon: Sparkles },
                        { title: 'In-Context Resolution', desc: 'Inline feedback eliminates page reloads, preserving focus so merchants can decide without losing their place.', icon: Target },
                    ].map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <div key={i} className="p-6 bg-surface-elevated rounded-2xl border border-border-hairline group hover:border-accent-border transition-all duration-500 hover:bg-surface-hover">
                                <div className="relative mb-6 w-10 h-10 flex items-center justify-center rounded-xl bg-accent-surface border border-accent-border group-hover:scale-105 transition-transform duration-300 origin-left">
                                    {Icon && <Icon size={18} className="text-accent-text" />}
                                </div>

                                <h4 className="font-bold text-text-primary mb-2 text-sm uppercase tracking-[0.15em]">{item.title}</h4>
                                <p className="text-text-secondary text-xs leading-relaxed">{item.desc}</p>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
