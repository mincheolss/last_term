import { motion } from 'framer-motion';
import type { CharacterId } from '../store/characters';
import { CHARACTERS } from '../store/characters';

interface CharProps { mood?: string; height?: number }

/* ── Shared face/body helpers ── */
function Face({ cx=150,cy=88,rx=56,ry=60,skin='#F4C8A0' }: {cx?:number;cy?:number;rx?:number;ry?:number;skin?:string}) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={skin}/>;
}
function Blush({ x1=108,x2=192,y=108 }: {x1?:number;x2?:number;y?:number}) {
  return (<>
    <ellipse cx={x1} cy={y} rx="16" ry="9" fill="#F8A0A0" opacity="0.38"/>
    <ellipse cx={x2} cy={y} rx="16" ry="9" fill="#F8A0A0" opacity="0.38"/>
  </>);
}
function Eyes({ happy=false,cx1=126,cx2=174,ey=88,iris='#3A6830' }: {happy?:boolean;cx1?:number;cx2?:number;ey?:number;iris?:string}) {
  const ry = happy ? 8 : 11;
  return (<>
    <ellipse cx={cx1} cy={ey} rx="10" ry={ry} fill="#1A1810"/>
    <ellipse cx={cx2} cy={ey} rx="10" ry={ry} fill="#1A1810"/>
    <ellipse cx={cx1} cy={ey+1} rx="7" ry={happy?5:8} fill={iris}/>
    <ellipse cx={cx2} cy={ey+1} rx="7" ry={happy?5:8} fill={iris}/>
    <circle cx={cx1+4} cy={ey-3} r="3" fill="white"/>
    <circle cx={cx2+4} cy={ey-3} r="3" fill="white"/>
  </>);
}
function Mouth({ happy=true,cx=150,my=118 }: {happy?:boolean;cx?:number;my?:number}) {
  return happy
    ? <path d={`M${cx-18} ${my} Q${cx} ${my+12} ${cx+18} ${my}`} stroke="#D07080" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    : <path d={`M${cx-14} ${my} Q${cx} ${my+5} ${cx+14} ${my}`} stroke="#D07080" strokeWidth="2" fill="none" strokeLinecap="round"/>;
}

