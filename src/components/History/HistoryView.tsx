import React, { useState } from 'react';
import { FoodAnalysisResult, ReportAnalysisResult, ScanHistoryItem, UserProfile } from '../../types';
import { History, Trash2, ArrowRight, FileText, Camera } from 'lucide-react';
import { motion } from 'motion/react';
import { MadeByFooter } from '../Common/MadeByFooter';
import { soundHaptics } from '../../utils/soundHaptics';

interface HistoryViewProps {
  history: ScanHistoryItem[];
  onSelectFood: (item: FoodAnalysisResult) => void;
  onSelectReport: (item: ReportAnalysisResult) => void;
  onClearHistory: () => void;
  onStartFoodScan: () => void;
  onStartReportScan: () => void;
  profile: UserProfile;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  history,
  onSelectFood,
  onSelectReport,
  onClearHistory,
  onStartFoodScan,
  onStartReportScan,
  profile,
}) => {
  const [filter, setFilter] = useState<'all' | 'food' | 'report'>('all');

  const isHindi = profile.language === 'hi';
  const isBengali = profile.language === 'bn';

  const filteredHistory = history.filter((item) => {
    if (filter === 'food') return item.type === 'food';
    if (filter === 'report') return item.type === 'report';
    return true;
  });

  return (
    <div className="space-y-4 pb-24 pt-1 font-sans">
      {/* Title & Clear Action */}
      <div className="flex items-center justify-between px-0.5">
        <div>
          <h2 className="text-[22px] font-extrabold tracking-[-0.03em] text-[#111118]">
            {isHindi ? 'स्कैन इतिहास' : isBengali ? 'স্ক্যান ইতিহাস' : 'Scan history'}
          </h2>
          <p className="text-[12px] text-[#7C7B8E]">
            {isHindi ? 'आपके पिछले खाद्य व रिपोर्ट परिणाम' : isBengali ? 'আপনার পূর্ববর্তী খাদ্য ও রিপোর্ট তালিকা' : 'Past foods and medical simplifications'}
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={() => {
              soundHaptics.playTap();
              onClearHistory();
            }}
            className="flex items-center gap-1 text-[11px] font-semibold text-rose-600 hover:text-rose-700 py-2 px-3 rounded-full bg-[#F6F5FA] border border-[#ECEAF4] hover:bg-rose-50 transition-all cursor-pointer active:scale-95"
            title="Clear all history"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{isHindi ? 'मिटाएं' : isBengali ? 'মুছুন' : 'Clear'}</span>
          </button>
        )}
      </div>

      {/* Filter Tabs with Obsidian Sliding Pill */}
      <div className="relative flex gap-1 p-1 bg-[#F4F2FA] border border-[#ECEAF4] rounded-full">
        {(['all', 'food', 'report'] as const).map((tabKey) => {
          const isSelected = filter === tabKey;
          const label =
            tabKey === 'all'
              ? `${isHindi ? 'सभी' : isBengali ? 'সব' : 'All'} (${history.length})`
              : tabKey === 'food'
              ? `${isHindi ? 'खाद्य' : isBengali ? 'খাদ্য' : 'Food'} (${history.filter((h) => h.type === 'food').length})`
              : `${isHindi ? 'रिपोर्ट' : isBengali ? 'রিপোর্ট' : 'Reports'} (${history.filter((h) => h.type === 'report').length})`;

          return (
            <button
              key={tabKey}
              onClick={() => {
                soundHaptics.playPop();
                setFilter(tabKey);
              }}
              className="relative flex-1 py-2 text-[12px] font-semibold rounded-full transition-colors duration-200 z-10 active:scale-95 cursor-pointer tabular-nums"
            >
              {isSelected && (
                <motion.div
                  layoutId="activeHistoryFilterPill"
                  className="absolute inset-0 bg-[#111118] rounded-full -z-10 shadow-sm"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              <span className={isSelected ? 'text-white' : 'text-[#5D5C6E]'}>
                {label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredHistory.length === 0 ? (
        <div className="bg-[#F7F6FC] rounded-[28px] p-8 text-center space-y-4 my-4 border border-[#ECEAF4]">
          <div className="w-14 h-14 rounded-[20px] bg-white text-[#5B44C4] mx-auto flex items-center justify-center border border-[#ECEAF4] shadow-xs">
            <History className="w-7 h-7 stroke-[1.8]" />
          </div>
          <div className="space-y-1">
            <h4 className="text-[16px] font-bold text-[#111118]">
              {isHindi ? 'कोई स्कैन इतिहास नहीं' : isBengali ? 'কোন স্ক্যান ইতিহাস নেই' : 'No scans saved yet'}
            </h4>
            <p className="text-[12px] text-[#7C7B8E] max-w-xs mx-auto leading-relaxed">
              {isHindi
                ? 'पैकेट स्कैन करें या अपनी मेडिकल रिपोर्ट जोड़ें। वे यहां स्वतः सहेजे जाएंगे।'
                : isBengali
                ? 'খাদ্য স্ক্যান করুন বা আপনার প্রেসক্রিপশন যোগ করুন। এখানে সংরক্ষিত থাকবে।'
                : 'Scan food packets or upload prescriptions to keep your clear summaries right here.'}
            </p>
          </div>
          <div className="flex justify-center gap-2 pt-2">
            <button
              onClick={() => {
                soundHaptics.playTap();
                onStartFoodScan();
              }}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#111118] text-white text-xs font-bold active:scale-95 transition-transform cursor-pointer shadow-sm"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{isHindi ? 'खाद्य स्कैन' : isBengali ? 'খাদ্য স্ক্যান' : 'Scan Food'}</span>
            </button>
            <button
              onClick={() => {
                soundHaptics.playTap();
                onStartReportScan();
              }}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#B3D4FC] text-[#111118] text-xs font-bold active:scale-95 transition-transform cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{isHindi ? 'रिपोर्ट स्कैन' : isBengali ? 'রিপোর্ট স্ক্যান' : 'Scan Report'}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredHistory.map((item, index) => {
            if (item.type === 'food') {
              const f = item.data;
              const statusColor =
                f.status === 'Good Choice'
                  ? 'text-emerald-700'
                  : f.status === 'Limit'
                  ? 'text-amber-700'
                  : 'text-rose-700';

              return (
                <motion.button
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: Math.min(index * 0.025, 0.15),
                    type: 'spring',
                    stiffness: 450,
                    damping: 32,
                    mass: 0.8,
                  }}
                  whileHover={{ scale: 1.01, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  key={f.id || index}
                  onClick={() => {
                    soundHaptics.playTap();
                    onSelectFood(f);
                  }}
                  className="w-full text-left bg-white rounded-[24px] p-3.5 border border-[#ECEAF4] hover:border-[#F6C86F] flex items-center justify-between gap-3 cursor-pointer shadow-[0_8px_22px_-14px_rgba(22,18,48,0.12)] transition-colors cv-auto"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {f.imageUrl ? (
                      <img
                        src={f.imageUrl}
                        alt={f.productName}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-[16px] object-cover bg-[#F6F5FA] shrink-0 border border-[#ECEAF4]"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-[16px] bg-[#FFE8B3] text-[#111118] flex items-center justify-center font-bold text-xs shrink-0">
                        {f.productName.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold flex items-center gap-1.5">
                        <span className={statusColor}>{f.status}</span>
                        <span className="text-[#C8C6D8]">·</span>
                        <span className="text-[#5D5C6E] tabular-nums">{f.healthScore}/100</span>
                      </p>
                      <h4 className="text-[13.5px] font-bold text-[#111118] truncate mt-0.5">
                        {f.productName}
                      </h4>
                      <p className="text-[11px] text-[#8E8DA0] tabular-nums">
                        {new Date(f.timestamp).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#F6F5FA] text-[#111118] flex items-center justify-center shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </motion.button>
              );
            } else {
              const r = item.data;
              return (
                <motion.button
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: Math.min(index * 0.025, 0.15),
                    type: 'spring',
                    stiffness: 450,
                    damping: 32,
                    mass: 0.8,
                  }}
                  whileHover={{ scale: 1.01, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  key={r.id || index}
                  onClick={() => {
                    soundHaptics.playTap();
                    onSelectReport(r);
                  }}
                  className="w-full text-left bg-white rounded-[24px] p-3.5 border border-[#ECEAF4] hover:border-[#A9CDFB] flex items-center justify-between gap-3 cursor-pointer shadow-[0_8px_22px_-14px_rgba(22,18,48,0.12)] transition-colors cv-auto"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-[16px] bg-[#DCEBFF] text-[#111118] flex items-center justify-center font-bold text-xs shrink-0">
                      {r.documentType === 'Prescription' ? 'Rx' : 'Lab'}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#3267A8]">
                        {r.documentType}
                      </p>
                      <h4 className="text-[13.5px] font-bold text-[#111118] truncate mt-0.5">
                        {r.summary}
                      </h4>
                      <p className="text-[11px] text-[#8E8DA0] tabular-nums">
                        {new Date(r.timestamp).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#F6F5FA] text-[#111118] flex items-center justify-center shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </motion.button>
              );
            }
          })}
        </div>
      )}

      <MadeByFooter className="pt-2 pb-4" />
    </div>
  );
};
