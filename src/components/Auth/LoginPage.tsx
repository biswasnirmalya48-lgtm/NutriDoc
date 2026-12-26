import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ScanLine, FileText, ShieldCheck, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { signInWithGoogle, FirebaseUser } from '../../firebase';
import { Language } from '../../types';
import { MadeByFooter } from '../Common/MadeByFooter';
import { HeroSculptArt } from '../Common/SculptArt';
import { soundHaptics } from '../../utils/soundHaptics';

interface LoginPageProps {
  language: Language;
  onUpdateLanguage: (lang: Language) => void;
  onGoogleSuccess: (user: FirebaseUser) => void;
  onContinueGuest: () => void;
}

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 shrink-0" aria-hidden="true">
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

export const LoginPage: React.FC<LoginPageProps> = ({
  language,
  onUpdateLanguage,
  onGoogleSuccess,
  onContinueGuest,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isHindi = language === 'hi';
  const isBengali = language === 'bn';

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'hi', label: 'हिं' },
    { code: 'bn', label: 'বাং' },
  ];

  const getReadableError = (err: unknown): string | null => {
    const code = (err as { code?: string })?.code;
    const message = (err as { message?: string })?.message || '';

    if (code === 'auth/cancelled-popup-request') return null;
    if (code === 'auth/popup-closed-by-user') {
      return isHindi
        ? 'साइन-इन विंडो बंद कर दी गई। कृपया फिर से प्रयास करें।'
        : isBengali
        ? 'সাইন-ইন উইন্ডো বন্ধ করা হয়েছে। আবার চেষ্টা করুন।'
        : 'Sign-in window was closed. Please try again.';
    }
    if (code === 'auth/unauthorized-domain') {
      return isHindi
        ? 'यह डोमेन Firebase Authorized Domains में जोड़ा नहीं गया है।'
        : isBengali
        ? 'এই ডোমেইনটি Firebase Authorized Domains-এ যুক্ত নেই।'
        : 'This domain is not authorized yet. Add it in Firebase Console → Authentication → Settings → Authorized domains.';
    }
    if (code === 'auth/network-request-failed') {
      return isHindi
        ? 'इंटरनेट कनेक्शन जाँचें और पुनः प्रयास करें।'
        : isBengali
        ? 'ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।'
        : 'Network error. Please check your connection and try again.';
    }
    if (code === 'auth/operation-not-allowed') {
      return 'Google Sign-In is disabled in Firebase Console. Please enable the Google provider.';
    }
    return message || 'Unable to sign in right now. Please try again.';
  };

  const handleGoogleSignIn = async () => {
    soundHaptics.playTap();
    setError(null);
    setLoading(true);
    try {
      const user = await signInWithGoogle();
      soundHaptics.playSuccess();
      onGoogleSuccess(user);
    } catch (err) {
      const msg = getReadableError(err);
      if (msg) setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen sm:py-5 flex justify-center font-sans antialiased text-[#111118]">
      <div className="w-full max-w-md min-h-screen sm:min-h-[calc(100vh-2.5rem)] sm:rounded-[40px] studio-shell flex flex-col justify-between px-5 py-6 relative overflow-hidden">
        {/* Top Language Switcher */}
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-[15px] font-extrabold tracking-[-0.03em] text-[#111118]">
            NutriDoc
          </span>
          <div className="flex items-center bg-[#F4F2FA] p-1 rounded-full border border-[#ECEAF4]">
            {languages.map((l) => {
              const isSelected = language === l.code;
              return (
                <button
                  key={l.code}
                  onClick={() => {
                    soundHaptics.playTap();
                    onUpdateLanguage(l.code);
                  }}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-full transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#111118] text-white' : 'text-[#5D5C6E] hover:text-[#111118]'
                  }`}
                >
                  {l.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Hero */}
        <motion.main
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          className="relative z-10 my-auto py-6 space-y-5"
        >
          {/* Lavender 4K Sculpture Hero Card */}
          <div className="bento-lavender rounded-[32px] p-6 relative overflow-hidden min-h-[210px] flex flex-col justify-between">
            <div className="space-y-1.5 relative z-10 max-w-[62%]">
              <h1 className="text-[32px] font-extrabold tracking-[-0.04em] leading-[1.04] text-[#111118]">
                {isHindi ? (
                  <>
                    स्मार्ट<br />स्वास्थ्य<br />स्कैन
                  </>
                ) : isBengali ? (
                  <>
                    স্মার্ট<br />স্বাস্থ্য<br />স্ক্যান
                  </>
                ) : (
                  <>
                    Daily<br />health,<br />clearer.
                  </>
                )}
              </h1>
              <p className="text-[12px] font-medium text-[#1D163A]/85 leading-snug pt-1">
                {isHindi
                  ? 'पैकेट वाले खाने और मेडिकल रिपोर्ट को सरल भाषा में समझें।'
                  : isBengali
                  ? 'প্যাকেটজাত খাবার ও রিপোর্ট সহজ ভাষায় বুঝুন।'
                  : 'Scan foods and simplify lab reports in seconds.'}
              </p>
            </div>

            <div className="absolute -right-2 -bottom-2 w-[170px] animate-sculpt-float pointer-events-none">
              <HeroSculptArt className="w-full h-auto drop-shadow-[0_14px_20px_rgba(49,32,120,0.22)]" />
            </div>
          </div>

          {/* Mini Marigold + Sky Highlights */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bento-amber rounded-[24px] p-4 space-y-1.5">
              <div className="w-8 h-8 rounded-full bg-white/70 text-[#111118] flex items-center justify-center">
                <ScanLine className="w-4 h-4 stroke-[2.2]" />
              </div>
              <p className="text-[14px] font-extrabold text-[#111118]">
                {isHindi ? 'फूड स्कैन' : isBengali ? 'ফুড স্ক্যান' : 'Food Scan'}
              </p>
              <p className="text-[11px] font-medium text-[#3B2A07]/80">
                {isHindi ? 'तुरंत स्वास्थ्य स्कोर' : isBengali ? 'স্বাস্থ্য স্কোর' : 'Instant label scores'}
              </p>
            </div>
            <div className="bento-sky rounded-[24px] p-4 space-y-1.5">
              <div className="w-8 h-8 rounded-full bg-white/75 text-[#111118] flex items-center justify-center">
                <FileText className="w-4 h-4 stroke-[2.2]" />
              </div>
              <p className="text-[14px] font-extrabold text-[#111118]">
                {isHindi ? 'रिपोर्ट सार' : isBengali ? 'রিপোর্ট সার' : 'Report Scan'}
              </p>
              <p className="text-[11px] font-medium text-[#163052]/80">
                {isHindi ? 'सरल हिंदी व बांग्ला' : isBengali ? 'সহজ বাংলা' : 'Plain-language Rx'}
              </p>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3.5 rounded-[20px] bg-rose-50 border border-rose-200 text-rose-800 text-[11.5px] leading-relaxed">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {/* Actions */}
          <div className="space-y-2.5 pt-1">
            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full h-13 rounded-full bg-[#111118] hover:bg-[#1F1F2A] text-white font-bold text-[14px] flex items-center justify-center gap-2.5 shadow-[0_14px_28px_-10px_rgba(17,17,24,0.4)] transition-transform active:scale-[0.98] disabled:opacity-70 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#B4A2F8]" />
                  <span>
                    {isHindi ? 'कनेक्ट हो रहा है...' : isBengali ? 'সংযোগ হচ্ছে...' : 'Signing in...'}
                  </span>
                </>
              ) : (
                <>
                  <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
                    <GoogleIcon />
                  </span>
                  <span>
                    {isHindi
                      ? 'Google के साथ जारी रखें'
                      : isBengali
                      ? 'Google দিয়ে চালিয়ে যান'
                      : 'Continue with Google'}
                  </span>
                </>
              )}
            </button>

            <button
              onClick={() => {
                soundHaptics.playTap();
                onContinueGuest();
              }}
              disabled={loading}
              className="w-full h-12 rounded-full bg-[#F6F5FA] hover:bg-[#ECEAF4] border border-[#E7E4F3] text-[#111118] font-bold text-[13px] flex items-center justify-center gap-1.5 transition-transform active:scale-[0.98] disabled:opacity-50 cursor-pointer"
            >
              <span>
                {isHindi
                  ? 'अतिथि के रूप में आगे बढ़ें'
                  : isBengali
                  ? 'গেস্ট হিসেবে চালিয়ে যান'
                  : 'Continue as Guest'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#7C7B8E]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#5B44C4] shrink-0" />
            <span>
              {isHindi
                ? 'सुरक्षित Google साइन-इन · कोई पासवर्ड नहीं'
                : isBengali
                ? 'নিরাপদ Google সাইন-ইন · পাসওয়ার্ডের প্রয়োজন নেই'
                : 'Secure Google Sign-In · No passwords stored'}
            </span>
          </div>
        </motion.main>

        {/* Footer */}
        <div className="relative z-10 pb-1">
          <MadeByFooter />
        </div>
      </div>
    </div>
  );
};