/* ══════════════════════════════════════
   1. YURI — morning chef, green apron
══════════════════════════════════════ */
export function YuriChar({ mood='happy', height=520 }: CharProps) {
  const happy = mood !== 'working';
  const p = CHARACTERS.yuri.palette;
  return (
    <motion.div animate={{y:[0,-8,0]}} transition={{repeat:Infinity,duration:3.5,ease:'easeInOut'}}
      style={{height,display:'flex',alignItems:'flex-end',justifyContent:'center',filter:'drop-shadow(0 20px 40px rgba(0,0,0,0.25))'}}>
      <svg width={height*0.72} height={height} viewBox="0 0 300 415" fill="none">
        {/* Dress + apron */}
        <path d="M68 240 C52 270 46 330 50 415 L250 415 C254 330 248 270 232 240 Z" fill="#F8F4F0"/>
        <ellipse cx="150" cy="350" rx="105" ry="65" fill="#F8F4F0"/>
        <path d="M96 200 L204 200 L218 280 L82 280 Z" fill={p.outfit2} opacity="0.85"/>
        <rect x="82" y="196" width="136" height="14" rx="7" fill="#2A4A20"/>
        {/* Bodice */}
        <path d="M96 146 C78 152 68 180 68 220 L232 220 C232 180 222 152 204 146 Z" fill="#FAFAF8"/>
        {/* Laces */}
        {[0,1,2].map(i=>(<path key={i} d={`M${135+15*i} 148 L${138+12*i} 210`} stroke="#3A5A30" strokeWidth="1.5" strokeDasharray="4,3" strokeLinecap="round"/>))}
        {[155,165,175,185,195,205].map((y,i)=>(<line key={i} x1="136" y1={y} x2="162" y2={y} stroke="#3A5A30" strokeWidth="1.5" strokeLinecap="round"/>))}
        {/* Puff sleeves */}
        <ellipse cx="72" cy="168" rx="28" ry="26" fill="#FAFAF8"/>
        <ellipse cx="228" cy="168" rx="28" ry="26" fill="#FAFAF8"/>
        <rect x="50" y="185" width="46" height="11" rx="5.5" fill="#E8E4E0"/>
        <rect x="204" y="185" width="46" height="11" rx="5.5" fill="#E8E4E0"/>
        {/* Arms + hands */}
        <path d="M70 196 C56 204 48 224 50 248" stroke={p.skin} strokeWidth="18" strokeLinecap="round"/>
        <path d="M230 196 C244 204 252 224 250 248" stroke={p.skin} strokeWidth="18" strokeLinecap="round"/>
        <ellipse cx="50" cy="252" rx="16" ry="13" fill={p.skin}/>
        <ellipse cx="250" cy="252" rx="16" ry="13" fill={p.skin}/>
        {/* Bowl in left hand */}
        <ellipse cx="50" cy="252" rx="26" ry="14" fill="#D0D0C0" opacity="0.9"/>
        <ellipse cx="50" cy="248" rx="23" ry="10" fill="#E8E8E0"/>
        {/* Whisk in right hand */}
        <rect x="245" y="228" width="7" height="32" rx="3.5" fill="#C8A868"/>
        {[243,248,253].map((x,i)=>(<path key={i} d={`M${x} 228 C${x-1} 216 ${x+1} 208 ${x} 203`} stroke="#B8A880" strokeWidth="1.5" fill="none" strokeLinecap="round"/>))}
        {/* Head */}
        <Face skin={p.skin}/>
        {/* Hair */}
        <path d="M92 72 C72 92 65 145 70 210 C80 250 88 280 86 310" stroke={p.hair} strokeWidth="28" strokeLinecap="round" fill="none"/>
        <path d="M208 72 C228 92 235 145 230 210 C220 250 212 280 214 310" stroke={p.hair} strokeWidth="28" strokeLinecap="round" fill="none"/>
        <ellipse cx="150" cy="50" rx="54" ry="32" fill={p.hair}/>
        <path d="M96 56 C85 38 90 18 112 16 C130 12 170 12 188 16 C210 18 215 38 204 56" fill={p.hair}/>
        {/* Headband */}
        <path d="M96 54 C100 44 120 38 150 38 C180 38 200 44 204 54" stroke="#D46030" strokeWidth="8" strokeLinecap="round" fill="none"/>
        {[0,1,2,3,4].map(i=>(<circle key={i} cx={105+i*22} cy={41+Math.sin(i)*3} r="2.5" fill="#F08050"/>))}
        {/* Flower */}
        {[0,60,120,180,240,300].map((a,i)=>(<ellipse key={i} cx={176+Math.cos(a*Math.PI/180)*8} cy={52+Math.sin(a*Math.PI/180)*8} rx="5" ry="7" fill="white" opacity="0.95" transform={`rotate(${a} ${176+Math.cos(a*Math.PI/180)*8} ${52+Math.sin(a*Math.PI/180)*8})`}/>))}
        <circle cx="176" cy="52" r="5" fill="#F8E060"/>
        {/* Ears */}
        <ellipse cx="94" cy="90" rx="8" ry="11" fill={p.skin}/>
        <ellipse cx="206" cy="90" rx="8" ry="11" fill={p.skin}/>
        <ellipse cx="206" cy="102" r="4" fill="#70C878"/>
        <ellipse cx="94" cy="102" r="4" fill="#70C878"/>
        <Eyes happy={happy} iris={p.eyes}/>
        <path d="M110 73 Q126 65 142 71" stroke={p.hair} strokeWidth="3" fill="none" strokeLinecap="round"/>
        <path d="M158 71 Q174 65 190 73" stroke={p.hair} strokeWidth="3" fill="none" strokeLinecap="round"/>
        <Mouth happy={happy}/>
        <Blush/>
        <ellipse cx="150" cy="105" rx="3" ry="2" fill="#E0A888"/>
      </svg>
    </motion.div>
  );
}

