import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "../store/useAppStore";
import type { AppPhase } from "../types";

/* ══════════════════════════════════
   HOTSPOT BUTTON — clickable area on scene
══════════════════════════════════ */
function HotspotBtn({
  label,
  hint,
  icon,
  x,
  y,
  w,
  h,
  onClick,
  glow = false,
}: {
  label: string;
  hint: string;
  icon: string;
  x: number;
  y: number;
  w: number;
  h: number;
  onClick: () => void;
  glow?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      animate={
        glow
          ? {
              boxShadow: [
                "0 0 0 0 rgba(255,240,180,0)",
                "0 0 0 8px rgba(255,240,180,0.35)",
                "0 0 0 0 rgba(255,240,180,0)",
              ],
            }
          : {}
      }
      transition={{ repeat: Infinity, duration: 2.2 }}
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: `${w}%`,
        height: `${h}%`,
        background: hovered ? "rgba(255,252,230,0.18)" : "transparent",
        border: hovered
          ? "2px solid rgba(255,240,160,0.7)"
          : "2px solid transparent",
        borderRadius: 12,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 4,
        transition: "background 0.2s, border 0.2s",
        zIndex: 3,
      }}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4 }}
            style={{
              position: "absolute",
              bottom: "calc(100% + 8px)",
              left: "50%",
              transform: "translateX(-50%)",
              background: "rgba(255,252,244,0.97)",
              border: "1px solid rgba(200,180,120,0.5)",
              borderRadius: 10,
              padding: "7px 14px",
              fontSize: 12,
              color: "#2A1A0A",
              fontWeight: 600,
              whiteSpace: "nowrap",
              fontFamily: "var(--font-body)",
              boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
            }}
          >
            <span style={{ marginRight: 6 }}>{icon}</span>
            {hint}
          </motion.div>
        )}
      </AnimatePresence>
      {hovered && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "rgba(255,240,160,0.85)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
          }}
        >
          {icon}
        </motion.div>
      )}
    </motion.button>
  );
}

/* ══════════════════════════════════
   SCENE WRAPPER — full-bg image + hotspots
══════════════════════════════════ */
function SceneWrapper({
  bg,
  children,
  onBack,
  backLabel = "← 돌아가기",
  isDark = false,
}: {
  bg: string;
  children: any;
  onBack?: () => void;
  backLabel?: string;
  isDark?: boolean;
}) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 10 }}>
      {/* Background image */}
      <img
        src={bg}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center top",
          filter: isDark ? "brightness(0.55)" : "brightness(1.0)",
          transition: "filter 2s",
        }}
      />

      {/* Hotspot layer */}
      <div style={{ position: "absolute", inset: 0, zIndex: 2 }}>
        {children}
      </div>

      {/* Back button */}
      {onBack && (
        <button
          onClick={onBack}
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            zIndex: 20,
            padding: "8px 16px",
            background: "rgba(255,252,244,0.88)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(200,180,120,0.45)",
            borderRadius: 22,
            color: "#2A1A0A",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 2px 10px rgba(0,0,0,0.12)",
          }}
        >
          {backLabel}
        </button>
      )}
    </div>
  );
}

/* ══════════════════════════════════
   1. EXPLORE — Cafe exterior, main hub
══════════════════════════════════ */
export function ExploreScene({ isDark }: { isDark: boolean }) {
  const { setPhase, completedOrder } = useAppStore();

  return (
    <motion.div
      key="explore"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <SceneWrapper bg="/cafe-bg.png" isDark={isDark}>
        {/* Outdoor table — sit and drink */}
        <HotspotBtn
          label="야외 테이블"
          hint="테이블에 앉아 음료 마시기"
          icon="☕"
          x={38}
          y={55}
          w={22}
          h={28}
          onClick={() => setPhase("outdoor_table")}
          glow={!!completedOrder}
        />
        {/* Cafe door — enter interior */}
        <HotspotBtn
          label="카페 문"
          hint="카페 내부로 들어가기"
          icon="🚪"
          x={4}
          y={25}
          w={18}
          h={52}
          onClick={() => setPhase("interior")}
        />
        {/* Menu board */}
        <HotspotBtn
          label="메뉴판"
          hint="오늘의 메뉴 보기"
          icon="📋"
          x={57}
          y={18}
          w={20}
          h={38}
          onClick={() => setPhase("ordering_category")}
        />
        {/* 야바위 게임 */}
        <HotspotBtn
          label="야바위"
          hint="야바위 미니게임을 해볼래요?"
          icon="🎲"
          x={72}
          y={58}
          w={16}
          h={18}
          onClick={() => setPhase("yabawi")}
          glow={true}
        />

        {/* Floating guide when drink is ready */}
        {completedOrder && (
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            style={{
              position: "absolute",
              top: "42%",
              left: "45%",
              transform: "translate(-50%,-50%)",
              background: "rgba(255,252,244,0.95)",
              border: "1.5px solid rgba(200,180,120,0.5)",
              borderRadius: 16,
              padding: "10px 18px",
              fontSize: 13,
              color: "#3A5A30",
              fontWeight: 700,
              boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
              pointerEvents: "none",
              whiteSpace: "nowrap",
            }}
          >
            {completedOrder.drink?.emoji} 음료가 준비됐어요! 테이블을 클릭하세요
          </motion.div>
        )}

        {/* Scene label */}
        <div
          style={{
            position: "absolute",
            bottom: 20,
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 11,
            color: "rgba(255,252,244,0.7)",
            fontFamily: "var(--font-body)",
            background: "rgba(0,0,0,0.25)",
            backdropFilter: "blur(8px)",
            borderRadius: 20,
            padding: "5px 14px",
            letterSpacing: "0.06em",
            pointerEvents: "none",
          }}
        >
          클릭해서 탐색하세요
        </div>
      </SceneWrapper>
    </motion.div>
  );
}

