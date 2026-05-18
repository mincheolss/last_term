import type { TimeOfDay, Season, AtmosphereConfig } from '../types';

export function getTimeOfDay(hour: number): TimeOfDay {
  if (hour >= 4 && hour < 7) return 'dawn';
  if (hour >= 7 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 20) return 'evening';
  if (hour >= 20 && hour < 23) return 'night';
  return 'latenight';
}

export function getSeason(month: number): Season {
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month >= 9 && month <= 11) return 'autumn';
  return 'winter';
}

export function getWeatherCondition(weatherCode: number): 'clear' | 'cloudy' | 'rainy' | 'snowy' {
  // Open-Meteo WMO weather codes
  if (weatherCode === 0 || weatherCode === 1) return 'clear';
  if (weatherCode >= 2 && weatherCode <= 49) return 'cloudy';
  if (weatherCode >= 70 && weatherCode <= 79) return 'snowy';
  if (weatherCode >= 85 && weatherCode <= 86) return 'snowy';
  return 'rainy';
}

type WeatherCondition = 'clear' | 'cloudy' | 'rainy' | 'snowy';

export function buildAtmosphere(
  timeOfDay: TimeOfDay,
  season: Season,
  weatherCondition: WeatherCondition
): AtmosphereConfig {
  // Base colors per time of day
  const timeColors: Record<TimeOfDay, { bg: string; ceiling: string; floor: string; windowBg: string; windowGlow: string; lamp: string }> = {
    dawn: {
      bg: '#2A1F35',
      ceiling: '#4A2C5A',
      floor: '#1E1428',
      windowBg: 'rgba(255,160,80,0.35)',
      windowGlow: 'rgba(255,120,60,0.6)',
      lamp: '#FF9A5C',
    },
    morning: {
      bg: '#F5EDD8',
      ceiling: '#E8D4AA',
      floor: '#D4B896',
      windowBg: 'rgba(200,230,255,0.55)',
      windowGlow: 'rgba(255,220,150,0.4)',
      lamp: '#F5C87A',
    },
    afternoon: {
      bg: '#F8F2EA',
      ceiling: '#EAD8B8',
      floor: '#D4B896',
      windowBg: 'rgba(180,220,255,0.5)',
      windowGlow: 'rgba(255,200,100,0.3)',
      lamp: '#F0C060',
    },
    evening: {
      bg: '#2C1F18',
      ceiling: '#3D2918',
      floor: '#1A110C',
      windowBg: 'rgba(255,120,60,0.3)',
      windowGlow: 'rgba(255,80,30,0.5)',
      lamp: '#FF8C42',
    },
    night: {
      bg: '#1A1520',
      ceiling: '#251C2E',
      floor: '#100D16',
      windowBg: 'rgba(30,50,100,0.5)',
      windowGlow: 'rgba(60,80,180,0.4)',
      lamp: '#D4A0FF',
    },
    latenight: {
      bg: '#0F0D14',
      ceiling: '#181420',
      floor: '#08070D',
      windowBg: 'rgba(20,30,70,0.6)',
      windowGlow: 'rgba(40,60,150,0.3)',
      lamp: '#9060D0',
    },
  };

  // Season modifiers
  const seasonTints: Record<Season, { bgTint: string; floorTint: string }> = {
    spring: { bgTint: 'rgba(255,200,210,0.08)', floorTint: 'rgba(180,230,150,0.06)' },
    summer: { bgTint: 'rgba(255,240,180,0.06)', floorTint: 'rgba(100,200,100,0.05)' },
    autumn: { bgTint: 'rgba(220,130,50,0.07)', floorTint: 'rgba(180,100,30,0.06)' },
    winter: { bgTint: 'rgba(200,220,255,0.06)', floorTint: 'rgba(180,200,230,0.05)' },
  };

  // Weather overlay colors
  const weatherOverlay: Record<WeatherCondition, string> = {
    clear: 'transparent',
    cloudy: 'rgba(150,160,180,0.08)',
    rainy: 'rgba(80,100,140,0.15)',
    snowy: 'rgba(200,220,240,0.12)',
  };

  // Particle type
  const particleMap: Record<WeatherCondition, Record<Season, 'none' | 'rain' | 'snow' | 'leaves' | 'petals' | 'stars'>> = {
    clear: { spring: 'petals', summer: 'none', autumn: 'leaves', winter: 'stars' },
    cloudy: { spring: 'none', summer: 'none', autumn: 'leaves', winter: 'none' },
    rainy: { spring: 'rain', summer: 'rain', autumn: 'rain', winter: 'rain' },
    snowy: { spring: 'snow', summer: 'snow', autumn: 'snow', winter: 'snow' },
  };

  const timeData = timeColors[timeOfDay];

  const ambientLabels: Record<TimeOfDay, string> = {
    dawn: '이른 새벽',
    morning: '아침',
    afternoon: '오후',
    evening: '저녁',
    night: '밤',
    latenight: '늦은 밤',
  };

  const ambientEmojis: Record<TimeOfDay, string> = {
    dawn: '🌅',
    morning: '🌤',
    afternoon: '☀️',
    evening: '🌆',
    night: '🌙',
    latenight: '⭐',
  };

  return {
    timeOfDay,
    season,
    weatherCondition,
    bgMain: timeData.bg,
    bgCeiling: timeData.ceiling,
    bgFloor: timeData.floor,
    windowBg: timeData.windowBg,
    windowGlow: timeData.windowGlow,
    lampColor: timeData.lamp,
    particleType: particleMap[weatherCondition][season],
    ambientLabel: ambientLabels[timeOfDay],
    ambientEmoji: ambientEmojis[timeOfDay],
  };
}

