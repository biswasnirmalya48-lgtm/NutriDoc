import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Language, UserAccount, UserProfile } from '../types';
import { soundHaptics } from '../utils/soundHaptics';

interface HeaderProps {
  profile: UserProfile;
  onUpdateLanguage: (lang: Language) => void;
  onOpenProfile: () => void;
  currentUser: UserAccount | null;
  onOpenGoogleAuth: () => void;
}

const MiniGoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
    />
  </svg>
);

export const Header: React.FC<HeaderProps> = ({
  profile,
  onUpdateLanguage,
  onOpenProfile,
  currentUser,
  onOpenGoogleAuth,
}) => {
  const [avatarError, setAvatarError] = useState(false);
  useEffect(() => {
    setAvatarError(false);
  }, [currentUser?.avatar]);

  const [soundActive, setSoundActive] = useState(soundHaptics.isSoundEnabled());

  const toggleSound = () => {
    const nextState = !soundActive;
    soundHaptics.setSoundEnabled(nextState);
    setSoundActive(nextState);
    if (nextState) {
      soundHaptics.playSuccess();
    } else {
      soundHaptics.vibrate(20);
    }
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'hi', label: 'हिं' },
    { code: 'bn', label: 'বাং' },
  ];

  const cycleLanguage = () => {
    const idx = languages.findIndex((l) => l.code === profile.language);
    const next = languages[(idx + 1) % languages.length];
    soundHaptics.playTap();
    onUpdateLanguage(next.code);
  };

  const currentLangLabel = languages.find((l) => l.code === profile.language)?.label || 'EN';

  const firstName = currentUser?.name?.trim()?.split(' ')[0];
  const titleText = firstName
    ? profile.language === 'hi'
      ? `नमस्ते, ${firstName}`
      : profile.language === 'bn'
      ? `নমস্কার, ${firstName}`
      : `Hello, ${firstName}`
    : 'NutriDoc';

  const todayFormatted = new Date().toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
  });
  const dateSubtitle =
    profile.language === 'hi'
      ? `आज ${todayFormatted}`
      : profile.language === 'bn'
      ? `আজ ${todayFormatted}`
      : `Today ${todayFormatted}`;

  return (
    <div className="sticky top-0 z-40 w-full max-w-md mx-auto bg-white/90 backdrop-blur-md">
      <header className="px-4 h-16 flex items-center justify-between gap-2">
        {/* Left: Avatar (if signed in) or Compact Google Sign-In Circle */}
        {currentUser ? (
          <button
            onClick={() => {
              soundHaptics.playTap();
              onOpenProfile();
            }}
            className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#E6E0FC] bg-[#111118] text-white text-sm font-bold flex items-center justify-center shrink-0 active:scale-95 transition-transform cursor-pointer shadow-xs"
            title={`${currentUser.name} (${currentUser.email})`}
            aria-label="Open Google account profile"
          >
            {currentUser.avatar && !avatarError ? (
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
              />
            ) : (
              <span>{(currentUser.name || currentUser.email || 'U').charAt(0).toUpperCase()}</span>
            )}
          </button>
        ) : (
          <button
            onClick={() => {
              soundHaptics.playTap();
              onOpenGoogleAuth();
            }}
            className="w-11 h-11 rounded-full bg-[#F6F5FA] hover:bg-[#ECE9F8] border border-[#E7E4F3] flex items-center justify-center shrink-0 active:scale-95 transition-all cursor-pointer"
            title="Sign in with Google"
            aria-label="Sign in with Google"
          >
            <MiniGoogleIcon />
          </button>
        )}

        {/* Center: Clean Greeting + Today Date (exact reference rhythm) */}
        <button
          onClick={() => {
            soundHaptics.playTap();
            onOpenProfile();
          }}
          className="flex flex-col items-center justify-center min-w-0 flex-1 cursor-pointer group"
          title="Open health profile"
        >
          <span className="text-[15px] font-bold tracking-[-0.02em] text-[#111118] leading-tight truncate max-w-[180px] group-hover:text-[#5B44C4] transition-colors">
            {titleText}
          </span>
          <span className="text-[12px] font-medium text-[#7C7B8E] leading-tight mt-0.5 tabular-nums">
            {dateSubtitle}
          </span>
        </button>

        {/* Right: Minimal Circular Utility Buttons (Language cycle + Sound toggle) */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={cycleLanguage}
            className="w-10 h-10 rounded-full bg-[#F6F5FA] hover:bg-[#ECE9F8] border border-[#E7E4F3] text-[11px] font-bold text-[#111118] flex items-center justify-center active:scale-90 transition-all cursor-pointer"
            title="Switch language (EN / हिं / বাং)"
            aria-label="Switch language"
          >
            {currentLangLabel}
          </button>

          <button
            onClick={toggleSound}
            className={`w-10 h-10 rounded-full border flex items-center justify-center active:scale-90 transition-all cursor-pointer ${
              soundActive
                ? 'bg-[#F0ECFF] border-[#D7CFFB] text-[#4C36B5]'
                : 'bg-[#F6F5FA] border-[#E7E4F3] text-[#8E8DA0]'
            }`}
            title={soundActive ? 'Sound & Haptics: On' : 'Sound & Haptics: Off'}
            aria-label={soundActive ? 'Mute sound' : 'Unmute sound'}
          >
            {soundActive ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>
        </div>
      </header>
    </div>
  );
};