/* ══════════════════════════════════
   2. OUTDOOR TABLE — 1인칭, drinking view
══════════════════════════════════ */
export function OutdoorTableScene({ isDark }: { isDark: boolean }) {
  const { setPhase, completedOrder } = useAppStore();
  const [sipped, setSipped] = useState(false);
  const [showThought, setShowThought] = useState(false);

  const thoughts = [
    "따뜻한 햇살과 함께 마시는 커피... 최고다 ☀️",
    "파도 소리를 들으며 한 모금... 🌊",
    "바다 바람이 기분 좋게 불어오네요 🍃",
    "이런 날엔 시간이 멈췄으면 좋겠어요 💭",
  ];
  const [thoughtIdx] = useState(() =>
    Math.floor(Math.random() * thoughts.length),
  );

  const handleSip = () => {
    setSipped(true);
    setShowThought(true);
    setTimeout(() => setShowThought(false), 3500);
  };

  return (
    <motion.div
      key="outdoor"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* 1인칭: POV table scene — SVG illustration overlay on cafe bg */}
      <div style={{ position: "fixed", inset: 0, zIndex: 10 }}>
        <img
          src="/cafe-bg.png"
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
            filter: isDark ? "brightness(0.5)" : "brightness(0.85)",
          }}
        />

        {/* POV table foreground */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            alignItems: "center",
          }}
        >
          {/* Table surface (bottom 40%) */}
          <div
            style={{
              width: "100%",
              height: "42%",
              background:
                "linear-gradient(180deg, transparent 0%, rgba(180,140,80,0.15) 10%, rgba(210,175,110,0.55) 30%, rgba(190,155,95,0.85) 100%)",
              position: "relative",
            }}
          >
            {/* Table texture */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(120,80,30,0.06) 0px, transparent 2px, transparent 38px)",
              }}
            />

            {/* Checkered tablecloth pattern */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: 8,
                background:
                  "linear-gradient(90deg, rgba(200,160,80,0.6) 0%, rgba(240,200,100,0.6) 50%, rgba(200,160,80,0.6) 100%)",
              }}
            />

            {/* Drink on table */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              onClick={handleSip}
              style={{
                position: "absolute",
                top: -80,
                left: "50%",
                transform: "translateX(-50%)",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
              }}
            >
              <div
                style={{
                  fontSize: 88,
                  filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.3))",
                }}
              >
                {completedOrder?.drink?.emoji || "☕"}
              </div>
              {!sipped && (
                <motion.div
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  style={{
                    fontSize: 11,
                    color: "rgba(255,252,244,0.8)",
                    background: "rgba(0,0,0,0.3)",
                    borderRadius: 12,
                    padding: "3px 10px",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  탭하여 한 모금
                </motion.div>
              )}
            </motion.div>

            {/* Small side items on table */}
            <div
              style={{
                position: "absolute",
                top: 20,
                left: "32%",
                fontSize: 28,
                opacity: 0.7,
              }}
            >
              🌸
            </div>
            <div
              style={{
                position: "absolute",
                top: 30,
                right: "30%",
                fontSize: 22,
                opacity: 0.6,
              }}
            >
              📖
            </div>
          </div>
        </div>

        {/* Thought bubble */}
        <AnimatePresence>
          {showThought && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              style={{
                position: "absolute",
                top: "28%",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 20,
                background: "rgba(255,252,244,0.97)",
                border: "1.5px solid rgba(200,180,120,0.5)",
                borderRadius: 20,
                padding: "14px 22px",
                fontSize: 14,
                color: "#2A1A0A",
                fontStyle: "italic",
                boxShadow: "0 6px 24px rgba(0,0,0,0.15)",
                maxWidth: 280,
                textAlign: "center",
                lineHeight: 1.7,
              }}
            >
              💭 {thoughts[thoughtIdx]}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Back */}
        <button
          onClick={() => setPhase("explore")}
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            zIndex: 20,
            padding: "8px 16px",
            background: "rgba(255,252,244,0.88)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(200,180,120,0.45)",
            borderRadius: 22,
            color: "#2A1A0A",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 2px 10px rgba(0,0,0,0.12)",
          }}
        >
          ← 돌아가기
        </button>

        {/* Drink info card */}
        {completedOrder && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              position: "absolute",
              top: 16,
              right: 16,
              zIndex: 20,
              background: "rgba(255,252,244,0.92)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(200,180,120,0.4)",
              borderRadius: 14,
              padding: "10px 16px",
              fontSize: 13,
              color: "#2A1A0A",
            }}
          >
            <div style={{ fontWeight: 700 }}>
              {completedOrder.drink?.emoji} {completedOrder.drink?.name}
            </div>
            <div style={{ fontSize: 11, color: "#8A7050", marginTop: 2 }}>
              {completedOrder.temperature === "hot"
                ? "♨️ 따뜻하게"
                : "❄️ 차갑게"}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════
   3. INTERIOR — Cafe interior with hotspots
══════════════════════════════════ */