/* ══════════════════════════════════════
   2. REA — afternoon manager, vest + glasses
══════════════════════════════════════ */
export function ReaChar({ mood='happy', height=520 }: CharProps) {
  const happy = mood !== 'working';
  const p = CHARACTERS.rea.palette;
  return (
    <motion.div animate={{y:[0,-8,0]}} transition={{repeat:Infinity,duration:3.8,ease:'easeInOut'}}
      style={{height,display:'flex',alignItems:'flex-end',justifyContent:'center',filter:'drop-shadow(0 20px 40px rgba(0,0,0,0.25))'}}>
      <svg width={height*0.72} height={height} viewBox="0 0 300 415" fill="none">
        {/* Body */}
        <path d="M68 240 C52 270 46 330 50 415 L250 415 C254 330 248 270 232 240 Z" fill="#EEE8F8"/>
        <ellipse cx="150" cy="350" rx="105" ry="65" fill="#EEE8F8"/>
        {/* Vest */}
        <path d="M96 146 C78 152 68 180 68 260 L145 260 L150 155 L155 260 L232 260 C232 180 222 152 204 146 Z" fill={p.outfit1}/>
        {/* Shirt */}
        <rect x="128" y="146" width="44" height="120" fill="#F8F4F0"/>
        <path d="M128 147 L150 166 L172 147" fill="#F8F4F0"/>
        {/* Tie */}
        <path d="M150 163 L145 198 L150 205 L155 198 Z" fill="#C04040"/>
        <rect x="147" y="161" width="6" height="6" rx="1" fill="#D04848"/>
        {/* Sleeves */}
        <ellipse cx="72" cy="172" rx="26" ry="28" fill={p.outfit1}/>
        <ellipse cx="228" cy="172" rx="26" ry="28" fill={p.outfit1}/>
        <rect x="52" y="190" width="44" height="12" rx="6" fill="#F0EAE0"/>
        <rect x="204" y="190" width="44" height="12" rx="6" fill="#F0EAE0"/>
        {/* Arms + hands */}
        <path d="M68 202 C54 210 48 230 50 252" stroke={p.skin} strokeWidth="18" strokeLinecap="round"/>
        <path d="M232 202 C246 210 252 230 250 252" stroke={p.skin} strokeWidth="18" strokeLinecap="round"/>
        <ellipse cx="50" cy="255" rx="15" ry="12" fill={p.skin}/>
        <ellipse cx="250" cy="255" rx="15" ry="12" fill={p.skin}/>
        {/* Notebook */}
        <rect x="28" y="242" width="28" height="36" rx="3" fill="#F8F4E4"/>
        {[0,1,2,3].map(i=>(<line key={i} x1="33" y1={247+i*6} x2="51" y2={247+i*6} stroke="#DDD0A0" strokeWidth="1"/>))}
        <rect x="28" y="242" width="4" height="36" rx="2" fill="#C04040"/>
        {/* Head */}
        <Face skin={p.skin}/>
        {/* Hair */}
        <ellipse cx="150" cy="50" rx="52" ry="30" fill={p.hair}/>
        <path d="M94 58 C82 40 88 20 112 16 C130 12 170 12 188 16 C212 20 218 40 206 58" fill={p.hair}/>
        <path d="M94 64 C80 84 78 124 82 166" stroke={p.hair} strokeWidth="20" strokeLinecap="round" fill="none"/>
        <path d="M206 64 C220 84 222 124 218 166" stroke={p.hair} strokeWidth="20" strokeLinecap="round" fill="none"/>
        {/* Glasses */}
        <rect x="104" y="79" width="34" height="22" rx="10" stroke={p.accent} strokeWidth="2.5" fill="rgba(180,220,255,0.18)"/>
        <rect x="162" y="79" width="34" height="22" rx="10" stroke={p.accent} strokeWidth="2.5" fill="rgba(180,220,255,0.18)"/>
        <line x1="138" y1="90" x2="162" y2="90" stroke={p.accent} strokeWidth="2.2"/>
        <line x1="88" y1="90" x2="104" y2="90" stroke={p.accent} strokeWidth="2.2"/>
        <line x1="196" y1="90" x2="212" y2="90" stroke={p.accent} strokeWidth="2.2"/>
        <ellipse cx="92" cy="90" rx="8" ry="11" fill={p.skin}/>
        <ellipse cx="208" cy="90" rx="8" ry="11" fill={p.skin}/>
        <Eyes happy={happy} iris={p.eyes}/>
        <path d="M105 74 Q121 66 137 72" stroke={p.hair} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <path d="M163 72 Q179 66 195 74" stroke={p.hair} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <Mouth happy={happy}/>
        <Blush/>
        <ellipse cx="150" cy="106" rx="2.5" ry="1.8" fill="#E0A888"/>
      </svg>
    </motion.div>
  );
}

