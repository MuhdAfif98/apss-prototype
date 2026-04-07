
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// ── Icons ──────────────────────────────────────────────────────────

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const EyeOffIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
  </svg>
);

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const UserCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

// ── Logos ──────────────────────────────────────────────────────────

const base = import.meta.env.BASE_URL;

const APSSLogo = () => (
  <img src={`${base}images/apss-logo.png`} alt="APSS" className="h-10 w-auto flex-shrink-0" />
);

const MaldivesImmigrationLogo = () => (
  <img src={`${base}images/immigration-logo.png`} alt="Maldives Immigration" className="h-10 w-auto flex-shrink-0" />
);

const VelanaAirportLogo = () => (
  <img src={`${base}images/hsj.svg`} alt="Velana International Airport" className="h-10 w-auto flex-shrink-0" />
);

// ── Quick login roles ──────────────────────────────────────────────

const QUICK_LOGIN_ROLES = [
  { label: 'Super Admin', bg: '#15803d' },
  { label: 'Admin',       bg: '#1d4ed8' },
  { label: 'Supervisor',  bg: '#0e7490' },
  { label: 'Imm. Officer',bg: '#b45309' },
  { label: 'Carrier Admin',bg: '#6d28d9' },
];

// ── Component ──────────────────────────────────────────────────────

export const LoginPage: React.FC = () => {
  const [email, setEmail]           = useState('');
  const [password, setPassword]     = useState('');
  const [showPassword, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/command-control/asoc');
  };

  const inputStyle: React.CSSProperties = {
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.12)',
  };

  const focusInput = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = 'rgba(59,130,246,0.7)';
    e.target.style.boxShadow   = '0 0 0 3px rgba(59,130,246,0.12)';
  };

  const blurInput = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = 'rgba(255,255,255,0.12)';
    e.target.style.boxShadow   = 'none';
  };

  return (
    <div className="relative flex min-h-screen w-full overflow-hidden">

      {/* ── Airport Background ────────────────────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            'radial-gradient(ellipse 65% 60% at 78% 52%, rgba(217,119,6,0.52) 0%, transparent 55%)',
            'radial-gradient(ellipse 30% 35% at 90% 20%, rgba(253,211,77,0.38) 0%, transparent 40%)',
            'radial-gradient(ellipse 45% 45% at 62% 85%, rgba(124,45,18,0.45) 0%, transparent 50%)',
            'linear-gradient(170deg, #080e1d 0%, #0f172a 22%, #1c1007 48%, #3d1a04 68%, #6b3009 84%, #9a4f14 100%)',
          ].join(', '),
        }}
      >
        {/* Simulated terminal window light bars (right side only) */}
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: '35%', right: 0,
            background: `repeating-linear-gradient(
              90deg,
              transparent 0%,
              transparent 7.8%,
              rgba(255,195,40,0.08) 7.8%,
              rgba(255,195,40,0.08) 8.5%
            )`,
          }}
        />
        {/* Silhouette band at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
        {/* Ambient glow top-right */}
        <div
          className="absolute"
          style={{
            top: '-5%', right: '5%', width: '35%', height: '45%',
            background: 'radial-gradient(ellipse, rgba(250,204,21,0.15) 0%, transparent 65%)',
            filter: 'blur(20px)',
          }}
        />
        {/* Photo credit */}
        <p className="absolute bottom-3 right-5 text-xs select-none" style={{ color: 'rgba(255,255,255,0.2)' }}>
          Photo by ahmadkasim
        </p>
      </div>

      {/* ── Left Login Panel ──────────────────────────────────────── */}
      <div
        className="relative z-10 flex flex-col justify-between min-h-screen px-10 py-9"
        style={{
          width: '415px',
          flexShrink: 0,
          background: 'rgba(3,8,22,0.74)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}
      >

        {/* ── Top ─────────────────────────────────────────────────── */}
        <div>

          {/* Logos */}
          <div className="flex items-center gap-3 mb-9">
            <APSSLogo />
            <span className="text-gray-700 select-none text-lg">·</span>
            <MaldivesImmigrationLogo />
            <span className="text-gray-700 select-none text-lg">·</span>
            <VelanaAirportLogo />
          </div>

          {/* Heading */}
          <h1 className="text-[2rem] font-bold text-white mb-1 tracking-tight">Sign in</h1>
          <p className="text-sm text-gray-400 mb-8">Use your assigned credentials to access APSS</p>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin.user@apss.com"
                className="w-full px-4 py-[11px] rounded-lg text-sm text-white placeholder-gray-600 outline-none transition-all"
                style={inputStyle}
                onFocus={focusInput}
                onBlur={blurInput}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-[11px] pr-11 rounded-lg text-sm text-white placeholder-gray-600 outline-none transition-all"
                  style={inputStyle}
                  onFocus={focusInput}
                  onBlur={blurInput}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-[11px] bg-white text-gray-900 font-semibold rounded-lg text-sm hover:bg-gray-100 active:bg-gray-200 transition-colors"
            >
              Log in
            </button>

          </form>

          {/* Helper links */}
          <div className="flex justify-between mt-4 px-0.5">
            <button className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
              Forgot password
            </button>
            <button className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
              Need help? Contact admin
            </button>
          </div>

          {/* Easy Login (dev) */}
          <div
            className="mt-7 px-4 py-3.5 rounded-lg"
            style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div className="flex items-center gap-2 mb-3">
              <UserCircleIcon />
              <span className="text-sm text-gray-400">Easy login</span>
              <span
                className="text-[10px] px-2 py-0.5 rounded font-semibold tracking-wider"
                style={{
                  background: 'rgba(20,184,166,0.12)',
                  color: '#2dd4bf',
                  border: '1px solid rgba(45,212,191,0.22)',
                }}
              >
                LOCAL
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {QUICK_LOGIN_ROLES.map(({ label, bg }) => (
                <button
                  key={label}
                  onClick={() => navigate('/command-control/asoc')}
                  className="px-3.5 py-1.5 rounded text-xs font-semibold text-white transition-opacity hover:opacity-80 active:opacity-60"
                  style={{ background: bg }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* ── Bottom ──────────────────────────────────────────────── */}
        <div>
          <p className="text-sm text-gray-500 mb-0.5">Secure access for</p>
          <h2 className="text-xl font-bold text-white mb-4">Aviation Security Operations</h2>

          {/* Location badge */}
          <div className="mb-8">
            <span
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm text-gray-300"
              style={{ border: '1px solid rgba(255,255,255,0.18)' }}
            >
              <MapPinIcon />
              Velana International Airport (MLE)
            </span>
          </div>

          {/* Footer */}
          <div
            className="flex justify-between items-center pt-4 text-xs text-gray-600"
            style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
          >
            <span>© 2026 Tasstech. All rights reserved.</span>
            <span>APSS v1.0</span>
          </div>
        </div>

      </div>

      {/* Right side — background visible */}
      <div className="flex-1" />

    </div>
  );
};