// SVG interior scene (rich illustration)
function InteriorBg({ isDark }: { isDark: boolean }) {
  const lamp = isDark ? "#FF9A4C" : "#F5C870";
  const floorColor = isDark ? "#1A1008" : "#C8A870";
  const wallColor = isDark ? "#1C1208" : "#F0E0C0";

  return (
    <svg
      viewBox="0 0 1200 700"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
      }}
    >
      <defs>
        <linearGradient id="intWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDark ? "#140C06" : "#F8EDD4"} />
          <stop offset="100%" stopColor={isDark ? "#1C1208" : "#EDD9A8"} />
        </linearGradient>
        <linearGradient id="intFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDark ? "#2A1C0C" : "#C8A870"} />
          <stop offset="100%" stopColor={isDark ? "#180C06" : "#A88848"} />
        </linearGradient>
        <radialGradient id="intLamp1" cx="30%" cy="5%" r="50%">
          <stop
            offset="0%"
            stopColor={lamp}
            stopOpacity={isDark ? "0.35" : "0.12"}
          />
          <stop offset="100%" stopColor={lamp} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="intLamp2" cx="70%" cy="5%" r="50%">
          <stop
            offset="0%"
            stopColor={lamp}
            stopOpacity={isDark ? "0.28" : "0.08"}
          />
          <stop offset="100%" stopColor={lamp} stopOpacity="0" />
        </radialGradient>
        <pattern
          id="intFloorTile"
          width="70"
          height="70"
          patternUnits="userSpaceOnUse"
        >
          <rect width="70" height="70" fill={isDark ? "#201408" : "#C0A068"} />
          <rect
            x="1"
            y="1"
            width="33"
            height="33"
            fill={isDark ? "#281C0C" : "#CCAE72"}
            rx="1"
          />
          <rect
            x="37"
            y="37"
            width="33"
            height="33"
            fill={isDark ? "#281C0C" : "#CCAE72"}
            rx="1"
          />
        </pattern>
        <filter id="intGlow">
          <feGaussianBlur stdDeviation="10" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Sky/wall */}
      <rect width="1200" height="700" fill="url(#intWall)" />
      {/* Ceiling */}
      <rect width="1200" height="100" fill={isDark ? "#0E0804" : "#BCA060"} />
      {/* Ceiling beams */}
      {[150, 380, 620, 860, 1050].map((x, i) => (
        <rect
          key={i}
          x={x}
          width="28"
          height="100"
          fill={isDark ? "#080604" : "#8B6030"}
          opacity="0.7"
        />
      ))}

      {/* Lamp cones */}
      <rect width="600" height="700" fill="url(#intLamp1)" />
      <rect x="600" width="600" height="700" fill="url(#intLamp2)" />

      {/* Floor */}
      <rect y="480" width="1200" height="220" fill="url(#intFloorTile)" />
      <rect
        y="478"
        width="1200"
        height="6"
        fill={isDark ? "#3A2010" : "#8B6040"}
      />

      {/* Hanging lamps */}
      {[
        [300, isDark ? 0.95 : 0.65],
        [600, isDark ? 0.9 : 0.55],
        [900, isDark ? 0.88 : 0.5],
      ].map(([x, op], i) => (
        <g key={i} filter={isDark ? "url(#intGlow)" : undefined}>
          <line
            x1={x}
            y1="0"
            x2={x}
            y2="60"
            stroke={isDark ? "#3A2010" : "#6B4C2A"}
            strokeWidth="3"
          />
          <path
            d={`M${(x as number) - 44} 60 L${(x as number) - 34} 95 L${(x as number) + 34} 95 L${(x as number) + 44} 60 Z`}
            fill={isDark ? lamp : "#E08040"}
            opacity={op as number}
          />
          <ellipse
            cx={x}
            cy="60"
            rx="44"
            ry="12"
            fill={isDark ? "#4A3018" : "#C06820"}
          />
          {isDark && (
            <ellipse
              cx={x}
              cy="95"
              rx="140"
              ry="90"
              fill={lamp}
              opacity="0.055"
            />
          )}
        </g>
      ))}

      {/* Left window */}
      <rect
        x="30"
        y="110"
        width="230"
        height="200"
        fill={isDark ? "#3A2510" : "#7A5030"}
        rx="6"
      />
      <rect
        x="36"
        y="116"
        width="218"
        height="188"
        fill={isDark ? "rgba(80,130,200,0.5)" : "rgba(180,220,255,0.55)"}
        rx="4"
      />
      <line
        x1="145"
        y1="116"
        x2="145"
        y2="304"
        stroke={isDark ? "#4A2F10" : "#7A5030"}
        strokeWidth="7"
      />
      <line
        x1="36"
        y1="210"
        x2="254"
        y2="210"
        stroke={isDark ? "#4A2F10" : "#7A5030"}
        strokeWidth="7"
      />
      {/* Curtains */}
      <path
        d="M36 116 C52 132 48 165 36 210"
        fill={isDark ? "#4A1E30" : "#D4A0B0"}
        opacity="0.75"
      />
      <path
        d="M254 116 C238 132 242 165 254 210"
        fill={isDark ? "#4A1E30" : "#D4A0B0"}
        opacity="0.75"
      />
      <rect
        x="24"
        y="113"
        width="236"
        height="7"
        rx="3"
        fill={isDark ? "#7A5030" : "#A07040"}
      />
      {/* Window sill & flower box */}
      <rect
        x="24"
        y="304"
        width="236"
        height="12"
        rx="4"
        fill={isDark ? "#5A3A1E" : "#8B6040"}
      />
      <rect
        x="26"
        y="312"
        width="232"
        height="18"
        rx="5"
        fill={isDark ? "#7A4828" : "#A07848"}
      />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <rect
            x={36 + i * 36}
            y="304"
            width="4"
            height="11"
            fill="#4A8030"
            rx="1"
          />
          <circle
            cx={38 + i * 36}
            cy="300"
            r="9"
            fill={i % 2 === 0 ? "#F070A0" : "#F0C030"}
          />
        </g>
      ))}

      {/* Bookshelf right */}
      <rect
        x="1100"
        y="110"
        width="98"
        height="300"
        fill={isDark ? "#2A1808" : "#8B6040"}
        rx="4"
      />
      {[
        ["#C94040", 10, 115, 16, 62],
        ["#4060C9", 28, 118, 13, 58],
        ["#40A050", 43, 112, 18, 64],
        ["#C0A030", 63, 116, 15, 60],
        ["#9040B0", 80, 113, 16, 63],
        ["#E07030", 10, 185, 18, 62],
        ["#30A0A0", 30, 182, 14, 65],
        ["#C04080", 46, 187, 16, 58],
        ["#8080C0", 64, 185, 18, 60],
        ["#50B040", 10, 252, 16, 62],
        ["#D04030", 28, 249, 18, 65],
        ["#4080D0", 48, 254, 14, 58],
        ["#C08020", 64, 251, 18, 62],
      ].map(([c, x, y, w, h], i) => (
        <rect
          key={i}
          x={(x as number) + 1100}
          y={y as number}
          width={w as number}
          height={h as number}
          fill={c as string}
          rx="1"
          opacity={isDark ? 0.75 : 0.9}
        />
      ))}
      {[185, 250, 315].map((y, i) => (
        <rect
          key={i}
          x="1100"
          y={y}
          width="98"
          height="5"
          fill={isDark ? "#3A2010" : "#6B4030"}
        />
      ))}

      {/* Counter / bar area */}
      <rect
        x="430"
        y="110"
        width="640"
        height="42"
        fill={isDark ? "#2A1808" : "#5A3A1E"}
      />
      {/* Menu chalkboards */}
      <rect
        x="450"
        y="115"
        width="280"
        height="80"
        fill={isDark ? "#1A2810" : "#2E3D2A"}
        rx="6"
      />
      <rect
        x="456"
        y="121"
        width="268"
        height="68"
        fill={isDark ? "#202E18" : "#38502E"}
        rx="4"
      />
      <text
        x="590"
        y="140"
        textAnchor="middle"
        fontFamily="Caveat,cursive"
        fontSize="16"
        fill="#F5F0DC"
        fontWeight="700"
      >
        MENU
      </text>
      {[
        "ESPRESSO  4,500",
        "LATTE       5,000",
        "ICED ADE  5,500",
        "FRAPPE    6,000",
      ].map((item, i) => (
        <text
          key={i}
          x="460"
          y={156 + i * 13}
          fontFamily="Caveat,cursive"
          fontSize="12"
          fill={isDark ? "#D0B888" : "#C8A860"}
        >
          {item}
        </text>
      ))}
      <rect
        x="746"
        y="115"
        width="300"
        height="80"
        fill={isDark ? "#1A2810" : "#2E3D2A"}
        rx="6"
      />
      <rect
        x="752"
        y="121"
        width="288"
        height="68"
        fill={isDark ? "#202E18" : "#38502E"}
        rx="4"
      />
      <text
        x="896"
        y="140"
        textAnchor="middle"
        fontFamily="Caveat,cursive"
        fontSize="16"
        fill="#F5F0DC"
        fontWeight="700"
      >
        TODAY'S SPECIAL
      </text>
      <text
        x="760"
        y="158"
        fontFamily="Caveat,cursive"
        fontSize="13"
        fill="#F5F0DC"
      >
        🌟 레몬에이드 3,500
      </text>
      <text
        x="760"
        y="173"
        fontFamily="Caveat,cursive"
        fontSize="13"
        fill="#F5F0DC"
      >
        🍓 딸기라떼 5,500
      </text>

      {/* Counter surface */}
      <rect
        x="430"
        y="350"
        width="640"
        height="36"
        fill={isDark ? "#5A3820" : "#A07848"}
      />
      <rect
        x="430"
        y="350"
        width="640"
        height="6"
        fill={isDark ? "#6A4820" : "#C09060"}
        opacity="0.6"
      />
      <rect
        x="430"
        y="383"
        width="640"
        height="10"
        fill={isDark ? "#3A2010" : "#7A5030"}
      />
      {/* Bar stools */}
      {[500, 620, 740, 860].map((x, i) => (
        <g key={i}>
          <ellipse
            cx={x}
            cy="440"
            rx="30"
            ry="12"
            fill={isDark ? "#3A2818" : "#9A7040"}
          />
          <rect
            x={x - 2}
            y="440"
            width="4"
            height="70"
            fill={isDark ? "#2A1808" : "#7A5030"}
            rx="2"
          />
          <ellipse
            cx={x}
            cy="510"
            rx="18"
            ry="5"
            fill={isDark ? "#1A1006" : "#5A3A1E"}
            opacity="0.5"
          />
        </g>
      ))}
      <rect
        x="470"
        y="490"
        width="440"
        height="7"
        fill={isDark ? "#2A1808" : "#7A5030"}
        rx="3"
      />

      {/* Coffee machine */}
      <rect
        x="560"
        y="270"
        width="100"
        height="62"
        fill={isDark ? "#304840" : "#3A5A50"}
        rx="5"
      />
      <rect
        x="568"
        y="278"
        width="84"
        height="34"
        fill={isDark ? "#203830" : "#2A4A40"}
        rx="4"
      />
      <circle
        cx="590"
        cy="295"
        r="10"
        fill={isDark ? "#4080C0" : "#3060A0"}
        opacity="0.9"
      />
      <circle
        cx="618"
        cy="295"
        r="10"
        fill={isDark ? "#C04040" : "#A02020"}
        opacity="0.9"
      />
      <rect
        x="560"
        y="318"
        width="100"
        height="8"
        fill={isDark ? "#3A2010" : "#7A5030"}
        rx="2"
      />
      <rect
        x="572"
        y="325"
        width="8"
        height="22"
        fill={isDark ? "#5A3818" : "#8B6040"}
        rx="2"
      />
      <rect
        x="590"
        y="325"
        width="8"
        height="22"
        fill={isDark ? "#5A3818" : "#8B6040"}
        rx="2"
      />

      {/* Pastry case */}
      <rect
        x="680"
        y="272"
        width="150"
        height="68"
        fill={isDark ? "rgba(200,190,160,0.2)" : "rgba(240,235,210,0.6)"}
        stroke={isDark ? "#6A5A30" : "#B0A068"}
        strokeWidth="2"
        rx="5"
      />
      {["🥐", "🧁", "🍰", "🍩", "🥨"].map((e, i) => (
        <text key={i} x={692 + i * 28} y={316} fontSize="22">
          {e}
        </text>
      ))}

      {/* Window seats left */}
      <rect
        x="30"
        y="340"
        width="380"
        height="78"
        fill={isDark ? "#3A2828" : "#B08898"}
        rx="7"
      />
      <rect
        x="30"
        y="340"
        width="380"
        height="16"
        fill={isDark ? "#4A3438" : "#C098A8"}
        rx="7"
      />
      <rect
        x="36"
        y="352"
        width="368"
        height="62"
        fill={isDark ? "#4A2838" : "#C0909A"}
        rx="5"
      />
      {[70, 150, 230, 310].map((x) => (
        <circle
          key={x}
          cx={x}
          cy="387"
          r="6"
          fill={isDark ? "#6A3848" : "#E0A8B0"}
        />
      ))}
      {/* Table in front of window seat */}
      <ellipse
        cx="210"
        cy="458"
        rx="120"
        ry="28"
        fill={isDark ? "#4A3018" : "#9A7848"}
      />
      <ellipse
        cx="210"
        cy="454"
        rx="115"
        ry="24"
        fill={isDark ? "#5A3820" : "#B09060"}
        opacity="0.6"
      />

      {/* Corner nook right */}
      <rect
        x="1000"
        y="340"
        width="196"
        height="78"
        fill={isDark ? "#1E2E18" : "#608050"}
        rx="7"
      />
      <rect
        x="1000"
        y="344"
        width="196"
        height="68"
        fill={isDark ? "#283A20" : "#789060"}
        rx="5"
      />
      <rect
        x="1000"
        y="418"
        width="60"
        height="80"
        fill={isDark ? "#1E2E18" : "#608050"}
        rx="6"
      />
      {/* Corner table */}
      <ellipse
        cx="1060"
        cy="480"
        rx="80"
        ry="26"
        fill={isDark ? "#4A3018" : "#9A7848"}
      />
      {/* Candle */}
      <rect
        x="1072"
        y="458"
        width="10"
        height="20"
        rx="1"
        fill={isDark ? "#F0EAD0" : "#FFF8E8"}
      />
      {isDark && (
        <ellipse
          cx="1077"
          cy="455"
          rx="5"
          ry="6"
          fill="#FFD060"
          opacity="0.95"
          filter="url(#intGlow)"
        />
      )}

      {/* Plant */}
      <rect
        x="1152"
        y="360"
        width="12"
        height="18"
        fill={isDark ? "#3A2010" : "#7A5030"}
        rx="1"
      />
      <ellipse
        cx="1158"
        cy="350"
        rx="26"
        ry="24"
        fill="#3A8030"
        opacity={isDark ? 0.7 : 0.9}
      />
      <ellipse cx="1158" cy="342" rx="18" ry="16" fill="#4A9840" />

      {/* Floor rug */}
      <ellipse
        cx="600"
        cy="570"
        rx="260"
        ry="68"
        fill={isDark ? "#3A2040" : "#C090A8"}
        opacity="0.28"
      />
      <ellipse
        cx="600"
        cy="570"
        rx="210"
        ry="54"
        fill={isDark ? "#3A2040" : "#C090A8"}
        opacity="0.12"
      />

      {/* Clock */}
      <circle
        cx="600"
        cy="55"
        r="28"
        fill={isDark ? "#2A2010" : "#E0C880"}
        stroke={isDark ? "#4A3010" : "#8B6030"}
        strokeWidth="3"
      />
      <circle cx="600" cy="55" r="22" fill={isDark ? "#1A1808" : "#F0E0A0"} />
      <circle cx="600" cy="55" r="3" fill={isDark ? "#C0A040" : "#8B6020"} />
      <line
        x1="600"
        y1="55"
        x2="600"
        y2="38"
        stroke={isDark ? "#C0A040" : "#5A3A10"}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1="600"
        y1="55"
        x2="614"
        y2="58"
        stroke={isDark ? "#C0A040" : "#5A3A10"}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {isDark && (
        <rect width="1200" height="700" fill="#060408" opacity="0.12" />
      )}
    </svg>
  );
}

