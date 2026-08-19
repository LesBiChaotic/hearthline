import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { useSound } from '../../context/SoundContext';
import { loadVisitorAccount } from '../../utils/storage';
import { AvatarIcon } from '../../components/profile/AvatarIcon';
import { ShieldCheck, ArrowRight, UserCheck, Key } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { loginLocal, visitor } = useAuthProfile();
  const { playUiSound } = useSound();
  const navigate = useNavigate();

  const [handleInput, setHandleInput] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const savedProfile = loadVisitorAccount();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!handleInput.trim()) return;
    playUiSound('open');
    loginLocal(handleInput, rememberMe);
    navigate('/home');
  };

  const handleSavedLogin = () => {
    if (!savedProfile) return;
    playUiSound('open');
    loginLocal(savedProfile.handle, true);
    navigate('/home');
  };

  return (
    <div className="max-w-md mx-auto py-12 px-4 space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">
          Sign In to Local Research Station
        </h2>
        <p className="text-xs text-stone-500">
          Local client-side simulation. No external server authentication required.
        </p>
      </div>

      {/* Saved Visitor Profile Quick Resume */}
      {savedProfile && (
        <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-3">
          <div className="text-xs font-mono text-amber-800 dark:text-amber-300 font-semibold uppercase">
            Saved Local Profile on This Device
          </div>
          <div className="flex items-center gap-3">
            <AvatarIcon avatar={savedProfile.avatar} size={44} />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100 truncate">
                {savedProfile.displayName}
              </div>
              <div className="text-xs font-mono text-stone-500">
                @{savedProfile.handle} • {savedProfile.researchStyle}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleSavedLogin}
            className="w-full py-2 px-4 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            <UserCheck size={16} />
            Resume as @{savedProfile.handle}
          </button>
        </div>
      )}

      {/* Manual Handle Login Form */}
      <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-elevation">
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
              Researcher Handle / Fictional Callsign
            </label>
            <input
              type="text"
              value={handleInput}
              onChange={e => setHandleInput(e.target.value)}
              placeholder="e.g. salbright_geo or observer_99"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 text-sm outline-none focus:border-amber-600"
              required
            />
          </div>

          <div className="flex items-center justify-between text-xs text-stone-500">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={e => setRememberMe(e.target.checked)}
                className="rounded accent-amber-600"
              />
              <span>Remember on this device</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs transition-colors shadow-sm"
          >
            Access Research Station
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-stone-200 dark:border-stone-800 text-center text-xs text-stone-500">
          Need a fully customized research identity?{' '}
          <Link to="/signup" className="text-amber-700 dark:text-amber-400 font-semibold hover:underline">
            Create Profile
          </Link>
        </div>
      </div>
    </div>
  );
};
