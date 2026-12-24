import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Ban, Gift, Sparkles, AlertTriangle, CheckCircle, ShoppingBag, Globe, Package, Plus, CreditCard, Mail, Truck, X } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { toast } from 'sonner';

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
        { label: 'Gross Sales', amount: '$100k', pct: 100, textClass: 'text-status-success', barClass: 'bg-status-success', type: 'pos' },
        { label: 'Returns', amount: '-$20k', pct: 64, textClass: 'text-status-danger', barClass: 'bg-status-danger', type: 'neg' },
        { label: 'COGS', amount: '-$30k', pct: 50, textClass: 'text-status-danger', barClass: 'bg-status-danger', type: 'neg' },
        { label: 'Mktplace Fees', amount: '-$15k', pct: 33, textClass: 'text-status-danger', barClass: 'bg-status-danger', type: 'neg', alert: true },
        { label: 'Gateway', amount: '-$2k', pct: 30, textClass: 'text-status-warning', barClass: 'bg-status-warning', type: 'neg' },
        { label: 'Net Profit', amount: '$33k', pct: 33, textClass: 'text-status-info', barClass: 'bg-transparent border-2 border-status-info', type: 'final' },
    ];

    return (
        <div className="p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-5">
                <div>
                    <h4 className="text-text-primary font-medium text-sm">Net Profit Waterfall</h4>
                    <p className="text-text-muted text-xs mt-0.5">Gross Sales → Net Payout breakdown</p>
                </div>
                <div className="flex gap-3 text-[10px] text-text-secondary">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-status-success inline-block" aria-hidden="true" />Revenue</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-status-danger inline-block" aria-hidden="true" />Deductions</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-status-info inline-block" aria-hidden="true" />Net</span>
                </div>
            </div>

            {/* Waterfall bars */}
            <div className="flex-1 flex items-end gap-3 pb-6 relative">
                {bars.map((bar, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2 relative">
                        <span className={`font-mono text-[10px] font-bold ${bar.textClass}`}>
                            {bar.amount}
                        </span>
                        {bar.alert && (
                            <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-accent-fill text-accent-on-fill text-[8px] px-1.5 py-0.5 rounded-sm font-bold uppercase whitespace-nowrap">
                                AI Alert
                            </span>
                        )}
                        <div
                            className={`w-full rounded-t-md transition-all opacity-85 ${bar.barClass}`}
                            style={{ height: `${bar.pct * 2.5}px` }}
                        />
                        <span className="text-text-muted text-[10px] text-center leading-tight">{bar.label}</span>
                    </div>
                ))}
                {/* AI sparkle annotation button + toggleable tooltip */}
                <div ref={insightContainerRef} className="absolute top-0 right-4 z-20">
                    <button
                        type="button"
                        onClick={() => setShowFeeInsight((prev) => !prev)}
                        aria-expanded={showFeeInsight}
                        aria-controls="overview-fee-spike-tooltip"
                        aria-label="Inspect AI marketplace fee spike insight"
                        className="relative flex items-center justify-center w-8 h-8 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
                    >
                        <span className="relative bg-surface-elevated border border-accent-border p-1.5 rounded-full flex items-center justify-center hover:bg-accent-surface transition-colors">
                            <Sparkles size={11} className="text-accent-text" aria-hidden="true" />
                        </span>
                    </button>

                    <AnimatePresence>
                        {showFeeInsight && (
                            <motion.div
                                id="overview-fee-spike-tooltip"
                                role="tooltip"
                                initial={{ opacity: 0, y: -4, scale: 0.96 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -4, scale: 0.96 }}
                                transition={{ duration: 0.15 }}
                                className="absolute right-0 top-full mt-2 w-60 p-3 rounded-xl bg-surface-elevated border border-accent-border shadow-elevation-lg text-left"
                            >
                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-accent-text flex items-center gap-1">
                                        <Sparkles size={10} aria-hidden="true" />
                                        Marketplace Fee Spike
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => setShowFeeInsight(false)}
                                        aria-label="Close marketplace fee insight"
                                        className="text-text-muted hover:text-text-primary transition-colors p-0.5 rounded"
                                    >
                                        <X size={11} aria-hidden="true" />
                                    </button>
                                </div>
                                <p className="text-[11px] text-text-secondary leading-relaxed">
                                    Zalando commission fees jumped <span className="text-status-danger font-mono font-bold">+3.4%</span> this week, cutting net payout by <span className="text-text-primary font-mono font-semibold">$4.2k</span>.
                                </p>
                            </motion.div>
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
        <div className="p-5 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h4 className="text-text-secondary text-xs uppercase tracking-widest font-bold">Winning Ad Creatives</h4>
            </div>
            <div className="flex-1 grid grid-cols-3 gap-3">
                {creatives.map((c, i) => (
                    <div key={i} className="relative rounded-xl overflow-hidden group border border-border-hairline">
                        <img
                            src={c.src}
                            alt={c.alt}
                            width={400}
                            height={500}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            style={{ minHeight: '120px' }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-canvas/90 via-canvas/20 to-transparent" />

                        {c.status === 'good' && (
                            <div className="absolute top-2 left-2 px-2 py-0.5 bg-status-warning rounded-full flex items-center gap-1 text-canvas text-[9px] font-bold">
                                <Trophy size={8} className="fill-current" />
                                {c.tag}
                            </div>
                        )}

                        <div className="absolute bottom-0 left-0 right-0 p-3 bg-canvas/75">
                            <div className="flex items-end justify-between">
                                <div className="flex gap-3">
                                    <div>
                                        <p className="text-[9px] text-text-secondary uppercase">CTR</p>
                                        <p className={`text-sm font-mono font-bold ${c.status === 'good' ? 'text-status-success' : c.status === 'poor' ? 'text-status-danger' : 'text-text-primary'}`}>{c.ctr}</p>
                                    </div>
                                    <div>
                                        <p className="text-[9px] text-text-secondary uppercase">Sales</p>
                                        <p className="text-sm font-mono font-bold text-text-primary">{c.sales}</p>
                                    </div>
                                </div>
                                {c.status === 'poor' && (
                                    <button
                                        type="button"
                                        onClick={() => setPaused(!paused)}
                                        className={`min-h-11 min-w-11 px-2.5 py-2 rounded text-[9px] font-bold flex items-center justify-center gap-1 transition-colors ${paused
                                            ? 'bg-surface-elevated border border-status-success text-status-success'
                                            : 'bg-surface-elevated border border-status-danger text-status-danger'
                                            }`}
                                    >
                                        {paused ? <><CheckCircle size={8} />Paused</> : <><Ban size={8} />Pause Creative</>}
                                    </button>
                                )}
                            </div>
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
        <div className="p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-5">
                <div>
                    <h4 className="text-text-primary font-medium text-sm">Verity AI · Margin Intelligence</h4>
                    <p className="text-text-muted text-xs mt-0.5">Real-time alerts with one-click corrective actions</p>
                </div>
            </div>

            <div className={`flex-1 rounded-2xl p-6 flex flex-col border transition-all duration-300 ${aiState === 'applied'
                ? 'bg-surface-elevated border-status-success/40'
                : aiState === 'dismissed'
                    ? 'bg-surface-elevated border-border-hairline'
                    : 'bg-accent-surface border-accent-border'
                }`}>
                <div className="flex items-center gap-2 mb-4">
                    <div className={`p-1.5 rounded-lg ${aiState === 'applied' ? 'bg-status-success text-canvas' : 'bg-accent-fill text-accent-on-fill'}`}>
                        {aiState === 'applied' ? <CheckCircle size={14} /> : <Sparkles size={14} />}
                    </div>
                    <span className="text-text-secondary text-xs font-bold uppercase tracking-wider">Verity AI</span>
                    <span className={`ml-auto px-2 py-0.5 rounded-full text-[9px] font-bold uppercase border ${aiState === 'active' ? 'bg-surface-elevated text-status-danger border-status-danger/40' :
                        aiState === 'applied' ? 'bg-surface-elevated text-status-success border-status-success/40' :
                            'bg-surface-elevated text-text-muted border-border-hairline'
                        }`}>
                        {aiState === 'active' ? 'Alert' : aiState === 'applied' ? 'Resolved' : 'Dismissed'}
                    </span>
                </div>

                {aiState === 'active' && (
                    <>
                        <div className="mb-4">
                            <span className="text-status-danger text-xs font-mono font-bold uppercase flex items-center gap-1.5 mb-2">
                                <AlertTriangle size={12} /> Margin Alert — Farfetch
                            </span>
                            <p className="text-text-secondary text-sm leading-relaxed">
                                Farfetch margin on <span className="text-text-primary font-medium">&apos;Evening Wear&apos;</span> dropped to <span className="text-status-danger font-mono font-bold">12%</span>, below the 15% threshold. Recommend increasing price by <span className="text-status-success font-mono font-bold">$45</span> to restore target margin.
                            </p>
                        </div>

                        <div className="bg-surface rounded-xl p-3 mb-4 border border-border-hairline">
                            <div className="flex items-center justify-between text-[10px] text-text-muted mb-1.5">
                                <span>Current Margin</span>
                                <span>Target</span>
                            </div>
                            <div className="w-full h-2 bg-surface-hover rounded-full overflow-hidden relative">
                                <div className="h-full bg-status-danger rounded-full w-[40%]" />
                                <div className="absolute right-[35%] top-0 h-full w-[2px] bg-text-secondary" />
                            </div>
                            <div className="flex items-center justify-between text-[10px] font-mono mt-1">
                                <span className="text-status-danger font-bold">12%</span>
                                <span className="text-text-muted">15%</span>
                            </div>
                        </div>

                        <div className="flex gap-2 mt-auto">
                            <button type="button" onClick={() => setAiState('applied')} className="flex-1 min-h-11 py-2.5 rounded-xl bg-accent-fill text-accent-on-fill text-xs font-bold hover:bg-accent-fill-hover transition-colors flex items-center justify-center gap-1.5 cursor-pointer">
                                <Sparkles size={12} />Apply Price Update
                            </button>
                            <button type="button" onClick={() => setAiState('dismissed')} className="min-h-11 px-4 py-2.5 rounded-xl bg-surface-elevated border border-border-strong text-text-secondary text-xs hover:bg-surface-hover hover:text-text-primary transition-colors cursor-pointer">
                                Dismiss
                            </button>
                        </div>
                    </>
                )}

                {aiState === 'applied' && (
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <div className="relative mb-4">
                            <CheckCircle size={40} className="text-status-success relative" />
                        </div>
                        <p className="text-text-primary text-sm font-medium mb-1">Price Update Applied</p>
                        <p className="text-text-muted text-xs">Evening Wear · Farfetch</p>
                        <div className="flex items-center gap-3 mt-4 text-sm font-mono">
                            <span className="text-status-danger line-through">12%</span>
                            <span className="text-text-muted">→</span>
                            <span className="text-status-success font-bold text-lg">22%</span>
                        </div>
                        <p className="text-text-muted text-[10px] mt-2">Projected margin recovery in 48h</p>
                    </div>
                )}

                {aiState === 'dismissed' && (
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <p className="text-text-muted text-sm mb-2">Alert dismissed</p>
                        <button type="button" onClick={() => setAiState('active')} className="min-h-11 min-w-11 px-4 rounded-lg text-accent-text text-xs hover:underline cursor-pointer">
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
        <div className="p-6 h-full flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-accent-surface border border-accent-border">
                        <Gift size={14} className="text-accent-text" aria-hidden="true" />
                    </div>
                    <h4 className="text-text-primary font-medium text-sm">Upcoming Birthdays</h4>
                </div>
                <span className="text-[10px] font-mono text-text-muted">
                    Selected: <span className="text-text-secondary">{selectedUser.name}</span>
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
                            className={`w-full flex items-center justify-between p-2.5 rounded-xl transition-colors cursor-pointer group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-fill ${
                                isSelected ? 'bg-surface-hover border border-accent-border' : 'hover:bg-surface-hover border border-transparent'
                            }`}
                        >
                            <span className="flex items-center gap-3 min-w-0">
                                <span
                                    aria-hidden="true"
                                    className="w-7 h-7 rounded-full bg-accent-fill flex items-center justify-center text-[10px] font-bold text-accent-on-fill shrink-0"
                                >
                                    {user.initials}
                                </span>
                                <span className="text-text-primary text-sm truncate">{user.name}</span>
                            </span>
                            <span className="flex items-center gap-2 shrink-0">
                                {hasSentOffer && (
                                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-surface-elevated border border-status-success/40 text-[9px] font-mono text-status-success">
                                        <CheckCircle size={9} aria-hidden="true" />
                                        Sent
                                    </span>
                                )}
                                <span className={`text-xs font-mono ${i === 0 ? 'text-status-success' : 'text-text-muted'}`}>{user.date}</span>
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="mt-3 pt-3 border-t border-border-hairline space-y-2">
                {lastDispatched && (
                    <p
                        role="status"
                        aria-live="polite"
                        className="text-[11px] font-mono text-status-success flex items-center justify-center gap-1.5"
                    >
                        <CheckCircle size={11} aria-hidden="true" />
                        Offer queued for {lastDispatched}
                    </p>
                )}
                <button
                    type="button"
                    onClick={handleSendOffer}
                    className={`w-full min-h-11 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                        isSelectedSent
                            ? 'bg-surface-elevated border border-status-success/40 text-status-success hover:bg-surface-hover'
                            : 'bg-accent-fill hover:bg-accent-fill-hover text-accent-on-fill'
                    }`}
                >
                    {isSelectedSent ? <CheckCircle size={12} aria-hidden="true" /> : <Sparkles size={12} aria-hidden="true" />}
                    {isSelectedSent ? `Send Birthday Offer Again (${selectedUser.initials})` : 'Send Birthday Offer'}
                </button>
            </div>
        </div>
    );
}


// ── Fulfillment View: Global Logistics ────────────────────────
const DARK_TILES = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

function createPulseIcon(cssVar, accessibleLabel) {
    const icon = L.divIcon({
        className: 'verity-pulse-marker',
        html: `
      <span class="sr-only">${accessibleLabel}</span>
      <div style="display:flex;align-items:center;justify-content:center;width:44px;height:44px;" aria-hidden="true">
        <div style="position:relative;width:14px;height:14px;">
          <div style="position:absolute;inset:0;background:var(${cssVar});border-radius:50%;opacity:0.45;animation:pulse 2s infinite;"></div>
          <div style="position:absolute;inset:2px;background:var(${cssVar});border-radius:50%;"></div>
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
                    <div className="flex items-center justify-between gap-2 mb-2.5 border-b border-border-hairline pb-2 pr-4">
                        <span className="font-display font-medium text-[11px] text-text-primary">
                            {loc.name}
                        </span>
                        <span
                            className={`px-1.5 py-0.5 rounded text-[8px] font-mono border ${loc.status === 'critical'
                                ? 'bg-canvas text-status-danger border-status-danger/40'
                                : 'bg-canvas text-status-success border-status-success/40'
                                }`}
                        >
                            {loc.badge}
                        </span>
                    </div>
                    <div className="space-y-1.5 text-[10px] font-mono">
                        <div className="flex justify-between">
                            <span className="text-text-muted">Carrier:</span>
                            <span className="text-text-primary">{loc.carrier}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-text-muted">Status:</span>
                            <span
                                className={`flex items-center gap-1 ${loc.status === 'critical' ? 'text-status-danger' : 'text-status-success'
                                    }`}
                            >
                                {loc.status === 'critical' ? <AlertTriangle size={8} aria-hidden="true" /> : <CheckCircle size={8} aria-hidden="true" />}
                                {loc.statusLabel}
                            </span>
                        </div>
                        <div className="flex justify-between items-center mt-2 pt-2 border-t border-border-hairline">
                            <span className="text-text-muted">{loc.metric}:</span>
                            <span
                                className={`text-sm font-bold ${loc.status === 'critical' ? 'text-status-danger' : 'text-status-success'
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
        cssVar: '--color-status-success',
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
        cssVar: '--color-status-danger',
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
        cssVar: '--color-status-success',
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
        cssVar: '--color-status-success',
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
        cssVar: '--color-status-success',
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
        cssVar: '--color-status-danger',
    },
];

const LOCATION_ICONS = Object.fromEntries(
    FULFILLMENT_LOCATIONS.map((loc) => {
        const label = `${loc.name} fulfillment hub — ${loc.badge}: ${loc.statusLabel}, ${loc.metric} ${loc.metricValue}`;
        return [loc.id, { icon: createPulseIcon(loc.cssVar, label), label }];
    })
);

function FulfillmentView() {
    return (
        <div className="h-full flex flex-col relative group">
            {/* Map Container */}
            <div className="flex-1 min-h-0 relative bg-canvas overflow-hidden">
                <MapContainer
                    center={[35, -10]}
                    zoom={2}
                    minZoom={2}
                    maxZoom={6}
                    zoomControl={true}
                    attributionControl={false}
                    style={{ height: '100%', width: '100%', background: 'var(--color-canvas)' }}
                    className="z-0"
                >
                    <TileLayer
                        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                        url={DARK_TILES}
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
                <div className="absolute top-4 left-14 right-5 flex justify-between items-center z-20 pointer-events-none">
                    <h4 className="text-text-secondary font-medium text-[10px] tracking-widest uppercase bg-canvas/80 px-2 py-0.5 rounded">Global Delivery Health</h4>
                    <div className="flex gap-4 text-[10px] font-mono bg-canvas/80 px-2.5 py-0.5 rounded">
                        <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-status-success" aria-hidden="true" />
                            <span className="text-text-secondary">Healthy</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-status-danger" aria-hidden="true" />
                            <span className="text-text-secondary">Critical</span>
                        </div>
                    </div>
                </div>

                {/* AI Alert Banner */}
                <div className="absolute bottom-4 left-4 z-20 pointer-events-none">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-surface-elevated/95 border border-status-danger/40 p-2.5 rounded-lg max-w-[180px]"
                    >
                        <p className="text-status-danger text-[9px] font-mono font-bold mb-1 flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-status-danger animate-pulse" aria-hidden="true" />
                            ALERT: BERLIN HUB
                        </p>
                        <p className="text-text-secondary text-[9px] leading-tight">
                            Critical damage rate detected. Switching to secondary carrier recommended.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Bottom: Return Reasons Donut (Compact) */}
            <div className="h-[100px] border-t border-border-hairline bg-surface-elevated p-4 flex items-center justify-between">
                <div>
                    <h5 className="text-text-secondary text-[10px] uppercase tracking-wider mb-1">Carrier Performance</h5>
                    <div className="flex items-center gap-2 text-text-primary">
                        <span className="text-2xl font-mono font-bold">18%</span>
                        <div className="flex flex-col">
                            <span className="text-status-danger text-[10px] font-bold uppercase">Damage Rate</span>
                            <span className="text-text-muted text-[9px] font-mono">Berlin Hub Anomaly</span>
                        </div>
                    </div>
                </div>
                {/* Micro Chart SVG */}
                <div className="w-10 h-10 relative" aria-hidden="true">
                    <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90" aria-hidden="true">
                        <circle cx="50" cy="50" r="40" fill="transparent" stroke="var(--color-border-strong)" strokeWidth="14" />
                        <circle cx="50" cy="50" r="40" fill="transparent" stroke="var(--color-status-danger)" strokeWidth="14" strokeDasharray="63 251" />
                    </svg>
                </div>
            </div>
        </div>
    );
}

const INITIAL_INTEGRATIONS = [
    { id: 'shopify', name: 'Shopify', status: 'connected', iconClass: 'text-status-success', icon: <ShoppingBag size={14} aria-hidden="true" /> },
    { id: 'google-ads', name: 'Google Ads', status: 'connected', iconClass: 'text-status-info', icon: <Globe size={14} aria-hidden="true" /> },
    { id: 'meta-ads', name: 'Meta Ads', status: 'connected', iconClass: 'text-accent-text', icon: <span className="font-bold text-[10px]" aria-hidden="true">f</span> },
    { id: 'dhl', name: 'DHL', status: 'warning', iconClass: 'text-status-warning', icon: <Package size={14} aria-hidden="true" /> },
];

const SAMPLE_SERVICES = [
    { id: 'klaviyo', name: 'Klaviyo', category: 'CRM & Email', iconClass: 'text-status-success', icon: <Mail size={14} aria-hidden="true" /> },
    { id: 'stripe', name: 'Stripe', category: 'Payments', iconClass: 'text-accent-text', icon: <CreditCard size={14} aria-hidden="true" /> },
    { id: 'shipbob', name: 'ShipBob', category: '3PL Logistics', iconClass: 'text-status-info', icon: <Truck size={14} aria-hidden="true" /> },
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
                iconClass: service.iconClass,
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
        <div className="p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h4 className="text-text-primary font-medium text-sm">Active Integrations</h4>
                <div className="px-2 py-1 rounded bg-surface-elevated border border-status-success/30 text-status-success text-[10px] font-mono">
                    {integrations.length} Connected
                </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide pr-0.5">
                <div className="grid grid-cols-2 gap-2.5">
                    {integrations.map((app) => (
                        <div key={app.id} className="p-2.5 rounded-xl bg-surface-elevated border border-border-hairline hover:border-border-strong transition-colors group">
                            <div className="flex justify-between items-start mb-1.5">
                                <div className={`p-1.5 rounded-lg bg-canvas ${app.iconClass}`}>
                                    {app.icon}
                                </div>
                                {app.status === 'connected' ? (
                                    <div className="w-1.5 h-1.5 rounded-full bg-status-success" aria-hidden="true" />
                                ) : (
                                    <div className="w-1.5 h-1.5 rounded-full bg-status-warning animate-pulse" aria-hidden="true" />
                                )}
                            </div>
                            <p className="text-text-primary text-xs font-medium leading-tight">{app.name}</p>
                            <p className="text-text-muted text-[10px] mt-0.5 font-mono">
                                {app.status === 'connected' ? 'Synced' : 'Action Req.'}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Inline Service Picker & Add New Button */}
            <div className="mt-3 pt-3 border-t border-border-hairline space-y-2.5">
                <AnimatePresence>
                    {pickerOpen && (
                        <motion.div
                            id="verity-service-picker"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.15 }}
                            className="p-2.5 rounded-xl bg-surface-elevated border border-border-strong space-y-2"
                        >
                            <div className="flex items-center justify-between px-1">
                                <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted">
                                    Select a service to connect
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setPickerOpen(false)}
                                    aria-label="Close service picker"
                                    className="text-text-muted hover:text-text-primary p-0.5 rounded"
                                >
                                    <X size={11} aria-hidden="true" />
                                </button>
                            </div>
                            {availableServices.length > 0 ? (
                                <div className="grid grid-cols-3 gap-2">
                                    {availableServices.map((service) => (
                                        <button
                                            key={service.id}
                                            type="button"
                                            onClick={() => handleConnectService(service)}
                                            className="p-2 rounded-lg bg-canvas hover:bg-surface-hover border border-border-hairline hover:border-accent-border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
                                        >
                                            <div className={`flex items-center gap-1.5 mb-1 ${service.iconClass}`}>
                                                {service.icon}
                                                <span className="text-[11px] font-medium text-text-primary truncate">{service.name}</span>
                                            </div>
                                            <p className="text-[9px] font-mono text-text-muted truncate">{service.category}</p>
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-[11px] font-mono text-status-success px-1 py-1">
                                    All sample integrations are connected.
                                </p>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                <button
                    type="button"
                    onClick={() => setPickerOpen((prev) => !prev)}
                    aria-expanded={pickerOpen}
                    aria-controls="verity-service-picker"
                    className="w-full min-h-11 py-2.5 rounded-lg border border-dashed border-border-strong text-text-secondary text-[11px] hover:bg-surface-hover hover:text-text-primary hover:border-accent-border transition-colors flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text"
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
    { id: 'overview', label: 'OVERVIEW', sub: 'Net Profit · Marketplace Fees', labelClass: 'text-status-success', component: OverviewView },
    { id: 'capital', label: 'CAPITAL', sub: 'AI Margin Intelligence', labelClass: 'text-accent-text', component: CapitalView },
    { id: 'reach', label: 'REACH', sub: 'Creative Gallery · ROAS', labelClass: 'text-status-warning', component: ReachView },
    { id: 'relations', label: 'RELATIONS', sub: 'VIP Intelligence · Birthdays', labelClass: 'text-status-danger', component: RelationsView },
    { id: 'fulfillment', label: 'FULFILLMENT', sub: 'Global Health · Wardrobing', labelClass: 'text-status-info', component: FulfillmentView },
    { id: 'ecosystem', label: 'ECOSYSTEM', sub: 'Unified Integrations', labelClass: 'text-text-secondary', component: IntegrationsView },
];

export function DashboardShowcase() {
    return (
        <section className="py-32 px-8 md:px-20 bg-surface border-y border-border-hairline relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Label */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 mb-6"
                >
                    <div className="w-8 h-[1px] bg-accent-text" aria-hidden="true" />
                    <span className="text-accent-text font-bold tracking-[0.3em] uppercase text-xs">The Dashboard</span>
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-serif text-4xl md:text-6xl leading-tight mb-4 text-text-primary"
                >
                    The System in Action.
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-text-secondary text-lg mb-20 max-w-2xl leading-relaxed"
                >
                    Six modular views, each solving one specific Job To Be Done uncovered in research. Every metric shown was deliberately chosen because merchants told us they were drowning in gross numbers that masked whether they were actually profitable.
                </motion.p>

                {/* View cards */}
                <div className="space-y-12">
                    {views.map((view, i) => (
                        <motion.div
                            key={view.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-80px' }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                            className={`grid grid-cols-1 md:grid-cols-12 gap-8 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                        >
                            {/* Text */}
                            <div className={`md:col-span-4 ${i % 2 === 1 ? 'md:order-last' : ''}`}>
                                <span className={`text-xs font-bold uppercase tracking-[0.3em] mb-3 block ${view.labelClass}`}>
                                    {view.label}
                                </span>
                                <h3 className="font-serif text-2xl mb-3 text-text-primary">{view.sub}</h3>
                                <p className="text-text-secondary text-sm leading-relaxed">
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
                                <div className="verity-card-dark overflow-hidden shadow-elevation-md" style={{ height: '480px' }}>
                                    {/* Mini top bar */}
                                    <div className="flex items-center gap-2 px-5 py-3 border-b border-border-hairline bg-surface-elevated">
                                        <div className="flex gap-1" aria-hidden="true">
                                            <div className="w-2 h-2 rounded-full bg-status-danger/80" />
                                            <div className="w-2 h-2 rounded-full bg-status-warning/80" />
                                            <div className="w-2 h-2 rounded-full bg-status-success/80" />
                                        </div>
                                        <span className="text-text-muted text-[10px] font-mono">verity.app / {view.id}</span>
                                    </div>

                                    {/* Dashboard widget */}
                                    <div className="h-[calc(100%-40px)]">
                                        <view.component />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