export function InteriorScene({ isDark }: { isDark: boolean }) {
  const { setPhase } = useAppStore();
  const [hintVisible, setHintVisible] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setHintVisible(false), 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      key="interior"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{ position: "fixed", inset: 0, zIndex: 10 }}>
        <InteriorBg isDark={isDark} />

        {/* Hotspots */}
        <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
          {/* Window seat area */}
          <HotspotBtn
            label="창가 자리"
            hint="창가 자리에 앉기"
            icon="🪟"
            x={2}
            y={46}
            w={32}
            h={40}
            onClick={() => setPhase("window_seat")}
          />

          {/* Bar counter */}
          <HotspotBtn
            label="카운터 바"
            hint="바에 앉아 NPC와 대화하기"
            icon="🍺"
            x={36}
            y={45}
            w={55}
            h={42}
            onClick={() => setPhase("bar_seat")}
          />

          {/* Corner nook */}
          <HotspotBtn
            label="구석 자리"
            hint="아늑한 구석 자리에 앉기"
            icon="🕯️"
            x={83}
            y={45}
            w={16}
            h={40}
            onClick={() => setPhase("window_seat")}
          />
        </div>

        {/* Back */}
        <button
          onClick={() => setPhase("explore")}
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            zIndex: 20,
            padding: "8px 16px",
            background: "rgba(255,252,244,0.88)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(200,180,120,0.45)",
            borderRadius: 22,
            color: "#2A1A0A",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 2px 10px rgba(0,0,0,0.12)",
          }}
        >
          ← 카페 밖으로
        </button>

        {/* Hint */}
        <AnimatePresence>
          {hintVisible && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{
                position: "absolute",
                bottom: 24,
                left: "50%",
                transform: "translateX(-50%)",
                fontSize: 11,
                color: "rgba(255,252,244,0.75)",
                background: "rgba(0,0,0,0.28)",
                backdropFilter: "blur(8px)",
                borderRadius: 20,
                padding: "5px 14px",
                fontFamily: "var(--font-body)",
                letterSpacing: "0.05em",
                pointerEvents: "none",
                zIndex: 20,
              }}
            >
              자리를 클릭해서 앉아보세요
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════
   4. WINDOW SEAT — 1인칭 창가
