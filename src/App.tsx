/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { THEMES } from './constants/themes';
import {
  DEFAULT_USER_PROFILE,
  DEFAULT_SETTINGS,
  DEFAULT_APPS,
  DEFAULT_DOCK_APPS,
  INITIAL_WIDGETS,
} from './constants/defaultApps';
import {
  ThemeId,
  ThemeConfig,
  UserProfile,
  LauncherSettings,
  AppItem,
  WidgetItem,
} from './types';
import { StatusBar } from './components/StatusBar';
import { NavBar } from './components/NavBar';
import { AppIcon } from './components/AppIcon';
import { ProfileWidget } from './components/widgets/ProfileWidget';
import { WeatherWidget } from './components/widgets/WeatherWidget';
import { PetWidget } from './components/widgets/PetWidget';
import { MusicWidget } from './components/widgets/MusicWidget';
import { QuickTogglesWidget } from './components/widgets/QuickTogglesWidget';
import { ClockWidget } from './components/widgets/ClockWidget';
import { BatteryWidget } from './components/widgets/BatteryWidget';
import { QuoteWidget } from './components/widgets/QuoteWidget';
import { ReferenceFurryHome } from './components/widgets/ReferenceFurryHome';
import { PhotoAppsGrid } from './components/apps/PhotoAppsGrid';
import { GalleryPhotoUploaderModal } from './components/apps/GalleryPhotoUploaderModal';
import { NavigationPanel } from './components/NavigationPanel';
import { NotificationsShade } from './components/apps/NotificationsShade';
import { AmigaSocialModal } from './components/apps/AmigaSocialModal';
import { MeriendaRemindersModal } from './components/apps/MeriendaRemindersModal';
import { FavoritesModal } from './components/apps/FavoritesModal';
import { PhoneDialerModal } from './components/apps/PhoneDialerModal';

// Fullscreen Apps & Modals
import { CameraApp } from './components/apps/CameraApp';
import { CalculatorApp } from './components/apps/CalculatorApp';
import { ClockApp } from './components/apps/ClockApp';
import { MusicApp } from './components/apps/MusicApp';
import { WeatherApp } from './components/apps/WeatherApp';
import { NotesApp } from './components/apps/NotesApp';
import { VoiceMemoApp } from './components/apps/VoiceMemoApp';
import { AppDrawer } from './components/apps/AppDrawer';
import { ThemeStore } from './components/apps/ThemeStore';
import { CustomizerModal } from './components/apps/CustomizerModal';
import { SettingsApp } from './components/apps/SettingsApp';
import { PlushSettingsModal } from './components/apps/PlushSettingsModal';
import { DefaultLauncherGuide } from './components/apps/DefaultLauncherGuide';
import { AddCustomAppModal } from './components/apps/AddCustomAppModal';
import { OnboardingModal } from './components/apps/OnboardingModal';
import { FUR_THEMES_17, FurTheme17 } from './constants/furThemes17';

import { playPlushPop, triggerHaptic } from './utils/audio';
import { Sparkles, Grid, Sliders, Smartphone, ChevronUp, Zap, Image as ImageIcon } from 'lucide-react';

