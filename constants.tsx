
import React from 'react';
import type { NavGroup } from './types';

// ── Icon helpers ───────────────────────────────────────────────────
const I = (d: string | string[], extra?: string) =>
  (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      {(Array.isArray(d) ? d : [d]).map((path, i) => (
        <path key={i} strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={path} />
      ))}
    </svg>
  );

// ── Icons ──────────────────────────────────────────────────────────

// Command, Control & Ops
const IconASOC          = I('M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6');
const IconFlightStatus  = I(['M12 19l9 2-9-18-9 18 9-2zm0 0v-8']);
const IconFlightRadar   = I(['M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0']);
const IconXAIAudit      = I(['M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H4a2 2 0 01-2-2V5a2 2 0 012-2h16a2 2 0 012 2v10a2 2 0 01-2 2h-1']);

// Pre-Travel
const IconPhone         = I('M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z');
const IconGlobe         = I(['M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z']);
const IconSearch        = I('M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z');
const IconRiskManager   = I('M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z');
const IconFolder        = I(['M3 7a2 2 0 012-2h4l2 2h6a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z']);
const IconLink          = I('M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1');
const IconTraveler360   = I(['M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z']);
const IconRiskAnalytics = I(['M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z']);
const IconProfiler      = I(['M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z']);
const IconWatchList     = I(['M4 6h16M4 10h16M4 14h10']);
const IconIdentity      = I(['M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2']);
const IconRiskBroker    = I(['M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4']);
const IconDataAcq       = I(['M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4']);
const IconIngestion     = I(['M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12']);
const IconDatabase      = I(['M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10']);
const IconAPI           = I(['M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4']);
const IconPNR           = I(['M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4']);
const IconGovGateway    = I(['M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10']);
const IconCarrier       = I(['M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12']);

// At-Airport Screening
const IconAppProcessor  = I(['M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0']);
const IconBorderOps     = I(['M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z']);
const IconSecScreen     = I(['M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01']);
const IconBiometric     = I(['M15 10l4.553-2.069A1 1 0 0121 8.82V15.18a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z']);

// Post-Travel
const IconPattern       = I(['M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z']);
const IconOverstay      = I('M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z');
const IconReporting     = I(['M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z']);

// System Admin
const IconBoardingRules = I(['M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4']);
const IconUserMgmt      = I(['M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z']);
const IconHealth        = I(['M5 12H3l9-9 9 9h-2M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7', 'M9 21v-6a2 2 0 012-2h2a2 2 0 012 2v6']);
const IconAuditLogs     = I(['M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z']);
const IconSysConfig     = I(['M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z', 'M15 12a3 3 0 11-6 0 3 3 0 016 0z']);

// ── Navigation config ──────────────────────────────────────────────

export const NAVIGATION_LINKS: NavGroup[] = [
  {
    title: 'Command, Control & Ops',
    links: [
      { path: '/command-control/asoc',         label: 'ASOC Dashboard',             icon: IconASOC },
      { path: '/command-control/flight-status', label: 'Flight Status (Risk Tracker)',icon: IconFlightStatus },
      { path: '/command-control/flight-radar',  label: 'Flight Radar (Live Map)',    icon: IconFlightRadar },
      { path: '/command-control/xai-audit',     label: 'XAI Model Audit',            icon: IconXAIAudit },
    ],
  },
  {
    title: 'Pre-Travel Intelligence',
    links: [
      { path: '/pre-travel/eta-app',            label: 'ETA Traveler App (Public)',  icon: IconPhone },
      { path: '/pre-travel/eta-module',         label: 'ETA Module (Admin)',         icon: IconGlobe },
      { path: '/pre-travel/advanced-search',    label: 'Advanced Search',            icon: IconSearch },
      { path: '/pre-travel/risk-manager',       label: 'Risk Manager',              icon: IconRiskManager },
      { path: '/pre-travel/case-management',    label: 'Case Management',           icon: IconFolder },
      { path: '/pre-travel/link-analysis',      label: 'Link Analysis',             icon: IconLink },
      { path: '/pre-travel/traveler-360',       label: 'Traveler 360 View',         icon: IconTraveler360 },
      { path: '/pre-travel/risk-analytics',     label: 'Risk Analytics',            icon: IconRiskAnalytics },
      { path: '/pre-travel/profiler',           label: 'Profiler Module',           icon: IconProfiler },
      { path: '/pre-travel/watchlist',          label: 'Watch List Manager',        icon: IconWatchList },
      { path: '/pre-travel/identity-resolution',label: 'Identity Resolution',       icon: IconIdentity },
      { path: '/pre-travel/risk-broker',        label: 'Risk Broker',               icon: IconRiskBroker },
      { path: '/pre-travel/data-acquisition',   label: 'Data Acquisition (DAS)',    icon: IconDataAcq },
      { path: '/pre-travel/data-ingestion',     label: 'Data Ingestion Monitor',    icon: IconIngestion },
      { path: '/pre-travel/traveler-module',    label: 'Traveler Database',         icon: IconDatabase },
      { path: '/pre-travel/api-gateway',        label: 'API Gateway (DCS)',         icon: IconAPI },
      { path: '/pre-travel/pnr-gateway',        label: 'PNR Gateway',               icon: IconPNR },
      { path: '/pre-travel/government-gateway', label: 'Government Gateway',        icon: IconGovGateway },
      { path: '/pre-travel/carrier-portal',     label: 'Carrier Portal',            icon: IconCarrier },
    ],
  },
  {
    title: 'At-Airport Screening',
    links: [
      { path: '/at-airport/application-processor', label: 'Application Processor', icon: IconAppProcessor },
      { path: '/at-airport/border-ops',             label: 'Border Ops Center',     icon: IconBorderOps },
      { path: '/at-airport/secondary-screening',    label: 'Secondary Screening',   icon: IconSecScreen },
      { path: '/at-airport/biometric-corridor',     label: 'Biometric Corridor',    icon: IconBiometric },
    ],
  },
  {
    title: 'Post-Travel Intelligence',
    links: [
      { path: '/post-travel/pattern-analysis',  label: 'Pattern Analysis',          icon: IconPattern },
      { path: '/post-travel/overstay-tracking', label: 'Overstay Tracking',         icon: IconOverstay },
      { path: '/post-travel/reporting',         label: 'Reporting & Dashboards',    icon: IconReporting },
    ],
  },
  {
    title: 'System Administration',
    links: [
      { path: '/system/boarding-rules',   label: 'Boarding Rules Mgmt',  icon: IconBoardingRules },
      { path: '/system/user-management',  label: 'User Management',      icon: IconUserMgmt },
      { path: '/system/health',           label: 'System Health',        icon: IconHealth },
      { path: '/system/audit-logs',       label: 'Audit Logs',           icon: IconAuditLogs },
      { path: '/system/configuration',    label: 'System Configuration', icon: IconSysConfig },
    ],
  },
];
