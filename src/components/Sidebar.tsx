import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  BookOpen,
  Coffee,
  Calendar,
  List,
  Download,
  Home,
  Map,
  Bookmark,
  Heart,
} from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import { useState, useMemo } from "react";
import type { DiaryEntry } from "../types";
import { CHARACTERS, type CharacterId } from "../store/characters";

const wE: Record<string, string> = {
  sunny: "☀️",
  cloudy: "☁️",
  rainy: "🌧️",
  snowy: "❄️",
  windy: "💨",
  foggy: "🌫️",
};
const mE: Record<string, string> = {
  happy: "😊",
  calm: "😌",
  tired: "😴",
  sad: "😢",
  excited: "🤩",
  anxious: "😟",
  angry: "😤",
  grateful: "🥹",
};
const CHAR_ORDER: CharacterId[] = [
  "hana",
  "yuri",
  "rea",
  "coco",
  "sol",
  "milo",
];

function CalendarView({ entries }: { entries: DiaryEntry[] }) {
  const now = new Date();
  const [vm, setVm] = useState({
    year: now.getFullYear(),
    month: now.getMonth(),
  });
  const [sel, setSel] = useState<string | null>(null);
  const daysInMonth = new Date(vm.year, vm.month + 1, 0).getDate();
  const firstDay = new Date(vm.year, vm.month, 1).getDay();
  const entryMap = useMemo(() => {
    const m: Record<string, DiaryEntry[]> = {};
    entries.forEach((e) => {
      if (!m[e.dateKey]) m[e.dateKey] = [];
      m[e.dateKey].push(e);
    });
    return m;
  }, [entries]);
  const monthLabel = new Date(vm.year, vm.month).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
  });
  const selEntries = sel ? entryMap[sel] || [] : [];
  return (
    <div style={{ padding: "10px 14px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 10,
        }}
      >
        <button
          onClick={() =>
            setVm((m) => {
              const d = new Date(m.year, m.month - 1);
              return { year: d.getFullYear(), month: d.getMonth() };
            })
          }
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: 20,
            color: "var(--text-secondary)",
          }}
        >
          ‹
        </button>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            color: "var(--text-primary)",
            fontSize: 14,
          }}
        >
          {monthLabel}
        </span>
        <button
          onClick={() =>
            setVm((m) => {
              const d = new Date(m.year, m.month + 1);
              return { year: d.getFullYear(), month: d.getMonth() };
            })
          }
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: 20,
            color: "var(--text-secondary)",
          }}
        >
          ›
        </button>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7,1fr)",
          gap: 2,
          marginBottom: 4,
        }}
      >
        {["일", "월", "화", "수", "목", "금", "토"].map((d, i) => (
          <div
            key={d}
            style={{
              textAlign: "center",
              fontSize: 9,
              fontWeight: 700,
              color:
                i === 0 ? "#E05050" : i === 6 ? "#5080E0" : "var(--text-muted)",
              padding: "2px 0",
            }}
          >
            {d}
          </div>
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7,1fr)",
          gap: 2,
        }}
      >
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`e${i}`} />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const dk = `${vm.year}-${String(vm.month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const de = entryMap[dk] || [];
          const has = de.length > 0;
          const isSel = sel === dk;
          const isToday = dk === new Date().toISOString().slice(0, 10);
          return (
            <motion.button
              key={day}
              whileHover={{ scale: has ? 1.12 : 1 }}
              onClick={() => has && setSel(isSel ? null : dk)}
              style={{
                aspectRatio: "1",
                borderRadius: 7,
                border: isToday ? "2px solid #3A5A30" : "none",
                background: isSel
                  ? "#3A5A30"
                  : has
                    ? "rgba(58,90,48,0.12)"
                    : "transparent",
                cursor: has ? "pointer" : "default",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: 2,
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  fontWeight: isToday ? 700 : 400,
                  color: isSel
                    ? "white"
                    : isToday
                      ? "#3A5A30"
                      : "var(--text-primary)",
                }}
              >
                {day}
              </span>
              {has && (
                <span style={{ fontSize: 8 }}>
                  {de[0].drink?.drink?.emoji || "📝"}
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
      <AnimatePresence>
        {selEntries.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{ marginTop: 10, overflow: "hidden" }}
          >
            {selEntries.map((e) => (
              <div
                key={e.id}
                style={{
                  background: "var(--card-bg)",
                  border: "1.5px solid var(--card-border)",
                  borderRadius: 10,
                  padding: "10px 12px",
                  marginBottom: 6,
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    color: "var(--text-muted)",
                    marginBottom: 4,
                  }}
                >
                  {wE[e.weather]} {mE[e.mood]} {e.drink?.drink?.emoji}{" "}
                  {e.drink?.drink?.name}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: "var(--text-primary)",
                    lineHeight: 1.5,
                    overflow: "hidden",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                  }}
                >
                  {e.content}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function exportDiary(entries: DiaryEntry[]) {
  const text = entries
    .map((e) =>
      [
        `═══════════════════`,
        `📅 ${e.date}`,
        `${wE[e.weather] || "🌤"} 날씨: ${e.weather}  기분: ${e.mood}`,
        `☕ 음료: ${e.drink?.drink?.name || ""}`,
        e.tags?.length ? `🏷 태그: ${e.tags.join(" ")}` : "",
        "",
        e.content,
      ]
        .filter(Boolean)
        .join("\n"),
    )
    .join("\n\n");
  const blob = new Blob([`Café Jourée 일기\n\n${text}`], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `cafe-jourée-${new Date().toISOString().slice(0, 10)}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

