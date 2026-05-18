import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import type { RealWeather } from '../types';

interface IntroScreenProps {
  realWeather: RealWeather | null;
  isDark: boolean;
  ambientEmoji: string;
  ambientLabel: string;
  onToggleTime: () => void;
  timeOverride: 'day' | 'night' | null;
}

export function IntroScreen({
  realWeather,
  isDark,
  ambientEmoji,
  ambientLabel,
  onToggleTime,
  timeOverride,
}: IntroScreenProps) {
  const { setSidebarOpen, sidebarOpen, diaryEntries, setPhase } = useAppStore();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 400);
    return () => clearTimeout(t);
  }, []);

  const toggleLabel = timeOverride === 'night' ? '낮으로' : timeOverride === 'day' ? '자동' : isDark ? '낮으로' : '밤으로';
  const toggleEmoji = timeOverride === 'night' ? '☀️' : timeOverride === 'day' ? '🔄' : isDark ? '☀️' : '🌙';

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 10,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      pointerEvents: 'none',
    }}>
      {/* ── Top-right HUD ── */}
      <AnimatePresence>
        {ready && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            style={{
              position: 'absolute', top: 20, right: 20,
              display: 'flex', gap: 8, alignItems: 'center',
              pointerEvents: 'auto',
            }}
          >
            {/* Diary button */}
            <motion.button
              whileHover={{ scale: 1.06, y: -1 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 14px',
                background: 'rgba(255,255,255,0.14)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.28)',
                borderRadius: 24,
                color: 'white',
                fontSize: 13, fontWeight: 600,
                fontFamily: 'var(--font-body)',
                cursor: 'pointer',
                boxShadow: '0 2px 12px rgba(0,0,0,0.2)',
              }}
            >
              <span style={{ fontSize: 15 }}>📖</span>
              <span>일기장</span>
              {diaryEntries.length > 0 && (
                <span style={{
                  background: '#C8612A', color: 'white', borderRadius: '50%',
                  width: 16, height: 16, fontSize: 9, fontWeight: 800,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{diaryEntries.length}</span>
              )}
            </motion.button>

            {/* Day/Night toggle */}
            <motion.button
              whileHover={{ scale: 1.06, y: -1 }}
              whileTap={{ scale: 0.94 }}
              onClick={onToggleTime}
              style={{
                display: 'flex', alignItems: 'center', gap: 5,
                padding: '8px 13px',
                background: 'rgba(255,255,255,0.14)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.28)',
                borderRadius: 24,
                color: 'white',
                fontSize: 12, fontWeight: 600,
                fontFamily: 'var(--font-body)',
                cursor: 'pointer',
                boxShadow: '0 2px 12px rgba(0,0,0,0.2)',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.span key={toggleEmoji}
                  initial={{ y: 5, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -5, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  style={{ fontSize: 14 }}
                >{toggleEmoji}</motion.span>
              </AnimatePresence>
              <span>{toggleLabel}</span>
            </motion.button>

            {/* Weather chip */}
            {realWeather && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  padding: '8px 13px',
                  background: 'rgba(255,255,255,0.12)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 24,
                  color: 'rgba(255,255,255,0.9)',
                  fontSize: 12, fontWeight: 500,
                  fontFamily: 'var(--font-body)',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
                  pointerEvents: 'none',
                }}
              >
                <span>{ambientEmoji}</span>
                <span>{realWeather.city}</span>
                <span style={{ opacity: 0.6 }}>·</span>
                <span>{realWeather.temp}°C</span>
                <span style={{ opacity: 0.6 }}>·</span>
                <span>{realWeather.condition}</span>
              </motion.div>
            )}

            {/* No weather — show time label */}
            {!realWeather && (
              <div style={{
                padding: '8px 12px',
                background: 'rgba(255,255,255,0.10)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: 24,
                color: 'rgba(255,255,255,0.75)',
                fontSize: 12,
                fontFamily: 'var(--font-body)',
                pointerEvents: 'none',
              }}>
                {ambientEmoji} {ambientLabel}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Center title ── */}
      <AnimatePresence>
        {ready && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0,
              pointerEvents: 'auto',
            }}
          >
            {/* Sub-title */}
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.4em' }}
              animate={{ opacity: 1, letterSpacing: '0.25em' }}
              transition={{ delay: 0.7, duration: 0.8 }}
              style={{
                fontFamily: 'var(--font-hand)',
                fontSize: 13,
                color: 'rgba(255,255,255,0.7)',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                marginBottom: 10,
                textShadow: '0 2px 12px rgba(0,0,0,0.5)',
              }}
            >
              a cozy diary café
            </motion.p>

            {/* Main title */}
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(52px, 8vw, 88px)',
              fontWeight: 700,
              color: 'white',
              margin: 0,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              textShadow: '0 4px 32px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.1)',
              textAlign: 'center',
            }}>
              Café Jourée
            </h1>

            {/* Decorative line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.9, duration: 0.6, ease: 'easeOut' }}
              style={{
                height: 1.5, width: 120, marginTop: 18, marginBottom: 18,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)',
              }}
            />

            {/* Enter button — VN style like the reference image */}
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.5 }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97, y: 1 }}
              onClick={() => setPhase('ordering_category')}
              style={{
                padding: '14px 52px',
                background: 'rgba(255,255,255,0.18)',
                backdropFilter: 'blur(16px)',
                border: '1.5px solid rgba(255,255,255,0.5)',
                borderRadius: 32,
                color: 'white',
                fontSize: 16,
                fontWeight: 700,
                fontFamily: 'var(--font-body)',
                cursor: 'pointer',
                letterSpacing: '0.06em',
                boxShadow:
                  '0 4px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.3)',
                transition: 'box-shadow 0.2s',
              }}
            >
              ☕  카페 입장하기
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
