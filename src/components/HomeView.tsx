import React, { useMemo, useState } from 'react';
import { Camera, FileText, ChevronRight, Clock, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { FoodAnalysisResult, ReportAnalysisResult, ScanHistoryItem, UserProfile } from '../types';
import { MadeByFooter } from './Common/MadeByFooter';
import { BalanceSculptArt, FoodSculptArt, HeroSculptArt } from './Common/SculptArt';
import { soundHaptics } from '../utils/soundHaptics';

interface HomeViewProps {
  onStartFoodScan: () => void;
  onStartReportScan: () => void;
  profile: UserProfile;
  history?: ScanHistoryItem[];
  onSelectFood?: (item: FoodAnalysisResult) => void;
  onSelectReport?: (item: ReportAnalysisResult) => void;
  onViewAllHistory?: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onStartFoodScan,
  onStartReportScan,
  profile,
  history = [],
  onSelectFood,
  onSelectReport,
  onViewAllHistory,
}) => {
  const isHindi = profile.language === 'hi';
  const isBengali = profile.language === 'bn';

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [selectedDateKey, setSelectedDateKey] = useState<string>(today.toDateString());

  // Dynamic 7-day strip centered around today
  const weekDays = useMemo(() => {
    const days: { key: string; weekday: string; dayNum: number; isToday: boolean; hasScan: boolean }[] = [];
    const scanDates = new Set(
      history.map((item) => {
        const dt = new Date(item.data.timestamp);
        dt.setHours(0, 0, 0, 0);
        return dt.toDateString();
      })
    );

    for (let offset = -3; offset <= 3; offset++) {
      const d = new Date(today);
      d.setDate(today.getDate() + offset);
      const key = d.toDateString();
      days.push({
        key,
        weekday: d.toLocaleDateString(undefined, { weekday: 'short' }),
        dayNum: d.getDate(),
        isToday: offset === 0,
        hasScan: scanDates.has(key),
      });
    }
    return days;
  }, [history, today]);

  const activeConditionsCount = useMemo(
    () => Object.values(profile.conditions).filter(Boolean).length,
    [profile.conditions]
  );

  // If user selects Today, show up to 10 recent scans; if user picks another day, show scans from that day
  const recentItems = useMemo(() => {
    if (selectedDateKey === today.toDateString()) {
      return history.slice(0, 10);
    }
    return history
      .filter((item) => {
        const dt = new Date(item.data.timestamp);
        dt.setHours(0, 0, 0, 0);
        return dt.toDateString() === selectedDateKey;
      })
      .slice(0, 10);
  }, [history, selectedDateKey, today]);

  const isFilteredByOtherDay = selectedDateKey !== today.toDateString();

  const handleFoodClick = () => {
    soundHaptics.playTap();
    onStartFoodScan();
  };

  const handleReportClick = () => {
    soundHaptics.playTap();
    onStartReportScan();
  };

  const formatShortDate = (timestamp: number) => {
    const d = new Date(timestamp);
    const now = new Date();
    const diffHours = (now.getTime() - d.getTime()) / (1000 * 60 * 60);

    if (diffHours < 24 && d.getDate() === now.getDate()) {
      return isHindi ? 'आज' : isBengali ? 'আজ' : 'Today';
    }
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  return (
    <div className="space-y-5 pb-24 pt-1">
      {/* 1. Signature Lavender Hero Card (Daily check) with 4K 3D Matte Sculptural Art */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        onClick={handleFoodClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handleFoodClick();
        }}
        className="relative bento-lavender rounded-[28px] px-5 py-5 overflow-hidden flex items-center justify-between gap-2 min-h-[146px] cursor-pointer active:scale-[0.985] transition-transform"
      >
        <div className="relative z-10 flex flex-col justify-between gap-3 max-w-[56%]">
          <div className="space-y-1.5">
            <h1 className="text-[26px] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#111118]">
              {isHindi ? (
                <>
                  दैनिक<br />स्वास्थ्य
                </>
              ) : isBengali ? (
                <>
                  দৈনিক<br />পরীক্ষা
                </>
              ) : (
                <>
                  Daily<br />check
                </>
              )}
            </h1>
            <p className="text-[11.5px] font-medium text-[#1D163A]/80 leading-snug">
              {isHindi
                ? 'खाने के लेबल व रिपोर्ट सरल भाषा में जानें'
                : isBengali
                ? 'খাবারের লেবেল ও রিপোর্ট সহজে জানুন'
                : 'Scan labels & reports before every meal'}
            </p>
          </div>

          {/* Crisp Stacked Wellness Indicator Circles (real profile & scan stats) */}
          <div className="flex items-center -space-x-2 pt-0.5">
            <div
              className="w-8 h-8 rounded-full bg-white text-[#111118] border-2 border-[#B3A1F8] flex items-center justify-center shadow-xs"
              title="Food scan"
            >
              <Camera className="w-3.5 h-3.5" />
            </div>
            <div
              className="w-8 h-8 rounded-full bg-[#FFE28A] text-[#111118] border-2 border-[#B3A1F8] flex items-center justify-center shadow-xs"
              title="Report scan"
            >
              <FileText className="w-3.5 h-3.5" />
            </div>
            <div
              className="w-8 h-8 rounded-full bg-[#C3DEFF] text-[#111118] border-2 border-[#B3A1F8] flex items-center justify-center shadow-xs"
              title="Health focus"
            >
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div
              className="w-8 h-8 rounded-full bg-[#111118] text-white border-2 border-[#B3A1F8] flex items-center justify-center text-[10px] font-bold tabular-nums shadow-xs"
              title={`${history.length} total scans · ${activeConditionsCount} active focus`}
            >
              +{history.length > 0 ? history.length : activeConditionsCount}
            </div>
          </div>
        </div>

        {/* Floating 4K Vector Matte Clay Sculpture */}
        <div className="absolute -right-1 -bottom-2 w-[158px] sm:w-[168px] animate-sculpt-float pointer-events-none">
          <HeroSculptArt className="w-full h-auto drop-shadow-[0_14px_20px_rgba(49,32,120,0.22)]" />
        </div>
      </motion.section>

      {/* 2. Interactive 7-Day Week Calendar Strip */}
      <div className="grid grid-cols-7 gap-1.5 px-0.5">
        {weekDays.map((day) => {
          const isSelected = selectedDateKey === day.key;
          return (
            <button
              key={day.key}
              onClick={() => {
                soundHaptics.playPop();
                setSelectedDateKey(day.key);
              }}
              className={`relative flex flex-col items-center justify-center py-2.5 rounded-[22px] transition-all duration-200 cursor-pointer active:scale-95 min-h-[64px] border ${
                isSelected
                  ? 'bg-[#111118] text-white border-[#111118] shadow-[0_8px_18px_-6px_rgba(17,17,24,0.35)]'
                  : 'bg-white text-[#5D5C6E] border-[#ECEAF4] hover:border-[#D3CDE9]'
              }`}
              aria-label={`Select ${day.weekday} ${day.dayNum}`}
              aria-pressed={isSelected}
            >
              <span
                className={`w-1 h-1 rounded-full mb-1 transition-opacity ${
                  day.hasScan ? (isSelected ? 'bg-white' : 'bg-[#111118]') : 'opacity-0'
                }`}
              />
              <span
                className={`text-[10.5px] font-medium leading-none ${
                  isSelected ? 'text-white/75' : 'text-[#8E8DA0]'
                }`}
              >
                {day.weekday}
              </span>
              <span
                className={`text-[14px] font-bold leading-none mt-1.5 tabular-nums ${
                  isSelected ? 'text-white' : 'text-[#111118]'
                }`}
              >
                {day.dayNum}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. "Your plan" -> "Your scans" Asymmetric Tactile Bento Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-[22px] font-bold tracking-[-0.03em] text-[#111118]">
            {isHindi ? 'आपके स्कैन' : isBengali ? 'আপনার স্ক্যান' : 'Your scans'}
          </h2>
          <span className="text-[11.5px] font-medium text-[#7C7B8E]">
            {isHindi ? 'चुनें और शुरू करें' : isBengali ? 'বেছে নিন ও শুরু করুন' : 'Tap to scan'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 items-stretch">
          {/* LEFT: Tall Warm Marigold Yellow Card — Scan Food */}
          <motion.button
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.975 }}
            transition={{ type: 'spring', stiffness: 460, damping: 32 }}
            onClick={handleFoodClick}
            className="bento-amber rounded-[28px] p-4 text-left flex flex-col justify-between min-h-[244px] relative overflow-hidden cursor-pointer group"
          >
            <div className="space-y-2.5 relative z-10">
              <span className="inline-block px-2.5 py-1 rounded-full bg-white/45 text-[#111118] text-[10.5px] font-semibold">
                {isHindi ? 'लेबल · बारकोड' : isBengali ? 'লেবেল · বারকোড' : 'Label · Barcode'}
              </span>
              <div className="space-y-1">
                <h3 className="text-[19px] font-extrabold tracking-[-0.03em] text-[#111118] leading-tight">
                  {isHindi ? 'फूड स्कैन' : isBengali ? 'ফুড স্ক্যান' : 'Food Scan'}
                </h3>
                <p className="text-[11.5px] font-medium text-[#3B2A07]/80 leading-snug">
                  {isHindi
                    ? 'चीनी, नमक और स्वस्थ विकल्प तुरंत'
                    : isBengali
                    ? 'চিনি, লবণ ও ভালো বিকল্প জানুন'
                    : 'Sugar, salt & healthier swaps'}
                </p>
              </div>
            </div>

            {/* Subtle 4K sculpt ornament */}
            <div className="absolute right-[-10px] bottom-[44px] w-[96px] opacity-95 pointer-events-none">
              <FoodSculptArt className="w-full h-auto" />
            </div>

            {/* Bottom action strip mirroring trainer footer in reference */}
            <div className="flex items-center justify-between gap-2 pt-3 relative z-10">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-full bg-white/85 text-[#111118] flex items-center justify-center shrink-0 shadow-xs">
                  <Camera className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div className="min-w-0 leading-tight">
                  <span className="block text-[9.5px] font-medium text-[#3B2A07]/70">
                    {isHindi ? 'कैमरा' : isBengali ? 'ক্যামেরা' : 'Camera'}
                  </span>
                  <span className="block text-[11.5px] font-bold text-[#111118] truncate">
                    {isHindi ? 'स्कैन करें' : isBengali ? 'স্ক্যান করুন' : 'Start scan'}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#111118]/70 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.button>

          {/* RIGHT COLUMN: Sky Blue Report Card + Pink Quick Action Tile */}
          <div className="flex flex-col gap-3">
            {/* Top Soft Sky Blue Card — Report / Rx Scan */}
            <motion.button
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.975 }}
              transition={{ type: 'spring', stiffness: 460, damping: 32 }}
              onClick={handleReportClick}
              className="bento-sky rounded-[28px] p-4 text-left flex-1 flex flex-col justify-between min-h-[164px] relative overflow-hidden cursor-pointer group"
            >
              <div className="space-y-2 relative z-10">
                <span className="inline-block px-2.5 py-1 rounded-full bg-white/55 text-[#111118] text-[10.5px] font-semibold">
                  {isHindi ? 'पर्चा · रिपोर्ट' : isBengali ? 'প্রেসক্রিপশন' : 'Rx · Lab'}
                </span>
                <div className="space-y-0.5">
                  <h3 className="text-[18px] font-extrabold tracking-[-0.03em] text-[#111118] leading-tight">
                    {isHindi ? 'रिपोर्ट सार' : isBengali ? 'রিপোর্ট সার' : 'Report Scan'}
                  </h3>
                  <p className="text-[11px] font-medium text-[#163052]/80 leading-snug max-w-[104px]">
                    {isHindi
                      ? 'डॉक्टर का पर्चा सरल शब्दों में'
                      : isBengali
                      ? 'সহজ ভাষায় রিপোর্ট'
                      : 'Reports in plain words'}
                  </p>
                </div>
              </div>

              {/* 4K ceramic bowl & ribbed teal pebble sculpture */}
              <div className="absolute -right-2 -bottom-2 w-[98px] pointer-events-none">
                <BalanceSculptArt className="w-full h-auto" />
              </div>
            </motion.button>

            {/* Bottom Pastel Pink Quick Dock — 3 real one-tap action circles */}
            <div className="bento-pink rounded-[24px] px-3 py-3 flex items-center justify-around gap-2 min-h-[68px]">
              <button
                onClick={handleFoodClick}
                className="w-10 h-10 rounded-full bg-white/50 hover:bg-white/80 text-[#9B2E8A] flex items-center justify-center active:scale-90 transition-all cursor-pointer shadow-xs"
                title={isHindi ? 'फूड स्कैन' : isBengali ? 'ফুড স্ক্যান' : 'Scan food'}
                aria-label="Quick food scan"
              >
                <Camera className="w-4 h-4 stroke-[2.2]" />
              </button>
              <button
                onClick={handleReportClick}
                className="w-10 h-10 rounded-full bg-white/50 hover:bg-white/80 text-[#9B2E8A] flex items-center justify-center active:scale-90 transition-all cursor-pointer shadow-xs"
                title={isHindi ? 'रिपोर्ट स्कैन' : isBengali ? 'রিপোর্ট স্ক্যান' : 'Scan report'}
                aria-label="Quick report scan"
              >
                <FileText className="w-4 h-4 stroke-[2.2]" />
              </button>
              <button
                onClick={() => {
                  soundHaptics.playPop();
                  onViewAllHistory?.();
                }}
                className="w-10 h-10 rounded-full bg-white/50 hover:bg-white/80 text-[#9B2E8A] flex items-center justify-center active:scale-90 transition-all cursor-pointer shadow-xs"
                title={isHindi ? 'इतिहास' : isBengali ? 'ইতিহাস' : 'Open history'}
                aria-label="Open history"
              >
                <Clock className="w-4 h-4 stroke-[2.2]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Horizontal Recent Scans Carousel */}
      <section className="space-y-2.5 pt-0.5">
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-1.5 text-[15px] font-bold tracking-[-0.02em] text-[#111118]">
            <h3>{isHindi ? 'हाल के स्कैन' : isBengali ? 'সাম্প্রতিক স্ক্যান' : 'Recent scans'}</h3>
            {recentItems.length > 0 && (
              <span className="text-[12px] font-semibold text-[#8E8DA0] tabular-nums">
                · {recentItems.length}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isFilteredByOtherDay && (
              <button
                onClick={() => {
                  soundHaptics.playTap();
                  setSelectedDateKey(today.toDateString());
                }}
                className="text-[11px] font-semibold text-[#5B44C4] hover:text-[#111118] cursor-pointer"
              >
                {isHindi ? 'सभी' : isBengali ? 'সব' : 'Reset'}
              </button>
            )}
            {onViewAllHistory && history.length > 0 && (
              <button
                onClick={() => {
                  soundHaptics.playPop();
                  onViewAllHistory();
                }}
                className="text-[12px] font-semibold text-[#5B44C4] hover:text-[#111118] flex items-center gap-0.5 active:scale-95 transition-all cursor-pointer group"
              >
                <span>{isHindi ? 'सभी देखें' : isBengali ? 'সব দেখুন' : 'View all'}</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            )}
          </div>
        </div>

        {recentItems.length > 0 ? (
          <div className="flex gap-2.5 overflow-x-auto pb-2 pt-0.5 px-0.5 -mx-1 snap-x snap-mandatory scrollbar-none overscroll-x-contain smooth-scroll-x">
            {recentItems.map((item, index) => {
              if (item.type === 'food') {
                const f = item.data;
                const scoreColor =
                  f.status === 'Good Choice'
                    ? 'text-emerald-700'
                    : f.status === 'Limit'
                    ? 'text-amber-700'
                    : 'text-rose-700';

                return (
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    key={f.id || `food_${index}`}
                    onClick={() => {
                      soundHaptics.playTap();
                      onSelectFood?.(f);
                    }}
                    className="snap-start shrink-0 w-[166px] text-left bg-white rounded-[22px] p-3 border border-[#ECEAF4] hover:border-[#C7BFF4] shadow-[0_8px_20px_-12px_rgba(22,18,48,0.1)] flex flex-col justify-between gap-2.5 cursor-pointer group transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      {f.imageUrl ? (
                        <div className="w-10 h-10 rounded-[14px] overflow-hidden bg-[#F6F5FA] shrink-0 border border-[#ECEAF4]">
                          <img
                            src={f.imageUrl}
                            alt={f.productName}
                            loading="eager"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-[14px] bg-[#FFF1CE] text-[#111118] flex items-center justify-center font-bold text-xs shrink-0">
                          {f.productName.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <span className={`text-[13px] font-extrabold tabular-nums ${scoreColor}`}>
                        {f.healthScore}
                        <span className="text-[10px] font-semibold text-[#8E8DA0]">/100</span>
                      </span>
                    </div>

                    <div className="min-w-0 w-full">
                      <h4 className="text-[12.5px] font-bold text-[#111118] truncate group-hover:text-[#5B44C4] transition-colors">
                        {f.productName}
                      </h4>
                      <p className="text-[10.5px] text-[#7C7B8E] mt-0.5 truncate">
                        {f.status} · {formatShortDate(f.timestamp)}
                      </p>
                    </div>
                  </motion.button>
                );
              } else {
                const r = item.data;
                return (
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    key={r.id || `report_${index}`}
                    onClick={() => {
                      soundHaptics.playTap();
                      onSelectReport?.(r);
                    }}
                    className="snap-start shrink-0 w-[166px] text-left bg-white rounded-[22px] p-3 border border-[#ECEAF4] hover:border-[#A8CCFA] shadow-[0_8px_20px_-12px_rgba(22,18,48,0.1)] flex flex-col justify-between gap-2.5 cursor-pointer group transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <div className="w-10 h-10 rounded-[14px] bg-[#DCEBFF] text-[#111118] flex items-center justify-center font-bold text-xs shrink-0">
                        {r.documentType === 'Prescription' ? 'Rx' : 'Lab'}
                      </div>
                      <span className="text-[11px] font-bold text-[#3267A8]">
                        {r.documentType === 'Prescription' ? 'Rx' : 'Report'}
                      </span>
                    </div>

                    <div className="min-w-0 w-full">
                      <h4 className="text-[12.5px] font-bold text-[#111118] truncate group-hover:text-[#3267A8] transition-colors">
                        {r.summary}
                      </h4>
                      <p className="text-[10.5px] text-[#7C7B8E] mt-0.5">
                        Summary · {formatShortDate(r.timestamp)}
                      </p>
                    </div>
                  </motion.button>
                );
              }
            })}
          </div>
        ) : (
          <div className="p-4 rounded-[24px] bg-[#F7F6FC] border border-[#ECEAF4] flex items-center gap-3">
            <div className="w-10 h-10 rounded-[14px] bg-white text-[#5B44C4] flex items-center justify-center shrink-0 border border-[#ECEAF4]">
              <Clock className="w-4 h-4" />
            </div>
            <p className="text-[12px] text-[#5D5C6E] leading-snug">
              {isFilteredByOtherDay
                ? isHindi
                  ? 'इस दिन कोई स्कैन नहीं मिला।'
                  : isBengali
                  ? 'এই দিনে কোনো স্ক্যান নেই।'
                  : 'No scans recorded on this day.'
                : isHindi
                ? 'अभी कोई हालिया स्कैन नहीं है। ऊपर से पहला स्कैन शुरू करें।'
                : isBengali
                ? 'এখনও কোনো সাম্প্রতিক স্ক্যান নেই। উপরে ক্লিক করে শুরু করুন।'
                : 'No recent scans yet. Tap Food Scan or Report Scan above to begin.'}
            </p>
          </div>
        )}
      </section>

      {/* Subtle Team UNSCRIPTED + Made With ❤️ by Nirmalya ! */}
      <div className="pt-1 flex flex-col items-center gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F6F5FA] border border-[#E7E4F3] select-none">
          <div className="w-4 h-4 rounded-[5px] bg-[#111118] text-white flex items-center justify-center text-[9px] font-extrabold">
            U
          </div>
          <span className="text-[10.5px] font-medium text-[#5D5C6E]">
            Team <strong className="font-bold text-[#111118] tracking-wider">UNSCRIPTED</strong>
          </span>
        </div>
        <MadeByFooter className="pb-2" />
      </div>
    </div>
  );
};