export function getCSSVarsForAtmosphere(cfg: AtmosphereConfig): Record<string, string> {
  const isDark = ['dawn', 'evening', 'night', 'latenight'].includes(cfg.timeOfDay);
  return {
    '--bg-main': cfg.bgMain,
    '--bg-ceiling': cfg.bgCeiling,
    '--bg-floor': cfg.bgFloor,
    '--window-bg': cfg.windowBg,
    '--window-glow': cfg.windowGlow,
    '--lamp-shade': cfg.lampColor,
    '--text-primary': isDark ? '#F0E8DC' : '#2C1810',
    '--text-secondary': isDark ? '#A89880' : '#7A5C4A',
    '--card-bg': isDark ? 'rgba(40,30,25,0.92)' : 'rgba(255,250,245,0.95)',
    '--sidebar-bg': isDark ? 'rgba(35,25,20,0.98)' : 'rgba(255,252,248,0.98)',
    '--nav-bg': isDark ? 'rgba(30,22,18,0.92)' : 'rgba(248,242,234,0.92)',
    '--border-soft': isDark ? 'rgba(120,90,60,0.3)' : '#E0D0BC',
    '--diary-bg': isDark ? '#1E1610' : '#FFFDF8',
    '--diary-line': isDark ? 'rgba(120,90,60,0.2)' : '#EDE8DF',
    '--npc-bubble': isDark ? 'rgba(40,30,25,0.95)' : 'rgba(255,250,245,0.98)',
    '--accent': '#8B5E3C',
    '--accent-light': '#C4956A',
    '--accent-soft': isDark ? 'rgba(139,94,60,0.2)' : '#F0E4D4',
    '--lamp-wire': isDark ? '#4A3020' : '#6B4C30',
    '--window-frame': '#8B6040',
    '--user-bubble': '#8B5E3C',
    '--font-display': "'Playfair Display', serif",
    '--font-body': "'Noto Sans KR', 'DM Sans', sans-serif",
  };
}

export function getAtmosphereLabel(cfg: AtmosphereConfig): string {
  const seasonLabel = { spring: '봄', summer: '여름', autumn: '가을', winter: '겨울' }[cfg.season];
  const weatherLabel = { clear: '맑은', cloudy: '흐린', rainy: '비 오는', snowy: '눈 오는' }[cfg.weatherCondition];
  return `${weatherLabel} ${seasonLabel} ${cfg.ambientLabel}`;
}
