import React from 'react';
import { History, User, Home } from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from '../types';
import { soundHaptics } from '../utils/soundHaptics';

interface BottomNavProps {
  activeTab: 'home' | 'history' | 'profile';
  onChangeTab: (tab: 'home' | 'history' | 'profile') => void;
  language: Language;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onChangeTab, language }) => {
  const tabs = [
    {
      id: 'home' as const,
      label: language === 'hi' ? 'होम' : language === 'bn' ? 'হোম' : 'Home',
      icon: Home,
    },
    {
      id: 'history' as const,
      label: language === 'hi' ? 'इतिहास' : language === 'bn' ? 'ইতিহাস' : 'History',
      icon: History,
    },
    {
      id: 'profile' as const,
      label: language === 'hi' ? 'प्रोफाइल' : language === 'bn' ? 'প্রোফাইল' : 'Profile',
      icon: User,
    },
  ];

  const handleTabClick = (tabId: 'home' | 'history' | 'profile') => {
    soundHaptics.playPop();
    onChangeTab(tabId);
  };

  return (
    <nav
      className="fixed bottom-4 inset-x-4 max-w-[330px] mx-auto z-40 bento-obsidian rounded-full p-1.5"
      aria-label="Primary navigation"
    >
      <div className="flex items-center justify-between gap-1 relative">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              aria-label={tab.label}
              aria-current={isActive ? 'page' : undefined}
              className="relative flex-1 flex items-center justify-center h-12 rounded-full transition-colors duration-200 active:scale-95 z-10 cursor-pointer"
            >
              {isActive && (
                <motion.div
                  layoutId="activeBottomNavBubble"
                  className="absolute inset-0 bg-white rounded-full -z-10 shadow-[0_4px_12px_rgba(255,255,255,0.2)]"
                  style={{ willChange: 'transform', transform: 'translateZ(0)' }}
                  transition={{ type: 'spring', stiffness: 520, damping: 36, mass: 0.65 }}
                />
              )}
              <span
                className={`flex items-center gap-1.5 transition-colors duration-200 ${
                  isActive ? 'text-[#111118]' : 'text-white/75 hover:text-white'
                }`}
              >
                <Icon
                  className={`w-[20px] h-[20px] transition-transform duration-200 ${
                    isActive ? 'stroke-[2.2]' : 'stroke-[1.75]'
                  }`}
                />
                {isActive && (
                  <span className="text-[12px] font-bold tracking-[-0.01em] whitespace-nowrap">
                    {tab.label}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
