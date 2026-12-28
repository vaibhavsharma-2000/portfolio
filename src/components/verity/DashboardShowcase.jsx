import React, { useState, useRef, useEffect, useCallback } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Trophy, Ban, Gift, Sparkles, AlertTriangle, CheckCircle, ShoppingBag, Globe, Package, Plus, CreditCard, Mail, Truck, X } from 'lucide-react';
import { toast } from '../../utils/toast';
import { ActionPill, IconButton, ScrollRegion } from '../ui';

// ── Overview View: Net Profit Waterfall ──────────────────────
function OverviewView() {
    const [showFeeInsight, setShowFeeInsight] = useState(false);
    const insightContainerRef = useRef(null);

    useEffect(() => {
        if (!showFeeInsight) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setShowFeeInsight(false);
            }
        };

        const handlePointerDown = (event) => {
            if (!insightContainerRef.current?.contains(event.target)) {
                setShowFeeInsight(false);
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('mousedown', handlePointerDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('mousedown', handlePointerDown);
        };
    }, [showFeeInsight]);

    const bars = [
        { label: 'Gross Sales', amount: '$100k', pct: 100, color: '#27F59F', type: 'pos' },
        { label: 'Returns', amount: '-$20k', pct: 64, color: '#FF4D4D', type: 'neg' },
        { label: 'COGS', amount: '-$30k', pct: 50, color: '#FF4D4D', type: 'neg' },
        { label: 'Mktplace Fees', amount: '-$15k', pct: 33, color: '#FF4D4D', type: 'neg', alert: true },
        { label: 'Gateway', amount: '-$2k', pct: 30, color: '#F59E0B', type: 'neg' },
        { label: 'Net Profit', amount: '$33k', pct: 33, color: '#3B82F6', type: 'final' },
    ];

    return (
        <div className="p-6 flex-1 h-full flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div>
                    <h4 className="text-white font-medium text-sm">Net Profit Waterfall</h4>
                    <p className="text-white/30 text-xs mt-0.5">Gross Sales → Net Payout breakdown</p>
                </div>
                <div className="flex gap-3 text-[10px] text-white/40">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[#27F59F] inline-block" />Revenue</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[#FF4D4D] inline-block" />Deductions</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[#3B82F6] inline-block" />Net</span>
                </div>
            </div>

            {/* Waterfall bars */}
            <div className="flex-1 min-h-[290px] flex items-end gap-2 sm:gap-3 pb-6 relative">
                {bars.map((bar, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2 relative">
                        <span
                            className="font-mono text-[9px] font-bold"
                            style={{ color: bar.type === 'pos' ? '#27F59F' : bar.type === 'final' ? '#3B82F6' : bar.color }}
                        >
                            {bar.amount}
                        </span>
                        {bar.alert && (
                            <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#7B61FF] text-white text-[7px] px-1.5 py-0.5 rounded-sm font-bold uppercase whitespace-nowrap">
                                AI Alert
                            </span>
                        )}
                        <div
                            className="w-full rounded-t-md transition-all"
                            style={{
                                height: `${bar.pct * 2.5}px`,
                                backgroundColor: bar.type === 'pos' ? '#27F59F' : bar.type === 'final' ? 'transparent' : bar.color,
                                border: bar.type === 'final' ? '2px solid #3B82F6' : 'none',
                                opacity: 0.85,
                            }}
                        />
                        <span className="text-white/30 text-[9px] text-center leading-tight">{bar.label}</span>
                    </div>
                ))}
                {/* AI sparkle annotation button + toggleable tooltip */}
                <div ref={insightContainerRef} className="absolute top-0 right-4 z-20">
                    <IconButton
                        type="button"
                        variant="ghost"
                        onClick={() => setShowFeeInsight((prev) => !prev)}
                        aria-expanded={showFeeInsight}
                        aria-controls="overview-fee-spike-tooltip"
                        aria-label="Inspect AI marketplace fee spike insight"
                        className="relative hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B61FF]"
                    >
                        <span className="absolute inset-2 bg-[#7B61FF]/20 rounded-full blur-sm animate-pulse" aria-hidden="true" />
                        <span className="relative bg-[#1E1E1E] border border-[#7B61FF] p-1.5 rounded-full flex items-center justify-center hover:bg-[#7B61FF]/20 transition-colors">
                            <Sparkles size={11} className="text-[#7B61FF]" aria-hidden="true" />
                        </span>
                    </IconButton>

                    <AnimatePresence>
                        {showFeeInsight && (
                            <m.div
                                id="overview-fee-spike-tooltip"
                                role="tooltip"
                                initial={{ opacity: 0, y: -4, scale: 0.96 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -4, scale: 0.96 }}
                                transition={{ duration: 0.15 }}
                                className="absolute right-0 top-full mt-2 w-60 p-3 rounded-xl bg-[#141418]/95 border border-[#7B61FF]/40 shadow-2xl backdrop-blur-xl text-left"
                            >
                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#7B61FF] flex items-center gap-1">
                                        <Sparkles size={10} aria-hidden="true" />
                                        Marketplace Fee Spike
                                    </span>
                                    <IconButton
                                        type="button"
                                        variant="ghost"
                                        onClick={() => setShowFeeInsight(false)}
                                        aria-label="Close marketplace fee insight"
                                        className="-mr-2 -my-2 text-white/40 hover:text-white hover:bg-white/10"
                                    >
                                        <X size={11} aria-hidden="true" />
                                    </IconButton>
                                </div>
                                <p className="text-[11px] text-white/75 leading-relaxed">
                                    Zalando commission fees jumped <span className="text-[#FF4D4D] font-mono font-bold">+3.4%</span> this week, cutting net payout by <span className="text-white font-mono font-semibold">$4.2k</span>.
                                </p>
                            </m.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

// ── Reach View: Creative Gallery ─────────────────────────────
function ReachView() {
    const [paused, setPaused] = useState(false);
    const creatives = [
        {
            src: 'https://images.unsplash.com/photo-1610048616223-4499c1afc20b?w=400&q=80',
            alt: 'Top winner ad creative with 3.5% CTR and $4,200 in sales',
            ctr: '3.5%',
            sales: '$4,200',
            tag: 'Top Winner',
            status: 'good',
        },
        {
            src: 'https://images.unsplash.com/photo-1685527012908-394504c2a230?w=400&q=80',
            alt: 'Average-performing ad creative with 1.2% CTR and $500 in sales',
            ctr: '1.2%',
            sales: '$500',
            tag: null,
            status: 'average',
        },
        {
            src: 'https://images.unsplash.com/photo-1632613714614-e817d3814a8e?w=400&q=80',
            alt: 'Low-performing ad creative with 0.9% CTR and $200 in sales',
            ctr: '0.9%',
            sales: '$200',
            tag: 'Low Perf.',
            status: 'poor',
        },
    ];

    return (
        <div className="p-5 flex-1 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h4 className="text-white/60 text-xs uppercase tracking-widest font-bold">Winning Ad Creatives</h4>
            </div>
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {creatives.map((c, i) => (
                    <div key={i} className="relative min-w-0 min-h-[220px] sm:min-h-[260px] rounded-xl overflow-hidden group border border-white/5 flex flex-col justify-end">
                        <img
                            src={c.src}
                            alt={c.alt}
                            width={400}
                            height={500}
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

                        {c.status === 'good' && (
                            <div className="absolute top-2 left-2 z-10 px-2 py-0.5 bg-[#F59E0B] rounded-full flex items-center gap-1 text-white text-[8px] font-bold">
                                <Trophy size={8} fill="white" />
                                {c.tag}
                            </div>
                        )}

                        <div className="relative z-10 p-3 flex flex-col gap-2">
                            <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
                                <div>
                                    <p className="text-[8px] text-gray-300 uppercase">CTR</p>
                                    <p className={`text-sm font-mono font-bold ${c.status === 'good' ? 'text-[#27F59F]' : c.status === 'poor' ? 'text-[#FF4D4D]' : 'text-white'}`}>{c.ctr}</p>
                                </div>
                                <div>
                                    <p className="text-[8px] text-gray-300 uppercase">Sales</p>
                                    <p className="text-sm font-mono font-bold text-white">{c.sales}</p>
                                </div>
                            </div>
                            {c.status === 'poor' && (
                                <button
                                    type="button"
                                    onClick={() => setPaused(!paused)}
                                    className={`w-full min-h-11 px-2 py-2 rounded-lg text-[10px] font-bold leading-tight text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B61FF] ${paused
                                        ? 'bg-[#27F59F]/20 border border-[#27F59F] text-[#27F59F]'
                                        : 'bg-[#FF4D4D]/20 border border-[#FF4D4D] text-[#FF4D4D]'
                                        }`}
                                >
                                    {paused ? <><CheckCircle size={10} className="shrink-0" aria-hidden="true" /><span>Paused</span></> : <><Ban size={10} className="shrink-0" aria-hidden="true" /><span>Pause Creative</span></>}
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ── Capital View: AI Insight Panel ──────────────────────────
function CapitalView() {
    const [aiState, setAiState] = useState('active'); // active | applied | dismissed

    return (
        <div className="p-6 flex-1 h-full flex flex-col">
            <div className="flex items-center justify-between mb-5">
                <div>
                    <h4 className="text-white font-medium text-sm">Verity AI · Margin Intelligence</h4>
                    <p className="text-white/30 text-xs mt-0.5">Real-time alerts with one-click corrective actions</p>
                </div>
            </div>

            <div className={`flex-1 rounded-2xl p-6 flex flex-col border transition-all duration-500 ${aiState === 'applied'
                ? 'bg-[#27F59F]/5 border-[#27F59F]/30 shadow-[0_0_30px_rgba(39,245,159,0.1)]'
                : aiState === 'dismissed'
                    ? 'bg-white/[0.02] border-white/5'
                    : 'bg-[#7B61FF]/5 border-[#7B61FF]/30 shadow-[0_0_30px_rgba(123,97,255,0.15)]'
                }`}>
                <div className="flex items-center gap-2 mb-4">
                    <div className={`p-1.5 rounded-lg ${aiState === 'applied' ? 'bg-[#27F59F]' : 'bg-[#7B61FF]'}`}>
                        {aiState === 'applied' ? <CheckCircle size={14} className="text-white" /> : <Sparkles size={14} className="text-white" />}
                    </div>
                    <span className="text-white/60 text-xs font-bold uppercase tracking-wider">Verity AI</span>
                    <span className={`ml-auto px-2 py-0.5 rounded-full text-[8px] font-bold uppercase ${aiState === 'active' ? 'bg-[#FF4D4D]/10 text-[#FF4D4D] border border-[#FF4D4D]/20' :
                        aiState === 'applied' ? 'bg-[#27F59F]/10 text-[#27F59F] border border-[#27F59F]/20' :
                            'bg-white/5 text-white/30 border border-white/10'
                        }`}>
                        {aiState === 'active' ? 'Alert' : aiState === 'applied' ? 'Resolved' : 'Dismissed'}
                    </span>
                </div>

                {aiState === 'active' && (
                    <>
                        <div className="mb-4">
                            <span className="text-[#FF4D4D] text-xs font-mono font-bold uppercase flex items-center gap-1.5 mb-2">
                                <AlertTriangle size={12} /> Margin Alert — Farfetch
                            </span>
                            <p className="text-white/50 text-sm leading-relaxed">
                                Farfetch margin on <span className="text-white/80 font-medium">'Evening Wear'</span> dropped to <span className="text-[#FF4D4D] font-mono font-bold">12%</span>, below the 15% threshold. Recommend increasing price by <span className="text-[#27F59F] font-mono font-bold">$45</span> to restore target margin.
                            </p>
                        </div>

                        <div className="bg-white/[0.03] rounded-xl p-3 mb-4 border border-white/5">
                            <div className="flex items-center justify-between text-[10px] text-white/30 mb-1.5">
                                <span>Current Margin</span>
                                <span>Target</span>
                            </div>
                            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden relative">
                                <div className="h-full bg-[#FF4D4D] rounded-full w-[40%]" />
                                <div className="absolute right-[35%] top-0 h-full w-[2px] bg-white/20" />
                            </div>
                            <div className="flex items-center justify-between text-[9px] font-mono mt-1">
                                <span className="text-[#FF4D4D] font-bold">12%</span>
                                <span className="text-white/20">15%</span>
                            </div>
                        </div>

                        <div className="flex gap-2 mt-auto">
                            <button type="button" onClick={() => setAiState('applied')} className="flex-1 min-h-11 py-2.5 rounded-xl bg-[#7B61FF] text-white text-xs font-bold hover:bg-[#6848FF] transition-colors flex items-center justify-center gap-1.5">
                                <Sparkles size={12} />Apply Price Update
                            </button>
                            <button type="button" onClick={() => setAiState('dismissed')} className="min-h-11 px-4 py-2.5 rounded-xl border border-white/10 text-white/40 text-xs hover:bg-white/5 transition-colors">
                                Dismiss
                            </button>
                        </div>
                    </>
                )}

                {aiState === 'applied' && (
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <div className="relative mb-4">
                            <div className="absolute -inset-3 bg-[#27F59F]/10 rounded-full blur-lg" />
                            <CheckCircle size={40} className="text-[#27F59F] relative" />
                        </div>
                        <p className="text-white/80 text-sm font-medium mb-1">Price Update Applied</p>
                        <p className="text-white/30 text-xs">Evening Wear · Farfetch</p>
                        <div className="flex items-center gap-3 mt-4 text-sm font-mono">
                            <span className="text-[#FF4D4D]/50 line-through">12%</span>
                            <span className="text-white/30">→</span>
                            <span className="text-[#27F59F] font-bold text-lg">22%</span>
                        </div>
                        <p className="text-white/20 text-[10px] mt-2">Projected margin recovery in 48h</p>
                    </div>
                )}

                {aiState === 'dismissed' && (
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <p className="text-white/20 text-sm mb-2">Alert dismissed</p>
                        <button type="button" onClick={() => setAiState('active')} className="min-h-11 min-w-11 px-4 rounded-lg text-[#7B61FF] text-xs hover:underline">
                            Undo
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

// ── Relations View: Birthday Intelligence ─────────────────────
function RelationsView() {
    const users = [
        { name: 'Sarah Miller', date: 'Tomorrow', initials: 'SM' },
        { name: 'David Chen', date: 'Oct 24', initials: 'DC' },
        { name: 'Elena Rodriguez', date: 'Oct 26', initials: 'ER' },
        { name: 'James Wilson', date: 'Oct 27', initials: 'JW' },
        { name: 'Maria Garcia', date: 'Oct 28', initials: 'MG' },
    ];
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [sentOffers, setSentOffers] = useState([]);
    const [lastDispatched, setLastDispatched] = useState(null);
    const selectedUser = users[selectedIndex];
    const isSelectedSent = sentOffers.includes(selectedUser.name);

    const handleSendOffer = () => {
        setSentOffers((prev) => (prev.includes(selectedUser.name) ? prev : [...prev, selectedUser.name]));
        setLastDispatched(selectedUser.name);
        toast('Birthday offer scheduled', {
            description: `Personalized VIP offer queued for ${selectedUser.name}.`,
            duration: 3000,
        });
    };

    return (
        <div className="p-6 flex-1 h-full flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-[#7B61FF]/15">
                        <Gift size={14} className="text-[#7B61FF]" aria-hidden="true" />
                    </div>
                    <h4 className="text-white font-medium text-sm">Upcoming Birthdays</h4>
                </div>
                <span className="text-[10px] font-mono text-white/40">
                    Selected: <span className="text-white/80">{selectedUser.name}</span>
                </span>
            </div>

            <div className="flex-1 min-h-0 space-y-2 overflow-y-auto scrollbar-hide">
                {users.map((user, i) => {
                    const isSelected = selectedIndex === i;
                    const hasSentOffer = sentOffers.includes(user.name);
                    return (
                        <button
                            key={user.name}
                            type="button"
                            onClick={() => setSelectedIndex(i)}
                            aria-pressed={isSelected}
                            className={`w-full min-h-11 flex items-center justify-between p-2.5 rounded-xl transition-colors cursor-pointer group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B61FF] ${
                                isSelected ? 'bg-white/10 border border-[#7B61FF]/30' : 'hover:bg-white/5 border border-transparent'
                            }`}
                        >
                            <span className="flex items-center gap-3 min-w-0">
                                <span
                                    aria-hidden="true"
                                    className="w-7 h-7 rounded-full bg-gradient-to-br from-[#27F59F] to-[#7B61FF] flex items-center justify-center text-[9px] font-bold text-white shrink-0"
                                >
                                    {user.initials}
                                </span>
                                <span className="text-white/80 text-sm truncate">{user.name}</span>
                            </span>
                            <span className="flex items-center gap-2 shrink-0">
                                {hasSentOffer && (
                                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#27F59F]/15 border border-[#27F59F]/30 text-[9px] font-mono text-[#27F59F]">
                                        <CheckCircle size={9} aria-hidden="true" />
                                        Sent
                                    </span>
                                )}
                                <span className={`text-xs font-mono ${i === 0 ? 'text-[#27F59F]' : 'text-white/30'}`}>{user.date}</span>
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="mt-3 pt-3 border-t border-white/8 space-y-2">
                {lastDispatched && (
                    <p
                        role="status"
                        aria-live="polite"
                        className="text-[11px] font-mono text-[#27F59F] flex items-center justify-center gap-1.5"
                    >
                        <CheckCircle size={11} aria-hidden="true" />
                        Offer queued for {lastDispatched}
                    </p>
                )}
                <ActionPill
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={handleSendOffer}
                    className={`w-full py-2.5 rounded-xl text-white text-xs font-bold hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212] ${
                        isSelectedSent
                            ? 'bg-[#27F59F]/20 border border-[#27F59F]/40 text-[#27F59F] hover:bg-[#27F59F]/30'
                            : 'bg-[#7B61FF] hover:bg-[#6848FF]'
                    }`}
                >
                    {isSelectedSent ? <CheckCircle size={12} aria-hidden="true" /> : <Sparkles size={12} aria-hidden="true" />}
                    {isSelectedSent ? `Send Birthday Offer Again (${selectedUser.initials})` : 'Send Birthday Offer'}
                </ActionPill>
            </div>
        </div>
    );
}

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// ── Fulfillment View: Global Logistics ────────────────────────
const DARK_TILES = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
const LIGHT_TILES = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';

function createPulseIcon(color, accessibleLabel) {
    const icon = L.divIcon({
        className: 'verity-pulse-marker',
        html: `
      <span class="sr-only">${accessibleLabel}</span>
      <div style="display:flex;align-items:center;justify-content:center;width:44px;height:44px;" aria-hidden="true">
        <div style="position:relative;width:14px;height:14px;">
          <div style="position:absolute;inset:0;background:${color};border-radius:50%;box-shadow:0 0 12px ${color};animation:pulse 2s infinite;"></div>
          <div style="position:absolute;inset:2px;background:${color};border-radius:50%;filter:brightness(1.5);"></div>
        </div>
      </div>
    `,
        iconSize: [44, 44],
        iconAnchor: [22, 22],
        popupAnchor: [0, -14],
    });

    if (accessibleLabel) {
        const originalCreateIcon = icon.createIcon.bind(icon);
        icon.createIcon = (oldIcon) => {
            const el = originalCreateIcon(oldIcon);
            el.setAttribute('aria-label', accessibleLabel);
            return el;
        };
    }

    return icon;
}

function AccessibleHubMarker({ loc, icon, accessibleLabel }) {
    const markerRef = useRef(null);

    const attachAccessibility = useCallback(
        (marker) => {
            const el = marker?.getElement();
            if (!el) return null;
            el.setAttribute('aria-label', accessibleLabel);
            el.setAttribute('data-hub-id', loc.id);

            const handleFocus = () => {
                if (el.matches(':focus-visible')) {
                    marker.openPopup();
                }
            };
            const handleKeyDown = (event) => {
                if (event.key === 'Escape') {
                    event.preventDefault();
                    marker.closePopup();
                } else if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    marker.openPopup();
                }
            };

            el.addEventListener('focus', handleFocus);
            el.addEventListener('keydown', handleKeyDown);

            return () => {
                el.removeEventListener('focus', handleFocus);
                el.removeEventListener('keydown', handleKeyDown);
            };
        },
        [accessibleLabel, loc.id]
    );

    useEffect(() => {
        const marker = markerRef.current;
        if (!marker) return undefined;
        return attachAccessibility(marker) || undefined;
    }, [attachAccessibility]);

    return (
        <Marker
            ref={markerRef}
            position={[loc.lat, loc.lng]}
            icon={icon}
            title={accessibleLabel}
            eventHandlers={{
                add: (e) => {
                    const el = e.target.getElement();
                    if (el) {
                        el.setAttribute('aria-label', accessibleLabel);
                        el.setAttribute('data-hub-id', loc.id);
                    }
                },
            }}
        >
            <Popup
                className="verity-leaflet-popup"
                autoPan={true}
                autoPanPaddingTopLeft={[16, 36]}
                autoPanPaddingBottomRight={[16, 16]}
                closeButton={true}
            >
                <div className="p-3.5" data-popup-hub-id={loc.id}>
                    <div className="flex items-center justify-between gap-2 mb-2.5 border-b border-white/10 pb-2 pr-4">
                        <span className="font-display font-medium text-[11px] text-white">
                            {loc.name}
                        </span>
                        <span
                            className={`px-1.5 py-0.5 rounded text-[8px] font-mono border ${loc.status === 'critical'
                                ? 'bg-[#FF4D4D]/20 text-[#FF4D4D] border-[#FF4D4D]/20'
                                : 'bg-[#27F59F]/20 text-[#27F59F] border-[#27F59F]/20'
                                }`}
                        >
                            {loc.badge}
                        </span>
                    </div>
                    <div className="space-y-1.5 text-[10px] font-mono">
                        <div className="flex justify-between">
                            <span className="text-white/40">Carrier:</span>
                            <span className="text-white">{loc.carrier}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-white/40">Status:</span>
                            <span
                                className={`flex items-center gap-1 ${loc.status === 'critical' ? 'text-[#FF4D4D]' : 'text-[#27F59F]'
                                    }`}
                            >
                                {loc.status === 'critical' ? <AlertTriangle size={8} aria-hidden="true" /> : <CheckCircle size={8} aria-hidden="true" />}
                                {loc.statusLabel}
                            </span>
                        </div>
                        <div className="flex justify-between items-center mt-2 pt-2 border-t border-white/10">
                            <span className="text-white/40">{loc.metric}:</span>
                            <span
                                className={`text-sm font-bold ${loc.status === 'critical' ? 'text-[#FF4D4D]' : 'text-[#27F59F]'
                                    }`}
                            >
                                {loc.metricValue}
                            </span>
                        </div>
                    </div>
                </div>
            </Popup>
        </Marker>
    );
}

const FULFILLMENT_LOCATIONS = [
    {
        id: 'newyork',
        name: 'New York, US',
        lat: 40.7128,
        lng: -74.006,
        status: 'healthy',
        carrier: 'FedEx Ground',
        metric: 'On-Time Rate',
        metricValue: '99.2%',
        statusLabel: 'On Time',
        badge: 'OPTIMAL',
        color: '#27F59F',
    },
    {
        id: 'berlin',
        name: 'Berlin, DE',
        lat: 52.52,
        lng: 13.405,
        status: 'critical',
        carrier: 'DHL Express',
        metric: 'Damage Rate',
        metricValue: '18%',
        statusLabel: 'High Damage',
        badge: 'CRITICAL',
        color: '#FF4D4D',
    },
    {
        id: 'london',
        name: 'London, UK',
        lat: 51.5074,
        lng: -0.1278,
        status: 'healthy',
        carrier: 'Royal Mail',
        metric: 'On-Time Rate',
        metricValue: '97.8%',
        statusLabel: 'On Time',
        badge: 'OPTIMAL',
        color: '#27F59F',
    },
    {
        id: 'dubai',
        name: 'Dubai, AE',
        lat: 25.2048,
        lng: 55.2708,
        status: 'healthy',
        carrier: 'Aramex',
        metric: 'On-Time Rate',
        metricValue: '96.5%',
        statusLabel: 'On Time',
        badge: 'OPTIMAL',
        color: '#27F59F',
    },
    {
        id: 'tokyo',
        name: 'Tokyo, JP',
        lat: 35.6762,
        lng: 139.6503,
        status: 'healthy',
        carrier: 'Yamato Transport',
        metric: 'On-Time Rate',
        metricValue: '99.8%',
        statusLabel: 'On Time',
        badge: 'OPTIMAL',
        color: '#27F59F',
    },
    {
        id: 'saopaulo',
        name: 'São Paulo, BR',
        lat: -23.5505,
        lng: -46.6333,
        status: 'critical',
        carrier: 'Correios',
        metric: 'Delay Rate',
        metricValue: '24%',
        statusLabel: 'Customs Hold',
        badge: 'DELAYED',
        color: '#FF4D4D',
    },
];

const LOCATION_ICONS = Object.fromEntries(
    FULFILLMENT_LOCATIONS.map((loc) => {
        const label = `${loc.name} fulfillment hub — ${loc.badge}: ${loc.statusLabel}, ${loc.metric} ${loc.metricValue}`;
        return [loc.id, { icon: createPulseIcon(loc.color, label), label }];
    })
);

function FulfillmentView() {
    const theme = 'dark'; // Hardcoded for Verity case study's dark aesthetic

    return (
        <div className="flex-1 h-full flex flex-col relative group">
            {/* Map Container */}
            <div className="flex-1 min-h-[338px] lg:min-h-0 relative bg-[#050505] overflow-hidden">
                <MapContainer
                    center={[35, -10]}
                    zoom={2}
                    minZoom={2}
                    maxZoom={6}
                    zoomControl={true}
                    attributionControl={false}
                    style={{ height: '100%', minHeight: '338px', width: '100%', background: '#0a0a0a' }}
                    className="z-0"
                >
                    <TileLayer
                        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                        url={theme === 'light' ? LIGHT_TILES : DARK_TILES}
                    />
                    {FULFILLMENT_LOCATIONS.map((loc) => (
                        <AccessibleHubMarker
                            key={loc.id}
                            loc={loc}
                            icon={LOCATION_ICONS[loc.id].icon}
                            accessibleLabel={LOCATION_ICONS[loc.id].label}
                        />
                    ))}
                </MapContainer>

                {/* Header Overlay */}
                <div className="absolute top-4 left-16 right-5 flex justify-between items-center z-20 pointer-events-none">
                    <h4 className="text-white/60 font-medium text-[10px] tracking-widest uppercase">Global Delivery Health</h4>
                    <div className="flex gap-4 text-[9px] font-mono">
                        <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#27F59F] shadow-[0_0_5px_#27F59F]"></span>
                            <span className="text-white/40">Healthy</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D4D] shadow-[0_0_5px_#FF4D4D]"></span>
                            <span className="text-white/40">Critical</span>
                        </div>
                    </div>
                </div>

                {/* AI Alert Banner (Mimicking LogisticsAIInternal component) */}
                <div className="absolute bottom-4 left-4 z-20 pointer-events-none">
                    <m.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-black/60 backdrop-blur-md border border-[#FF4D4D]/20 p-2.5 rounded-lg max-w-[170px]"
                    >
                        <p className="text-[#FF4D4D] text-[9px] font-mono font-bold mb-1 flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-[#FF4D4D] animate-pulse" />
                            ALERT: BERLIN HUB
                        </p>
                        <p className="text-white/40 text-[8px] leading-tight">
                            Critical damage rate detected. Switching to secondary carrier recommended.
                        </p>
                    </m.div>
                </div>
            </div>

            {/* Bottom: Return Reasons Donut (Compact) */}
            <div className="h-[100px] border-t border-white/5 bg-[#121212] p-4 flex items-center justify-between">
                <div>
                    <h5 className="text-white/60 text-[9px] uppercase tracking-wider mb-1">Carrier Performance</h5>
                    <div className="flex items-center gap-2 text-white">
                        <span className="text-2xl font-mono font-bold">18%</span>
                        <div className="flex flex-col">
                            <span className="text-[#FF4D4D] text-[9px] font-bold uppercase">Damage Rate</span>
                            <span className="text-white/20 text-[8px] font-mono">Berlin Hub Anomaly</span>
                        </div>
                    </div>
                </div>
                {/* Micro Chart SVG */}
                <div className="w-10 h-10 relative">
                    <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90" aria-hidden="true">
                        <circle cx="50" cy="50" r="40" fill="transparent" stroke="#333" strokeWidth="14" />
                        <circle cx="50" cy="50" r="40" fill="transparent" stroke="#FF4D4D" strokeWidth="14" strokeDasharray="63 251" />
                    </svg>
                </div>
            </div>
        </div>
    );
}

const INITIAL_INTEGRATIONS = [
    { id: 'shopify', name: 'Shopify', status: 'connected', color: '#96BF48', icon: <ShoppingBag size={14} aria-hidden="true" /> },
    { id: 'google-ads', name: 'Google Ads', status: 'connected', color: '#4285F4', icon: <Globe size={14} aria-hidden="true" /> },
    { id: 'meta-ads', name: 'Meta Ads', status: 'connected', color: '#1877F2', icon: <span className="font-bold text-[10px]" aria-hidden="true">f</span> },
    { id: 'dhl', name: 'DHL', status: 'warning', color: '#FFCC00', icon: <Package size={14} aria-hidden="true" /> },
];

const SAMPLE_SERVICES = [
    { id: 'klaviyo', name: 'Klaviyo', category: 'CRM & Email', color: '#27F59F', icon: <Mail size={14} aria-hidden="true" /> },
    { id: 'stripe', name: 'Stripe', category: 'Payments', color: '#7B61FF', icon: <CreditCard size={14} aria-hidden="true" /> },
    { id: 'shipbob', name: 'ShipBob', category: '3PL Logistics', color: '#3B82F6', icon: <Truck size={14} aria-hidden="true" /> },
];

// ── Integrations View: Ecosystem Grid ─────────────────────────
function IntegrationsView() {
    const [integrations, setIntegrations] = useState(INITIAL_INTEGRATIONS);
    const [pickerOpen, setPickerOpen] = useState(false);

    const availableServices = SAMPLE_SERVICES.filter(
        (service) => !integrations.some((connected) => connected.id === service.id)
    );

    const handleConnectService = (service) => {
        setIntegrations((prev) => [
            ...prev,
            {
                id: service.id,
                name: service.name,
                status: 'connected',
                color: service.color,
                icon: service.icon,
            },
        ]);
        setPickerOpen(false);
        toast('Service connected', {
            description: `${service.name} is now syncing live metrics into Verity.`,
            duration: 3000,
        });
    };

    return (
        <div className="p-6 flex-1 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-medium text-sm">Active Integrations</h4>
                <div className="px-2 py-1 rounded bg-[#27F59F]/10 border border-[#27F59F]/20 text-[#27F59F] text-[9px] font-mono">
                    {integrations.length} Connected
                </div>
            </div>

            <ScrollRegion
                orientation="vertical"
                label="Active integrations list"
                className="flex-1 min-h-0 scrollbar-hide pr-0.5 rounded-xl"
            >
                <div className="grid grid-cols-2 gap-2.5">
                    {integrations.map((app) => (
                        <div key={app.id} className="p-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors group">
                            <div className="flex justify-between items-start mb-1.5">
                                <div className="p-1.5 rounded-lg bg-black/50 text-white" style={{ color: app.color }}>
                                    {app.icon}
                                </div>
                                {app.status === 'connected' ? (
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#27F59F] shadow-[0_0_4px_#27F59F]" />
                                ) : (
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shadow-[0_0_4px_#F59E0B] animate-pulse" />
                                )}
                            </div>
                            <p className="text-white text-xs font-medium leading-tight">{app.name}</p>
                            <p className="text-white/30 text-[9px] mt-0.5 font-mono">
                                {app.status === 'connected' ? 'Synced' : 'Action Req.'}
                            </p>
                        </div>
                    ))}
                </div>
            </ScrollRegion>

            {/* Inline Service Picker & Add New Button */}
            <div className="mt-3 pt-3 border-t border-white/5 space-y-2.5">
                <AnimatePresence>
                    {pickerOpen && (
                        <m.div
                            id="verity-service-picker"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.15 }}
                            className="p-2.5 rounded-xl bg-[#16161a] border border-white/10 space-y-2"
                        >
                            <div className="flex items-center justify-between px-1">
                                <span className="text-[10px] font-mono uppercase tracking-wider text-white/50">
                                    Select a service to connect
                                </span>
                                <IconButton
                                    type="button"
                                    variant="ghost"
                                    onClick={() => setPickerOpen(false)}
                                    aria-label="Close service picker"
                                    className="-mr-2 -my-2 text-white/40 hover:text-white hover:bg-white/10"
                                >
                                    <X size={11} aria-hidden="true" />
                                </IconButton>
                            </div>
                            {availableServices.length > 0 ? (
                                <div className="grid grid-cols-3 gap-2">
                                    {availableServices.map((service) => (
                                        <button
                                            key={service.id}
                                            type="button"
                                            onClick={() => handleConnectService(service)}
                                            className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 hover:border-[#7B61FF]/50 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B61FF]"
                                        >
                                            <div className="flex items-center gap-1.5 mb-1" style={{ color: service.color }}>
                                                {service.icon}
                                                <span className="text-[11px] font-medium text-white truncate">{service.name}</span>
                                            </div>
                                            <p className="text-[9px] font-mono text-white/40 truncate">{service.category}</p>
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-[11px] font-mono text-[#27F59F] px-1 py-1">
                                    All sample integrations are connected.
                                </p>
                            )}
                        </m.div>
                    )}
                </AnimatePresence>

                <button
                    type="button"
                    onClick={() => setPickerOpen((prev) => !prev)}
                    aria-expanded={pickerOpen}
                    aria-controls="verity-service-picker"
                    className="w-full min-h-11 py-2.5 rounded-lg border border-dashed border-white/15 text-white/60 text-[11px] hover:bg-white/5 hover:text-white hover:border-[#7B61FF]/50 transition-colors flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B61FF]"
                >
                    <Plus size={11} aria-hidden="true" />
                    {pickerOpen ? 'Close Service Picker' : 'Connect New Service'}
                </button>
            </div>
        </div>
    );
}

// ── Main Component ────────────────────────────────────────────
const views = [
    { id: 'overview', label: 'OVERVIEW', sub: 'Net Profit · Marketplace Fees', component: OverviewView },
    { id: 'capital', label: 'CAPITAL', sub: 'AI Margin Intelligence', component: CapitalView },
    { id: 'reach', label: 'REACH', sub: 'Creative Gallery · ROAS', component: ReachView },
    { id: 'relations', label: 'RELATIONS', sub: 'VIP Intelligence · Birthdays', component: RelationsView },
    { id: 'fulfillment', label: 'FULFILLMENT', sub: 'Global Health · Wardrobing', component: FulfillmentView },
    { id: 'ecosystem', label: 'ECOSYSTEM', sub: 'Unified Integrations', component: IntegrationsView },
];

export function DashboardShowcase() {
    return (
        <section className="py-32 px-8 md:px-20 bg-[#111] relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Label */}
                <m.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 mb-6"
                >
                    <div className="w-8 h-[1px] bg-[#7B61FF]" />
                    <span className="text-[#7B61FF] font-bold tracking-[0.3em] uppercase text-xs">The Dashboard</span>
                </m.div>

                <m.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-serif text-4xl md:text-6xl leading-tight mb-4"
                >
                    The System in Action.
                </m.h2>

                <m.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-white/40 text-lg mb-20 max-w-2xl leading-relaxed"
                >
                    Six modular views, each solving one specific Job To Be Done uncovered in research. Every metric shown was deliberately chosen because merchants told us they were drowning in gross numbers that masked whether they were actually profitable.
                </m.p>

                {/* View cards */}
                <div className="space-y-12">
                    {views.map((view, i) => (
                        <m.div
                            key={view.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-80px' }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                            className={`grid grid-cols-1 md:grid-cols-12 gap-8 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                        >
                            {/* Text */}
                            <div className={`md:col-span-4 ${i % 2 === 1 ? 'md:order-last' : ''}`}>
                                <span
                                    className="text-xs font-bold uppercase tracking-[0.3em] mb-3 block"
                                    style={{ color: ['#27F59F', '#7B61FF', '#F59E0B', '#FF4D4D', '#3B82F6', '#636366'][i] }}
                                >
                                    {view.label}
                                </span>
                                <h3 className="font-serif text-2xl mb-3 text-white/90">{view.sub}</h3>
                                <p className="text-white/40 text-sm leading-relaxed">
                                    {[
                                        `Merchants on Shopify see Gross Sales as their headline number, but after marketplace commissions, gateway fees, and returns, Net Profit can be 30 to 50% lower. I designed the waterfall chart specifically so the true number is the last bar you see, emotionally landing after you've processed every deduction. The AI alert on the marketplace fee bar was added after users said they had no idea how much Zalando was taking.`,
                                        `Every merchant we interviewed was making pricing decisions on gut feel. The AI Insight panel actively monitors channel margins against thresholds you set. When Farfetch margin drops below 15%, Verity surfaces the exact product, the exact shortfall, and a one-click corrective price update. Click 'Apply' and the margin recovers, no spreadsheet, no guesswork, no lag.`,
                                        `During research, multiple merchants described checking ad performance by opening four tabs: Meta Ads Manager, Shopify, Google Analytics, and a spreadsheet. The Reach module collapses that into one view, surfacing ROAS (Return on Ad Spend, the revenue earned per dollar spent on ads) as the north-star metric. I chose to show ad creatives as actual images (not just row data) because merchants said they needed to see what was underperforming visually, not just read a number, to make a pause decision.`,
                                        `Luxury customers have a significant share of wallet concentrated in a small VIP segment. Retention here isn't email blasts. It's personalised timing. I added the birthday and anniversary feed because interviewees mentioned missing VIP renewal windows due to no reminder system. The one-click offer trigger was designed to remove friction down to a single action.`,
                                        `Returns are the silent killer of fashion margins. I designed the Global Health map to be more than just valid data visualization. It's an operational war room. By correlating return spikes with specific hubs (like 'Berlin Delayed'), merchants can switch carriers instantly, saving thousands in potential lost stock before the damage compounds.`,
                                        `A fragmented stack breaks data integrity. The Ecosystem view isn't just a list of apps; it's a unified status monitor. I centralized the connection health of Shopify, Meta, and 3PLs into one symmetrical grid so technical debt doesn't compound silently. If a connection drops, you know immediately, protecting your downstream analytics.`,
                                    ][i]}
                                </p>
                            </div>

                            {/* Dashboard Widget Card */}
                            <div className={`md:col-span-8 ${i % 2 === 1 ? 'md:order-first' : ''}`}>
                                <div className="verity-card-dark flex flex-col min-h-[480px] h-auto lg:h-[480px] overflow-x-hidden lg:overflow-hidden">
                                    {/* Mini top bar */}
                                    <div className="flex items-center gap-2 px-5 py-3 border-b border-white/6 bg-[#1a1a1a] shrink-0">
                                        <div className="flex gap-1">
                                            <div className="w-2 h-2 rounded-full bg-[#FF4D4D]/60" />
                                            <div className="w-2 h-2 rounded-full bg-[#F59E0B]/60" />
                                            <div className="w-2 h-2 rounded-full bg-[#27F59F]/60" />
                                        </div>
                                        <span className="text-white/20 text-[9px] font-mono">verity.app / {view.id}</span>
                                    </div>

                                    {/* Dashboard placeholder or coded widget */}
                                    <div className="flex-1 flex flex-col min-h-[438px] lg:min-h-0 lg:h-[calc(100%-40px)]">
                                        <view.component />
                                    </div>
                                </div>


                            </div>
                        </m.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
