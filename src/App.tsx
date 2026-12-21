/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { CameraScanner } from './components/FoodScanner/CameraScanner';
import { NutritionEditModal } from './components/FoodScanner/NutritionEditModal';
import { FoodResultView } from './components/FoodScanner/FoodResultView';
import { ReportScanner } from './components/ReportSimplifier/ReportScanner';
import { ReportResultView } from './components/ReportSimplifier/ReportResultView';
import { HistoryView } from './components/History/HistoryView';
import { ProfileView } from './components/Profile/ProfileView';
import { FpsMonitor } from './components/Common/FpsMonitor';
import { LoginPage } from './components/Auth/LoginPage';
import { GoogleAuthModal } from './components/Auth/GoogleAuthModal';
import {
  auth,
  checkRedirectResult,
  logoutGoogle,
  onAuthStateChanged,
  syncUserProfileToFirestore,
  FirebaseUser,
} from './firebase';
import {
  FoodAnalysisResult,
  Language,
  NutritionData,
  ReportAnalysisResult,
  ScanHistoryItem,
  UserAccount,
  UserProfile,
} from './types';
import { evaluateFoodNutrition } from './utils/nutritionEngine';

function mapFirebaseUser(fbUser: FirebaseUser): UserAccount {
  return {
    id: fbUser.uid,
    name: fbUser.displayName || fbUser.email?.split('@')[0] || 'NutriDoc User',
    email: fbUser.email || '',
    avatar: fbUser.photoURL || undefined,
    provider: 'google',
    signedInAt: Date.now(),
  };
}

const DEFAULT_PROFILE: UserProfile = {
  ageRange: '18–35',
  conditions: {
    diabetes: false,
    highBP: false,
    cholesterol: false,
    weightManagement: false,
  },
  allergies: [],
  language: 'en',
};

