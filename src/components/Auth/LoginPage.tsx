import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ScanLine, FileText, ShieldCheck, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { signInWithGoogle, FirebaseUser } from '../../firebase';
import { Language } from '../../types';
import { MadeByFooter } from '../Common/MadeByFooter';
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
    <div className="min-h-screen bg-[#FAF7EE] text-[#1A1A18] flex flex-col justify-between relative overflow-x-hidden px-4 py-6 font-sans antialiased">
      {/* Warm Botanical Background Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="w-88 h-88 rounded-full bg-amber-300/22 blur-[100px] absolute -top-16 -left-16 animate-liquid-orb-1" />
        <div className="w-96 h-96 rounded-full bg-yellow-400/18 blur-[110px] absolute top-1/4 -right-20 animate-liquid-orb-2" />
        <div className="w-88 h-88 rounded-full bg-emerald-500/14 blur-[95px] absolute -bottom-20 left-1/5 animate-liquid-orb-3" />
      </div>

      {/* Top Language Pill */}
      <div className="relative z-10 w-full max-w-md mx-auto flex justify-end">
        <div className="flex items-center bg-amber-100/50 p-0.5 rounded-full border border-amber-200/60 backdrop-blur-md">
          {languages.map((l) => {
            const isSelected = language === l.code;
            return (
              <button
                key={l.code}
                onClick={() => {
                  soundHaptics.playTap();
                  onUpdateLanguage(l.code);
                }}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-full transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-white text-[#1A1A18] font-semibold shadow-xs border border-amber-200/50'
                    : 'text-[#78716C] hover:text-[#1A1A18]'
                }`}
              >
                {l.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Center Welcome Card */}
      <main className="relative z-10 w-full max-w-md mx-auto my-auto py-8">
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          className="liquid-glass-card rounded-[32px] p-6 sm:p-7 border border-[#F3E8C8] shadow-sm space-y-6"
        >
          {/* Brand */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-16 h-16 rounded-[22px] bg-gradient-to-br from-amber-300 via-amber-200 to-emerald-200 flex items-center justify-center shadow-sm border border-white">
              <span className="text-3xl">🌱</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-1.5">
                <h1 className="text-2xl font-bold tracking-tight text-[#1A1A18]">
                  NutriDoc
                </h1>
                <span className="text-[10px] font-semibold text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded-full border border-amber-300/60 leading-none">
                  Pure
                </span>
              </div>
              <p className="text-xs text-[#78716C] max-w-[280px] leading-relaxed">
                {isHindi
                  ? 'पैकेट वाले खाने और मेडिकल रिपोर्ट को सेकंडों में सरल भाषा में समझें।'
                  : isBengali
                  ? 'প্যাকেটজাত খাবার ও মেডিকেল রিপোর্ট কয়েক সেকেন্ডে সহজ ভাষায় বুঝুন।'
                  : 'Scan packaged foods and simplify medical reports into calm, everyday guidance.'}
              </p>
            </div>
          </div>

          {/* Two concise highlights */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-2xl liquid-glass-capsule border border-amber-200/50 space-y-1">
              <ScanLine className="w-4 h-4 text-emerald-600" />
              <p className="text-xs font-semibold text-[#1A1A18]">
                {isHindi ? 'फूड स्कैन' : isBengali ? 'ফুড স্ক্যান' : 'Food Scan'}
              </p>
              <p className="text-[10px] text-[#78716C] leading-snug">
                {isHindi ? 'तुरंत स्वास्थ्य स्कोर' : isBengali ? 'তাৎক্ষণিক স্বাস্থ্য স্কোর' : 'Instant label scores'}
              </p>
            </div>
            <div className="p-3 rounded-2xl liquid-glass-capsule border border-amber-200/50 space-y-1">
              <FileText className="w-4 h-4 text-amber-700" />
              <p className="text-xs font-semibold text-[#1A1A18]">
                {isHindi ? 'रिपोर्ट सार' : isBengali ? 'রিপোর্ট সার' : 'Lab Reports'}
              </p>
              <p className="text-[10px] text-[#78716C] leading-snug">
                {isHindi ? 'सरल हिंदी व बांग्ला में' : isBengali ? 'সহজ বাংলা ও ইংরেজিতে' : 'Plain-language notes'}
              </p>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-2xl bg-rose-50/90 border border-rose-200 text-rose-800 text-[11px] leading-relaxed">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {/* Actions */}
          <div className="space-y-2.5">
            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full h-12 rounded-2xl bg-[#1A1A18] hover:bg-[#2B2B27] text-white font-semibold text-sm flex items-center justify-center gap-2.5 shadow-md transition-transform active:scale-[0.98] disabled:opacity-70 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-amber-300" />
                  <span>
                    {isHindi
                      ? 'कनेक्ट हो रहा है...'
                      : isBengali
                      ? 'সংযোগ হচ্ছে...'
                      : 'Signing in...'}
                  </span>
                </>
              ) : (
                <>
                  <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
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
              className="w-full h-11 rounded-2xl liquid-glass-capsule border border-amber-200/70 text-[#44403C] hover:text-[#1A1A18] font-semibold text-xs flex items-center justify-center gap-1.5 transition-transform active:scale-[0.98] disabled:opacity-50 cursor-pointer"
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

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#78716C] pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>
              {isHindi
                ? 'सुरक्षित Google साइन-इन · कोई पासवर्ड नहीं'
                : isBengali
                ? 'নিরাপদ Google সাইন-ইন · পাসওয়ার্ডের প্রয়োজন নেই'
                : 'Secure Google Sign-In · No passwords stored'}
            </span>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <div className="relative z-10 w-full max-w-md mx-auto pb-2">
        <MadeByFooter />
      </div>
    </div>
  );
};