══════════════════════════════════ */
export function WindowSeatScene({ isDark }: { isDark: boolean }) {
  const { setPhase, completedOrder } = useAppStore();

  return (
    <motion.div
      key="window"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div
        style={{ position: "fixed", inset: 0, zIndex: 10, overflow: "hidden" }}
      >
        {/* Window view outside */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: isDark
              ? "linear-gradient(180deg, #0A1020 0%, #101828 60%, #1A2030 100%)"
              : "linear-gradient(180deg, #87CEEB 0%, #B8E4FF 40%, #D0F0FF 65%, #6AB870 65%, #5A9A50 100%)",
            transition: "background 2s",
          }}
        >
          {/* Stars at night */}
          {isDark &&
            [
              [8, 10],
              [15, 5],
              [25, 15],
              [35, 8],
              [45, 12],
              [55, 6],
              [65, 14],
              [75, 9],
              [85, 11],
              [92, 7],
            ].map(([x, y], i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{
                  repeat: Infinity,
                  duration: 2 + i * 0.3,
                  delay: i * 0.2,
                }}
                style={{
                  position: "absolute",
                  left: `${x}%`,
                  top: `${y}%`,
                  width: 2,
                  height: 2,
                  background: "white",
                  borderRadius: "50%",
                }}
              />
            ))}
          {/* Daytime sea */}
          {!isDark && (
            <>
              <div
                style={{
                  position: "absolute",
                  top: "65%",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: "linear-gradient(180deg,#4AABD0 0%,#2A8AB0 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: "62%",
                  left: 0,
                  right: 0,
                  height: 8,
                  background: "rgba(255,255,255,0.4)",
                  borderRadius: "50%",
                }}
              />
              {/* Sailboats */}
              <div
                style={{
                  position: "absolute",
                  top: "55%",
                  left: "30%",
                  fontSize: 20,
                  opacity: 0.6,
                }}
              >
                ⛵
              </div>
              <div
                style={{
                  position: "absolute",
                  top: "58%",
                  left: "60%",
                  fontSize: 14,
                  opacity: 0.4,
                }}
              >
                ⛵
              </div>
              {/* Clouds */}
              <div
                style={{
                  position: "absolute",
                  top: "15%",
                  left: "10%",
                  fontSize: 32,
                  opacity: 0.7,
                }}
              >
                ☁️
              </div>
              <div
                style={{
                  position: "absolute",
                  top: "10%",
                  left: "55%",
                  fontSize: 24,
                  opacity: 0.5,
                }}
              >
                ☁️
              </div>
            </>
          )}
        </div>

        {/* Window frame overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `
            linear-gradient(90deg, rgba(140,90,40,0.9) 0%, transparent 8%, transparent 46%, rgba(140,90,40,0.9) 48%, rgba(140,90,40,0.9) 52%, transparent 54%, transparent 92%, rgba(140,90,40,0.9) 100%),
            linear-gradient(180deg, rgba(140,90,40,0.9) 0%, transparent 5%, transparent 48%, rgba(140,90,40,0.9) 50%, rgba(140,90,40,0.9) 52%, transparent 55%, transparent 95%, rgba(140,90,40,0.9) 100%)
          `,
          }}
        />

        {/* Curtains */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "7%",
            height: "100%",
            background: isDark
              ? "rgba(80,30,50,0.85)"
              : "rgba(210,160,180,0.8)",
            borderRadius: "0 0 20px 0",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "7%",
            height: "100%",
            background: isDark
              ? "rgba(80,30,50,0.85)"
              : "rgba(210,160,180,0.8)",
            borderRadius: "0 0 0 20px",
          }}
        />

        {/* Windowsill foreground */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "35%",
            background: isDark
              ? "rgba(30,20,10,0.92)"
              : "rgba(200,165,100,0.88)",
            backdropFilter: "blur(4px)",
          }}
        >
          {/* Items on sill */}
          <div
            style={{
              position: "absolute",
              top: -30,
              left: "20%",
              fontSize: 36,
              filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.2))",
            }}
          >
            🌱
          </div>
          {/* Drink on sill */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            style={{
              position: "absolute",
              top: -48,
              left: "50%",
              transform: "translateX(-50%)",
              fontSize: 56,
              filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.25))",
            }}
          >
            {completedOrder?.drink?.emoji || "☕"}
          </motion.div>
          <div
            style={{
              position: "absolute",
              top: -22,
              right: "22%",
              fontSize: 30,
              opacity: 0.7,
            }}
          >
            📚
          </div>
        </div>

        {/* Back */}
        <button
          onClick={() => setPhase("interior")}
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            zIndex: 20,
            padding: "8px 16px",
            background: "rgba(255,252,244,0.88)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(200,180,120,0.45)",
            borderRadius: 22,
            color: "#2A1A0A",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 2px 10px rgba(0,0,0,0.12)",
          }}
        >
          ← 내부로
        </button>

        {/* Label */}
        <div
          style={{
            position: "absolute",
            top: 16,
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 12,
            color: isDark ? "rgba(255,255,255,0.6)" : "rgba(40,30,10,0.7)",
            background: isDark ? "rgba(0,0,0,0.35)" : "rgba(255,252,244,0.8)",
            backdropFilter: "blur(8px)",
            borderRadius: 20,
            padding: "5px 14px",
            fontFamily: "var(--font-body)",
            pointerEvents: "none",
            zIndex: 20,
          }}
        >
          🪟 창가 자리 — {isDark ? "밤 바다가 보여요" : "바다가 보여요"}
        </div>
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════
   5. BAR SEAT — 1인칭 바, NPC chat
