import React, { useState } from 'react';

// ── Mock Data ──────────────────────────────────────────────────────

const STATS = {
    total_travellers: 2415,
    traveller_change: 12,
    active_alerts: 5,
    critical_alerts: 2,
    high_alerts: 3,
    avg_decision_time: 10,
    system_health: 100,
    system_health_total: 100,
    compliance: 100,
    late_carriers: 1,
    carriers_with_flights: 10,
};

const WATCHLIST_HITS = [
    {
        id: 1,
        passenger: { first_name: 'John', last_name: 'Doe', seat: '12A' },
        flight: { flight_number: 'EK652', origin: 'DXB', destination: 'MLE' },
        risk_level: 'CRITICAL',
        list_type: 'WATCHLIST',
        logic: 'The Watch List Manager found a direct hit on the National Security Blacklist. This is the highest severity alert in the system. The score is forced to 99 automatically.'
    },
    {
        id: 2,
        passenger: { first_name: 'Jane', last_name: 'Smith', seat: '4C' },
        flight: { flight_number: 'QR674', origin: 'DOH', destination: 'MLE' },
        risk_level: 'HIGH',
        list_type: 'WATCHLIST',
        logic: 'Passenger matches patterns associated with high-risk financial activities. Automated risk score calculated at 82.'
    }
];

const PRIORITY_FLIGHTS = [
    { id: 1, carrier_code: 'Q2', flight_number: '2214', origin: 'DRV', destination: 'MLE', scheduled_arrival: '07:05', aircraft_type: 'DH8D', direction: 'inbound', passengers: 158, screened_pct: 57, alerts: 0 },
    { id: 2, carrier_code: 'EK', flight_number: '652', origin: 'DXB', destination: 'MLE', scheduled_arrival: '08:40', aircraft_type: 'B77W', direction: 'inbound', passengers: 66, screened_pct: 61, alerts: 0 },
    { id: 3, carrier_code: 'AI', flight_number: '972', origin: 'BOM', destination: 'MLE', scheduled_arrival: '08:55', aircraft_type: 'B788', direction: 'inbound', passengers: 85, screened_pct: 44, alerts: 3 },
    { id: 4, carrier_code: 'QR', flight_number: '674', origin: 'DOH', destination: 'MLE', scheduled_arrival: '09:30', aircraft_type: 'B788', direction: 'inbound', passengers: 54, screened_pct: 17, alerts: 5 },
    { id: 5, carrier_code: 'MH', flight_number: '131', origin: 'KUL', destination: 'MLE', scheduled_arrival: '10:15', aircraft_type: 'A333', direction: 'inbound', passengers: 212, screened_pct: 82, alerts: 1 },
    { id: 6, carrier_code: 'SQ', flight_number: '456', origin: 'SIN', destination: 'MLE', scheduled_arrival: '11:00', aircraft_type: 'B77W', direction: 'outbound', passengers: 189, screened_pct: 100, alerts: 0 },
];

// ── CSS Animations (Tailwind extended) ─────────────────────────────
const cardStaggerClass = "animate-[card-enter_0.2s_ease-out_both]";

// ── Components ─────────────────────────────────────────────────────

const MaldivesMap: React.FC = () => {
    return (
        <div className="relative w-full rounded-lg overflow-hidden bg-[#d9e7e5] border border-zinc-200" style={{ height: 450 }}>
             <style>{`
                @keyframes card-enter {
                    from { opacity: 0; transform: translateY(8px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
            <svg viewBox="0 0 900 510" className="w-full h-full opacity-90">
                <line x1="0" y1="170" x2="900" y2="170" stroke="#cbd5e1" strokeWidth="0.5" />
                <line x1="0" y1="340" x2="900" y2="340" stroke="#cbd5e1" strokeWidth="0.5" />
                <line x1="300" y1="0" x2="300" y2="510" stroke="#cbd5e1" strokeWidth="0.5" />
                <line x1="600" y1="0" x2="600" y2="510" stroke="#cbd5e1" strokeWidth="0.5" />
                <text x="320" y="345" fontSize="13" fill="#64748b" fontWeight="bold" textAnchor="middle">MALÉ</text>
                {/* Sample Static Planes */}
                <g transform="translate(320,120) rotate(140)">
                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill="#2563eb" stroke="#fff" strokeWidth="0.5"/>
                </g>
                <g transform="translate(450,200) rotate(135)">
                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill="#2563eb" stroke="#fff" strokeWidth="0.5"/>
                </g>
            </svg>
            <div className="absolute top-4 left-4 flex flex-col bg-white border border-zinc-200 rounded shadow-sm">
                <button className="w-8 h-8 flex items-center justify-center text-zinc-400 border-b border-zinc-200 hover:bg-zinc-50 font-bold">+</button>
                <button className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:bg-zinc-50 font-bold">−</button>
            </div>
            <button className="absolute top-4 right-4 w-8 h-8 bg-white border border-zinc-200 rounded shadow-sm flex items-center justify-center text-zinc-400 hover:bg-zinc-50">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
            </button>
        </div>
    );
};

const StatCard: React.FC<{ title: string; value: string | number; change?: number; details?: React.ReactNode; valueColorClass?: string }> = ({ title, value, change, details, valueColorClass = 'text-zinc-900' }) => (
    <div className="p-4 bg-neutral-100 border-0 rounded-lg flex justify-between items-end">
        <div className="space-y-4">
            <p className="text-xs text-zinc-500 font-medium">{title}</p>
            <p className={`text-3xl font-bold tracking-tight ${valueColorClass}`}>{value}</p>
        </div>
        <div className="text-right pb-1">
            {change !== undefined ? (
                <div className="flex flex-col items-end">
                    <div className={`flex items-center space-x-1 text-sm font-semibold ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        <span>{change >= 0 ? '↑' : '↓'}</span>
                        <span>{Math.abs(change)}%</span>
                    </div>
                    <span className="text-xs text-zinc-500 mt-1">vs yesterday</span>
                </div>
            ) : details}
        </div>
    </div>
);

