import type { DrinkCategory, DrinkOption } from '../types';

export const CATEGORIES: { id: DrinkCategory; label: string; emoji: string; desc: string }[] = [
  { id: 'tea', label: '차', emoji: '🍵', desc: '따뜻하고 향긋한' },
  { id: 'ade', label: '에이드', emoji: '🍋', desc: '상큼하고 시원한' },
  { id: 'frappe', label: '프라페', emoji: '🧋', desc: '달콤하고 부드러운' },
  { id: 'coffee', label: '커피', emoji: '☕', desc: '깊고 진한' },
];

export const DRINKS: Record<DrinkCategory, DrinkOption[]> = {
  tea: [
    { id: 'green', name: '녹차', emoji: '🍃', category: 'tea' },
    { id: 'chamomile', name: '카모마일', emoji: '🌼', category: 'tea' },
    { id: 'peach', name: '복숭아 홍차', emoji: '🍑', category: 'tea' },
    { id: 'earl', name: '얼그레이', emoji: '🫖', category: 'tea' },
    { id: 'rooibos', name: '루이보스', emoji: '🌿', category: 'tea' },
  ],
  ade: [
    { id: 'strawberry', name: '딸기 에이드', emoji: '🍓', category: 'ade' },
    { id: 'lemon', name: '레몬 에이드', emoji: '🍋', category: 'ade' },
    { id: 'green_grape', name: '청포도 에이드', emoji: '🍇', category: 'ade' },
    { id: 'passion', name: '패션후르츠 에이드', emoji: '🌺', category: 'ade' },
    { id: 'blueberry', name: '블루베리 에이드', emoji: '🫐', category: 'ade' },
  ],
  frappe: [
    { id: 'choco', name: '초코 프라페', emoji: '🍫', category: 'frappe' },
    { id: 'matcha_frappe', name: '말차 프라페', emoji: '🍵', category: 'frappe' },
    { id: 'strawberry_frappe', name: '딸기 프라페', emoji: '🍓', category: 'frappe' },
    { id: 'oreo', name: '오레오 프라페', emoji: '🖤', category: 'frappe' },
    { id: 'caramel_frappe', name: '카라멜 프라페', emoji: '🍮', category: 'frappe' },
  ],
  coffee: [
    { id: 'americano', name: '아메리카노', emoji: '☕', category: 'coffee' },
    { id: 'latte', name: '카페라떼', emoji: '🥛', category: 'coffee' },
    { id: 'cappuccino', name: '카푸치노', emoji: '☁️', category: 'coffee' },
    { id: 'caramel_latte', name: '카라멜 마끼아또', emoji: '🍮', category: 'coffee' },
    { id: 'cold_brew', name: '콜드브루', emoji: '🌊', category: 'coffee' },
  ],
};

export const TOPPINGS = [
  { id: 'whip', label: '휘핑크림', emoji: '🤍' },
  { id: 'pearls', label: '버블 펄', emoji: '⚪' },
  { id: 'jelly', label: '코코넛 젤리', emoji: '🟡' },
  { id: 'syrup', label: '카라멜 시럽', emoji: '🍯' },
  { id: 'basil', label: '바질 씨드', emoji: '🌱' },
  { id: 'cream_cheese', label: '크림치즈 폼', emoji: '🧀' },
];

export const WEATHER_OPTIONS = [
  { id: 'sunny', label: '맑음', emoji: '☀️' },
  { id: 'cloudy', label: '흐림', emoji: '☁️' },
  { id: 'rainy', label: '비', emoji: '🌧️' },
  { id: 'snowy', label: '눈', emoji: '❄️' },
  { id: 'windy', label: '바람', emoji: '💨' },
  { id: 'foggy', label: '안개', emoji: '🌫️' },
];

export const MOOD_OPTIONS = [
  { id: 'happy', label: '행복', emoji: '😊' },
  { id: 'calm', label: '평온', emoji: '😌' },
  { id: 'tired', label: '피곤', emoji: '😴' },
  { id: 'sad', label: '슬픔', emoji: '😢' },
  { id: 'excited', label: '설렘', emoji: '🤩' },
  { id: 'anxious', label: '불안', emoji: '😟' },
  { id: 'angry', label: '화남', emoji: '😤' },
  { id: 'grateful', label: '감사', emoji: '🥹' },
];
