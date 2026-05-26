import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useEffect, useState, useRef } from "react";
import { useAppStore } from "./store/useAppStore";
import { buildAtmosphere, getTimeOfDay, getSeason } from "./store/atmosphere";
import { useWeather } from "./store/useWeather";
import { Sidebar } from "./components/Sidebar";
import { Particles } from "./components/Particles";
import { SoundToggle } from "./components/AmbientSound";
import { AffinityToast, UnlockToast } from "./components/VNLayout";
import { CharacterBook } from "./components/CharacterBook";
import { IntroScreen } from "./pages/IntroScreen";
import {
  CategoryScreen,
  DrinkScreen,
  TemperatureScreen,
  SweetnessScreen,
  IceScreen,
  ToppingsScreen,
  OrderConfirmScreen,
} from "./pages/OrderingScreens";
import {
  ChefCookingScreen,
  ManagerChatScreen,
  DiaryWritingScreen,
  DrinkServedScreen,
} from "./pages/OtherScreens";
import { YabawiGame } from "./pages/YabawiGame";
import {
  ExploreScene,
  OutdoorTableScene,
  InteriorScene,
  WindowSeatScene,
  BarSeatScene,
} from "./pages/ExploreScenes";
import type { AtmosphereConfig } from "./types";
import type { CharacterId } from "./store/characters";

/* ─── Video background ─── */
function VideoBackground({ cfg }: { cfg: AtmosphereConfig }) {
  const isDark = ["dawn", "evening", "night", "latenight"].includes(
    cfg.timeOfDay,
  );
  const overlayMap: Record<string, string> = {
    dawn: "rgba(60,15,60,0.28)",
    morning: "rgba(255,245,210,0.06)",
    afternoon: "rgba(0,0,0,0)",
    evening: "rgba(70,15,5,0.32)",
    night: "rgba(5,4,20,0.48)",
    latenight: "rgba(3,2,12,0.60)",
  };
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: isDark ? "brightness(0.62)" : "brightness(0.88)",
          transition: "filter 2.5s",
        }}
      >
        <source src="/bg.mp4" type="video/mp4" />
      </video>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: overlayMap[cfg.timeOfDay] ?? "transparent",
          transition: "background 2.5s",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.18) 100%)",
        }}
      />
    </div>
  );
}

/* ─── Cafe image background ─── */
function CafeImageBackground({ cfg }: { cfg: AtmosphereConfig }) {
  const isDark = ["dawn", "evening", "night", "latenight"].includes(
    cfg.timeOfDay,
  );
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <img
        src="/cafe-bg.png"
        alt=""
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center top",
          filter: isDark ? "brightness(0.55) saturate(0.8)" : "brightness(1.0)",
          transition: "filter 2s",
        }}
      />
      {isDark && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(10,5,30,0.35)",
          }}
        />
      )}
    </div>
  );
}