const WatchlistHit: React.FC<{ hit: typeof WATCHLIST_HITS[0], delay: number }> = ({ hit, delay }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    return (
        <div className={`${cardStaggerClass} bg-white border border-zinc-200 rounded-lg overflow-hidden shadow-sm`} style={{ animationDelay: `${delay}ms` }}>
            <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between px-4 py-3 text-left border-0 hover:bg-zinc-50 transition-colors"
            >
                <div className="min-w-0">
                    <div className="font-medium text-sm truncate text-zinc-900">
                        {hit.passenger.first_name} {hit.passenger.last_name} • <span className="text-zinc-500 font-thin">{hit.flight.flight_number}</span>
                    </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wide ${hit.risk_level === 'CRITICAL' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'}`}>
                        {hit.risk_level}
                    </span>
                    <svg className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
            </button>
            {isExpanded && (
                <div className="px-4 pb-4 space-y-3 border-t border-zinc-100">
                    <div className="pt-3 flex items-center gap-2">
                        <span className="text-xs text-red-500 font-semibold">{hit.list_type}</span>
                        <div className="h-3 w-px bg-zinc-200"></div>
                        <div className="text-sm text-zinc-800">
                            {hit.flight.origin} &rarr; {hit.flight.destination}
                        </div>
                        <span className="text-zinc-400">•</span>
                        <span className="text-sm text-zinc-800">{hit.passenger.seat}</span>
                    </div>

                    <div className="p-3 bg-neutral-50 rounded-lg border-0">
                        <p className="text-xs font-semibold text-zinc-500 mb-2">System Logic</p>
                        <p className="text-xs text-zinc-500 italic leading-relaxed">{hit.logic}</p>
                    </div>

                    <div className="flex gap-2 pt-2 justify-end">
                        <button className="px-4 py-1.5 text-xs font-bold bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors">Ignore</button>
                        <button className="px-4 py-1.5 text-xs font-bold bg-zinc-900 text-white rounded-lg hover:bg-black transition-colors">Intercept</button>
                    </div>
                </div>
            )}
        </div>
    );
};

const FlightCard: React.FC<{ flight: typeof PRIORITY_FLIGHTS[0], delay: number }> = ({ flight, delay }) => (
    <div className={`${cardStaggerClass} border border-zinc-200 rounded-lg p-4 shadow-sm bg-white`} style={{ animationDelay: `${delay}ms` }}>
        <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-sm text-zinc-900">{flight.carrier_code}{flight.flight_number}</span>
            <div className="flex items-center gap-2">
                <span className="text-[10px] px-2 py-0.5 bg-zinc-100 text-zinc-600 rounded font-bold uppercase tracking-wider">{flight.direction}</span>
                {flight.alerts > 0 && (
                    <span className="text-[10px] px-2 py-0.5 bg-red-100 text-red-600 rounded font-bold uppercase tracking-wider">
                        {flight.alerts} {flight.alerts === 1 ? 'alert' : 'alerts'}
                    </span>
                )}
            </div>
        </div>

        <div className="text-xs text-zinc-500 mb-3">
            {flight.origin} &rarr; {flight.destination} &middot; ARR {flight.scheduled_arrival} &middot; {flight.aircraft_type}
        </div>

        <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg p-3 bg-neutral-50 border-0">
                <p className="text-[10px] text-zinc-500 font-medium mb-1">Passengers</p>
                <p className="text-xl font-bold text-zinc-900 text-right">{flight.passengers}</p>
            </div>
            <div className={`rounded-lg p-3 border-0 ${flight.screened_pct < 100 ? 'bg-orange-50' : 'bg-green-50'}`}>
                <p className="text-[10px] text-zinc-500 font-medium mb-1">Screened</p>
                <p className={`text-xl font-bold text-right ${flight.screened_pct < 100 ? 'text-orange-700' : 'text-green-700'}`}>
                    {flight.screened_pct}%
                </p>
            </div>
            <div className={`rounded-lg p-3 border-0 ${flight.alerts > 0 ? 'bg-red-50' : 'bg-neutral-50'}`}>
                <p className="text-[10px] text-zinc-500 font-medium mb-1">Alerts</p>
                <p className={`text-xl font-bold text-right ${flight.alerts > 0 ? 'text-red-700' : 'text-zinc-900'}`}>
                    {flight.alerts}
                </p>
            </div>
        </div>
    </div>
);

// ── Main Dashboard ─────────────────────────────────────────────────

export const ASOCDashboard: React.FC = () => {
    const [watchlistTab, setWatchlistTab] = useState('all');
    const [flightTab, setFlightTab] = useState('all');

    return (
        <div className="space-y-6 bg-[#f8fafc] min-h-screen">
            <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">ASOC Dashboard</h1>

            {/* Stats row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                <StatCard title="Total Travellers Today" value={STATS.total_travellers.toLocaleString()} change={STATS.traveller_change} />
                <StatCard 
                    title="Active Risk Alerts" 
                    value={STATS.active_alerts} 
                    details={<div className="text-xs text-zinc-500 font-medium text-right leading-relaxed">
                        <p>{STATS.critical_alerts} critical</p>
                        <p>{STATS.high_alerts} high</p>
                    </div>}
                />
                <StatCard title="Avg Decision Time" value={`${STATS.avg_decision_time}m`} details={<p className="text-xs text-zinc-500">Time to review alerts</p>} />
                <StatCard 
                    title="System Health" 
                    value={`${Math.round((STATS.system_health / STATS.system_health_total) * 100)}%`} 
                    valueColorClass="text-green-600"
                    details={<p className="text-xs text-zinc-500">All systems operational</p>} 
                />
                <StatCard 
                    title="Carrier Data Compliance" 
                    value={`${STATS.compliance}%`} 
                    details={<div className="text-xs text-zinc-500 font-medium text-right leading-relaxed">
                        <p>{STATS.late_carriers} late</p>
                        <p>{STATS.carriers_with_flights} expected</p>
                    </div>}
                />
            </div>

            <div className="grid lg:grid-cols-5 gap-6">
                {/* Left Column */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="bg-white p-5 rounded-lg border border-zinc-200 shadow-sm flex flex-col">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-semibold text-zinc-900 tracking-tight">Inbound to MLE</h2>
                            <button className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 transition-colors">
                                <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            </button>
                        </div>
                        <MaldivesMap />
                    </div>

                    <div className="bg-white p-5 rounded-lg border border-zinc-200 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-zinc-900 tracking-tight">High-Priority Watchlist</h2>
                            <span className="px-3 py-1 bg-green-100 text-green-700 text-[10px] rounded-full font-bold uppercase tracking-wider border border-green-200">No Hits</span>
                        </div>
                        <div className="flex gap-6 border-b border-zinc-100 mb-4">
                            {['all', 'critical', 'high', 'warning'].map(tab => (
                                <button 
                                    key={tab} 
                                    onClick={() => setWatchlistTab(tab)}
                                    className={`pb-2 text-sm font-medium transition-all relative capitalize ${watchlistTab === tab ? 'text-zinc-900 font-bold' : 'text-zinc-400'}`}
                                >
                                    {tab === 'all' ? 'All' : tab === 'critical' ? 'Critical Threat' : tab === 'high' ? 'High Risk' : 'Warning'}
                                    {watchlistTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-zinc-900 rounded-full" />}
                                </button>
                            ))}
                        </div>
                        <div className="space-y-2">
                            {watchlistTab === 'all' && WATCHLIST_HITS.map((hit, i) => <WatchlistHit key={hit.id} hit={hit} delay={i * 100} />)}
                            {watchlistTab !== 'all' && <div className="text-center py-12"><p className="text-sm text-zinc-400">No watchlist hits in this category</p></div>}
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-2">
                    <div className="bg-white p-5 rounded-lg border border-zinc-200 shadow-sm h-full flex flex-col">
                        <h2 className="text-lg font-semibold text-zinc-900 tracking-tight mb-4">Priority Flights</h2>
                        <div className="flex gap-6 border-b border-zinc-100 mb-4">
                            {['all', 'inbound', 'outbound'].map(tab => (
                                <button 
                                    key={tab} 
                                    onClick={() => setFlightTab(tab)}
                                    className={`pb-2 text-sm font-medium transition-all relative capitalize ${flightTab === tab ? 'text-zinc-900 font-bold' : 'text-zinc-400'}`}
                                >
                                    {tab}
                                    {flightTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-zinc-900 rounded-full" />}
                                </button>
                            ))}
                        </div>
                        <div className="space-y-3 overflow-y-auto pr-1 hide-scrollbar" style={{ maxHeight: '700px' }}>
                            {PRIORITY_FLIGHTS
                                .filter(f => flightTab === 'all' || f.direction === flightTab)
                                .map((f, i) => <FlightCard key={f.id} flight={f} delay={i * 100} />)
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