export default function App() {
  // 0. Google Auth & Guest State
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem('nutridoc_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [isGuest, setIsGuest] = useState<boolean>(() => {
    try {
      return localStorage.getItem('nutridoc_guest') === 'true';
    } catch {
      return false;
    }
  });
  const [showGoogleModal, setShowGoogleModal] = useState(false);

  // 1. Profile State
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('nutridoc_profile');
      return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  // 2. Navigation State
  const [activeTab, setActiveTab] = useState<'home' | 'history' | 'profile'>('home');
  const [activeView, setActiveView] = useState<
    'main' | 'food_camera' | 'food_confirm' | 'food_result' | 'report_scanner' | 'report_result'
  >('main');

  // 3. Staging data for food scan flow
  const [stagedFoodData, setStagedFoodData] = useState<{
    productName: string;
    brand: string;
    category: string;
    barcode?: string;
    frontImageUrl: string;
    referenceImages?: string[];
    isVerifiedDatabase?: boolean;
    nutrition: NutritionData;
  } | null>(null);

  const [activeFoodResult, setActiveFoodResult] = useState<FoodAnalysisResult | null>(null);
  const [activeReportResult, setActiveReportResult] = useState<ReportAnalysisResult | null>(null);

  // 4. Scan History (Real user scans only)
  const [scanHistory, setScanHistory] = useState<ScanHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('nutridoc_history');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to parse history from localStorage', e);
    }
    return [];
  });

  // Save profile changes
  useEffect(() => {
    try {
      localStorage.setItem('nutridoc_profile', JSON.stringify(profile));
    } catch (e) {
      console.warn('Error saving profile', e);
    }
  }, [profile]);

  // Save history changes
  useEffect(() => {
    try {
      localStorage.setItem('nutridoc_history', JSON.stringify(scanHistory));
    } catch (e) {
      console.warn('Error saving history', e);
    }
  }, [scanHistory]);

  // Listen for Firebase Google Auth session & redirect fallback
  useEffect(() => {
    let active = true;

    checkRedirectResult().then((redirectUser) => {
      if (active && redirectUser) {
        const mapped = mapFirebaseUser(redirectUser);
        setCurrentUser(mapped);
        setIsGuest(false);
        try {
          localStorage.setItem('nutridoc_user', JSON.stringify(mapped));
          localStorage.removeItem('nutridoc_guest');
        } catch {}
        syncUserProfileToFirestore(redirectUser).catch((e) =>
          console.warn('Failed to sync profile to Firestore:', e)
        );
      }
    });

    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (!active) return;
      if (fbUser) {
        const mapped = mapFirebaseUser(fbUser);
        setCurrentUser(mapped);
        setIsGuest(false);
        try {
          localStorage.setItem('nutridoc_user', JSON.stringify(mapped));
          localStorage.removeItem('nutridoc_guest');
        } catch {}
        syncUserProfileToFirestore(fbUser).catch((e) =>
          console.warn('Failed to sync profile to Firestore:', e)
        );
      } else {
        setCurrentUser(null);
        try {
          localStorage.removeItem('nutridoc_user');
        } catch {}
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const handleGoogleSuccess = (fbUser: FirebaseUser) => {
    const mapped = mapFirebaseUser(fbUser);
    setCurrentUser(mapped);
    setIsGuest(false);
    try {
      localStorage.setItem('nutridoc_user', JSON.stringify(mapped));
      localStorage.removeItem('nutridoc_guest');
    } catch {}
    syncUserProfileToFirestore(fbUser).catch((e) =>
      console.warn('Failed to sync profile to Firestore:', e)
    );
  };

  const handleContinueGuest = () => {
    setIsGuest(true);
    try {
      localStorage.setItem('nutridoc_guest', 'true');
    } catch {}
  };

  const handleLogout = async () => {
    try {
      await logoutGoogle();
    } catch (e) {
      console.warn('Sign out error:', e);
    }
    setCurrentUser(null);
    setIsGuest(false);
    setActiveTab('home');
    setActiveView('main');
    try {
      localStorage.removeItem('nutridoc_user');
      localStorage.removeItem('nutridoc_guest');
    } catch {}
  };

  const handleUpdateLanguage = (lang: Language) => {
    setProfile((prev) => ({ ...prev, language: lang }));
  };

  const handleSaveToHistory = (item: ScanHistoryItem) => {
    setScanHistory((prev) => [item, ...prev]);
  };

  const handleClearHistory = () => {
    setScanHistory([]);
    try {
      localStorage.removeItem('nutridoc_history');
    } catch {}
  };

  // Flow Step: Camera capture complete -> open Confirmation/Edit screen
  const handleFoodCaptureComplete = (data: {
    productName: string;
    brand: string;
    category: string;
    barcode?: string;
    frontImageUrl: string;
    referenceImages?: string[];
    isVerifiedDatabase?: boolean;
    nutrition: NutritionData;
  }) => {
    setStagedFoodData(data);
    setActiveView('food_confirm');
  };

  // Flow Step: Confirmation screen confirmed -> call server API & evaluate
  const handleFoodConfirmed = async (confirmedData: typeof stagedFoodData) => {
    if (!confirmedData) return;

    try {
      const res = await fetch('/api/food-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: confirmedData.productName,
          brand: confirmedData.brand,
          category: confirmedData.category,
          nutrition: confirmedData.nutrition,
          ingredients: confirmedData.nutrition.ingredients,
          profile,
          imageUrl: confirmedData.frontImageUrl,
          barcode: confirmedData.barcode,
        }),
      });

      if (res.ok) {
        const result: FoodAnalysisResult = await res.json();
        if (confirmedData.referenceImages && confirmedData.referenceImages.length > 0) {
          result.referenceImages = confirmedData.referenceImages;
        }
        if (confirmedData.isVerifiedDatabase) {
          result.isVerifiedDatabase = true;
        }
        setActiveFoodResult(result);
        handleSaveToHistory({ type: 'food', data: result });
        setActiveView('food_result');
      } else {
        const evalResult = evaluateFoodNutrition(
          confirmedData.productName,
          confirmedData.category,
          confirmedData.nutrition,
          profile,
          confirmedData.brand,
          confirmedData.frontImageUrl,
          confirmedData.barcode
        );
        if (confirmedData.referenceImages && confirmedData.referenceImages.length > 0) {
          evalResult.referenceImages = confirmedData.referenceImages;
        }
        if (confirmedData.isVerifiedDatabase) {
          evalResult.isVerifiedDatabase = true;
        }
        setActiveFoodResult(evalResult);
        handleSaveToHistory({ type: 'food', data: evalResult });
        setActiveView('food_result');
      }
    } catch (err) {
      console.warn('Food analysis API error, fallback to local scoring engine:', err);
      const evalResult = evaluateFoodNutrition(
        confirmedData.productName,
        confirmedData.category,
        confirmedData.nutrition,
        profile,
        confirmedData.brand,
        confirmedData.frontImageUrl,
        confirmedData.barcode
      );
      if (confirmedData.referenceImages && confirmedData.referenceImages.length > 0) {
        evalResult.referenceImages = confirmedData.referenceImages;
      }
      if (confirmedData.isVerifiedDatabase) {
        evalResult.isVerifiedDatabase = true;
      }
      setActiveFoodResult(evalResult);
      handleSaveToHistory({ type: 'food', data: evalResult });
      setActiveView('food_result');
    }
  };

  // Report Simplifier complete handler
  const handleReportAnalysisComplete = (result: ReportAnalysisResult) => {
    setActiveReportResult(result);
    handleSaveToHistory({ type: 'report', data: result });
    setActiveView('report_result');
  };

  if (!currentUser && !isGuest) {
    return (
      <>
        <LoginPage
          language={profile.language}
          onUpdateLanguage={handleUpdateLanguage}
          onGoogleSuccess={handleGoogleSuccess}
          onContinueGuest={handleContinueGuest}
        />
        <FpsMonitor />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7EE] text-[#1A1A18] flex flex-col font-sans antialiased selection:bg-amber-100 relative overflow-x-hidden">
      {/* Dynamic Natural Sunlight & Herbal Mesh Orbs for Healthy Sun-Kissed Refraction */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="w-88 h-88 rounded-full bg-amber-300/20 blur-[100px] absolute -top-16 -left-16 animate-liquid-orb-1" />
        <div className="w-96 h-96 rounded-full bg-yellow-400/18 blur-[110px] absolute top-1/4 -right-20 animate-liquid-orb-2" />
        <div className="w-88 h-88 rounded-full bg-emerald-500/12 blur-[95px] absolute -bottom-20 left-1/5 animate-liquid-orb-3" />
        <div className="w-72 h-72 rounded-full bg-orange-300/14 blur-[85px] absolute bottom-1/3 right-8 animate-liquid-orb-1" />
      </div>

      {/* Top Apple Minimal Header */}
      <Header
        profile={profile}
        onUpdateLanguage={handleUpdateLanguage}
        onOpenProfile={() => {
          setActiveTab('profile');
          setActiveView('main');
        }}
        currentUser={currentUser}
        onOpenGoogleAuth={() => setShowGoogleModal(true)}
      />

      {/* Main Responsive Viewport Area */}
      <main className="flex-1 w-full max-w-md mx-auto px-4 pt-3 pb-24 relative z-10">
        <AnimatePresence mode="wait">
          {/* VIEW 2: Nutrition Confirmation & Edit Screen */}
          {activeView === 'food_confirm' && stagedFoodData && (
            <motion.div
              key="food_confirm"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              <NutritionEditModal
                initialData={stagedFoodData}
                onConfirm={handleFoodConfirmed}
                onCancel={() => setActiveView('main')}
                profile={profile}
              />
            </motion.div>
          )}

          {/* VIEW 3: Food Result Screen */}
          {activeView === 'food_result' && activeFoodResult && (
            <motion.div
              key="food_result"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              <FoodResultView
                result={activeFoodResult}
                onBack={() => setActiveView('main')}
                onScanAnother={() => setActiveView('food_camera')}
                profile={profile}
              />
            </motion.div>
          )}

          {/* VIEW 4: Prescription & Report Scanner */}
          {activeView === 'report_scanner' && (
            <motion.div
              key="report_scanner"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <ReportScanner
                onAnalyzeComplete={handleReportAnalysisComplete}
                onCancel={() => setActiveView('main')}
                profile={profile}
              />
            </motion.div>
          )}

          {/* VIEW 5: Report Result Screen */}
          {activeView === 'report_result' && activeReportResult && (
            <motion.div
              key="report_result"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              <ReportResultView
                result={activeReportResult}
                onBack={() => setActiveView('main')}
                onScanAnother={() => setActiveView('report_scanner')}
                profile={profile}
              />
            </motion.div>
          )}

          {/* VIEW 6: Home Screen or Bottom Tabs */}
          {activeView === 'main' && (
            <motion.div
              key={`main_${activeTab}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {activeTab === 'home' && (
                <HomeView
                  onStartFoodScan={() => setActiveView('food_camera')}
                  onStartReportScan={() => setActiveView('report_scanner')}
                  profile={profile}
                  history={scanHistory}
                  onSelectFood={(f) => {
                    setActiveFoodResult(f);
                    setActiveView('food_result');
                  }}
                  onSelectReport={(r) => {
                    setActiveReportResult(r);
                    setActiveView('report_result');
                  }}
                  onViewAllHistory={() => {
                    setActiveTab('history');
                    setActiveView('main');
                  }}
                />
              )}

              {activeTab === 'history' && (
                <HistoryView
                  history={scanHistory}
                  onSelectFood={(f) => {
                    setActiveFoodResult(f);
                    setActiveView('food_result');
                  }}
                  onSelectReport={(r) => {
                    setActiveReportResult(r);
                    setActiveView('report_result');
                  }}
                  onClearHistory={handleClearHistory}
                  onStartFoodScan={() => setActiveView('food_camera')}
                  onStartReportScan={() => setActiveView('report_scanner')}
                  profile={profile}
                />
              )}

              {activeTab === 'profile' && (
                <ProfileView
                  profile={profile}
                  onUpdateProfile={(updated) => setProfile(updated)}
                  currentUser={currentUser}
                  onOpenGoogleAuth={() => setShowGoogleModal(true)}
                  onLogout={handleLogout}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* VIEW 1: Live Food Camera Scanner - Rendered direct at root viewport for instant hardware camera access */}
      {activeView === 'food_camera' && (
        <CameraScanner
          onCaptureComplete={handleFoodCaptureComplete}
          onCancel={() => setActiveView('main')}
          profile={profile}
        />
      )}

      {/* Floating Bottom Navigation */}
      {activeView === 'main' && (
        <BottomNav
          activeTab={activeTab}
          onChangeTab={(tab) => {
            setActiveTab(tab);
            setActiveView('main');
          }}
          language={profile.language}
        />
      )}

      {/* Google Auth Modal - Rendered at root viewport outside transform layers */}
      <GoogleAuthModal
        isOpen={showGoogleModal}
        onClose={() => setShowGoogleModal(false)}
        onSuccess={handleGoogleSuccess}
        language={profile.language}
      />

      {/* 144Hz Dev-Only FPS & Frame-Budget Monitor Overlay */}
      <FpsMonitor />
    </div>
  );
}