/* ══════════════════════════════════════
   3. COCO — evening barista, wavy auburn hair
══════════════════════════════════════ */
export function CocoChar({ mood='happy', height=520 }: CharProps) {
  const happy = mood !== 'working';
  const p = CHARACTERS.coco.palette;
  return (
    <motion.div animate={{y:[0,-7,0]}} transition={{repeat:Infinity,duration:4,ease:'easeInOut'}}
      style={{height,display:'flex',alignItems:'flex-end',justifyContent:'center',filter:'drop-shadow(0 20px 40px rgba(0,0,0,0.25))'}}>
      <svg width={height*0.72} height={height} viewBox="0 0 300 415" fill="none">
        {/* Dark apron outfit */}
        <path d="M68 240 C52 270 46 330 50 415 L250 415 C254 330 248 270 232 240 Z" fill="#F0EDE8"/>
        <ellipse cx="150" cy="350" rx="105" ry="65" fill="#F0EDE8"/>
        <path d="M95 146 C78 152 68 180 68 260 L150 260 L150 146 Z" fill={p.outfit1}/>
        <path d="M205 146 C222 152 232 180 232 260 L150 260 L150 146 Z" fill={p.outfit1}/>
        {/* Apron */}
        <path d="M105 146 L150 165 L195 146 L205 155 L150 180 L95 155 Z" fill={p.outfit2} opacity="0.8"/>
        <rect x="90" y="195" width="120" height="70" rx="8" fill={p.outfit2} opacity="0.7"/>
        {/* Camera strap */}
        <path d="M80 168 C90 180 110 185 130 182" stroke="#8A6030" strokeWidth="4" strokeLinecap="round" fill="none"/>
        <rect x="125" y="178" width="28" height="20" rx="4" fill="#3A3030"/>
        <circle cx="139" cy="188" r="7" fill="#1A1818"/>
        <circle cx="139" cy="188" r="4" fill="#303030"/>
        {/* Sleeves */}
        <ellipse cx="70" cy="170" rx="26" ry="28" fill={p.outfit1}/>
        <ellipse cx="230" cy="170" rx="26" ry="28" fill={p.outfit1}/>
        <rect x="50" y="187" width="42" height="11" rx="5.5" fill="#3A4060"/>
        <rect x="208" y="187" width="42" height="11" rx="5.5" fill="#3A4060"/>
        <path d="M70 198 C56 206 48 226 50 248" stroke={p.skin} strokeWidth="18" strokeLinecap="round"/>
        <path d="M230 198 C244 206 252 226 250 248" stroke={p.skin} strokeWidth="18" strokeLinecap="round"/>
        <ellipse cx="50" cy="252" rx="15" ry="12" fill={p.skin}/>
        <ellipse cx="250" cy="252" rx="15" ry="12" fill={p.skin}/>
        {/* Head */}
        <Face skin={p.skin}/>
        {/* Wavy auburn hair */}
        {[-1,0,1].map(offset=>(<>
          <path key={`l${offset}`} d={`M${90+offset*4} 68 C${68+offset*3} 100 ${60+offset*2} 160 ${65+offset*3} 230`} stroke={p.hair} strokeWidth={24-Math.abs(offset)*4} strokeLinecap="round" fill="none"/>
          <path key={`r${offset}`} d={`M${210-offset*4} 68 C${232-offset*3} 100 ${240-offset*2} 160 ${235-offset*3} 230`} stroke={p.hair} strokeWidth={24-Math.abs(offset)*4} strokeLinecap="round" fill="none"/>
        </>))}
        <ellipse cx="150" cy="45" rx="56" ry="30" fill={p.hair}/>
        <path d="M94 52 C82 34 86 16 108 13 C126 10 174 10 192 13 C214 16 218 34 206 52" fill={p.hair}/>
        {/* Hair clip */}
        <rect x="168" y="56" width="20" height="8" rx="4" fill={p.accent}/>
        <circle cx="178" cy="60" r="3" fill="#FFF0A0"/>
        {/* Ears */}
        <ellipse cx="92" cy="90" rx="8" ry="11" fill={p.skin}/>
        <ellipse cx="208" cy="90" rx="8" ry="11" fill={p.skin}/>
        <circle cx="92" cy="102" r="4" fill={p.accent}/>
        <circle cx="208" cy="102" r="4" fill={p.accent}/>
        <Eyes happy={happy} iris={p.eyes}/>
        <path d="M108 72 Q126 64 144 70" stroke={p.hair} strokeWidth="3" fill="none" strokeLinecap="round"/>
        <path d="M156 70 Q174 64 192 72" stroke={p.hair} strokeWidth="3" fill="none" strokeLinecap="round"/>
        <Mouth happy={happy}/>
        <Blush/>
        <ellipse cx="150" cy="105" rx="3" ry="2" fill="#E0A888"/>
      </svg>
    </motion.div>
  );
}

