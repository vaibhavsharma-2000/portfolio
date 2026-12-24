import { Section } from "./Section";
import { Search, Bell, ScanEye } from "lucide-react";
import { IconButton } from "../a11y/IconButton";

export function DesignSystem() {
    return (
        <Section className="bg-canvas overflow-hidden">
            <div className="mb-16 text-center">
                <h2 className="text-accent-text text-sm font-bold tracking-widest uppercase mb-4">
                    04 — The Design System
                </h2>
                <h3 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
                    "Neural UI" Language
                </h3>
                <p className="text-text-secondary max-w-2xl mx-auto">
                    A "Dark Mode First" identity that uses high-contrast crimson accents and elevated surfaces to guide user attention without overwhelming dense information.
                </p>
            </div>

            {/* Typography */}
            <div className="mb-24">
                <h4 className="text-text-primary text-lg font-bold mb-8 border-b border-border-hairline pb-2">Typography</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <div className="space-y-8">
                            <div>
                                <p className="text-text-muted text-xs uppercase tracking-widest mb-2">Primary Font — Outfit</p>
                                <div className="text-text-primary text-5xl md:text-6xl font-black tracking-tighter">
                                    Aa Bb Cc
                                </div>
                            </div>
                            <div>
                                <p className="text-text-muted text-xs uppercase tracking-widest mb-2">Secondary Font — Playfair Display</p>
                                <div className="text-text-primary text-4xl md:text-5xl font-serif italic">
                                    Aa Bb Cc
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <TypeSpec label="Main Headings" weight="Black (900)" style="Tight Tracking" example="ANIMIND" className="font-black tracking-tighter text-3xl text-text-primary" />
                        <TypeSpec label="Body & Sub" weight="Light (300)" style="Regular" example="The quick brown fox jumps over the lazy dog." className="font-light text-text-secondary" />
                        <TypeSpec label="UI Elements" weight="Bold (700)" style="Uppercase" example="ANALYZE VIBE" className="font-bold uppercase tracking-widest text-accent-text" />
                    </div>
                </div>
            </div>

            {/* Color Palette */}
            <div className="mb-24">
                <h4 className="text-text-primary text-lg font-bold mb-8 border-b border-border-hairline pb-2">Color Palette</h4>
                <div className="p-8 rounded-xl bg-surface border border-border-hairline">
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        <ColorSwatch name="Canvas" token="bg-canvas" bg="bg-canvas" />
                        <ColorSwatch name="Surface" token="bg-surface-elevated" bg="bg-surface-elevated" />
                        <ColorSwatch name="Crimson Fill" token="bg-accent-fill" bg="bg-accent-fill" />
                        <ColorSwatch name="Crimson Text" token="text-accent-text" bg="bg-accent-text" />
                        <ColorSwatch name="Secondary Ink" token="text-text-secondary" bg="bg-text-secondary" />
                    </div>
                </div>
            </div>

            {/* Components */}
            <div>
                <h4 className="text-text-primary text-lg font-bold mb-8 border-b border-border-hairline pb-2">Component Library</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Smart Search Bar */}
                    <div className="bg-surface p-8 rounded-xl border border-border-hairline flex flex-col justify-center items-center gap-6">
                        <span className="text-text-muted text-xs uppercase tracking-widest self-start">Smart Search Bar</span>
                        <div className="w-full">
                            <div className="mb-2 text-xs text-text-muted">Default</div>
                            <div className="bg-surface-elevated border border-border-hairline rounded-full px-4 py-2 flex items-center text-text-secondary text-sm">
                                <Search className="w-4 h-4 mr-2" aria-hidden="true" /> Search for anime...
                            </div>
                        </div>
                        <div className="w-full">
                            <div className="mb-2 text-xs text-text-muted">Active</div>
                            <div className="bg-canvas border border-accent-border shadow-elevation-sm rounded-full px-4 py-2 flex items-center text-text-primary text-sm">
                                <Search className="w-4 h-4 mr-2 text-accent-text" aria-hidden="true" /> Cyberpunk|
                            </div>
                        </div>
                    </div>

                    {/* Notification Bell */}
                    <div className="bg-surface p-8 rounded-xl border border-border-hairline flex flex-col justify-center items-center gap-6">
                        <span className="text-text-muted text-xs uppercase tracking-widest self-start">Notification Bell</span>
                        <div className="flex gap-8 items-start justify-center w-full">
                            {/* Idle State */}
                            <div className="flex flex-col items-center gap-2">
                                <div className="text-xs text-text-muted">Idle</div>
                                <IconButton
                                    label="Notifications, idle state"
                                    className="w-11 h-11 min-w-11 min-h-11 flex items-center justify-center rounded-full text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-all duration-300 hover:scale-110 relative group"
                                >
                                    <Bell className="w-5 h-5 transform transition-transform group-hover:rotate-12" strokeWidth={2} />
                                </IconButton>
                            </div>

                            {/* Hover State (Simulated) */}
                            <div className="flex flex-col items-center gap-2">
                                <div className="text-xs text-text-muted">Hover</div>
                                <IconButton
                                    label="Notifications, hover state"
                                    className="w-11 h-11 min-w-11 min-h-11 flex items-center justify-center rounded-full text-text-primary bg-surface-hover scale-110 relative group cursor-default"
                                >
                                    <Bell className="w-5 h-5 rotate-12" strokeWidth={2} />
                                </IconButton>
                            </div>

                            {/* Active State */}
                            <div className="flex flex-col items-center gap-2">
                                <div className="text-xs text-text-muted">Active</div>
                                <IconButton
                                    label="Notifications, 2 unread"
                                    className="w-11 h-11 min-w-11 min-h-11 flex items-center justify-center rounded-full text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-all duration-300 hover:scale-110 relative group"
                                >
                                    <Bell className="w-5 h-5 transform transition-transform group-hover:rotate-12" strokeWidth={2} />
                                    <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-accent-fill text-accent-on-fill text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-canvas">
                                        2
                                    </span>
                                </IconButton>
                            </div>
                        </div>
                    </div>

                    {/* Vision Button */}
                    <div className="bg-surface p-8 rounded-xl border border-border-hairline flex flex-col justify-center items-center gap-6">
                        <span className="text-text-muted text-xs uppercase tracking-widest self-start">Vision Button</span>
                        <div className="flex flex-col gap-4 w-full items-center">
                            {/* Idle State */}
                            <div className="flex items-center gap-4 w-full justify-between px-4 border-b border-border-hairline pb-3">
                                <div className="text-xs text-text-muted w-12">Idle</div>
                                <button type="button" className="min-h-11 px-3 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-110 active:scale-95 text-text-secondary hover:text-text-primary flex items-center gap-2">
                                    <ScanEye className="w-[18px] h-[18px]" strokeWidth={2} aria-hidden="true" />
                                    Vision
                                </button>
                            </div>

                            {/* Hover State (Simulated) */}
                            <div className="flex items-center gap-4 w-full justify-between px-4 border-b border-border-hairline pb-3">
                                <div className="text-xs text-text-muted w-12">Hover</div>
                                <button type="button" className="min-h-11 px-3 rounded-lg text-sm font-medium transition-all duration-300 scale-110 text-text-primary flex items-center gap-2 cursor-default">
                                    <ScanEye className="w-[18px] h-[18px]" strokeWidth={2} aria-hidden="true" />
                                    Vision
                                </button>
                            </div>

                            {/* Active State */}
                            <div className="flex items-center gap-4 w-full justify-between px-4">
                                <div className="text-xs text-text-muted w-12">Active</div>
                                <button type="button" className="min-h-11 px-3 rounded-lg text-sm transition-all duration-300 text-accent-text font-bold flex items-center gap-2 cursor-default">
                                    <ScanEye className="w-[18px] h-[18px]" strokeWidth={2} aria-hidden="true" />
                                    Vision
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}

function TypeSpec({ label, weight, style, example, className }) {
    return (
        <div className="border-l-2 border-border-hairline pl-4">
            <div className="flex justify-between text-xs text-text-muted mb-1">
                <span>{label}</span>
                <span>{weight} / {style}</span>
            </div>
            <div className={className}>{example}</div>
        </div>
    );
}

function ColorSwatch({ name, token, bg }) {
    return (
        <div className="group">
            <div className={`h-24 rounded-lg mb-3 ${bg} border border-border-strong shadow-elevation-sm`} />
            <div className="text-text-primary font-bold text-sm">{name}</div>
            <div className="text-text-muted text-xs font-mono">{token}</div>
        </div>
    );
}
