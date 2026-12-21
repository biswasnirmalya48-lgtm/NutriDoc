import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Loader2, AlertCircle } from 'lucide-react';
import { signInWithGoogle, FirebaseUser } from '../../firebase';
import { Language } from '../../types';
import { MadeByFooter } from '../Common/MadeByFooter';
import { soundHaptics } from '../../utils/soundHaptics';

interface GoogleAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: FirebaseUser) => void;
  language: Language;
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

export const GoogleAuthModal: React.FC<GoogleAuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  language,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isHindi = language === 'hi';
  const isBengali = language === 'bn';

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
        ? 'यह डोमेन Firebase Authorized Domains में जोड़ा नहीं गया है। अपने Vercel या कस्टम डोमेन को Firebase Console में जोड़ें।'
        : isBengali
        ? 'এই ডোমেইনটি Firebase Authorized Domains-এ যুক্ত নেই। Firebase Console-এ আপনার ডোমেইনটি যোগ করুন।'
        : 'This domain is not yet authorized for Google sign-in. Add this domain (for example your Vercel URL) in Firebase Console → Authentication → Settings → Authorized domains.';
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
      onSuccess(user);
      onClose();
    } catch (err) {
      const msg = getReadableError(err);
      if (msg) setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="google-auth-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => {
              if (!loading) {
                soundHaptics.playTap();
                onClose();
              }
            }}
            className="absolute inset-0 bg-[#1A1A18]/40 backdrop-blur-xs"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            className="relative z-10 w-full max-w-sm liquid-glass-card rounded-[28px] p-6 border border-[#F3E8C8] shadow-2xl space-y-5"
          >
            <button
              onClick={() => {
                soundHaptics.playTap();
                onClose();
              }}
              disabled={loading}
              aria-label="Close"
              className="absolute top-4 right-4 p-1.5 rounded-full liquid-glass-capsule border border-amber-200/60 text-[#78716C] hover:text-[#1A1A18] transition-transform active:scale-90 cursor-pointer disabled:opacity-50"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col items-center text-center space-y-2 pt-1">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-200 to-emerald-200 flex items-center justify-center shadow-sm border border-white">
                <span className="text-2xl">🌱</span>
              </div>
              <h3
                id="google-auth-title"
                className="text-lg font-bold tracking-tight text-[#1A1A18]"
              >
                {isHindi
                  ? 'Google से साइन इन करें'
                  : isBengali
                  ? 'Google দিয়ে সাইন ইন করুন'
                  : 'Sign in with Google'}
              </h3>
              <p className="text-xs text-[#78716C] leading-relaxed max-w-[260px]">
                {isHindi
                  ? 'अपना NutriDoc अकाउंट सुरक्षित रूप से कनेक्ट करें और व्यक्तिगत स्वास्थ्य अनुभव जारी रखें।'
                  : isBengali
                  ? 'আপনার NutriDoc অ্যাকাউন্ট নিরাপদে সংযুক্ত করুন এবং ব্যক্তিগত স্বাস্থ্য অভিজ্ঞতা চালু রাখুন।'
                  : 'Connect your Google account to keep your NutriDoc profile linked securely.'}
              </p>
            </div>

            {error && (
              <div className="flex items-start gap-2 p-3 rounded-2xl bg-rose-50/90 border border-rose-200 text-rose-800 text-[11px] leading-relaxed">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                <span>{error}</span>
              </div>
            )}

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
                      ? 'साइन इन हो रहा है...'
                      : isBengali
                      ? 'সাইন ইন হচ্ছে...'
                      : 'Connecting...'}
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

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#78716C]">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>
                {isHindi
                  ? 'आपका स्वास्थ्य डेटा निजी और सुरक्षित रहता है'
                  : isBengali
                  ? 'আপনার স্বাস্থ্য তথ্য সম্পূর্ণ নিরাপদ থাকে'
                  : 'Private and protected with Google Sign-In'}
              </span>
            </div>

            <MadeByFooter variant="pill" className="pt-1" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
