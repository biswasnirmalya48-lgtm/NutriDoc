import React, { useEffect, useState } from 'react';
import { UserProfile, UserAccount, Language } from '../../types';
import { HeartPulse, ShieldAlert, Globe, User, Check, LogOut, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { MadeByFooter } from '../Common/MadeByFooter';
import { soundHaptics } from '../../utils/soundHaptics';

interface ProfileViewProps {
  profile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  currentUser: UserAccount | null;
  onOpenGoogleAuth: () => void;
  onLogout: () => void;
}

const ProfileGoogleIcon = () => (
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

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  onUpdateProfile,
  currentUser,
  onOpenGoogleAuth,
  onLogout,
}) => {
  const [avatarError, setAvatarError] = useState(false);
  useEffect(() => {
    setAvatarError(false);
  }, [currentUser?.avatar]);
  const isHindi = profile.language === 'hi';
  const isBengali = profile.language === 'bn';

  const ageRanges: UserProfile['ageRange'][] = [
    'Under 18',
    '18–35',
    '36–50',
    '51–65',
    '65+',
  ];

  const commonAllergies = ['Gluten', 'Peanuts', 'Dairy', 'Soy', 'Tree Nuts', 'Shellfish'];

  const toggleCondition = (key: keyof UserProfile['conditions']) => {
    soundHaptics.playPop();
    onUpdateProfile({
      ...profile,
      conditions: {
        ...profile.conditions,
        [key]: !profile.conditions[key],
      },
    });
  };

  const toggleAllergy = (allergy: string) => {
    soundHaptics.playPop();
    const exists = profile.allergies.includes(allergy);
    const updated = exists
      ? profile.allergies.filter((a) => a !== allergy)
      : [...profile.allergies, allergy];
    onUpdateProfile({
      ...profile,
      allergies: updated,
    });
  };

  return (
    <div className="space-y-4 pb-24 animate-fade-in font-sans">
      {/* Page Header */}
      <div className="pt-1 px-1">
        <div className="flex items-center gap-1.5">
          <h2 className="text-xl font-bold tracking-tight text-[#1A1A18]">
            {isHindi ? 'स्वास्थ्य प्रोफ़ाइल' : isBengali ? 'স্বাস্থ্য প্রোফাইল' : 'Health Profile'}
          </h2>
          <span className="text-xs">🌿</span>
        </div>
        <p className="text-xs text-[#78716C]">
          {isHindi
            ? 'आपके अनुसार व्यक्तिगत स्वास्थ्य स्कोर और चेतावनियां'
            : isBengali
            ? 'আপনার শারীরিক চাহিদা অনুযায়ী ব্যক্তিগত পরামর্শ'
            : 'Personalizes food analysis and safety warnings for your body'}
        </p>
      </div>

      {/* Google Account Card */}
      <div className="liquid-glass-card rounded-[24px] p-5 space-y-3 shadow-xs border border-[#F3E8C8]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1A1A18]">
              {isHindi ? 'Google अकाउंट' : isBengali ? 'Google অ্যাকাউন্ট' : 'Google Account'}
            </h3>
          </div>
          {currentUser && (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {isHindi ? 'कनेक्टेड' : isBengali ? 'সংযুক্ত' : 'Connected'}
            </span>
          )}
        </div>

        {currentUser ? (
          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-emerald-200 bg-emerald-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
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
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#1A1A18] truncate">{currentUser.name}</p>
                <p className="text-[11px] text-[#78716C] truncate">{currentUser.email}</p>
              </div>
            </div>

            <button
              onClick={() => {
                soundHaptics.playTap();
                onLogout();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl liquid-glass-capsule border border-rose-200/80 text-rose-700 hover:bg-rose-50 text-xs font-semibold shrink-0 active:scale-95 transition-transform cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{isHindi ? 'लॉग आउट' : isBengali ? 'সাইন আউট' : 'Sign Out'}</span>
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs text-[#78716C] leading-relaxed">
              {isHindi
                ? 'अपने NutriDoc प्रोफ़ाइल को सुरक्षित रूप से लिंक करने के लिए Google से साइन इन करें।'
                : isBengali
                ? 'আপনার NutriDoc প্রোফাইল নিরাপদে যুক্ত করতে Google দিয়ে সাইন ইন করুন।'
                : 'Sign in with Google to link your NutriDoc profile securely across visits.'}
            </p>
            <button
              onClick={() => {
                soundHaptics.playTap();
                onOpenGoogleAuth();
              }}
              className="w-full h-11 rounded-2xl bg-[#1A1A18] hover:bg-[#2B2B27] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
            >
              <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
                <ProfileGoogleIcon />
              </span>
              <span>
                {isHindi
                  ? 'Google से साइन इन करें'
                  : isBengali
                  ? 'Google দিয়ে সাইন ইন করুন'
                  : 'Sign in with Google'}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Language Selection Card with Liquid Sliding Indicator */}
      <div className="liquid-glass-card rounded-[24px] p-5 space-y-3 shadow-xs border border-[#F3E8C8]">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-amber-700" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1A1A18]">
            {isHindi ? 'पसंदीदा भाषा' : isBengali ? 'পছন্দের ভাষা' : 'App Language'}
          </h3>
        </div>

        <div className="grid grid-cols-3 gap-2 p-1 liquid-glass-capsule border border-amber-200/60 rounded-2xl relative shadow-xs">
          {[
            { id: 'en' as Language, label: 'English' },
            { id: 'hi' as Language, label: 'हिंदी' },
            { id: 'bn' as Language, label: 'বাংলা' },
          ].map((l) => {
            const isSelected = profile.language === l.id;
            return (
              <button
                key={l.id}
                onClick={() => {
                  soundHaptics.playTap();
                  onUpdateProfile({ ...profile, language: l.id });
                }}
                className="relative py-2.5 px-3 rounded-xl text-xs font-semibold transition-colors duration-200 text-center active:scale-95 cursor-pointer z-10"
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeProfileLangPill"
                    className="absolute inset-0 bg-white rounded-xl shadow-xs border border-amber-200/50 -z-10"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <span className={isSelected ? 'text-[#1A1A18]' : 'text-[#78716C]'}>
                  {l.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Age Group Card with Liquid Sliding Pill */}
      <div className="liquid-glass-card rounded-[24px] p-5 space-y-3 shadow-xs border border-[#F3E8C8]">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-amber-700" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1A1A18]">
            {isHindi ? 'आयु वर्ग' : isBengali ? 'বয়স সীমা' : 'Age Range'}
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {ageRanges.map((age) => {
            const isSelected = profile.ageRange === age;
            return (
              <button
                key={age}
                onClick={() => {
                  soundHaptics.playTap();
                  onUpdateProfile({ ...profile, ageRange: age });
                }}
                className={`relative py-1.5 px-3.5 rounded-full text-xs font-semibold transition-all duration-200 active:scale-95 cursor-pointer spring-bounce border ${
                  isSelected
                    ? 'bg-[#1A1A18] text-white shadow-xs border-amber-400/30'
                    : 'liquid-glass-capsule border-amber-200/50 text-[#1A1A18] hover:bg-white'
                }`}
              >
                {age}
              </button>
            );
          })}
        </div>
      </div>

      {/* Health Conditions Toggles */}
      <div className="liquid-glass-card rounded-[24px] p-5 space-y-3 shadow-xs border border-[#F3E8C8]">
        <div className="flex items-center gap-2">
          <HeartPulse className="w-4 h-4 text-emerald-600" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1A1A18]">
            {isHindi ? 'स्वास्थ्य स्थितियां' : isBengali ? 'শারীরিক অবস্থা' : 'Health Conditions'}
          </h3>
        </div>

        <div className="space-y-2">
          {[
            {
              key: 'diabetes' as const,
              title: isHindi ? 'डायबिटीज (Diabetes)' : isBengali ? 'ডায়াবেটিস' : 'Diabetes / High Blood Sugar',
              desc: isHindi ? 'अत्यधिक चीनी व कार्ब्स पर तुरंत चेतावनी' : isBengali ? 'চিনি ও অতিরিক্ত শর্করার ক্ষেত্রে সতর্কতা' : 'Flags high added sugars & rapid glucose spikes',
            },
            {
              key: 'highBP' as const,
              title: isHindi ? 'हाई बीपी (High Blood Pressure)' : isBengali ? 'উচ্চ রক্তচাপ (High BP)' : 'High Blood Pressure (Hypertension)',
              desc: isHindi ? 'पैकेट में अत्यधिक सोडियम/नमक पर चेतावनी' : isBengali ? 'অতিরিক্ত সোডিয়াম বা লবণের ক্ষেত্রে সতর্কতা' : 'Flags high sodium & salt density in processed snacks',
            },
            {
              key: 'cholesterol' as const,
              title: isHindi ? 'हाई कोलेस्ट्रॉल (High Cholesterol)' : isBengali ? 'কোলেস্টেরল' : 'High Cholesterol / Heart Health',
              desc: isHindi ? 'पाम ऑयल व सैचुरेटेड फैट पर चेतावनी' : isBengali ? 'পাম তেল ও ক্ষতিকর ফ্যাট পরিহারের পরামর্শ' : 'Flags palm oil, trans fats & saturated oils',
            },
            {
              key: 'weightManagement' as const,
              title: isHindi ? 'वजन नियंत्रण (Weight Goal)' : isBengali ? 'ওজন নিয়ন্ত্রণ' : 'Weight Management',
              desc: isHindi ? 'अनावश्यक कैलोरी और वसा को सीमित करें' : isBengali ? 'উচ্চ ক্যালোরি নিয়ন্ত্রণ' : 'Highlights high caloric density and low-fibre items',
            },
          ].map((cond) => {
            const active = profile.conditions[cond.key];
            return (
              <button
                key={cond.key}
                onClick={() => toggleCondition(cond.key)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-3 active:scale-[0.985] cursor-pointer ${
                  active
                    ? 'bg-emerald-50/80 border-emerald-300/80 shadow-xs'
                    : 'liquid-glass-capsule border-amber-200/40 hover:border-amber-300/60'
                }`}
              >
                <div className="space-y-0.5">
                  <h4 className="text-xs font-semibold text-[#1A1A18]">{cond.title}</h4>
                  <p className="text-[11px] text-[#78716C]">{cond.desc}</p>
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                    active ? 'bg-emerald-600 text-white shadow-[0_0_8px_rgba(16,185,129,0.7)]' : 'border-2 border-amber-300/60'
                  }`}
                >
                  {active && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Allergies Card */}
      <div className="liquid-glass-card rounded-[24px] p-5 space-y-3 shadow-xs border border-[#F3E8C8]">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-rose-600" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1A1A18]">
            {isHindi ? 'एलर्जी सावधानियां' : isBengali ? 'অ্যালার্জি' : 'Food Allergies'}
          </h3>
        </div>
        <p className="text-[11px] text-[#78716C]">
          {isHindi ? 'पैकेट सामग्री में पाए जाने पर तत्काल चेतावनी दी जाएगी' : isBengali ? 'উপাদান তালিকায় থাকলে লাল সতর্কতা প্রদর্শন করা হবে' : 'Immediate red warning if detected in scanned ingredients'}
        </p>

        <div className="flex flex-wrap gap-2">
          {commonAllergies.map((allergy) => {
            const isSelected = profile.allergies.includes(allergy);
            return (
              <button
                key={allergy}
                onClick={() => toggleAllergy(allergy)}
                className={`py-1.5 px-3.5 rounded-full text-xs font-semibold border transition-all duration-200 active:scale-95 cursor-pointer spring-bounce ${
                  isSelected
                    ? 'bg-rose-50 text-rose-900 border-rose-300 shadow-xs'
                    : 'liquid-glass-capsule border-amber-200/50 text-[#1A1A18] hover:bg-white'
                }`}
              >
                {allergy}
              </button>
            );
          })}
        </div>
      </div>

      {/* Made With ❤️ by Nirmalya ! with animated pumping heart */}
      <MadeByFooter className="pt-2 pb-4" />
    </div>
  );
};
