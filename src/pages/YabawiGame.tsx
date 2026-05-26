import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useAppStore } from "../store/useAppStore";

const SHELLS = ["🪨", "🪨", "🪨"];
const RESULT_TEXT = {
  win: "🎉 정답입니다! 커피 한 잔의 행운을 얻었어요!",
  lose: "😭 아쉽게도 꽝이네요. 다음에 다시 도전해보세요.",
};

export function YabawiGame() {
  const { setPhase } = useAppStore();
  const [target] = useState(() => Math.floor(Math.random() * 3));
  const [picked, setPicked] = useState<number | null>(null);
  const [result, setResult] = useState<"win" | "lose" | null>(null);

  const shellState = useMemo(
    () => SHELLS.map((shell, index) => ({ shell, index })),
    [],
  );

  const handlePick = (index: number) => {
    if (picked !== null) return;
    setPicked(index);
    setResult(index === target ? "win" : "lose");
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        background: "rgba(20,20,20,0.24)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: "100%",
          maxWidth: 640,
          background: "rgba(255,252,244,0.98)",
          borderRadius: 24,
          padding: "24px 24px 16px",
          boxShadow: "0 18px 36px rgba(0,0,0,0.18)",
          border: "1px solid rgba(200,180,120,0.35)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 12,
            marginBottom: 20,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 12,
                color: "#7A6938",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              야바위 미니게임
            </div>
            <h2
              style={{
                margin: 0,
                fontSize: 28,
                lineHeight: 1.1,
                color: "#2A1A0A",
              }}
            >
              세 개의 컵 중 하나를 선택하세요
            </h2>
          </div>
          <button
            onClick={() => setPhase("explore")}
            style={{
              border: "1.5px solid rgba(200,180,120,0.45)",
              borderRadius: 16,
              background: "rgba(255,252,244,0.94)",
              color: "#3A2A10",
              padding: "10px 14px",
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            카페로 돌아가기
          </button>
        </div>

        <div
          style={{
            color: "#5A4A2A",
            fontSize: 14,
            marginBottom: 20,
            lineHeight: 1.8,
          }}
        >
          컵을 선택해서 보이지 않는 공이 들어있는 컵을 찾으세요. 정답이면 카페
          탐험이 더 즐거워집니다!
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 14,
            marginBottom: 16,
          }}
        >
          {shellState.map(({ index }) => {
            const isSelected = picked === index;
            const reveal = picked !== null;
            const isWin = reveal && index === target;
            return (
              <button
                key={index}
                onClick={() => handlePick(index)}
                style={{
                  background: "#F7EFE1",
                  border: isSelected
                    ? "2px solid #3A5A30"
                    : "1.5px solid rgba(160, 130, 90, 0.35)",
                  borderRadius: 18,
                  padding: "24px 0",
                  cursor: picked === null ? "pointer" : "default",
                  boxShadow: "0 8px 16px rgba(0,0,0,0.08)",
                  color: "#2A1A0A",
                  fontSize: 36,
                  fontWeight: 700,
                  transition: "transform 0.2s, border 0.2s",
                  transform:
                    picked === null
                      ? "translateY(0)"
                      : isSelected
                        ? "translateY(-4px)"
                        : "translateY(0)",
                }}
              >
                {reveal ? (isWin ? "🍬" : "🪨") : "🪨"}
                <div style={{ marginTop: 12, fontSize: 12, color: "#6A5A3D" }}>
                  컵 {index + 1}
                </div>
              </button>
            );
          })}
        </div>

        {result && (
          <div
            style={{
              marginBottom: 18,
              padding: "14px 18px",
              background:
                result === "win"
                  ? "rgba(82,125,56,0.12)"
                  : "rgba(156,88,80,0.12)",
              borderRadius: 16,
              border: `1px solid ${result === "win" ? "rgba(82,125,56,0.25)" : "rgba(156,88,80,0.25)"}`,
            }}
          >
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: result === "win" ? "#3A5A30" : "#8A2E2E",
              }}
            >
              {RESULT_TEXT[result]}
            </div>
            <div style={{ marginTop: 6, fontSize: 13, color: "#5A3F2B" }}>
              {result === "win"
                ? "상자를 열어보세요 — 오늘 운이 좋아요!"
                : "다시 도전하시면 언제든 결과를 뒤집을 수 있어요."}
            </div>
          </div>
        )}

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            onClick={() => {
              setResult(null);
              setPicked(null);
            }}
            style={{
              flex: 1,
              minWidth: 140,
              padding: "12px 20px",
              borderRadius: 16,
              border: "1.5px solid rgba(200,180,120,0.45)",
              background: "rgba(255,252,244,0.96)",
              color: "#3A2A10",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            다시 하기
          </button>
          <button
            onClick={() => setPhase("explore")}
            style={{
              flex: 1,
              minWidth: 140,
              padding: "12px 20px",
              borderRadius: 16,
              border: "none",
              background: "#3A5A30",
              color: "white",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            카페로 돌아가기
          </button>
        </div>
      </motion.div>
    </div>
  );
}