export default function App() {
  // Theme state
  const [currentThemeId, setCurrentThemeId] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem('plush_theme_id');
      return (saved as ThemeId) || 'mint';
    } catch {
      return 'mint';
    }
  });

  const [customThemeOverrides, setCustomThemeOverrides] = useState<Partial<ThemeConfig>>({});

  // Active theme object
  const activeTheme: ThemeConfig = {
    ...THEMES[currentThemeId],
    ...customThemeOverrides,
  };

  // 17 Plush Fur Themes (User requested: 17 different colors & themes)
  const [activeFurThemeId, setActiveFurThemeId] = useState<string>(() => {
    try {
      return localStorage.getItem('plush_fur_theme_17') || 'lime_mint';
    } catch {
      return 'lime_mint';
    }
  });

  const activeFurTheme: FurTheme17 =
    FUR_THEMES_17.find((t) => t.id === activeFurThemeId) || FUR_THEMES_17[0];

  useEffect(() => {
    try {
      localStorage.setItem('plush_fur_theme_17', activeFurThemeId);
    } catch {}
  }, [activeFurThemeId]);

  // User Profile
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('plush_profile');
      return saved ? JSON.parse(saved) : DEFAULT_USER_PROFILE;
    } catch {
      return DEFAULT_USER_PROFILE;
    }
  });

  // Settings
  const [settings, setSettings] = useState<LauncherSettings>(() => {
    try {
      const saved = localStorage.getItem('plush_settings');
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  // Apps
  const [apps, setApps] = useState<AppItem[]>(() => {
    try {
      const saved = localStorage.getItem('plush_apps');
      return saved ? JSON.parse(saved) : DEFAULT_APPS;
    } catch {
      return DEFAULT_APPS;
    }
  });

  // Dock Apps
  const [dockAppIds, setDockAppIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('plush_dock');
      return saved ? JSON.parse(saved) : DEFAULT_DOCK_APPS;
    } catch {
      return DEFAULT_DOCK_APPS;
    }
  });

  // Widgets
  const [widgets, setWidgets] = useState<WidgetItem[]>(() => {
    try {
      const saved = localStorage.getItem('plush_widgets');
      return saved ? JSON.parse(saved) : INITIAL_WIDGETS;
    } catch {
      return INITIAL_WIDGETS;
    }
  });

  // User Custom Photo from Gallery (User requested feature to set photo on apps & widgets)
  const [userCustomPhoto, setUserCustomPhoto] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('plush_custom_photo');
      return saved || '/src/assets/images/user_photo_pose_1789232563362.jpg';
    } catch {
      return '/src/assets/images/user_photo_pose_1789232563362.jpg';
    }
  });

  const [isPhotoStudioOpen, setIsPhotoStudioOpen] = useState(false);
  // View mode: 'furry_home' (Reference Image 1) or 'photo_apps' (Reference Image 2)
  const [mainViewMode, setMainViewMode] = useState<'furry_home' | 'photo_apps'>('furry_home');

  // Modal / App View states
  const [activeAppModal, setActiveAppModal] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isThemeStoreOpen, setIsThemeStoreOpen] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isPhoneOpen, setIsPhoneOpen] = useState(false);
  const [isAmigaOpen, setIsAmigaOpen] = useState(false);
  const [isMeriendaOpen, setIsMeriendaOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isAddAppOpen, setIsAddAppOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(() => {
    try {
      return !localStorage.getItem('plush_onboarded');
    } catch {
      return true;
    }
  });

  // Flashlight state
  const [flashlightActive, setFlashlightActive] = useState(false);

  // Persistence effects
  useEffect(() => {
    try {
      localStorage.setItem('plush_theme_id', currentThemeId);
    } catch {}
  }, [currentThemeId]);

  useEffect(() => {
    try {
      localStorage.setItem('plush_profile', JSON.stringify(profile));
    } catch {}
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem('plush_settings', JSON.stringify(settings));
    } catch {}
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem('plush_apps', JSON.stringify(apps));
    } catch {}
  }, [apps]);

  useEffect(() => {
    try {
      localStorage.setItem('plush_dock', JSON.stringify(dockAppIds));
    } catch {}
  }, [dockAppIds]);

  useEffect(() => {
    try {
      localStorage.setItem('plush_widgets', JSON.stringify(widgets));
    } catch {}
  }, [widgets]);

  useEffect(() => {
    try {
      localStorage.setItem('plush_custom_photo', userCustomPhoto);
    } catch {}
  }, [userCustomPhoto]);

  // Touch gesture handling for App Drawer
  const touchStartY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY.current === null) return;
    const deltaY = touchStartY.current - e.changedTouches[0].clientY;
    // Swipe up
    if (deltaY > 60) {
      playPlushPop(settings.soundEffects);
      setIsDrawerOpen(true);
    }
    touchStartY.current = null;
  };

  const handleAppLaunch = (app: AppItem) => {
    playPlushPop(settings.soundEffects);
    triggerHaptic(30, settings.hapticFeedback);

    if (app.id === 'camera') {
      setActiveAppModal('camera');
    } else if (app.id === 'calculator') {
      setActiveAppModal('calculator');
    } else if (app.id === 'clock') {
      setActiveAppModal('clock');
    } else if (app.id === 'music') {
      setActiveAppModal('music');
    } else if (app.id === 'weather') {
      setActiveAppModal('weather');
    } else if (app.id === 'notes') {
      setActiveAppModal('notes');
    } else if (app.id === 'voicememo') {
      setActiveAppModal('voicememo');
    } else if (app.id === 'settings') {
      setIsSettingsOpen(true);
    } else if (app.id === 'theme_store') {
      setIsThemeStoreOpen(true);
    } else if (app.url) {
      window.open(app.url, '_blank', 'noopener,noreferrer');
    } else {
      alert(`Launching ${app.name}...`);
    }
  };

  const handleAddToHomeScreen = (app: AppItem) => {
    playPlushPop(settings.soundEffects);
    triggerHaptic(20, settings.hapticFeedback);
    // Add to dock or notify
    if (!dockAppIds.includes(app.id) && dockAppIds.length < 5) {
      setDockAppIds([...dockAppIds, app.id]);
      alert(`Added ${app.name} to favorites dock!`);
    } else {
      alert(`${app.name} is available on home screen.`);
    }
  };

  const handleDismissOnboarding = () => {
    try {
      localStorage.setItem('plush_onboarded', 'true');
    } catch {}
    setIsOnboardingOpen(false);
  };

  const handleAddWidget = (type: WidgetItem['type']) => {
    const newW: WidgetItem = {
      id: `w-${type}-${Date.now()}`,
      type,
      title: type.toUpperCase(),
      colSpan: type === 'profile' || type === 'music' || type === 'clock' ? 4 : 2,
      rowSpan: 1,
      page: 0,
      order: widgets.length,
    };
    setWidgets([...widgets, newW]);
  };

  const handleRemoveWidget = (id: string) => {
    setWidgets(widgets.filter((w) => w.id !== id));
  };

  const handleResetLayout = () => {
    setWidgets(INITIAL_WIDGETS);
    setDockAppIds(DEFAULT_DOCK_APPS);
    setCurrentThemeId('mint');
  };

  // Render individual widget based on type
  const renderWidget = (w: WidgetItem) => {
    const feedback = () => {
      playPlushPop(settings.soundEffects);
      triggerHaptic(15, settings.hapticFeedback);
    };

    switch (w.type) {
      case 'profile':
        return (
          <div key={w.id} className="col-span-2">
            <ProfileWidget
              profile={profile}
              theme={activeTheme}
              language={settings.language}
              onOpenThemeStore={() => setIsThemeStoreOpen(true)}
              onOpenCustomizer={() => setIsCustomizerOpen(true)}
              onPressFeedback={feedback}
            />
          </div>
        );
      case 'weather':
        return (
          <div key={w.id} className="col-span-1 h-36">
            <WeatherWidget
              theme={activeTheme}
              language={settings.language}
              onOpenWeatherApp={() => setActiveAppModal('weather')}
              onPressFeedback={feedback}
            />
          </div>
        );
      case 'pet':
        return (
          <div key={w.id} className="col-span-1 h-36">
            <PetWidget
              profile={profile}
              theme={activeTheme}
              language={settings.language}
              onUpdateHappiness={(h) => setProfile({ ...profile, petHappiness: h })}
              onPressFeedback={feedback}
              soundEffects={settings.soundEffects}
              hapticFeedback={settings.hapticFeedback}
            />
          </div>
        );
      case 'music':
        return (
          <div key={w.id} className="col-span-2">
            <MusicWidget
              theme={activeTheme}
              onOpenMusicApp={() => setActiveAppModal('music')}
              onPressFeedback={feedback}
              soundEffects={settings.soundEffects}
            />
          </div>
        );
      case 'quickToggles':
        return (
          <div key={w.id} className="col-span-1 h-36">
            <QuickTogglesWidget
              theme={activeTheme}
              onPressFeedback={feedback}
              onFlashlightToggle={(active) => setFlashlightActive(active)}
            />
          </div>
        );
      case 'clock':
        return (
          <div key={w.id} className="col-span-2">
            <ClockWidget
              theme={activeTheme}
              language={settings.language}
              onOpenClockApp={() => setActiveAppModal('clock')}
              onPressFeedback={feedback}
            />
          </div>
        );
      case 'battery':
        return (
          <div key={w.id} className="col-span-1 h-36">
            <BatteryWidget
              theme={activeTheme}
              language={settings.language}
              onPressFeedback={feedback}
            />
          </div>
        );
      case 'quote':
        return (
          <div key={w.id} className="col-span-1 h-36">
            <QuoteWidget
              theme={activeTheme}
              language={settings.language}
              onPressFeedback={feedback}
            />
          </div>
        );
      default:
        return null;
    }
  };

  // Home screen grid apps (first 8 prominent apps)
  const homeGridApps = apps.slice(0, 8);
  const dockApps = apps.filter((a) => dockAppIds.includes(a.id)).slice(0, 4);

  return (
    <div
      className={`w-full min-h-screen flex items-center justify-center font-['Fredoka',sans-serif] ${
        settings.deviceFrame ? 'bg-neutral-900 p-0 sm:p-6' : 'bg-black'
      }`}
    >
      {/* Torch / Flashlight Screen Effect */}
      {flashlightActive && (
        <div className="fixed inset-0 bg-amber-200 z-50 pointer-events-none opacity-80 mix-blend-screen transition-opacity animate-pulse" />
      )}

      {/* Android Device Outer Container */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          borderRadius: settings.deviceFrame ? '48px' : '0px',
        }}
        className={`relative w-full max-w-[430px] h-screen sm:h-[880px] ${
          mainViewMode === 'furry_home' ? 'plush-fur-bg' : `bg-gradient-to-b ${activeTheme.bgGradient}`
        } overflow-hidden shadow-2xl flex flex-col justify-between border-4 ${
          settings.deviceFrame ? 'border-[#2C3E50]/60' : 'border-transparent'
        }`}
      >
        {/* Soft Wallpaper Fur Texture Layer Tinted by 17 Plush Colors */}
        <div
          className="absolute inset-0 pointer-events-none plush-fur-bg"
          style={{ filter: activeFurTheme.filterStyle }}
        />

        {/* Status Bar */}
        <StatusBar
          theme={activeTheme}
          onOpenQuickToggles={() => {
            playPlushPop(settings.soundEffects);
            setIsCustomizerOpen(true);
          }}
        />

        {/* --- MAIN CONTENT CANVAS (Exact Reference Image Fluffy Furry Interface) --- */}
        <div className="flex-1 overflow-y-auto px-3 py-1 space-y-2 no-scrollbar z-10">
          <ReferenceFurryHome
            userPhoto={userCustomPhoto}
            userName={profile.name || 'JAZMIN'}
            filterStyle={activeFurTheme.filterStyle}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onOpenWeather={() => setActiveAppModal('weather')}
            onOpenPhotoStudio={() => setIsPhotoStudioOpen(true)}
            onOpenMusic={() => setActiveAppModal('music')}
            onOpenAmiga={() => setIsAmigaOpen(true)}
            onOpenMerienda={() => setIsMeriendaOpen(true)}
            onOpenNotifications={() => setIsNotificationsOpen(true)}
            onOpenFavorites={() => setIsFavoritesOpen(true)}
            onOpenQuickToggles={() => setIsCustomizerOpen(true)}
            onOpenClock={() => setActiveAppModal('clock')}
            onUpdateName={(newName) => setProfile((p) => ({ ...p, name: newName }))}
            soundEffects={settings.soundEffects}
            hapticFeedback={settings.hapticFeedback}
          />
        </div>

        {/* --- LUSH PLUSH FUR NAVIGATION DOCK WITH ALL LAUNCHER BUTTONS --- */}
        <NavigationPanel
          filterStyle={activeFurTheme.filterStyle}
          onOpenPhone={() => setIsPhoneOpen(true)}
          onOpenMessages={() => setActiveAppModal('notes')}
          onOpenAppDrawer={() => setIsDrawerOpen(true)}
          onOpenPhotoStudio={() => setIsPhotoStudioOpen(true)}
          onOpenCamera={() => setActiveAppModal('camera')}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onBack={() => {
            if (isPhoneOpen) setIsPhoneOpen(false);
            else if (isAmigaOpen) setIsAmigaOpen(false);
            else if (isMeriendaOpen) setIsMeriendaOpen(false);
            else if (isNotificationsOpen) setIsNotificationsOpen(false);
            else if (isFavoritesOpen) setIsFavoritesOpen(false);
            else if (activeAppModal) setActiveAppModal(null);
            else if (isDrawerOpen) setIsDrawerOpen(false);
            else if (isThemeStoreOpen) setIsThemeStoreOpen(false);
            else if (isCustomizerOpen) setIsCustomizerOpen(false);
            else if (isSettingsOpen) setIsSettingsOpen(false);
            else if (isPhotoStudioOpen) setIsPhotoStudioOpen(false);
          }}
          onHome={() => {
            setIsPhoneOpen(false);
            setIsAmigaOpen(false);
            setIsMeriendaOpen(false);
            setIsNotificationsOpen(false);
            setIsFavoritesOpen(false);
            setActiveAppModal(null);
            setIsDrawerOpen(false);
            setIsThemeStoreOpen(false);
            setIsCustomizerOpen(false);
            setIsSettingsOpen(false);
            setIsPhotoStudioOpen(false);
          }}
          onRecents={() => {
            setIsDrawerOpen(true);
          }}
          soundEffects={settings.soundEffects}
          hapticFeedback={settings.hapticFeedback}
        />

        {/* --- SYSTEM APPS FULLSCREEN MODALS --- */}
        {activeAppModal === 'camera' && (
          <CameraApp
            onClose={() => setActiveAppModal(null)}
            soundEffects={settings.soundEffects}
            hapticFeedback={settings.hapticFeedback}
          />
        )}

        {activeAppModal === 'calculator' && (
          <CalculatorApp
            onClose={() => setActiveAppModal(null)}
            soundEffects={settings.soundEffects}
            hapticFeedback={settings.hapticFeedback}
          />
        )}

        {activeAppModal === 'clock' && (
          <ClockApp
            onClose={() => setActiveAppModal(null)}
            soundEffects={settings.soundEffects}
            hapticFeedback={settings.hapticFeedback}
          />
        )}

        {activeAppModal === 'music' && (
          <MusicApp
            onClose={() => setActiveAppModal(null)}
            soundEffects={settings.soundEffects}
            hapticFeedback={settings.hapticFeedback}
          />
        )}

        {activeAppModal === 'weather' && (
          <WeatherApp
            onClose={() => setActiveAppModal(null)}
            soundEffects={settings.soundEffects}
            hapticFeedback={settings.hapticFeedback}
          />
        )}

        {activeAppModal === 'notes' && (
          <NotesApp
            onClose={() => setActiveAppModal(null)}
            soundEffects={settings.soundEffects}
            hapticFeedback={settings.hapticFeedback}
          />
        )}

        {activeAppModal === 'voicememo' && (
          <VoiceMemoApp
            onClose={() => setActiveAppModal(null)}
            soundEffects={settings.soundEffects}
            hapticFeedback={settings.hapticFeedback}
          />
        )}

        {/* --- APP DRAWER --- */}
        <AppDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          apps={apps}
          theme={activeTheme}
          language={settings.language}
          onLaunchApp={(app) => {
            setIsDrawerOpen(false);
            handleAppLaunch(app);
          }}
          onAddToHomeScreen={handleAddToHomeScreen}
          onOpenAddCustomApp={() => setIsAddAppOpen(true)}
          soundEffects={settings.soundEffects}
          hapticFeedback={settings.hapticFeedback}
        />

        {/* --- THEME STORE --- */}
        {isThemeStoreOpen && (
          <ThemeStore
            currentThemeId={currentThemeId}
            onSelectTheme={(id, overrides) => {
              setCurrentThemeId(id);
              if (overrides) setCustomThemeOverrides(overrides);
            }}
            onClose={() => setIsThemeStoreOpen(false)}
            language={settings.language}
            soundEffects={settings.soundEffects}
            hapticFeedback={settings.hapticFeedback}
          />
        )}

        {/* --- CUSTOMIZER MODAL --- */}
        {isCustomizerOpen && (
          <CustomizerModal
            profile={profile}
            onUpdateProfile={(u) => setProfile((prev) => ({ ...prev, ...u }))}
            settings={settings}
            onUpdateSettings={(u) => setSettings((prev) => ({ ...prev, ...u }))}
            widgets={widgets}
            onAddWidget={handleAddWidget}
            onRemoveWidget={handleRemoveWidget}
            theme={activeTheme}
            onClose={() => setIsCustomizerOpen(false)}
            soundEffects={settings.soundEffects}
            hapticFeedback={settings.hapticFeedback}
          />
        )}

        {/* --- 17 PLUSH THEMES & SETTINGS MODAL --- */}
        <PlushSettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          activeThemeId={activeFurThemeId}
          onSelectTheme={(t) => setActiveFurThemeId(t.id)}
          userName={profile.name || 'JAZMIN'}
          onUpdateUserName={(newName) => setProfile((prev) => ({ ...prev, name: newName }))}
          onOpenPhotoStudio={() => {
            setIsSettingsOpen(false);
            setIsPhotoStudioOpen(true);
          }}
          soundEffects={settings.soundEffects}
          onToggleSound={(enabled) => setSettings((prev) => ({ ...prev, soundEffects: enabled }))}
          hapticFeedback={settings.hapticFeedback}
          onToggleHaptic={(enabled) => setSettings((prev) => ({ ...prev, hapticFeedback: enabled }))}
        />

        {/* --- DEFAULT LAUNCHER GUIDE --- */}
        {isGuideOpen && <DefaultLauncherGuide onClose={() => setIsGuideOpen(false)} />}

        {/* --- ADD CUSTOM APP MODAL --- */}
        {isAddAppOpen && (
          <AddCustomAppModal
            onAddApp={(newApp) => setApps([...apps, newApp])}
            onClose={() => setIsAddAppOpen(false)}
            soundEffects={settings.soundEffects}
            hapticFeedback={settings.hapticFeedback}
          />
        )}

        {/* --- GALLERY PHOTO UPLOADER MODAL --- */}
        <GalleryPhotoUploaderModal
          isOpen={isPhotoStudioOpen}
          onClose={() => setIsPhotoStudioOpen(false)}
          userCustomPhoto={userCustomPhoto}
          onSavePhoto={(photo) => {
            setUserCustomPhoto(photo);
            try {
              localStorage.setItem('plush_custom_photo', photo);
            } catch {}
            setProfile((prev) => ({ ...prev, avatarUrl: photo }));
          }}
          onRemovePhoto={() => {
            const defaultPhoto = '/src/assets/images/user_photo_pose_1789232563362.jpg';
            setUserCustomPhoto(defaultPhoto);
            try {
              localStorage.removeItem('plush_custom_photo');
            } catch {}
          }}
          soundEffects={settings.soundEffects}
          hapticFeedback={settings.hapticFeedback}
        />

        {/* --- PHONE DIALER MODAL --- */}
        <PhoneDialerModal
          isOpen={isPhoneOpen}
          onClose={() => setIsPhoneOpen(false)}
          userPhoto={userCustomPhoto}
          userName={profile.name || 'JAZMIN'}
          soundEffects={settings.soundEffects}
          hapticFeedback={settings.hapticFeedback}
        />

        {/* --- AMIGA SOCIAL MODAL --- */}
        <AmigaSocialModal
          isOpen={isAmigaOpen}
          onClose={() => setIsAmigaOpen(false)}
          userPhoto={userCustomPhoto}
          userName={profile.name || 'JAZMIN'}
          onLaunchApp={(appId) => {
            setIsAmigaOpen(false);
            setActiveAppModal(appId);
          }}
          soundEffects={settings.soundEffects}
          hapticFeedback={settings.hapticFeedback}
        />

        {/* --- MERIENDA REMINDERS MODAL --- */}
        <MeriendaRemindersModal
          isOpen={isMeriendaOpen}
          onClose={() => setIsMeriendaOpen(false)}
          soundEffects={settings.soundEffects}
          hapticFeedback={settings.hapticFeedback}
        />

        {/* --- NOTIFICATIONS SHADE --- */}
        <NotificationsShade
          isOpen={isNotificationsOpen}
          onClose={() => setIsNotificationsOpen(false)}
          soundEffects={settings.soundEffects}
          hapticFeedback={settings.hapticFeedback}
        />

        {/* --- FAVORITES MODAL --- */}
        <FavoritesModal
          isOpen={isFavoritesOpen}
          onClose={() => setIsFavoritesOpen(false)}
          userPhoto={userCustomPhoto}
          onLaunchApp={(appId) => {
            setIsFavoritesOpen(false);
            setActiveAppModal(appId);
          }}
          soundEffects={settings.soundEffects}
          hapticFeedback={settings.hapticFeedback}
        />

        {/* --- ONBOARDING MODAL --- */}
        {isOnboardingOpen && (
          <OnboardingModal
            onDismiss={handleDismissOnboarding}
            language={settings.language}
            soundEffects={settings.soundEffects}
            hapticFeedback={settings.hapticFeedback}
          />
        )}
      </div>
    </div>
  );
}