══════════════════════════════════ */
const BAR_NPC_DEFAULT_LINES = [
  "어서오세요! 오늘 날씨 정말 좋죠? ☀️",
  "이 카페 단골이세요? 자주 오시는 것 같아서요 😊",
  "오늘 특별히 추천드리는 건 딸기 라떼예요! 🍓",
  "요즘 일기 쓰는 습관이 생겼다고 하던데... 정말 좋은 습관이에요!",
  "비 오는 날엔 코코아가 최고죠 ☕",
  "이 카페 생긴 지 3년이 됐어요. 정말 좋아하는 자리랍니다.",
  "음료 더 드실 건가요? 오늘의 스페셜은 레모네이드예요! 🍋",
  "창가 자리에서 보이는 바다 경치가 정말 멋지죠?",
];

// 더 자연스러운 대화를 위해 키워드 기반 응답 모음
const NPC_RESPONSES: { [k: string]: string[] } = {
  weather: [
    "오늘 바닷바람이 시원하네요. 바다 보면서 마시면 더 좋아요 🌊",
    "날씨 얘기 좋아요 — 요즘은 맑은 날이 많아 기분이 좋아요 ☀️",
    "비 오는 날엔 따뜻한 코코아 한 잔 어떠세요? ☕",
  ],
  drinks: [
    "추천을 원하시면 달콤한 딸기 라떼나 상큼한 레모네이드를 추천해요 🍓🍋",
    "커피 쪽으로는 라떼가 인기 있어요. 아이스도 좋아요! ❄️",
    "무거운 맛이 좋으시면 에스프레소, 부드러운 건 라떼 어떠세요?",
  ],
  view: [
    "창가에서 보이는 바다가 오늘도 예쁘네요. 사진 찍기도 좋아요 📷",
    "저기 창가에 앉으면 바람도 잘 들어오고 마음이 편안해져요.",
  ],
  smalltalk: [
    "정말요? 그 얘기도 해주세요 — 듣는 걸 좋아해요 😊",
    "그런 이야기라면 한참 같이 얘기할 수 있어요!",
  ],
};

