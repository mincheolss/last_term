import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  AppPhase,
  DrinkOrder,
  DrinkOption,
  DrinkCategory,
  DiaryEntry,
  ConversationData,
  TimeOfDay,
  Season,
  RealWeather,
} from "../types";
import type { CharacterId } from "./characters";
import { getTimeOfDay, getSeason } from "./atmosphere";
import { getRandomCharacter } from "./characters";

// All characters start at 10 (unlocked) — so the book is visible from day 1
const DEFAULT_AFFINITIES: Partial<Record<CharacterId, number>> = {
  yuri: 10,
  rea: 10,
  coco: 10,
  hana: 10,
  sol: 10,
  milo: 10,
};

interface AppState {
  phase: AppPhase;
  currentOrder: Partial<DrinkOrder>;
  completedOrder: DrinkOrder | null;
  conversation: Partial<ConversationData>;
  diaryEntries: DiaryEntry[];
  currentDraft: string;
  sidebarOpen: boolean;
  sidebarTab: "list" | "calendar";
  realWeather: RealWeather | null;
  timeOverride: "day" | "night" | null;
  barChatMessages: { speaker: "npc" | "user"; text: string }[];
  characterAffinities: Partial<Record<CharacterId, number>>;
  currentCharacterId: CharacterId;
  characterBookOpen: boolean;
  lastUnlockedCharacter: CharacterId | null;

  setPhase: (phase: AppPhase) => void;
  setCategory: (category: DrinkCategory) => void;
  setDrink: (drink: DrinkOption) => void;
  setTemperature: (temp: "hot" | "cold" | "iced") => void;
  setSweetness: (s: "less" | "normal" | "more") => void;
  setIceAmount: (ice: "none" | "little" | "normal" | "lots") => void;
  setToppings: (toppings: string[]) => void;
  setConversation: (data: Partial<ConversationData>) => void;
  setDraft: (text: string) => void;
  saveDiary: (content: string, tags: string[]) => void;
  setSidebarOpen: (open: boolean) => void;
  setSidebarTab: (tab: "list" | "calendar") => void;
  setRealWeather: (w: RealWeather | null) => void;
  setTimeOverride: (t: "day" | "night" | null) => void;
  addBarMessage: (msg: { speaker: "npc" | "user"; text: string }) => void;
  clearBarChat: () => void;
  gainAffinity: (id: CharacterId) => void;
  setCharacterBookOpen: (open: boolean) => void;
  dismissUnlockNotice: () => void;
  rollNewCharacter: () => void;
  resetOrder: () => void;
  startNewSession: () => void;
  removeDiary: (id: string) => void;
}

function getNow(): { timeOfDay: TimeOfDay; season: Season; dateKey: string } {
  const now = new Date();
  return {
    timeOfDay: getTimeOfDay(now.getHours()),
    season: getSeason(now.getMonth() + 1),
    dateKey: now.toISOString().slice(0, 10),
  };
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      phase: "intro",
      currentOrder: {},
      completedOrder: null,
      conversation: {},
      diaryEntries: [],
      currentDraft: "",
      sidebarOpen: false,
      sidebarTab: "list",
      realWeather: null,
      timeOverride: null,
      barChatMessages: [],
      characterAffinities: { ...DEFAULT_AFFINITIES },
      currentCharacterId: getRandomCharacter(),
      characterBookOpen: false,
      lastUnlockedCharacter: null,

      setPhase: (phase) => set({ phase }),
      setCategory: (category) =>
        set((s) => ({ currentOrder: { ...s.currentOrder, category } })),
      setDrink: (drink) =>
        set((s) => ({ currentOrder: { ...s.currentOrder, drink } })),
      setTemperature: (temperature) =>
        set((s) => ({ currentOrder: { ...s.currentOrder, temperature } })),
      setSweetness: (sweetness) =>
        set((s) => ({ currentOrder: { ...s.currentOrder, sweetness } })),
      setIceAmount: (iceAmount) =>
        set((s) => ({ currentOrder: { ...s.currentOrder, iceAmount } })),
      setToppings: (toppings) =>
        set((s) => ({ currentOrder: { ...s.currentOrder, toppings } })),
      setConversation: (data) =>
        set((s) => ({ conversation: { ...s.conversation, ...data } })),
      setDraft: (currentDraft) => set({ currentDraft }),

      saveDiary: (content, tags) => {
        const state = get();
        const { timeOfDay, season, dateKey } = getNow();
        const entry: DiaryEntry = {
          id: Date.now().toString(),
          date: new Date().toLocaleDateString("ko-KR", {
            year: "numeric",
            month: "long",
            day: "numeric",
            weekday: "long",
          }),
          dateKey,
          weather: state.conversation.weather || "",
          realWeather: state.realWeather || undefined,
          mood: state.conversation.mood || "",
          tags,
          daySummary: state.conversation.dayHighlight || "",
          content,
          drink: state.currentOrder as DrinkOrder,
          createdAt: Date.now(),
          timeOfDay,
          season,
        };
        set((s) => ({
          diaryEntries: [entry, ...s.diaryEntries],
          completedOrder: s.currentOrder as DrinkOrder,
        }));
      },

      gainAffinity: (id: CharacterId) => {
        set((s) => {
          const prev = s.characterAffinities[id] ?? 10;
          const next = Math.min(prev + 1, 10);
          const justUnlocked = prev < 10 && next >= 10;
          return {
            characterAffinities: { ...s.characterAffinities, [id]: next },
            lastUnlockedCharacter: justUnlocked ? id : s.lastUnlockedCharacter,
          };
        });
      },

      // Pick a new random weighted character for each ordering session
      rollNewCharacter: () => set({ currentCharacterId: getRandomCharacter() }),

      setCharacterBookOpen: (characterBookOpen) => set({ characterBookOpen }),
      dismissUnlockNotice: () => set({ lastUnlockedCharacter: null }),
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      setSidebarTab: (sidebarTab) => set({ sidebarTab }),
      setRealWeather: (realWeather) => set({ realWeather }),
      setTimeOverride: (timeOverride) => set({ timeOverride }),
      addBarMessage: (msg) =>
        set((s) => ({ barChatMessages: [...s.barChatMessages, msg] })),
      clearBarChat: () => set({ barChatMessages: [] }),
      removeDiary: (id: string) =>
        set((s) => ({
          diaryEntries: s.diaryEntries.filter((e) => e.id !== id),
        })),
      resetOrder: () =>
        set({ currentOrder: {}, conversation: {}, currentDraft: "" }),
      startNewSession: () =>
        set({
          phase: "intro",
          currentOrder: {},
          completedOrder: null,
          conversation: {},
          currentDraft: "",
          barChatMessages: [],
          currentCharacterId: getRandomCharacter(), // re-roll on every new session
        }),
    }),
    {
      name: "cafe-diary-v8",
      partialize: (state) => ({
        diaryEntries: state.diaryEntries,
        characterAffinities: state.characterAffinities,
      }),
      // When loading from storage, merge with defaults so new characters are always unlocked
      merge: (persisted: any, current) => ({
        ...current,
        ...(persisted as any),
        characterAffinities: {
          ...DEFAULT_AFFINITIES,
          ...(persisted as any)?.characterAffinities,
        },
      }),
    },
  ),
);