/* ══════════════════════════════════════
   4. SOL — night barista, dark navy, quiet
══════════════════════════════════════ */
export function SolChar({ mood='happy', height=520 }: CharProps) {
  const happy = mood !== 'working';
  const p = CHARACTERS.sol.palette;
  return (
    <motion.div animate={{y:[0,-6,0]}} transition={{repeat:Infinity,duration:4.5,ease:'easeInOut'}}
      style={{height,display:'flex',alignItems:'flex-end',justifyContent:'center',filter:'drop-shadow(0 20px 40px rgba(0,0,0,0.3))'}}>
      <svg width={height*0.72} height={height} viewBox="0 0 300 415" fill="none">
        {/* Dark outfit */}
        <path d="M68 240 C52 270 46 330 50 415 L250 415 C254 330 248 270 232 240 Z" fill={p.outfit1}/>
        <ellipse cx="150" cy="350" rx="105" ry="65" fill={p.outfit1}/>
        <path d="M96 146 C78 152 68 180 68 260 L232 260 C232 180 222 152 204 146 Z" fill={p.outfit2}/>
        {/* Shirt collar */}
        <path d="M126 146 L150 166 L174 146" fill="#C8D0E8"/>
        {/* Star pin */}
        <circle cx="116" cy="170" r="6" fill={p.accent} opacity="0.9"/>
        <path d="M116 164 L117 168 L121 168 L118 171 L119 175 L116 172 L113 175 L114 171 L111 168 L115 168 Z" fill="#FFFFF0" opacity="0.8"/>
        {/* Book in hand */}
        <rect x="26" y="238" width="32" height="40" rx="3" fill="#1A2040"/>
        <rect x="30" y="242" width="24" height="32" rx="2" fill="#283060"/>
        {[0,1,2,3].map(i=>(<line key={i} x1="32" y1={246+i*7} x2="52" y2={246+i*7} stroke="#4050A0" strokeWidth="1" opacity="0.5"/>))}
        {/* Sleeves */}
        <ellipse cx="70" cy="170" rx="26" ry="28" fill={p.outfit2}/>
        <ellipse cx="230" cy="170" rx="26" ry="28" fill={p.outfit2}/>
        <rect x="50" y="188" width="44" height="11" rx="5.5" fill={p.outfit1}/>
        <rect x="206" y="188" width="44" height="11" rx="5.5" fill={p.outfit1}/>
        <path d="M70 200 C54 208 46 228 48 250" stroke={p.skin} strokeWidth="18" strokeLinecap="round"/>
        <path d="M230 200 C246 208 254 228 252 250" stroke={p.skin} strokeWidth="18" strokeLinecap="round"/>
        <ellipse cx="50" cy="254" rx="15" ry="12" fill={p.skin}/>
        <ellipse cx="250" cy="254" rx="15" ry="12" fill={p.skin}/>
        {/* Head */}
        <Face skin={p.skin}/>
        {/* Short dark hair */}
        <ellipse cx="150" cy="42" rx="58" ry="34" fill={p.hair}/>
        <path d="M92 55 C78 36 84 14 108 11 C126 8 174 8 192 11 C216 14 222 36 208 55" fill={p.hair}/>
        <path d="M92 60 C80 72 78 100 80 130" stroke={p.hair} strokeWidth="22" strokeLinecap="round" fill="none"/>
        <path d="M208 60 C220 72 222 100 220 130" stroke={p.hair} strokeWidth="22" strokeLinecap="round" fill="none"/>
        {/* Side swept bang */}
        <path d="M92 56 C100 52 120 50 130 58" stroke={p.hair} strokeWidth="12" strokeLinecap="round" fill="none"/>
        {/* Moon hairpin */}
        <path d="M175 48 C180 40 188 40 185 48 C183 52 177 52 175 48 Z" fill={p.accent} opacity="0.9"/>
        {/* Ears */}
        <ellipse cx="92" cy="88" rx="8" ry="11" fill={p.skin}/>
        <ellipse cx="208" cy="88" rx="8" ry="11" fill={p.skin}/>
        <Eyes happy={happy} ey={86} iris={p.eyes}/>
        <path d="M106 70 Q122 62 138 68" stroke={p.hair} strokeWidth="3" fill="none" strokeLinecap="round"/>
        <path d="M162 68 Q178 62 194 70" stroke={p.hair} strokeWidth="3" fill="none" strokeLinecap="round"/>
        <Mouth happy={happy} my={116}/>
        <Blush y={106}/>
        <ellipse cx="150" cy="103" rx="2.5" ry="1.8" fill="#D0A080"/>
      </svg>
    </motion.div>
  );
}

