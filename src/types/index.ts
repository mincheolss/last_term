export type DrinkCategory = 'tea' | 'ade' | 'frappe' | 'coffee';

export interface DrinkOption {
  id: string;
  name: string;
  emoji: string;
  category: DrinkCategory;
}

export interface DrinkOrder {
  category: DrinkCategory;
  drink: DrinkOption;
  temperature: 'hot' | 'cold' | 'iced';
  sweetness: 'less' | 'normal' | 'more';
  iceAmount?: 'none' | 'little' | 'normal' | 'lots';
  toppings: string[];
}

export interface DiaryEntry {
  id: string;
  date: string;
  dateKey: string;
  weather: string;
  realWeather?: RealWeather;
  mood: string;
  tags: string[];
  daySummary: string;
  content: string;
  drink: DrinkOrder;
  createdAt: number;
  timeOfDay: TimeOfDay;
  season: Season;
}

// Ordering + diary flow
export type OrderPhase =
  | 'ordering_category'
  | 'ordering_drink'
  | 'ordering_temperature'
  | 'ordering_sweetness'
  | 'ordering_ice'
  | 'ordering_toppings'
  | 'order_confirm'
  | 'chef_cooking'
  | 'manager_chat'
  | 'diary_writing';

// Exploration scenes
export type SceneId =
  | 'explore'         // cafe exterior — main hub
  | 'outdoor_table'   // 1인칭: outdoor table with drink
  | 'interior'        // cafe interior view
  | 'window_seat'     // 1인칭: window seat
  | 'bar_seat';       // 1인칭: bar counter — NPC chat

export type AppPhase =
  | 'intro'
  | OrderPhase
  | 'drink_served'
  | SceneId;

export interface ChatMessage {
  speaker: 'npc' | 'user';
  text: string;
}

export interface ConversationData {
  weather: string;
  mood: string;
  dayHighlight: string;
  tags: string[];
}

export type TimeOfDay = 'dawn' | 'morning' | 'afternoon' | 'evening' | 'night' | 'latenight';
export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export interface RealWeather {
  temp: number;
  condition: string;
  description: string;
  humidity: number;
  city: string;
  weatherCode: number;
}

export interface AtmosphereConfig {
  timeOfDay: TimeOfDay;
  season: Season;
  weatherCondition: 'clear' | 'cloudy' | 'rainy' | 'snowy';
  bgMain: string;
  bgCeiling: string;
  bgFloor: string;
  windowBg: string;
  windowGlow: string;
  lampColor: string;
  particleType: 'none' | 'rain' | 'snow' | 'leaves' | 'petals' | 'stars';
  ambientLabel: string;
  ambientEmoji: string;
}

// Hotspot on a scene image
export interface Hotspot {
  id: string;
  label: string;
  hint: string;                // tooltip
  icon: string;
  // position as % of image dimensions
  x: number; y: number;
  width: number; height: number;
  targetPhase: AppPhase;
  cursor?: string;
}