export function Sidebar() {
  const {
    sidebarOpen,
    setSidebarOpen,
    sidebarTab,
    setSidebarTab,
    diaryEntries,
    startNewSession,
    phase,
    setPhase,
    completedOrder,
    characterAffinities,
    setCharacterBookOpen,
    removeDiary,
  } = useAppStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filterTag, setFilterTag] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");
  const selected = diaryEntries.find((e) => e.id === selectedId);
  const allTags = useMemo(() => {
    const s = new Set<string>();
    diaryEntries.forEach((e) => e.tags?.forEach((t) => s.add(t)));
    return Array.from(s);
  }, [diaryEntries]);
  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return diaryEntries.filter((e) => {
      if (filterTag && !(e.tags || []).includes(filterTag)) return false;
      if (!q) return true;
      const inContent = (e.content || "").toLowerCase().includes(q);
      const inTags = (e.tags || []).some((t) => t.toLowerCase().includes(q));
      return inContent || inTags;
    });
  }, [diaryEntries, filterTag, searchText]);
  const totalUnlocked = CHAR_ORDER.filter(
    (id) => (characterAffinities[id] || 0) >= 10,
  ).length;

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setSidebarOpen(false);
              setSelectedId(null);
            }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(40,25,10,0.4)",
              zIndex: 40,
              backdropFilter: "blur(6px)",
            }}
          />
          <motion.aside
            initial={{ x: -360 }}
            animate={{ x: 0 }}
            exit={{ x: -360 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{
              position: "fixed",
              left: 0,
              top: 0,
              bottom: 0,
              width: 340,
              background: "rgba(255,252,244,0.98)",
              backdropFilter: "blur(20px)",
              zIndex: 50,
              display: "flex",
              flexDirection: "column",
              borderRight: "2px solid rgba(200,180,120,0.45)",
              boxShadow: "4px 0 32px rgba(0,0,0,0.2)",
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: "18px 18px 0",
                borderBottom: "1px solid rgba(200,180,120,0.3)",
                background: "#3A5A30",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <BookOpen size={17} color="#F0F8E8" />
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 16,
                      fontWeight: 700,
                      color: "#F0F8E8",
                    }}
                  >
                    나의 일기장
                  </span>
                  <span
                    style={{
                      background: "rgba(255,255,255,0.25)",
                      color: "white",
                      borderRadius: "50%",
                      width: 17,
                      height: 17,
                      fontSize: 9,
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {diaryEntries.length}
                  </span>
                </div>
                <div style={{ display: "flex", gap: 5 }}>
                  {diaryEntries.length > 0 && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => exportDiary(diaryEntries)}
                      style={{
                        background: "rgba(255,255,255,0.15)",
                        border: "1px solid rgba(255,255,255,0.25)",
                        borderRadius: 7,
                        padding: "5px 7px",
                        cursor: "pointer",
                      }}
                    >
                      <Download size={13} color="#F0F8E8" />
                    </motion.button>
                  )}
                  <button
                    onClick={() => {
                      setSidebarOpen(false);
                      setSelectedId(null);
                    }}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 4,
                    }}
                  >
                    <X size={17} color="#F0F8E8" />
                  </button>
                </div>
              </div>
              <div style={{ display: "flex", gap: 4, marginBottom: 12 }}>
                {[
                  { id: "list", label: "목록", Icon: List },
                  { id: "calendar", label: "달력", Icon: Calendar },
                ].map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    onClick={() => {
                      setSidebarTab(id as any);
                      setSelectedId(null);
                    }}
                    style={{
                      flex: 1,
                      padding: "7px",
                      borderRadius: 8,
                      cursor: "pointer",
                      border: "none",
                      background:
                        sidebarTab === id
                          ? "rgba(255,255,255,0.25)"
                          : "rgba(255,255,255,0.1)",
                      color: "#F0F8E8",
                      fontSize: 12,
                      fontWeight: 600,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 5,
                    }}
                  >
                    <Icon size={12} />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            {selected && sidebarTab === "list" ? (
              <div style={{ flex: 1, overflow: "auto", padding: 16 }}>
                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    alignItems: "center",
                    marginBottom: 14,
                  }}
                >
                  <button
                    onClick={() => setSelectedId(null)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "#3A5A30",
                      fontSize: 12,
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      padding: 0,
                      fontWeight: 700,
                    }}
                  >
                    ← 목록으로
                  </button>
                  <button
                    onClick={() => {
                      if (!selected) return;
                      if (window.confirm("이 일기를 삭제하시겠어요?")) {
                        removeDiary(selected.id);
                        setSelectedId(null);
                      }
                    }}
                    style={{
                      background: "transparent",
                      border: "1.5px solid rgba(200,80,80,0.12)",
                      color: "#A03030",
                      padding: "6px 10px",
                      borderRadius: 8,
                      cursor: "pointer",
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    삭제
                  </button>
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: "var(--text-muted)",
                    marginBottom: 6,
                  }}
                >
                  {selected.date}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    marginBottom: 8,
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: 18 }}>
                    {wE[selected.weather] || "🌤"}
                  </span>
                  <span style={{ fontSize: 18 }}>
                    {mE[selected.mood] || "😊"}
                  </span>
                  <span style={{ fontSize: 18 }}>
                    {selected.drink?.drink?.emoji}
                  </span>
                  <span
                    style={{ fontSize: 12, color: "var(--text-secondary)" }}
                  >
                    {selected.drink?.drink?.name}
                  </span>
                </div>
                {selected.tags?.length > 0 && (
                  <div
                    style={{
                      display: "flex",
                      gap: 5,
                      flexWrap: "wrap",
                      marginBottom: 12,
                    }}
                  >
                    {selected.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          background: "#4A7A38",
                          color: "white",
                          borderRadius: 12,
                          padding: "3px 8px",
                          fontSize: 11,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                <div
                  style={{
                    background: "rgba(255,252,244,0.8)",
                    borderRadius: 12,
                    padding: 14,
                    fontSize: 13,
                    lineHeight: 1.85,
                    color: "var(--text-primary)",
                    whiteSpace: "pre-wrap",
                    border: "1px solid rgba(200,180,120,0.3)",
                  }}
                >
                  {selected.content}
                </div>
              </div>
            ) : (
              <div style={{ flex: 1, overflow: "auto" }}>
                {sidebarTab === "calendar" ? (
                  <CalendarView entries={diaryEntries} />
                ) : (
                  <>
                    <div style={{ padding: "10px 14px 0" }}>
                      <div style={{ marginBottom: 8 }}>
                        <input
                          value={searchText}
                          onChange={(e) => setSearchText(e.target.value)}
                          placeholder="검색: 내용 또는 태그"
                          style={{
                            width: "100%",
                            padding: "8px 10px",
                            borderRadius: 10,
                            border: "1.2px solid rgba(150,130,100,0.2)",
                            fontSize: 13,
                            outline: "none",
                          }}
                        />
                      </div>
                      {allTags.length > 0 && (
                        <div
                          style={{ display: "flex", gap: 5, flexWrap: "wrap" }}
                        >
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            onClick={() => setFilterTag(null)}
                            style={{
                              padding: "4px 10px",
                              borderRadius: 12,
                              border: "none",
                              cursor: "pointer",
                              fontSize: 11,
                              background: !filterTag
                                ? "#3A5A30"
                                : "rgba(58,90,48,0.1)",
                              color: !filterTag
                                ? "white"
                                : "var(--text-secondary)",
                            }}
                          >
                            전체
                          </motion.button>
                          {allTags.slice(0, 8).map((tag) => (
                            <motion.button
                              key={tag}
                              whileHover={{ scale: 1.05 }}
                              onClick={() =>
                                setFilterTag(filterTag === tag ? null : tag)
                              }
                              style={{
                                padding: "4px 10px",
                                borderRadius: 12,
                                border: "none",
                                cursor: "pointer",
                                fontSize: 11,
                                background:
                                  filterTag === tag
                                    ? "#3A5A30"
                                    : "rgba(58,90,48,0.1)",
                                color:
                                  filterTag === tag
                                    ? "white"
                                    : "var(--text-secondary)",
                              }}
                            >
                              {tag}
                            </motion.button>
                          ))}
                        </div>
                      )}
                    </div>
                    {filtered.length === 0 ? (
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          height: "40%",
                          gap: 10,
                          opacity: 0.5,
                          padding: 20,
                        }}
                      >
                        <BookOpen size={34} color="var(--text-secondary)" />
                        <p
                          style={{
                            color: "var(--text-secondary)",
                            fontSize: 13,
                            textAlign: "center",
                          }}
                        >
                          {filterTag
                            ? `${filterTag} 태그 없음`
                            : "아직 일기가 없어요"}
                        </p>
                      </div>
                    ) : (
                      <div style={{ padding: "8px 10px" }}>
                        {filtered.map((entry, i) => (
                          <motion.button
                            key={entry.id}
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.04 }}
                            whileHover={{ scale: 1.01, x: 5 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setSelectedId(entry.id)}
                            style={{
                              width: "100%",
                              background: "rgba(255,252,244,0.9)",
                              border: "1.5px solid rgba(200,180,120,0.35)",
                              borderRadius: 12,
                              padding: "11px 13px",
                              cursor: "pointer",
                              textAlign: "left",
                              marginBottom: 7,
                              boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
                            }}
                          >
                            <div
                              style={{
                                fontSize: 10,
                                color: "var(--text-muted)",
                                marginBottom: 4,
                              }}
                            >
                              {entry.date}
                            </div>
                            <div
                              style={{
                                display: "flex",
                                gap: 5,
                                marginBottom: 5,
                                alignItems: "center",
                              }}
                            >
                              <span style={{ fontSize: 14 }}>
                                {wE[entry.weather] || "🌤"}
                              </span>
                              <span style={{ fontSize: 14 }}>
                                {mE[entry.mood] || "😊"}
                              </span>
                              <span
                                style={{
                                  fontSize: 11,
                                  color: "var(--text-muted)",
                                }}
                              >
                                {entry.drink?.drink?.emoji}{" "}
                                {entry.drink?.drink?.name}
                              </span>
                            </div>
                            <div
                              style={{
                                fontSize: 12,
                                color: "var(--text-primary)",
                                overflow: "hidden",
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                lineHeight: 1.5,
                              }}
                            >
                              {entry.content}
                            </div>
                            {entry.tags?.length > 0 && (
                              <div
                                style={{
                                  marginTop: 5,
                                  display: "flex",
                                  gap: 3,
                                  flexWrap: "wrap",
                                }}
                              >
                                {entry.tags.slice(0, 3).map((t) => (
                                  <span
                                    key={t}
                                    style={{
                                      background: "#4A7A38",
                                      color: "white",
                                      borderRadius: 10,
                                      padding: "1px 6px",
                                      fontSize: 10,
                                    }}
                                  >
                                    {t}
                                  </span>
                                ))}
                                {entry.tags.length > 3 && (
                                  <span
                                    style={{
                                      fontSize: 10,
                                      color: "var(--text-muted)",
                                    }}
                                  >
                                    +{entry.tags.length - 3}
                                  </span>
                                )}
                              </div>
                            )}
                          </motion.button>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {/* Footer buttons */}
            <div
              style={{
                padding: 12,
                borderTop: "1px solid rgba(200,180,120,0.25)",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              {/* Character Book button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setSidebarOpen(false);
                  setCharacterBookOpen(true);
                }}
                style={{
                  width: "100%",
                  padding: "11px",
                  background:
                    "linear-gradient(135deg,rgba(200,160,80,0.15),rgba(180,120,60,0.1))",
                  border: "1.5px solid rgba(200,160,80,0.4)",
                  borderRadius: 12,
                  color: "#7A5020",
                  fontFamily: "var(--font-body)",
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <Bookmark size={14} color="#7A5020" />
                  <span>캐릭터 북</span>
                </div>
                <span style={{ fontSize: 11, color: "#8A6030" }}>
                  {totalUnlocked}/{CHAR_ORDER.length} 해금{" "}
                  {CHAR_ORDER.slice(0, 6)
                    .map((id) =>
                      (characterAffinities[id] || 0) >= 10
                        ? CHARACTERS[id].icon
                        : "🔒",
                    )
                    .join(" ")}
                </span>
              </motion.button>

              {completedOrder && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setSidebarOpen(false);
                    setPhase("explore");
                  }}
                  style={{
                    width: "100%",
                    padding: "11px",
                    background: "rgba(58,90,48,0.12)",
                    border: "1.5px solid rgba(100,160,70,0.4)",
                    borderRadius: 12,
                    color: "#3A5A30",
                    fontFamily: "var(--font-body)",
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 7,
                  }}
                >
                  <Map size={14} /> 카페 탐색하기 {completedOrder.drink?.emoji}
                </motion.button>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setSidebarOpen(false);
                  setPhase("explore");
                }}
                style={{
                  width: "100%",
                  padding: "11px",
                  background: "rgba(58,90,48,0.12)",
                  border: "1.5px solid rgba(100,160,70,0.4)",
                  borderRadius: 12,
                  color: "#3A5A30",
                  fontFamily: "var(--font-body)",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 7,
                }}
              >
                <Map size={14} /> 음료 없이 카페 입장하기
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setSidebarOpen(false);
                  setPhase("ordering_category");
                }}
                style={{
                  width: "100%",
                  padding: "11px",
                  background: "#3A5A30",
                  border: "none",
                  borderRadius: 12,
                  color: "white",
                  fontFamily: "var(--font-body)",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 7,
                  boxShadow: "0 3px 12px rgba(40,80,30,0.25)",
                }}
              >
                <Coffee size={14} /> 새 음료 주문하기
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setSidebarOpen(false);
                  startNewSession();
                }}
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "transparent",
                  border: "1.5px solid rgba(200,180,120,0.4)",
                  borderRadius: 12,
                  color: "var(--text-secondary)",
                  fontFamily: "var(--font-body)",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 7,
                }}
              >
                <Home size={13} /> 처음 화면으로
              </motion.button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