/* ══════════════════════════════════════
   5. MILO — latenight/dawn, lavender mysterious
══════════════════════════════════════ */
export function MiloChar({ mood='happy', height=520 }: CharProps) {
  const happy = mood !== 'working';
  const p = CHARACTERS.milo.palette;
  return (
    <motion.div animate={{y:[0,-7,0]}} transition={{repeat:Infinity,duration:5,ease:'easeInOut'}}
      style={{height,display:'flex',alignItems:'flex-end',justifyContent:'center',filter:'drop-shadow(0 20px 40px rgba(0,0,0,0.3))'}}>
      <svg width={height*0.72} height={height} viewBox="0 0 300 415" fill="none">
        {/* Flowing outfit */}
        <path d="M68 240 C52 270 46 330 50 415 L250 415 C254 330 248 270 232 240 Z" fill={p.outfit1}/>
        <ellipse cx="150" cy="360" rx="112" ry="55" fill={p.outfit1}/>
        <path d="M96 146 C78 152 68 180 68 260 L232 260 C232 180 222 152 204 146 Z" fill={p.outfit2} opacity="0.9"/>
        {/* Flowing scarf */}
        <path d="M120 148 C100 160 90 180 92 210" stroke="#C080D0" strokeWidth="10" strokeLinecap="round" fill="none"/>
        <path d="M116 150 C95 165 88 188 90 218" stroke="#A060B0" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.6"/>
        {/* Star/moon embroidery */}
        {[[130,200],[155,215],[175,205]].map(([x,y],i)=>(<circle key={i} cx={x} cy={y} r="3" fill="#C080D0" opacity="0.7"/>))}
        {/* Sleeves */}
        <ellipse cx="70" cy="170" rx="28" ry="30" fill={p.outfit2}/>
        <ellipse cx="230" cy="170" rx="28" ry="30" fill={p.outfit2}/>
        <rect x="48" y="188" width="46" height="12" rx="6" fill={p.outfit1}/>
        <rect x="206" y="188" width="46" height="12" rx="6" fill={p.outfit1}/>
        <path d="M68 200 C52 208 44 228 46 252" stroke={p.skin} strokeWidth="18" strokeLinecap="round"/>
        <path d="M232 200 C248 208 256 228 254 252" stroke={p.skin} strokeWidth="18" strokeLinecap="round"/>
        <ellipse cx="48" cy="256" rx="16" ry="13" fill={p.skin}/>
        <ellipse cx="252" cy="256" rx="16" ry="13" fill={p.skin}/>
        {/* Tea cup in hand */}
        <path d="M36 248 C34 256 36 265 44 268 L52 268 C60 265 62 256 60 248 Z" fill={p.outfit1} opacity="0.8"/>
        <ellipse cx="48" cy="248" rx="12" ry="5" fill={p.outfit2} opacity="0.7"/>
        {/* Head */}
        <Face skin={p.skin}/>
        {/* Long wavy lavender-tinted dark hair */}
        <path d="M92 72 C70 95 62 150 66 220 C72 270 80 310 76 360" stroke={p.hair} strokeWidth="26" strokeLinecap="round" fill="none"/>
        <path d="M208 72 C230 95 238 150 234 220 C228 270 220 310 224 360" stroke={p.hair} strokeWidth="26" strokeLinecap="round" fill="none"/>
        <ellipse cx="150" cy="46" rx="56" ry="32" fill={p.hair}/>
        <path d="M94 54 C80 36 84 14 108 11 C126 8 174 8 192 11 C216 14 220 36 206 54" fill={p.hair}/>
        {/* Star hairpin */}
        {[168,178].map((x,i)=>(<circle key={i} cx={x} cy={50-i*4} r="3" fill={p.accent} opacity="0.9"/>))}
        {/* Ears */}
        <ellipse cx="94" cy="90" rx="8" ry="11" fill={p.skin}/>
        <ellipse cx="206" cy="90" rx="8" ry="11" fill={p.skin}/>
        <circle cx="94" cy="102" r="3.5" fill={p.accent}/>
        <circle cx="206" cy="102" r="3.5" fill={p.accent}/>
        <Eyes happy={happy} iris={p.eyes}/>
        <path d="M108 72 Q124 64 140 70" stroke={p.hair} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <path d="M160 70 Q176 64 192 72" stroke={p.hair} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <Mouth happy={happy}/>
        <Blush/>
        <ellipse cx="150" cy="105" rx="2.5" ry="1.8" fill="#D0A080"/>
      </svg>
    </motion.div>
  );
}

