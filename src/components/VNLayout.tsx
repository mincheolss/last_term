import { motion, AnimatePresence } from 'framer-motion';
import { ReactNode, useState, useEffect } from 'react';
import { CharacterSVG } from './CharacterSVGs';
import type { CharacterId } from '../store/characters';
import { CHARACTERS } from '../store/characters';

export { CharacterSVG as CharacterImage };

/* ─── Name plate — uses character accent color ─── */
export function NamePlate({ name, icon = '🍳', accentColor = '#3A5A30', accentText = '#F0F8E8' }: {
  name: string; icon?: string; accentColor?: string; accentText?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 7,
        padding: '7px 16px',
        background: accentColor,
        border: '1px solid rgba(255,255,255,0.22)',
        borderRadius: 20, color: accentText,
        fontSize: 14, fontWeight: 700,
        fontFamily: 'var(--font-body)',
        boxShadow: `0 3px 14px ${accentColor}55`,
        marginBottom: 8, letterSpacing: '0.01em',
      }}
    >
      <span style={{ fontSize: 15 }}>{icon}</span>
      <span>{name}</span>
    </motion.div>
  );
}

/* ─── Dialog box ─── */
export function DialogBox({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        background: 'rgba(255, 252, 244, 0.96)',
        border: '1.5px solid rgba(200,180,120,0.4)',
        borderRadius: 14,
        padding: '16px 22px 22px',
        fontSize: 15, lineHeight: 1.95,
        color: '#2A1A0A', fontFamily: 'var(--font-body)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        position: 'relative', minHeight: 88,
      }}
    >
      {children}
      <motion.span
        animate={{ opacity: [1, 0.2, 1] }}
        transition={{ repeat: Infinity, duration: 1.1 }}
        style={{ position: 'absolute', bottom: 10, right: 14, color: '#8A6A30', fontSize: 11 }}
      >▼</motion.span>
    </motion.div>
  );
}

/* ─── Choice button ─── */
export function ChoiceBtn({ children, onClick, selected=false, icon, accentColor='rgba(58,90,48,0.92)' }: {
  children: ReactNode; onClick: () => void;
  selected?: boolean; icon?: string; accentColor?: string;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.03, x: 3 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      style={{
        width: '100%', padding: '13px 20px',
        background: selected ? accentColor : 'rgba(255,252,244,0.93)',
        backdropFilter: 'blur(8px)',
        border: selected ? '1.5px solid rgba(255,255,255,0.3)' : '1.5px solid rgba(200,180,120,0.45)',
        borderRadius: 28,
        color: selected ? '#F0F8E8' : '#2A1A0A',
        fontSize: 14, fontWeight: 600, fontFamily: 'var(--font-body)',
        cursor: 'pointer', textAlign: 'left',
        display: 'flex', alignItems: 'center', gap: 10,
        boxShadow: selected ? `0 3px 14px ${accentColor}60` : '0 2px 12px rgba(0,0,0,0.12)',
        letterSpacing: '0.01em',
      }}
    >
      {icon && <span style={{ fontSize: 17, flexShrink: 0 }}>{icon}</span>}
      <span>{children}</span>
    </motion.button>
  );
}

/* ─── Typewriter ─── */
function TypewriterText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    setDisplayed('');
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(iv);
    }, 22);
    return () => clearInterval(iv);
  }, [text]);
  return <span style={{ whiteSpace: 'pre-line' }}>{displayed}</span>;
}

