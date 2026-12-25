/**
 * Types for PlushHome 3D Furry Android Theme Launcher
 */

export type ThemeId = 'mint' | 'sky_blue' | 'lavender' | 'emerald_night' | 'cream_cloud' | 'custom';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  hindiName: string;
  description: string;
  wallpaperUrl?: string;
  bgGradient: string;
  cardBg: string;
  cardBorder: string;
  cardText: string;
  cardSubtext: string;
  accentColor: string;
  accentText: string;
  dockBg: string;
  pillBg: string;
  iconBg: string;
  iconColor: string;
  furNoiseOpacity: number;
  isDark: boolean;
  avatarDefault: string;
  petDefault: string;
  cornerRadius: number;
}

export type WidgetType = 
  | 'weather'
  | 'music'
  | 'profile'
  | 'pet'
  | 'quickToggles'
  | 'clock'
  | 'battery'
  | 'favoriteApps'
  | 'quote'
  | 'shortcutsBar';

export interface WidgetItem {
  id: string;
  type: WidgetType;
  title: string;
  colSpan: 1 | 2 | 4; // in a 4-column grid: 1=small circle, 2=half width, 4=full width
  rowSpan: 1 | 2;
  page: number; // 0, 1, 2
  order: number;
}

export type AppCategory = 'system' | 'social' | 'media' | 'tools' | 'productivity';

export interface AppItem {
  id: string;
  name: string;
  hindiName: string;
  icon: string; // lucide icon identifier or emoji/image
  category: AppCategory;
  isSystem: boolean;
  action: 'app' | 'url';
  systemAppId?: 'camera' | 'calculator' | 'clock' | 'music' | 'weather' | 'notes' | 'voice' | 'settings' | 'themeStore';
  url?: string;
  pinnedToDock?: boolean;
  page?: number;
  gridIndex?: number;
  customColor?: string;
}

export interface UserProfile {
  name: string;
  greeting: string;
  avatarUrl: string;
  petType: 'bunny' | 'bear' | 'cat' | 'puppy';
  petName: string;
  petHappiness: number; // 0 - 100
}

export interface LauncherSettings {
  language: 'en' | 'hi';
  iconSize: 'small' | 'medium' | 'large';
  gridSize: '4x4' | '4x5' | '5x5';
  showLabels: boolean;
  reducedMotion: boolean;
  soundEffects: boolean;
  hapticFeedback: boolean;
  deviceFrame: boolean; // toggle bezel frame vs edge-to-edge
  cornerRadius: number; // in pixels (16 to 36)
  plushShadows: boolean;
  defaultHomePage: number;
}

export interface NoteItem {
  id: string;
  title: string;
  content: string;
  color: string;
  updatedAt: number;
}

export type ActiveModal = 
  | 'none'
  | 'appDrawer'
  | 'themeStore'
  | 'customizer'
  | 'settings'
  | 'widgetPicker'
  | 'onboarding'
  | 'camera'
  | 'calculator'
  | 'clock'
  | 'music'
  | 'notes'
  | 'weather'
  | 'voice'
  | 'defaultLauncherGuide'
  | 'addApp';
