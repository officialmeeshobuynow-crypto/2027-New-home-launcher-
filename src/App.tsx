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
import {
  PhotoAppsGrid,
  PerAppPhotoConfig,
  PhotoAppDef,
  PhotoIconFrameStyle,
} from './components/apps/PhotoAppsGrid';
import { GalleryPhotoUploaderModal } from './components/apps/GalleryPhotoUploaderModal';
import {
  PlushNotificationBanner,
  PlushBannerTheme,
  BannerAlert,
} from './components/PlushNotificationBanner';
import { NavigationPanel } from './components/NavigationPanel';
import { NotificationsShade } from './components/apps/NotificationsShade';
import { AmigaSocialModal } from './components/apps/AmigaSocialModal';
import { MeriendaRemindersModal } from './components/apps/MeriendaRemindersModal';
import { FavoritesModal } from './components/apps/FavoritesModal';
import { PhoneDialerModal } from './components/apps/PhoneDialerModal';
import { IMAGES } from './assets/images';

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
import { Bell, Sparkles, LayoutGrid, Home } from 'lucide-react';

const INITIAL_NOTIFICATIONS: BannerAlert[] = [
  {
    id: 'n1',
    app: 'Messages • Plush Club',
    title: 'Cute Message Aaya Hai 💌',
    message: 'Hey! Tumhara 3D pop-out photo icon bahut cute lag raha hai ✨',
    time: 'now',
    kind: 'message',
  },
  {
    id: 'n2',
    app: 'Plush Music • TWS',
    title: '24/7 With Us • Fluffy Beats',
    message: 'Tap karke sky-blue plush music panel kholo 🎧',
    time: '2m',
    kind: 'music',
  },
  {
    id: 'n3',
    app: 'Merienda Reminder',
    title: 'Tea & Smile Time ☕🧁',
    message: 'Thoda break lo aur apna favorite snack enjoy karo!',
    time: '18m',
    kind: 'reminder',
  },
  {
    id: 'n4',
    app: 'Plush Battery',
    title: 'Healthy Charge • 88%',
    message: 'Aapka launcher smooth aur ready hai.',
    time: '1h',
    kind: 'system',
  },
];