/* ─── Affinity toast ─── */
export function AffinityToast({ charId, newValue }: { charId: CharacterId; newValue: number }) {
  const char = CHARACTERS[charId];
  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.95 }}
      style={{
        position: 'fixed', top: 70, right: 16, zIndex: 90,
        background: 'rgba(255,252,244,0.97)',
        border: `1.5px solid ${char.borderColor}`,
        borderRadius: 14, padding: '10px 16px',
        display: 'flex', alignItems: 'center', gap: 10,
        boxShadow: '0 6px 24px rgba(0,0,0,0.18)',
        backdropFilter: 'blur(12px)',
        maxWidth: 240,
      }}
    >
      <span style={{ fontSize: 22 }}>{char.icon}</span>
      <div>
        <div style={{ fontSize: 12, fontWeight: 700, color: char.accentColor }}>
          {char.name}와의 호감도 +1
        </div>
        <div style={{ fontSize: 11, color: '#8A7050', marginTop: 2 }}>
          {'❤️'.repeat(Math.min(newValue, 10))}{'🤍'.repeat(Math.max(10 - newValue, 0))}
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Unlock toast ─── */
export function UnlockToast({ charId, onView }: { charId: CharacterId; onView: () => void }) {
  const char = CHARACTERS[charId];
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
      style={{
        position: 'fixed', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 95,
        background: 'rgba(255,252,244,0.99)',
        border: `2px solid ${char.borderColor}`,
        borderRadius: 24, padding: '28px 36px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        textAlign: 'center', maxWidth: 300,
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Sparkle animation */}
      {['✨','⭐','✨'].map((e, i) => (
        <motion.div key={i}
          animate={{ y: [-10, -30, -10], opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.3 }}
          style={{ position: 'absolute', fontSize: 18, top: '10%', left: `${20 + i * 30}%` }}
        >{e}</motion.div>
      ))}
      <div style={{ fontSize: 40 }}>🎉</div>
      <div>
        <div style={{ fontSize: 11, color: '#8A7050', marginBottom: 6, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          캐릭터 해금!
        </div>
        <div style={{ fontSize: 22, fontWeight: 900, color: char.accentColor, fontFamily: 'var(--font-display)' }}>
          {char.icon} {char.name}
        </div>
        <div style={{ fontSize: 12, color: '#5A4A30', marginTop: 4 }}>
          {char.role}가 캐릭터 북에 등록됐어요!
        </div>
      </div>
      <CharacterSVG id={charId} height={120}/>
      <div style={{ display: 'flex', gap: 10 }}>
        <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
          onClick={onView}
          style={{
            padding: '10px 22px', background: char.accentColor, border: 'none',
            borderRadius: 22, color: char.accentText, fontSize: 13, fontWeight: 700,
            cursor: 'pointer', fontFamily: 'var(--font-body)',
          }}
        >캐릭터 북 보기</motion.button>
        <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
          onClick={onView}
          style={{
            padding: '10px 22px', background: 'rgba(0,0,0,0.06)', border: '1px solid rgba(200,180,120,0.4)',
            borderRadius: 22, color: '#5A4A30', fontSize: 13, fontWeight: 600,
            cursor: 'pointer', fontFamily: 'var(--font-body)',
          }}
        >나중에</motion.button>
      </div>
    </motion.div>
  );
}

/* ─── Full VN scene with dynamic character ─── */
export function VNScene({
  characterId,
  dialog, choices,
}: {
  characterId: CharacterId;
  dialog: string;
  choices?: { label: string; icon?: string; onClick: () => void }[];
}) {
  const char = CHARACTERS[characterId];

  return (
    <div style={{ position:'fixed', inset:0, zIndex:10, display:'flex', alignItems:'flex-end', pointerEvents:'none' }}>
      {/* Character */}
      <motion.div
        key={characterId}
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type:'spring', stiffness:160, damping:22, delay:0.05 }}
        style={{ position:'absolute', bottom:0, left:'50%', transform:'translateX(-50%)', zIndex:1, pointerEvents:'none' }}
      >
        <CharacterSVG id={characterId} height={560}/>
      </motion.div>

      {/* Bottom UI */}
      <div style={{ position:'relative', zIndex:2, width:'100%', padding:'0 22px 26px', display:'flex', gap:14, alignItems:'flex-end', pointerEvents:'auto' }}>
        <div style={{ flex:1, minWidth:0, maxWidth:500 }}>
          <NamePlate name={char.name} icon={char.icon} accentColor={char.accentColor} accentText={char.accentText}/>
          <DialogBox>
            <TypewriterText text={dialog} key={dialog}/>
          </DialogBox>
        </div>

        {choices && choices.length > 0 && (
          <motion.div
            initial={{ opacity:0, x:14 }}
            animate={{ opacity:1, x:0 }}
            transition={{ delay:0.25 }}
            style={{ display:'flex', flexDirection:'column', gap:8, width:210, flexShrink:0 }}
          >
            {choices.map((c, i) => (
              <motion.div key={i} initial={{ opacity:0, x:18 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.3+i*0.07 }}>
                <ChoiceBtn onClick={c.onClick} icon={c.icon} accentColor={char.accentColor}>{c.label}</ChoiceBtn>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
