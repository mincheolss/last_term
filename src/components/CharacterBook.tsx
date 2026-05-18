import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X, Lock, Heart, Star, Zap } from 'lucide-react';
import { CHARACTERS, type CharacterId } from '../store/characters';
import { CharacterSVG } from './CharacterSVGs';
import { useAppStore } from '../store/useAppStore';

const CHAR_ORDER: CharacterId[] = ['yuri', 'hana', 'rea', 'coco', 'sol', 'milo'];

const RARITY_CONFIG = {
  normal: {
    label: 'NORMAL',
    labelColor: '#5A7A40',
    bg: 'rgba(90,120,60,0.12)',
    border: 'rgba(90,120,60,0.3)',
  },
  epic: {
    label: 'EPIC ✦',
    labelColor: '#8040C0',
    bg: 'linear-gradient(135deg, rgba(120,60,180,0.18), rgba(80,40,140,0.1))',
    border: 'rgba(140,80,200,0.45)',
  },
};

/* ── Affinity hearts ── */
function AffinityBar({ affinity, max = 10 }: { affinity: number; max?: number }) {
  return (
    <div style={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap' }}>
      {Array.from({ length: max }).map((_, i) => (
        <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.03, type: 'spring', stiffness: 300 }}>
          <Heart size={13} fill={i < affinity ? '#E05070' : 'transparent'} color={i < affinity ? '#E05070' : 'rgba(160,100,100,0.28)'} />
        </motion.div>
      ))}
      <span style={{ fontSize: 10, color: '#8A7060', marginLeft: 3, fontFamily: 'var(--font-body)' }}>
        {affinity}/10
      </span>
    </div>
  );
}

/* ── Rarity badge ── */
function RarityBadge({ rarity }: { rarity: 'normal' | 'epic' }) {
  const cfg = RARITY_CONFIG[rarity];
  return (
    <span style={{
      fontSize: 9, fontWeight: 800, letterSpacing: '0.1em',
      color: cfg.labelColor,
      background: cfg.bg,
      border: `1px solid ${cfg.border}`,
      borderRadius: 8, padding: '2px 7px',
      fontFamily: 'var(--font-body)',
    }}>
      {cfg.label}
    </span>
  );
}