export default function App() {
  // Theme state
  const [currentThemeId, setCurrentThemeId] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem('plush_theme_id');
      return (saved as ThemeId) || 'sky_blue';
    } catch {
      return 'sky_blue';
    }
  });

  const [customThemeOverrides, setCustomThemeOverrides] = useState<Partial<ThemeConfig>>({});

  // Active theme object
  const activeTheme: ThemeConfig = {
    ...THEMES[currentThemeId],
    ...customThemeOverrides,
  };

  // 17 Plush Fur Themes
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
      return saved ? JSON.parse(saved) : { ...DEFAULT_SETTINGS, deviceFrame: false };
    } catch {
      return { ...DEFAULT_SETTINGS, deviceFrame: false };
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

  // Global User Photo for 3D Pop-Out App Icons (default is clean studio cutout!)
  const [userCustomPhoto, setUserCustomPhoto] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('plush_custom_photo');
      if (saved && !saved.startsWith('/src/assets/')) return saved;
      return IMAGES.userPhotoCutout;
    } catch {
      return IMAGES.userPhotoCutout;
    }
  });

  // Per-App Custom Photo Overrides
  const [perAppPhotos, setPerAppPhotos] = useState<Record<string, PerAppPhotoConfig>>(() => {
    try {
      const saved = localStorage.getItem('plush_per_app_photos');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Frame Style ('popout' | 'inside' | 'circle')
  const [frameStyle, setFrameStyle] = useState<PhotoIconFrameStyle>(() => {
    try {
      const saved = localStorage.getItem('plush_frame_style');
      return (saved as PhotoIconFrameStyle) || 'popout';
    } catch {
      return 'popout';
    }
  });

  // Notification Banner Theme ('sky' | 'emerald') matching Reference Images 3 & 2
  const [bannerTheme, setBannerTheme] = useState<PlushBannerTheme>(() => {
    try {
      const saved = localStorage.getItem('plush_banner_theme');
      return (saved as PlushBannerTheme) || 'sky';
    } catch {
      return 'sky';
    }
  });

  const [notifications, setNotifications] = useState<BannerAlert[]>(INITIAL_NOTIFICATIONS);
  const [activeBanner, setActiveBanner] = useState<BannerAlert | null>(INITIAL_NOTIFICATIONS[0]);

  const [isPhotoStudioOpen, setIsPhotoStudioOpen] = useState(false);
  const [photoStudioAppId, setPhotoStudioAppId] = useState<string | null>(null);

  // Default to the Reference 1 glossy 3D Pop-Out Photo Apps home screen!
  const [mainViewMode, setMainViewMode] = useState<'photo_apps' | 'furry_home'>(() => {
    try {
      const saved = localStorage.getItem('plush_main_view');
      return (saved as 'photo_apps' | 'furry_home') || 'photo_apps';
    } catch {
      return 'photo_apps';
    }
  });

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
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);

  // Flashlight state
  const [flashlightActive, setFlashlightActive] = useState(false);

  // Track whether PlushHome 3D is currently set as the Android Default Home Launcher
  const [isDefaultHome, setIsDefaultHome] = useState<boolean>(() => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const native = (window as any).PlushNative;
      return Boolean(native && typeof native.isDefaultLauncher === 'function' && native.isDefaultLauncher());
    } catch {
      return false;
    }
  });

  // Auto-hide the welcome banner softly after 6 seconds
  useEffect(() => {
    if (!activeBanner) return;
    const t = setTimeout(() => setActiveBanner(null), 6500);
    return () => clearTimeout(t);
  }, [activeBanner]);

  // Listen for native Android callbacks (resume, back button, notifications)
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const win = window as any;
    win.__onPlushResume = () => {
      try {
        if (win.PlushNative && typeof win.PlushNative.isDefaultLauncher === 'function') {
          setIsDefaultHome(Boolean(win.PlushNative.isDefaultLauncher()));
        }
      } catch {}
    };
    win.__onPlushNotification = (payload: { app?: string; title?: string; text?: string }) => {
      const incoming: BannerAlert = {
        id: `nat-${Date.now()}`,
        app: payload?.app || 'Android',
        title: payload?.title || 'New Notification',
        message: payload?.text || '',
        time: 'now',
        kind: 'message',
      };
      setNotifications((prev) => [incoming, ...prev].slice(0, 20));
      setActiveBanner(incoming);
    };
  }, []);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).__onPlushBack = () => {
      if (isPhotoStudioOpen) { setIsPhotoStudioOpen(false); return true; }
      if (isNotificationsOpen) { setIsNotificationsOpen(false); return true; }
      if (isGuideOpen) { setIsGuideOpen(false); return true; }
      if (isSettingsOpen) { setIsSettingsOpen(false); return true; }
      if (isDrawerOpen) { setIsDrawerOpen(false); return true; }
      if (isThemeStoreOpen) { setIsThemeStoreOpen(false); return true; }
      if (isCustomizerOpen) { setIsCustomizerOpen(false); return true; }
      if (isPhoneOpen) { setIsPhoneOpen(false); return true; }
      if (isAmigaOpen) { setIsAmigaOpen(false); return true; }
      if (isMeriendaOpen) { setIsMeriendaOpen(false); return true; }
      if (isFavoritesOpen) { setIsFavoritesOpen(false); return true; }
      if (activeAppModal) { setActiveAppModal(null); return true; }
      return false;
    };
  }, [
    isPhotoStudioOpen,
    isNotificationsOpen,
    isGuideOpen,
    isSettingsOpen,
    isDrawerOpen,
    isThemeStoreOpen,
    isCustomizerOpen,
    isPhoneOpen,
    isAmigaOpen,
    isMeriendaOpen,
    isFavoritesOpen,
    activeAppModal,
  ]);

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

  useEffect(() => {
    try {
      localStorage.setItem('plush_per_app_photos', JSON.stringify(perAppPhotos));
    } catch {}
  }, [perAppPhotos]);

  useEffect(() => {
    try {
      localStorage.setItem('plush_frame_style', frameStyle);
    } catch {}
  }, [frameStyle]);

  useEffect(() => {
    try {
      localStorage.setItem('plush_banner_theme', bannerTheme);
    } catch {}
  }, [bannerTheme]);

  useEffect(() => {
    try {
      localStorage.setItem('plush_main_view', mainViewMode);
    } catch {}
  }, [mainViewMode]);

  // Touch gesture handling (Swipe up = App Drawer, Swipe down = Plush Notification Shade)
  const touchStartY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY.current === null) return;
    const startY = touchStartY.current;
    const deltaY = startY - e.changedTouches[0].clientY;
    if (deltaY > 90 && !isNotificationsOpen && !isPhotoStudioOpen && !activeAppModal) {
      playPlushPop(settings.soundEffects);
      setIsDrawerOpen(true);
    } else if (deltaY < -90 && startY < 180 && !isDrawerOpen && !isPhotoStudioOpen && !activeAppModal) {
      playPlushPop(settings.soundEffects);
      setIsNotificationsOpen(true);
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

  const isPhotoMode = mainViewMode === 'photo_apps';

  const handlePhotoAppLaunch = (app: PhotoAppDef) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const native = (window as any).PlushNative;
    if (native && typeof native.launchApp === 'function' && app.packageName) {
      native.launchApp(app.packageName, app.url || '');
      return;
    }
    if (app.systemAction === 'music') setActiveAppModal('music');
    else if (app.systemAction === 'clock') setActiveAppModal('clock');
    else if (app.systemAction === 'notes') setActiveAppModal('notes');
    else if (app.systemAction === 'camera') setActiveAppModal('camera');
    else if (app.systemAction === 'drawer') setIsDrawerOpen(true);
    else if (app.url) window.open(app.url, '_blank', 'noopener,noreferrer');
    else setIsDrawerOpen(true);
  };

  const handleSetDefaultLauncher = () => {
    playPlushPop(settings.soundEffects);
    triggerHaptic(25, settings.hapticFeedback);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const native = (window as any).PlushNative;
    if (native && typeof native.openDefaultLauncherSettings === 'function') {
      native.openDefaultLauncherSettings();
    } else {
      setIsGuideOpen(true);
    }
  };

  const triggerCuteBanner = () => {
    const sample =
      notifications[0] || {
        id: `demo-${Date.now()}`,
        app: bannerTheme === 'sky' ? 'Plush Cloud • TWS' : 'Emerald Plush',
        title: 'Cute Notification Banner ✨',
        message: 'Tap karke apna fluffy control center open karein!',
        time: 'now',
        kind: 'message' as const,
      };
    setActiveBanner({ ...sample, id: `demo-${Date.now()}`, time: 'now' });
  };

  return (
    <div
      className={`w-full min-h-screen flex items-center justify-center font-['Fredoka',sans-serif] ${
        settings.deviceFrame ? 'bg-neutral-900 p-0 sm:p-6' : isPhotoMode ? 'bg-[#DCEEFF]' : 'bg-[#2B4E1A]'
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
          borderRadius: settings.deviceFrame ? '44px' : '0px',
          background: isPhotoMode
            ? 'radial-gradient(circle at 20% 10%, #FFFFFF 0%, #E7F3FF 38%, #D4E8FF 72%, #E3F0FF 100%)'
            : undefined,
        }}
        className={`relative w-full max-w-[430px] h-screen sm:h-[880px] ${
          isPhotoMode ? '' : 'plush-fur-bg'
        } overflow-hidden shadow-2xl flex flex-col justify-between ${
          settings.deviceFrame ? 'border-4 border-[#2C3E50]/60' : ''
        }`}
      >
        {/* Wallpaper Layer */}
        {isPhotoMode ? (
          <div
            className="absolute inset-0 pointer-events-none opacity-45"
            style={{
              backgroundImage:
                'radial-gradient(rgba(148,195,255,0.45) 1.5px, transparent 1.5px), radial-gradient(rgba(255,255,255,0.9) 2px, transparent 2px)',
              backgroundSize: '28px 28px',
              backgroundPosition: '0 0, 14px 14px',
            }}
          />
        ) : (
          <div
            className="absolute inset-0 pointer-events-none plush-fur-bg"
            style={{ filter: activeFurTheme.filterStyle }}
          />
        )}

        {/* Status Bar (Tap to open Plush Control Center & Notification Shade!) */}
        <StatusBar
          theme={activeTheme}
          darkText={isPhotoMode}
          onOpenQuickToggles={() => {
            playPlushPop(settings.soundEffects);
            setIsNotificationsOpen(true);
          }}
        />

        {/* Top Switcher Bar: 3D Photo Apps / Furry Home / Set Home / Panel */}
        <div className="relative z-20 px-2.5 pt-1 pb-1.5 flex items-center justify-between gap-1.5">
          <div
            className={`flex items-center p-0.5 rounded-full backdrop-blur-md border ${
              isPhotoMode
                ? 'bg-white/80 border-white shadow-sm'
                : 'bg-black/25 border-white/25'
            }`}
          >
            <button
              onClick={() => {
                playPlushPop(settings.soundEffects);
                setMainViewMode('photo_apps');
              }}
              className={`px-2.5 py-1 rounded-full text-[10.5px] font-black flex items-center gap-1 transition-all ${
                isPhotoMode
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3 h-3" />
              <span>3D Apps</span>
            </button>
            <button
              onClick={() => {
                playPlushPop(settings.soundEffects);
                setMainViewMode('furry_home');
              }}
              className={`px-2.5 py-1 rounded-full text-[10.5px] font-black flex items-center gap-1 transition-all ${
                !isPhotoMode
                  ? 'bg-white text-emerald-950 shadow'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>Furry</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleSetDefaultLauncher}
              title="Set PlushHome 3D as Default Home Launcher"
              className={`px-2.5 py-1.5 rounded-full text-[10.5px] font-black flex items-center gap-1 shadow active:scale-95 transition-transform border ${
                isDefaultHome
                  ? 'bg-emerald-500 text-white border-emerald-200'
                  : 'bg-gradient-to-r from-emerald-400 to-green-500 text-emerald-950 border-white'
              }`}
            >
              <Home className="w-3 h-3 stroke-[2.6]" />
              <span>{isDefaultHome ? 'Active' : 'Set Home'}</span>
            </button>

            <button
              onClick={() => {
                playPlushPop(settings.soundEffects);
                triggerHaptic(20, settings.hapticFeedback);
                setIsNotificationsOpen(true);
              }}
              className={`px-2.5 py-1.5 rounded-full text-[10.5px] font-black flex items-center gap-1 shadow active:scale-95 transition-transform border ${
                bannerTheme === 'sky'
                  ? 'bg-gradient-to-r from-[#72C2FA] to-[#3B9DF2] text-white border-white'
                  : 'bg-[#0E3824] text-[#4CFF7B] border-emerald-400/50'
              }`}
            >
              <Bell className="w-3 h-3 fill-current" />
              <span>Panel</span>
            </button>
          </div>
        </div>

        {/* Cute Floating Plush Notification Banner (Cleanly below switcher bar!) */}
        <PlushNotificationBanner
          alert={activeBanner}
          theme={bannerTheme}
          onOpenShade={() => {
            setActiveBanner(null);
            setIsNotificationsOpen(true);
          }}
          onDismiss={() => setActiveBanner(null)}
          soundEffects={settings.soundEffects}
          hapticFeedback={settings.hapticFeedback}
        />

        {/* --- MAIN CONTENT CANVAS --- */}
        <div className="flex-1 overflow-y-auto px-2 py-1 space-y-2 no-scrollbar z-10">
          {isPhotoMode ? (
            <PhotoAppsGrid
              userPhoto={userCustomPhoto}
              perAppPhotos={perAppPhotos}
              frameStyle={frameStyle}
              onLaunchApp={handlePhotoAppLaunch}
              onOpenPhotoStudio={(appId) => {
                setPhotoStudioAppId(appId || null);
                setIsPhotoStudioOpen(true);
              }}
              onChangeFrameStyle={setFrameStyle}
              soundEffects={settings.soundEffects}
              hapticFeedback={settings.hapticFeedback}
            />
          ) : (
            <ReferenceFurryHome
              userPhoto={userCustomPhoto}
              userName={profile.name || 'JAZMIN'}
              filterStyle={activeFurTheme.filterStyle}
              onOpenSettings={() => setIsSettingsOpen(true)}
              onOpenWeather={() => setActiveAppModal('weather')}
              onOpenPhotoStudio={() => {
                setPhotoStudioAppId(null);
                setIsPhotoStudioOpen(true);
              }}
              onOpenMusic={() => setActiveAppModal('music')}
              onOpenAmiga={() => setIsAmigaOpen(true)}
              onOpenMerienda={() => setIsMeriendaOpen(true)}
              onOpenNotifications={() => setIsNotificationsOpen(true)}
              onOpenFavorites={() => setIsFavoritesOpen(true)}
              onOpenQuickToggles={() => setIsNotificationsOpen(true)}
              onOpenClock={() => setActiveAppModal('clock')}
              onUpdateName={(newName) => setProfile((p) => ({ ...p, name: newName }))}
              soundEffects={settings.soundEffects}
              hapticFeedback={settings.hapticFeedback}
            />
          )}
        </div>

        {/* --- LUSH PLUSH FUR NAVIGATION DOCK WITH ALL LAUNCHER BUTTONS --- */}
        <NavigationPanel
          filterStyle={
            isPhotoMode
              ? bannerTheme === 'sky'
                ? 'hue-rotate(115deg) saturate(135%) brightness(112%)'
                : 'hue-rotate(25deg) saturate(120%) brightness(65%)'
              : activeFurTheme.filterStyle
          }
          onOpenPhone={() => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const native = (window as any).PlushNative;
            if (native && typeof native.openDialer === 'function') native.openDialer();
            else setIsPhoneOpen(true);
          }}
          onOpenMessages={() => setActiveAppModal('notes')}
          onOpenAppDrawer={() => setIsDrawerOpen(true)}
          onOpenPhotoStudio={() => {
            setPhotoStudioAppId(null);
            setIsPhotoStudioOpen(true);
          }}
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
          isDefaultHome={isDefaultHome}
          onOpenDefaultLauncherGuide={() => setIsGuideOpen(true)}
        />

        {/* --- DEFAULT LAUNCHER GUIDE --- */}
        {isGuideOpen && (
          <DefaultLauncherGuide
            onClose={() => setIsGuideOpen(false)}
            isDefaultHome={isDefaultHome}
          />
        )}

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
          onClose={() => {
            setIsPhotoStudioOpen(false);
            setPhotoStudioAppId(null);
          }}
          userCustomPhoto={userCustomPhoto}
          targetAppId={photoStudioAppId}
          initialAppConfig={photoStudioAppId ? perAppPhotos[photoStudioAppId] : undefined}
          frameStyle={frameStyle}
          onSaveGlobalPhoto={(photo, newFrame) => {
            setUserCustomPhoto(photo);
            if (newFrame) setFrameStyle(newFrame);
            setProfile((prev) => ({ ...prev, avatarUrl: photo }));
          }}
          onSavePerAppPhoto={(appId, cfg) => {
            setPerAppPhotos((prev) => {
              const next = { ...prev };
              if (cfg === null) delete next[appId];
              else next[appId] = cfg;
              return next;
            });
          }}
          onRemovePhoto={() => {
            setUserCustomPhoto(IMAGES.userPhotoCutout);
            setPerAppPhotos({});
            setFrameStyle('popout');
            try {
              localStorage.removeItem('plush_custom_photo');
              localStorage.removeItem('plush_per_app_photos');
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

        {/* --- CUTE PLUSH CONTROL CENTER & NOTIFICATIONS SHADE --- */}
        <NotificationsShade
          isOpen={isNotificationsOpen}
          onClose={() => setIsNotificationsOpen(false)}
          bannerTheme={bannerTheme}
          onChangeBannerTheme={setBannerTheme}
          notifications={notifications}
          onClearNotifications={() => setNotifications([])}
          onDismissNotification={(id) =>
            setNotifications((prev) => prev.filter((item) => item.id !== id))
          }
          onTriggerTestBanner={triggerCuteBanner}
          onLaunchTool={(tool) => {
            setIsNotificationsOpen(false);
            if (tool === 'settings') setIsSettingsOpen(true);
            else setActiveAppModal(tool);
          }}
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