function pickResponseForInput(text: string, fallbackIdx: number) {
  const t = text.toLowerCase();

  const has = (words: string[]) => words.some((w) => t.includes(w));

  if (has(["날씨", "비", "맑", "흐려", "우산", "눈"]))
    return NPC_RESPONSES.weather[
      Math.floor(Math.random() * NPC_RESPONSES.weather.length)
    ];
  if (has(["음료", "추천", "메뉴", "마실", "커피", "라떼", "스페셜"]))
    return NPC_RESPONSES.drinks[
      Math.floor(Math.random() * NPC_RESPONSES.drinks.length)
    ];
  if (has(["바다", "창가", "뷰", "경치", "바람"]))
    return NPC_RESPONSES.view[
      Math.floor(Math.random() * NPC_RESPONSES.view.length)
    ];
  if (has(["안부", "어떻", "요즘", "습관"]))
    return NPC_RESPONSES.smalltalk[
      Math.floor(Math.random() * NPC_RESPONSES.smalltalk.length)
    ];

  // 기본: 순차적 혹은 랜덤 기본 문장
  return BAR_NPC_DEFAULT_LINES[fallbackIdx % BAR_NPC_DEFAULT_LINES.length];
}

export function BarSeatScene({ isDark }: { isDark: boolean }) {
  const { setPhase, barChatMessages, addBarMessage, clearBarChat } =
    useAppStore();
  const [input, setInput] = useState("");
  const [npcThinking, setNpcThinking] = useState(false);
  const [lineIdx, setLineIdx] = useState(0);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    clearBarChat();
    // Opening line
    setTimeout(() => {
      addBarMessage({ speaker: "npc", text: BAR_NPC_DEFAULT_LINES[0] });
      setLineIdx(1);
    }, 600);
  }, []);

  useEffect(() => {
    if (chatRef.current)
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [barChatMessages]);

  const handleSend = () => {
    if (!input.trim()) return;
    addBarMessage({ speaker: "user", text: input });
    setInput("");
    setNpcThinking(true);
    setTimeout(
      () => {
        const reply = pickResponseForInput(input, lineIdx);
        addBarMessage({ speaker: "npc", text: reply });
        setLineIdx((i) => i + 1);
        setNpcThinking(false);
      },
      900 + Math.random() * 600,
    );
  };

  return (
    <motion.div
      key="bar"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div
        style={{ position: "fixed", inset: 0, zIndex: 10, overflow: "hidden" }}
      >
        {/* Bar counter background (SVG) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: isDark
              ? "linear-gradient(180deg, #120C06 0%, #1C1208 60%, #2A1C0C 100%)"
              : "linear-gradient(180deg, #F8EDD4 0%, #EDD9A8 60%, #C8A870 100%)",
          }}
        >
          {/* Back wall shelves with items */}
          <div
            style={{
              position: "absolute",
              top: "5%",
              left: "10%",
              right: "10%",
              height: "40%",
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "center",
              gap: 20,
            }}
          >
            {/* Coffee machine */}
            <div
              style={{
                fontSize: 64,
                filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.3))",
              }}
            >
              ☕
            </div>
            {/* Menu board */}
            <div
              style={{
                background: "#2E3D2A",
                border: "4px solid #7A5030",
                borderRadius: 8,
                padding: "10px 16px",
                fontFamily: "Caveat,cursive",
                color: "#F5F0DC",
                fontSize: 13,
                minWidth: 140,
                boxShadow: "inset 0 2px 8px rgba(0,0,0,0.4)",
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: 4 }}>
                TODAY'S MENU
              </div>
              <div>☕ 에스프레소</div>
              <div>🍓 딸기 라떼</div>
              <div>🍋 레모네이드</div>
            </div>
            {/* Jars */}
            {["🫙", "🧃", "🍵"].map((e, i) => (
              <div
                key={i}
                style={{
                  fontSize: 40,
                  filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.2))",
                  opacity: 0.8,
                }}
              >
                {e}
              </div>
            ))}
          </div>
          {/* Counter surface */}
          <div
            style={{
              position: "absolute",
              top: "48%",
              left: 0,
              right: 0,
              height: "12%",
              background: isDark
                ? "linear-gradient(180deg,#4A3018,#3A2010)"
                : "linear-gradient(180deg,#B09060,#9A7848)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
            }}
          />
          {/* Floor */}
          <div
            style={{
              position: "absolute",
              top: "60%",
              left: 0,
              right: 0,
              bottom: 0,
              background: isDark ? "#1A1008" : "#C8A870",
            }}
          />
        </div>

        {/* NPC figure */}
        <div
          style={{
            position: "absolute",
            top: "8%",
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 80,
            filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.25))",
            zIndex: 2,
          }}
        >
          👩‍🍳
        </div>

        {/* NPC name */}
        <div
          style={{
            position: "absolute",
            top: "42%",
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(58,90,48,0.92)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(120,180,90,0.4)",
            borderRadius: 20,
            padding: "5px 14px",
            fontSize: 12,
            fontWeight: 700,
            color: "#F0F8E8",
            fontFamily: "var(--font-body)",
            zIndex: 3,
            whiteSpace: "nowrap",
          }}
        >
          🍹 바리스타 코코
        </div>

        {/* Chat panel */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 10,
            padding: "0 20px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {/* Chat history */}
          <div
            ref={chatRef}
            style={{
              maxHeight: 220,
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: 8,
              paddingRight: 4,
            }}
          >
            {barChatMessages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: msg.speaker === "user" ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                style={{
                  alignSelf: msg.speaker === "user" ? "flex-end" : "flex-start",
                  maxWidth: "70%",
                }}
              >
                <div
                  style={{
                    padding: "10px 16px",
                    background:
                      msg.speaker === "npc"
                        ? "rgba(255,252,244,0.95)"
                        : "rgba(58,90,48,0.9)",
                    backdropFilter: "blur(12px)",
                    border:
                      msg.speaker === "npc"
                        ? "1px solid rgba(200,180,120,0.4)"
                        : "none",
                    borderRadius:
                      msg.speaker === "user"
                        ? "18px 18px 4px 18px"
                        : "18px 18px 18px 4px",
                    color: msg.speaker === "npc" ? "#2A1A0A" : "white",
                    fontSize: 13,
                    lineHeight: 1.65,
                    fontFamily: "var(--font-body)",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
                  }}
                >
                  {msg.text}
                </div>
              </motion.div>
            ))}
            {npcThinking && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ alignSelf: "flex-start" }}
              >
                <div
                  style={{
                    padding: "10px 16px",
                    background: "rgba(255,252,244,0.95)",
                    border: "1px solid rgba(200,180,120,0.4)",
                    borderRadius: "18px 18px 18px 4px",
                    fontSize: 18,
                    boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
                  }}
                >
                  <motion.span
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  >
                    💭
                  </motion.span>
                </div>
              </motion.div>
            )}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 10,
              marginBottom: 6,
            }}
          >
            <div style={{ fontSize: 12, color: "#F5F0DC" }}>
              🍹 대화 중에도 야바위 미니게임을 즐길 수 있어요.
            </div>
            <button
              onClick={() => setPhase("yabawi")}
              style={{
                padding: "8px 14px",
                background: "rgba(255,255,255,0.96)",
                border: "1px solid rgba(200,180,120,0.45)",
                borderRadius: 22,
                color: "#3A2A10",
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 2px 10px rgba(0,0,0,0.12)",
              }}
            >
              🎲 야바위 도전하기
            </button>
          </div>
          {/* Input */}
          <div style={{ display: "flex", gap: 10 }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="코코에게 말을 걸어보세요..."
              style={{
                flex: 1,
                padding: "12px 18px",
                background: "rgba(255,252,244,0.94)",
                backdropFilter: "blur(12px)",
                border: "1.5px solid rgba(200,180,120,0.45)",
                borderRadius: 28,
                fontSize: 14,
                color: "#2A1A0A",
                outline: "none",
                boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
                fontFamily: "var(--font-body)",
              }}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSend}
              style={{
                padding: "0 22px",
                background: "#3A5A30",
                border: "1.5px solid rgba(100,160,70,0.5)",
                borderRadius: 28,
                color: "white",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 3px 12px rgba(40,80,30,0.25)",
                fontFamily: "var(--font-body)",
              }}
            >
              전송
            </motion.button>
          </div>
        </div>

        {/* Back */}
        <button
          onClick={() => setPhase("interior")}
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            zIndex: 20,
            padding: "8px 16px",
            background: "rgba(255,252,244,0.88)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(200,180,120,0.45)",
            borderRadius: 22,
            color: "#2A1A0A",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 2px 10px rgba(0,0,0,0.12)",
          }}
        >
          ← 내부로
        </button>
      </div>
    </motion.div>
  );
}
