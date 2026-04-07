
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAVIGATION_LINKS } from '../constants';

const BellIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

const ChevronDown = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
  </svg>
);

const LogoutIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);

export const Header: React.FC = () => {
  const location = useLocation();
  const navigate  = useNavigate();
  const [menuOpen, setMenuOpen] = React.useState(false);

  const getBreadcrumb = () => {
    for (const group of NAVIGATION_LINKS) {
      const link = group.links.find(l => l.path === location.pathname);
      if (link) return { group: group.title, page: link.label };
    }
    return { group: 'Dashboard', page: 'Overview' };
  };

  const { group, page } = getBreadcrumb();

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-200">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-gray-400 font-medium">{group}</span>
        <span className="text-gray-300">›</span>
        <span className="text-gray-700 font-semibold">{page}</span>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Bell */}
        <button className="relative p-1.5 text-gray-400 hover:text-gray-600 transition-colors">
          <BellIcon />
          <span className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center h-4 w-4 text-[9px] font-bold text-white bg-red-500 rounded-full">
            3
          </span>
        </button>

        {/* User dropdown */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="h-7 w-7 rounded-full bg-[#3b5bd6] flex items-center justify-center text-white text-xs font-bold select-none">
              SA
            </div>
            <ChevronDown />
          </button>

          {/* Dropdown */}
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 mt-1 w-48 bg-white rounded-xl shadow-lg border border-gray-100 z-20 py-1 overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-800">Super Admin</p>
                  <p className="text-xs text-gray-400">Superadmin</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400 inline-block" />
                    <span className="text-[10px] text-green-500 font-medium">Online</span>
                  </div>
                </div>
                <button
                  onClick={() => { setMenuOpen(false); navigate('/login'); }}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                >
                  <LogoutIcon />
                  Log out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
