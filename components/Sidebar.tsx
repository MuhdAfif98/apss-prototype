
import React, { useState } from 'react';
import { NavLink as RouterNavLink } from 'react-router-dom';
import { NAVIGATION_LINKS } from '../constants';
import type { NavLink } from '../types';

// ── APSS Logo ──────────────────────────────────────────────────────
const APSSGlobe = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
    <circle cx="22" cy="22" r="21" fill="#0c2044"/>
    {/* Globe body */}
    <circle cx="22" cy="22" r="15" fill="url(#g1)"/>
    {/* Latitude lines */}
    <ellipse cx="22" cy="22" rx="15" ry="6"  fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.7"/>
    <ellipse cx="22" cy="22" rx="15" ry="10" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.7"/>
    {/* Longitude arc */}
    <ellipse cx="22" cy="22" rx="6" ry="15" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.7"/>
    {/* Orbital ring */}
    <ellipse cx="22" cy="22" rx="20" ry="8" fill="none" stroke="#f59e0b" strokeWidth="1.6"
      strokeDasharray="18 62" strokeLinecap="round"
      transform="rotate(-30 22 22)"/>
    {/* Satellite */}
    <circle cx="36" cy="13" r="2.2" fill="#fbbf24"/>
    <defs>
      <radialGradient id="g1" cx="35%" cy="35%">
        <stop offset="0%"   stopColor="#38bdf8"/>
        <stop offset="55%"  stopColor="#0369a1"/>
        <stop offset="100%" stopColor="#0c4a6e"/>
      </radialGradient>
    </defs>
  </svg>
);

const CollapseIcon = ({ collapsed }: { collapsed: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    {collapsed
      ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
      : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
    }
  </svg>
);

// ── Nav item ───────────────────────────────────────────────────────
const NavLinkItem: React.FC<{ link: NavLink; collapsed: boolean }> = ({ link, collapsed }) => (
  <RouterNavLink
    to={link.path}
    title={collapsed ? link.label : undefined}
    className={({ isActive }) =>
      `flex items-center gap-3 px-3 py-2 my-0.5 rounded-lg text-sm transition-colors duration-150 ${
        isActive
          ? 'bg-[#3b5bd6] text-white font-medium'
          : 'text-gray-300 hover:bg-white/10 hover:text-white'
      }`
    }
  >
    <link.icon className="h-5 w-5 flex-shrink-0" />
    {!collapsed && <span className="truncate">{link.label}</span>}
  </RouterNavLink>
);

// ── Sidebar ────────────────────────────────────────────────────────
export const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className={`flex flex-col bg-[#121c2e] text-white transition-all duration-300 ${
        collapsed ? 'w-[68px]' : 'w-64'
      }`}
      style={{ minHeight: '100vh' }}
    >
      {/* ── Header ── */}
      <div className={`flex items-center justify-between px-3 py-4 border-b border-white/10 ${collapsed ? 'flex-col gap-3' : ''}`}>
        {/* Logo */}
        <div className={`flex items-center gap-3 overflow-hidden ${collapsed ? 'flex-col' : ''}`}>
          <APSSGlobe />
          {!collapsed && (
            <div className="leading-tight">
              <div className="text-xl font-extrabold tracking-wide">
                <span className="text-[#3b82f6]">A</span>PSS
              </div>
              <div className="text-[9px] text-gray-400 font-medium tracking-wider uppercase leading-tight">
                Advance Passenger<br />Screening System
              </div>
            </div>
          )}
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(c => !c)}
          className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
          title={collapsed ? 'Expand' : 'Collapse'}
        >
          <CollapseIcon collapsed={collapsed} />
        </button>
      </div>

      {/* ── Nav ── */}
      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-4 scrollbar-thin">
        {NAVIGATION_LINKS.map(group => (
          <div key={group.title}>
            {!collapsed && (
              <p className="px-3 mb-1 text-[10px] font-semibold uppercase tracking-widest text-gray-500">
                {group.title}
              </p>
            )}
            {collapsed && <div className="my-1 border-t border-white/10" />}
            {group.links.map(link => (
              <NavLinkItem key={link.path} link={link} collapsed={collapsed} />
            ))}
          </div>
        ))}
      </nav>
    </div>
  );
};