/* ══════════════════════════════════════
   6. HANA — early morning florist, warm pink
══════════════════════════════════════ */
export function HanaChar({ mood='happy', height=520 }: CharProps) {
  const happy = mood !== 'working';
  const p = CHARACTERS.hana.palette;
  return (
    <motion.div animate={{y:[0,-9,0]}} transition={{repeat:Infinity,duration:3.2,ease:'easeInOut'}}
      style={{height,display:'flex',alignItems:'flex-end',justifyContent:'center',filter:'drop-shadow(0 20px 40px rgba(0,0,0,0.25))'}}>
      <svg width={height*0.72} height={height} viewBox="0 0 300 415" fill="none">
        {/* Flowy dress */}
        <path d="M68 240 C52 270 46 330 50 415 L250 415 C254 330 248 270 232 240 Z" fill={p.outfit1}/>
        <ellipse cx="150" cy="360" rx="112" ry="55" fill={p.outfit1}/>
        {/* Floral pattern on skirt */}
        {[[100,320],[150,300],[200,310],[130,355],[175,345]].map(([x,y],i)=>(<circle key={i} cx={x} cy={y} r={5+i%2*2} fill={p.accent} opacity="0.35"/>))}
        <path d="M96 146 C78 152 68 180 68 250 L232 250 C232 180 222 152 204 146 Z" fill={p.outfit2} opacity="0.85"/>
        {/* Apron bow */}
        <rect x="82" y="196" width="136" height="12" rx="6" fill="#C06080"/>
        <path d="M126 202 C115 195 102 198 106 208 C110 218 125 212 150 214 C175 212 190 218 194 208 C198 198 185 195 174 202 Z" fill="#D07090"/>
        <ellipse cx="150" cy="207" rx="9" ry="7" fill="#C06080"/>
        {/* Flower basket held */}
        <path d="M42 240 C36 250 34 268 38 278 L56 278 C60 268 58 250 52 240 Z" fill="#C8A868"/>
        <ellipse cx="47" cy="240" rx="8" ry="5" fill="#B89850"/>
        {['#F070A0','#F0C030','#70C870','#C070C0'].map((c,i)=>(<circle key={i} cx={40+i*4} cy={232-i%2*4} r="5" fill={c} opacity="0.9"/>))}
        {/* Puff sleeves */}
        <ellipse cx="72" cy="166" rx="30" ry="28" fill={p.outfit2} opacity="0.85"/>
        <ellipse cx="228" cy="166" rx="30" ry="28" fill={p.outfit2} opacity="0.85"/>
        <rect x="50" y="182" width="46" height="11" rx="5.5" fill="#D08898"/>
        <rect x="204" y="182" width="46" height="11" rx="5.5" fill="#D08898"/>
        <path d="M68 194 C52 202 44 222 46 246" stroke={p.skin} strokeWidth="18" strokeLinecap="round"/>
        <path d="M232 194 C248 202 256 222 254 246" stroke={p.skin} strokeWidth="18" strokeLinecap="round"/>
        <ellipse cx="48" cy="249" rx="15" ry="12" fill={p.skin}/>
        <ellipse cx="252" cy="249" rx="15" ry="12" fill={p.skin}/>
        {/* Head */}
        <Face skin={p.skin}/>
        {/* Curly orange-brown hair */}
        <path d="M94 68 C74 88 68 140 72 200 C78 240 86 270 84 300" stroke={p.hair} strokeWidth="24" strokeLinecap="round" fill="none"/>
        <path d="M206 68 C226 88 232 140 228 200 C222 240 214 270 216 300" stroke={p.hair} strokeWidth="24" strokeLinecap="round" fill="none"/>
        <ellipse cx="150" cy="46" rx="54" ry="30" fill={p.hair}/>
        <path d="M96 52 C82 34 86 14 108 11 C126 8 174 8 192 11 C214 14 218 34 204 52" fill={p.hair}/>
        {/* Curly texture */}
        {[[88,85],[96,105],[86,125]].map(([x,y],i)=>(<path key={i} d={`M${x} ${y} C${x-5} ${y+5} ${x+2} ${y+10} ${x-3} ${y+15}`} stroke="#D08040" strokeWidth="3" fill="none" strokeLinecap="round"/>))}
        {/* Flower crown */}
        {[0,30,60,90,120,150].map((a,i)=>{
          const r=54;const cx=150+Math.cos((a-70)*Math.PI/180)*r;const cy=42+Math.sin((a-70)*Math.PI/180)*r*0.6;
          return (<circle key={i} cx={cx} cy={cy} r="6" fill={['#F070A0','#F8E060','#80D080','#F090C0','#F8C040','#A0D0A0'][i]} opacity="0.9"/>);
        })}
        {/* Ears */}
        <ellipse cx="94" cy="88" rx="8" ry="11" fill={p.skin}/>
        <ellipse cx="206" cy="88" rx="8" ry="11" fill={p.skin}/>
        <circle cx="94" cy="100" r="4" fill={p.accent}/>
        <circle cx="206" cy="100" r="4" fill={p.accent}/>
        <Eyes happy={happy} iris={p.eyes}/>
        <path d="M108 70 Q126 62 144 68" stroke={p.hair} strokeWidth="3" fill="none" strokeLinecap="round"/>
        <path d="M156 68 Q174 62 192 70" stroke={p.hair} strokeWidth="3" fill="none" strokeLinecap="round"/>
        <Mouth happy={happy}/>
        <Blush y={106}/>
        <ellipse cx="150" cy="104" rx="3" ry="2" fill="#E0A888"/>
      </svg>
    </motion.div>
  );
}

/* ── Unified dispatcher ── */
export function CharacterSVG({ id, mood='happy', height=520 }: { id: CharacterId; mood?: string; height?: number }) {
  const props = { mood, height };
  switch(id) {
    case 'yuri':  return <YuriChar {...props}/>;
    case 'rea':   return <ReaChar {...props}/>;
    case 'coco':  return <CocoChar {...props}/>;
    case 'sol':   return <SolChar {...props}/>;
    case 'milo':  return <MiloChar {...props}/>;
    case 'hana':  return <HanaChar {...props}/>;
  }
}