/* ─── Ice wrapper ─── */
function IceScreenWrapper() {
  const { currentOrder, setIceAmount, setPhase } = useAppStore();
  useEffect(() => {
    if (currentOrder.temperature === "hot") {
      setIceAmount("none");
      setPhase("ordering_toppings");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (currentOrder.temperature === "hot") return null;
  return <IceScreen />;
}

/* ─── Step HUD ─── */
const ORDER_PHASES = [
  "ordering_category",
  "ordering_drink",
  "ordering_temperature",
  "ordering_sweetness",
  "ordering_ice",
  "ordering_toppings",
  "order_confirm",
  "chef_cooking",
];
const EXPLORE_PHASES = [
  "explore",
  "outdoor_table",
  "interior",
  "window_seat",
  "bar_seat",
];

function StepHUD({ phase }: { phase: string }) {
  if (["diary_writing", "yabawi", ...EXPLORE_PHASES].includes(phase))
    return null;
  const groups = [
    { label: "☕ 주문", phases: ORDER_PHASES },
    { label: "💬 대화", phases: ["manager_chat"] },
    { label: "📖 기록", phases: ["diary_writing"] },
    { label: "🎁 완성", phases: ["drink_served"] },
  ];
  const active = groups.findIndex((g) => g.phases.includes(phase));
  return (
    <div
      style={{
        position: "fixed",
        top: 14,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 20,
        display: "flex",
        gap: 4,
        alignItems: "center",
        background: "rgba(255,252,244,0.88)",
        backdropFilter: "blur(12px)",
        borderRadius: 24,
        padding: "6px 16px",
        border: "1px solid rgba(200,180,120,0.45)",
        boxShadow: "0 2px 12px rgba(0,0,0,0.12)",
      }}
    >
      {groups.map((g, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {i > 0 && (
            <span style={{ color: "rgba(140,110,60,0.4)", fontSize: 10 }}>
              ›
            </span>
          )}
          <span
            style={{
              fontSize: 11,
              fontFamily: "var(--font-body)",
              color:
                i === active
                  ? "#3A5A30"
                  : i < active
                    ? "#8A6A30"
                    : "rgba(100,80,40,0.4)",
              fontWeight: i === active ? 700 : 400,
            }}
          >
            {g.label}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ─── Top-right HUD ─── */
function TopHUD({
  isDark,
  onToggle,
  weather,
  ambientEmoji,
}: {
  isDark: boolean;
  onToggle: () => void;
  weather: any;
  ambientEmoji: string;
}) {
  const { setSidebarOpen } = useAppStore();
  const pill = {
    display: "flex",
    alignItems: "center",
    gap: 5,
    padding: "7px 13px",
    background: "rgba(255,252,244,0.88)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(200,180,120,0.4)",
    borderRadius: 22,
    color: "#3A2A10",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  } as React.CSSProperties;
  return (
    <motion.div
      initial={{ opacity: 0, x: 8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      style={{
        position: "fixed",
        top: 12,
        right: 14,
        zIndex: 25,
        display: "flex",
        gap: 7,
      }}
    >
      <button onClick={() => setSidebarOpen(true)} style={pill}>
        📖 일기장
      </button>
      <button onClick={onToggle} style={pill}>
        {isDark ? "☀️ 낮" : "🌙 밤"}
      </button>
      {weather && (
        <div
          style={{
            ...pill,
            cursor: "default",
            pointerEvents: "none",
            background: "rgba(255,252,244,0.82)",
            border: "1px solid rgba(200,180,120,0.3)",
            color: "#5A4A2A",
          }}
        >
          {ambientEmoji} {weather.city} {weather.temp}°C
        </div>
      )}
    </motion.div>
  );
}

/* ─── Main App ─── */
export default function App() {
  const {
    phase,
    setRealWeather,
    timeOverride,
    setTimeOverride,
    setSidebarOpen,
    characterAffinities,
    currentCharacterId,
    rollNewCharacter,
    characterBookOpen,
    setCharacterBookOpen,
    lastUnlockedCharacter,
    dismissUnlockNotice,
    startNewSession,
  } = useAppStore();
  const { weather, weatherCondition } = useWeather();

  useEffect(() => {
    setRealWeather(weather);
  }, [weather, setRealWeather]);

  // Roll a new character whenever player enters ordering phase from intro
  useEffect(() => {
    if (phase === "ordering_category") rollNewCharacter();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase === "ordering_category"]);

  const now = new Date();
  const resolvedTimeOfDay = useMemo(() => {
    if (timeOverride === "day") return "afternoon" as const;
    if (timeOverride === "night") return "night" as const;
    return getTimeOfDay(now.getHours());
  }, [timeOverride, now.getHours()]);

  const atmosphere = useMemo(
    () =>
      buildAtmosphere(
        resolvedTimeOfDay,
        getSeason(now.getMonth() + 1),
        weatherCondition,
      ),
    [resolvedTimeOfDay, now.getMonth(), weatherCondition],
  );

  // CSS vars
  useEffect(() => {
    const isDark = ["dawn", "evening", "night", "latenight"].includes(
      atmosphere.timeOfDay,
    );
    const vars: Record<string, string> = {
      "--font-display": "'Gaegu', cursive",
      "--font-hand": "'Caveat', cursive",
      "--font-body": "'Noto Sans KR', sans-serif",
      "--accent": "#3A5A30",
      "--card-bg": "rgba(255,252,244,0.95)",
      "--card-border": "rgba(200,180,120,0.4)",
      "--text-primary": "#2A1A0A",
      "--text-secondary": "#5A4A2A",
      "--text-muted": "#9A8060",
      "--chalk-bg": "#2E3D2A",
      "--chalk-text": "#F5F0DC",
      "--sidebar-bg": isDark ? "rgba(20,28,16,0.98)" : "rgba(255,252,244,0.98)",
      "--border-soft": "rgba(200,180,120,0.35)",
      "--border-mid": "rgba(180,155,90,0.5)",
      "--diary-bg": "rgba(255,253,248,0.97)",
      "--diary-ruled": "rgba(180,150,80,0.18)",
      "--wood-light": "#C4956A",
      "--wood-dark": "#7A5030",
      "--bubble-user": "#3A5A30",
      "--accent-soft": "rgba(58,90,48,0.1)",
    };
    Object.entries(vars).forEach(([k, v]) =>
      document.documentElement.style.setProperty(k, v),
    );
    if (isDark) document.body.classList.add("night-mode");
    else document.body.classList.remove("night-mode");
  }, [atmosphere.timeOfDay]);

  const handleToggleTime = () => {
    const isDark = ["dawn", "evening", "night", "latenight"].includes(
      atmosphere.timeOfDay,
    );
    if (timeOverride === "night") setTimeOverride("day");
    else if (timeOverride === "day") setTimeOverride(null);
    else setTimeOverride(isDark ? "day" : "night");
  };

  const isIntro = phase === "intro";
  const isExplore = EXPLORE_PHASES.includes(phase);
  const isVN = !isIntro && !isExplore;
  const isDark = ["dawn", "evening", "night", "latenight"].includes(
    atmosphere.timeOfDay,
  );

  // Affinity toast (only for newly gained, below 10)
  const [affinityToast, setAffinityToast] = useState<{
    id: CharacterId;
    val: number;
  } | null>(null);
  const prevAffinities = useRef<Partial<Record<CharacterId, number>>>({});

  useEffect(() => {
    const curr = characterAffinities;
    const prev = prevAffinities.current;
    for (const [id, val] of Object.entries(curr) as [CharacterId, number][]) {
      if ((prev[id] ?? 10) < val && val < 10) {
        setAffinityToast({ id, val });
        setTimeout(() => setAffinityToast(null), 2800);
        break;
      }
    }
    prevAffinities.current = { ...curr };
  }, [characterAffinities]);

  return (
    <div
      style={{
        minHeight: "100vh",
        position: "relative",
        background: "#D0E8F0",
      }}
    >
      {/* Background */}
      <AnimatePresence mode="wait">
        {isIntro && (
          <motion.div
            key="video-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <VideoBackground cfg={atmosphere} />
          </motion.div>
        )}
        {(isVN || isExplore) && (
          <motion.div
            key="cafe-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <CafeImageBackground cfg={atmosphere} />
          </motion.div>
        )}
      </AnimatePresence>

      <Particles config={atmosphere} />
      <Sidebar />
      <SoundToggle config={atmosphere} />

      {/* INTRO */}
      <AnimatePresence>
        {isIntro && (
          <IntroScreen
            realWeather={weather}
            isDark={isDark}
            ambientEmoji={atmosphere.ambientEmoji}
            ambientLabel={atmosphere.ambientLabel}
            onToggleTime={handleToggleTime}
            timeOverride={timeOverride}
          />
        )}
      </AnimatePresence>

      {/* EXPLORE */}
      <AnimatePresence mode="wait">
        {phase === "explore" && <ExploreScene isDark={isDark} />}
        {phase === "outdoor_table" && <OutdoorTableScene isDark={isDark} />}
        {phase === "interior" && <InteriorScene isDark={isDark} />}
        {phase === "window_seat" && <WindowSeatScene isDark={isDark} />}
        {phase === "bar_seat" && <BarSeatScene isDark={isDark} />}
      </AnimatePresence>
      {isExplore && (
        <button
          onClick={() => useAppStore.getState().startNewSession()}
          style={{
            position: "fixed",
            top: 14,
            left: 14,
            zIndex: 30,
            padding: "10px 14px",
            background: "rgba(255,252,244,0.92)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(200,180,120,0.45)",
            borderRadius: 20,
            color: "#3A2A10",
            fontSize: 12,
            fontFamily: "var(--font-body)",
            fontWeight: 700,
            cursor: "pointer",
            boxShadow: "0 4px 18px rgba(0,0,0,0.16)",
          }}
        >
          ← 처음 화면으로 돌아가기
        </button>
      )}

      {/* VN */}
      <AnimatePresence mode="wait">
        {isVN && (
          <motion.div
            key={phase}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <StepHUD phase={phase} />
            {phase !== "drink_served" && (
              <motion.button
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                onClick={() => useAppStore.getState().startNewSession()}
                style={{
                  position: "fixed",
                  top: 12,
                  left: 14,
                  zIndex: 25,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 14px",
                  background: "rgba(255,252,244,0.88)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(200,180,120,0.4)",
                  borderRadius: 22,
                  color: "#3A2A10",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                }}
              >
                ← 처음으로
              </motion.button>
            )}
            <TopHUD
              isDark={isDark}
              onToggle={handleToggleTime}
              weather={weather}
              ambientEmoji={atmosphere.ambientEmoji}
            />

            {phase === "ordering_category" && <CategoryScreen />}
            {phase === "ordering_drink" && <DrinkScreen />}
            {phase === "ordering_temperature" && <TemperatureScreen />}
            {phase === "ordering_sweetness" && <SweetnessScreen />}
            {phase === "ordering_ice" && <IceScreenWrapper />}
            {phase === "ordering_toppings" && <ToppingsScreen />}
            {phase === "order_confirm" && <OrderConfirmScreen />}
            {phase === "chef_cooking" && <ChefCookingScreen />}
            {phase === "manager_chat" && <ManagerChatScreen />}
            {phase === "diary_writing" && <DiaryWritingScreen />}
            {phase === "drink_served" && <DrinkServedScreen />}
            {phase === "yabawi" && <YabawiGame />}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Affinity toast */}
      <AnimatePresence>
        {affinityToast && (
          <AffinityToast
            key={`${affinityToast.id}-${affinityToast.val}`}
            charId={affinityToast.id}
            newValue={affinityToast.val}
          />
        )}
      </AnimatePresence>

      {/* Unlock toast */}
      <AnimatePresence>
        {lastUnlockedCharacter && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 92,
                background: "rgba(0,0,0,0.5)",
                backdropFilter: "blur(6px)",
              }}
            />
            <UnlockToast
              charId={lastUnlockedCharacter}
              onView={() => {
                dismissUnlockNotice();
                setCharacterBookOpen(true);
              }}
            />
          </>
        )}
      </AnimatePresence>

      {/* Character Book modal */}
      <AnimatePresence>
        {characterBookOpen && (
          <CharacterBook onClose={() => setCharacterBookOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