/* ── Locked card ── */
function LockedCard({ id, affinity }: { id: CharacterId; affinity: number }) {
  const char = CHARACTERS[id];
  return (
    <motion.div whileHover={{ scale: 1.02, y: -2 }}
      style={{
        background: 'rgba(40,30,20,0.6)', border: '1.5px solid rgba(120,90,60,0.28)',
        borderRadius: 16, padding: '16px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        backdropFilter: 'blur(8px)',
      }}
    >
      <div style={{ width: 90, height: 110, background: 'rgba(30,20,10,0.75)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 6 }}>
        <Lock size={22} color="rgba(200,160,100,0.45)" />
        <div style={{ fontSize: 22, opacity: 0.28 }}>{char.icon}</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <RarityBadge rarity={char.rarity} />
        <div style={{ fontSize: 13, color: 'rgba(200,180,140,0.55)', fontWeight: 700, marginTop: 5 }}>???</div>
        <div style={{ fontSize: 10, color: 'rgba(180,140,100,0.4)', marginTop: 2 }}>{char.icon} {char.rarity === 'epic' ? '에픽' : '일반'} 캐릭터</div>
      </div>
      <div style={{ width: '100%' }}>
        <div style={{ fontSize: 10, color: 'rgba(180,140,100,0.55)', marginBottom: 5, textAlign: 'center' }}>
          호감도 {affinity}/10 달성 시 해금
        </div>
        <AffinityBar affinity={affinity} />
      </div>
    </motion.div>
  );
}

/* ── Unlocked card ── */
function UnlockedCard({ id, affinity, onClick }: { id: CharacterId; affinity: number; onClick: () => void }) {
  const char = CHARACTERS[id];
  const isEpic = char.rarity === 'epic';
  return (
    <motion.div
      whileHover={{ scale: 1.04, y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      style={{
        background: isEpic
          ? 'linear-gradient(145deg, rgba(120,60,180,0.14), rgba(255,252,244,0.92))'
          : `linear-gradient(145deg, ${char.accentColor}16, rgba(255,252,244,0.92))`,
        border: `1.5px solid ${char.borderColor}`,
        borderRadius: 16, padding: '16px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        cursor: 'pointer', backdropFilter: 'blur(12px)',
        boxShadow: isEpic
          ? '0 4px 20px rgba(120,60,180,0.2), 0 0 0 1px rgba(140,80,200,0.1)'
          : `0 4px 16px ${char.accentColor}1A`,
        position: 'relative',
      }}
    >
      {/* Epic shimmer border */}
      {isEpic && (
        <motion.div
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
          style={{
            position: 'absolute', inset: -1,
            borderRadius: 17,
            background: 'linear-gradient(135deg, rgba(180,100,255,0.3), transparent, rgba(100,150,255,0.3))',
            pointerEvents: 'none',
          }}
        />
      )}
      {/* Star / zap badge */}
      <div style={{ position: 'absolute', top: 8, right: 8, display: 'flex', gap: 4, alignItems: 'center' }}>
        <RarityBadge rarity={char.rarity} />
      </div>

      {/* Character preview */}
      <div style={{ height: 110, overflow: 'hidden', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
        <CharacterSVG id={id} height={140} />
      </div>

      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 15, fontWeight: 800, color: char.accentColor, fontFamily: 'var(--font-display)' }}>
          {char.name}
        </div>
        <div style={{ fontSize: 11, color: '#8A7060', marginTop: 1 }}>{char.icon} {char.role}</div>
      </div>

      <AffinityBar affinity={affinity} />
    </motion.div>
  );
}

/* ── Character detail ── */
function CharacterDetail({ id, affinity, onClose }: { id: CharacterId; affinity: number; onClose: () => void }) {
  const char = CHARACTERS[id];
  const isEpic = char.rarity === 'epic';
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      style={{ position: 'fixed', inset: 0, zIndex: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
    >
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose}
        style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }} />
      <div style={{
        position: 'relative', zIndex: 1,
        background: 'rgba(255,252,244,0.97)',
        borderRadius: 24, overflow: 'hidden',
        maxWidth: 720, width: '100%', maxHeight: '88vh',
        display: 'flex', flexDirection: 'column',
        boxShadow: isEpic ? '0 20px 60px rgba(100,50,180,0.3)' : '0 20px 60px rgba(0,0,0,0.3)',
        border: `2px solid ${char.borderColor}`,
      }}>
        {/* Header */}
        <div style={{
          background: isEpic ? 'linear-gradient(135deg, #2A1040, #1A1E40)' : char.accentColor,
          padding: '20px 24px',
          display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0,
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: `${char.accentText}90` }}>{char.icon} {char.role}</span>
              <RarityBadge rarity={char.rarity} />
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, color: char.accentText, fontFamily: 'var(--font-display)', lineHeight: 1 }}>
              {char.name} <span style={{ fontSize: 16, opacity: 0.65 }}>{char.nameEn}</span>
            </div>
            <div style={{ marginTop: 10 }}>
              <AffinityBar affinity={affinity} />
            </div>
          </div>
          <button onClick={onClose}
            style={{ background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={18} color={char.accentText} />
          </button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflow: 'auto', display: 'flex' }}>
          {/* Left: illustration */}
          <div style={{
            width: 200, flexShrink: 0,
            background: `linear-gradient(180deg, ${char.accentColor}10 0%, transparent 100%)`,
            display: 'flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'hidden',
          }}>
            <CharacterSVG id={id} height={260} />
          </div>

          {/* Right: info */}
          <div style={{ flex: 1, padding: '20px 22px', overflow: 'auto' }}>
            <div style={{ fontFamily: 'var(--font-hand)', fontSize: 16, color: char.accentColor, fontStyle: 'italic', marginBottom: 14, lineHeight: 1.5 }}>
              "{char.book.tagline}"
            </div>
            <p style={{ fontSize: 13, color: '#3A2A10', lineHeight: 1.85, marginBottom: 16 }}>
              {char.book.description}
            </p>

            {/* Traits */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#8A7050', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>특징</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {char.book.traits.map(t => (
                  <span key={t} style={{ padding: '4px 12px', borderRadius: 20, fontSize: 12, background: `${char.accentColor}18`, border: `1px solid ${char.borderColor}`, color: char.accentColor, fontWeight: 600 }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Favorite order */}
            <div style={{ background: 'rgba(200,180,120,0.1)', border: '1px solid rgba(200,180,120,0.3)', borderRadius: 10, padding: '10px 14px', marginBottom: 14 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#8A7050' }}>단골 주문 </span>
              <span style={{ fontSize: 13, color: '#3A2A10' }}>☕ {char.book.favoriteOrder}</span>
            </div>

            {/* Secret story */}
            {affinity >= 10 ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                style={{ background: `${char.accentColor}10`, border: `1px solid ${char.borderColor}`, borderRadius: 10, padding: '12px 14px', marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: char.accentColor, marginBottom: 6 }}>✨ 비밀 이야기</div>
                <p style={{ fontSize: 12, color: '#3A2A10', lineHeight: 1.75 }}>{char.book.secretStory}</p>
              </motion.div>
            ) : (
              <div style={{ background: 'rgba(60,40,20,0.05)', border: '1px dashed rgba(160,120,80,0.3)', borderRadius: 10, padding: '12px 14px', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Lock size={13} color="rgba(160,120,80,0.5)" />
                <span style={{ fontSize: 12, color: 'rgba(160,120,80,0.6)' }}>
                  호감도 10 달성 시 비밀 이야기 해금 ({10 - affinity}회 더 만나야 해요)
                </span>
              </div>
            )}

            {/* Quote */}
            <div style={{ borderLeft: `3px solid ${char.accentColor}`, paddingLeft: 14, fontStyle: 'italic', fontSize: 13, color: '#5A4A30', lineHeight: 1.7 }}>
              {char.book.quote}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Main CharacterBook ── */
export function CharacterBook({ onClose }: { onClose: () => void }) {
  const { characterAffinities } = useAppStore();
  const [selected, setSelected] = useState<CharacterId | null>(null);

  const totalUnlocked = CHAR_ORDER.filter(id => (characterAffinities[id] ?? 10) >= 10).length;
  const normals = CHAR_ORDER.filter(id => CHARACTERS[id].rarity === 'normal');
  const epics   = CHAR_ORDER.filter(id => CHARACTERS[id].rarity === 'epic');

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        style={{ position: 'fixed', inset: 0, zIndex: 60, background: 'rgba(20,12,6,0.6)', backdropFilter: 'blur(10px)' }} />
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed', inset: '5%', zIndex: 65,
          background: 'rgba(255,252,244,0.97)',
          backdropFilter: 'blur(20px)',
          borderRadius: 24,
          display: 'flex', flexDirection: 'column',
          boxShadow: '0 24px 80px rgba(0,0,0,0.35)',
          border: '1.5px solid rgba(200,180,120,0.4)',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{ padding: '20px 24px', background: '#3A5A30', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: '#F0F8E8', lineHeight: 1 }}>
              📚 캐릭터 북
            </div>
            <div style={{ fontSize: 12, color: 'rgba(240,248,232,0.6)', marginTop: 4, display: 'flex', gap: 8, alignItems: 'center' }}>
              <span>카페에서 만날 수 있는 직원들이에요</span>
              <span style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 12, padding: '2px 10px', fontSize: 11 }}>
                {totalUnlocked} / {CHAR_ORDER.length} 해금
              </span>
            </div>
          </div>
          <button onClick={onClose}
            style={{ background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={18} color="#F0F8E8" />
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: 'auto', padding: '20px 24px' }}>
          {/* Normal section */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <div style={{ height: 1, flex: 1, background: 'rgba(200,180,120,0.3)' }} />
              <span style={{ fontSize: 11, fontWeight: 800, color: '#5A7A40', letterSpacing: '0.12em', padding: '3px 12px', background: 'rgba(90,120,60,0.1)', borderRadius: 12, border: '1px solid rgba(90,120,60,0.25)' }}>
                NORMAL · 일반
              </span>
              <div style={{ height: 1, flex: 1, background: 'rgba(200,180,120,0.3)' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
              {normals.map(id => {
                const aff = characterAffinities[id] ?? 10; // default 10 = all unlocked
                return aff >= 10
                  ? <UnlockedCard key={id} id={id} affinity={aff} onClick={() => setSelected(id)} />
                  : <LockedCard key={id} id={id} affinity={aff} />;
              })}
            </div>
          </div>

          {/* Epic section */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <div style={{ height: 1, flex: 1, background: 'rgba(140,80,200,0.25)' }} />
              <span style={{ fontSize: 11, fontWeight: 800, color: '#8040C0', letterSpacing: '0.12em', padding: '3px 12px', background: 'rgba(120,60,180,0.1)', borderRadius: 12, border: '1px solid rgba(140,80,200,0.3)' }}>
                EPIC ✦ · 에픽
              </span>
              <div style={{ height: 1, flex: 1, background: 'rgba(140,80,200,0.25)' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
              {epics.map(id => {
                const aff = characterAffinities[id] ?? 10; // default 10 = all unlocked
                return aff >= 10
                  ? <UnlockedCard key={id} id={id} affinity={aff} onClick={() => setSelected(id)} />
                  : <LockedCard key={id} id={id} affinity={aff} />;
              })}
            </div>
          </div>

          {/* Drop rate info */}
          <div style={{ padding: '14px 18px', background: 'rgba(200,180,120,0.08)', borderRadius: 14, border: '1px solid rgba(200,180,120,0.2)', fontSize: 12, color: '#8A7050', lineHeight: 1.7 }}>
            <div style={{ fontWeight: 700, marginBottom: 4, color: '#6A5030' }}>💡 등장 확률</div>
            <div>• <span style={{ color: '#5A7A40', fontWeight: 700 }}>일반 캐릭터</span> (유리·하나·레아·코코): 각 20% · 총 80%</div>
            <div>• <span style={{ color: '#8040C0', fontWeight: 700 }}>에픽 캐릭터 ✦</span> (솔·밀로): 각 10% · 총 20%</div>
            <div style={{ marginTop: 4, opacity: 0.75 }}>음료를 주문할 때마다 직원이 랜덤으로 바뀌어요. 호감도 10 달성 시 비밀 이야기가 해금돼요!</div>
          </div>
        </div>
      </motion.div>

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <CharacterDetail
            key={selected}
            id={selected}
            affinity={characterAffinities[selected] ?? 10}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
