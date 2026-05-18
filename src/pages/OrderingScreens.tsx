import { useState } from 'react';
import { motion } from 'framer-motion';
import { VNScene, NamePlate, DialogBox, ChoiceBtn } from '../components/VNLayout';
import { CharacterSVG } from '../components/CharacterSVGs';
import { useAppStore } from '../store/useAppStore';
import { CATEGORIES, DRINKS, TOPPINGS } from '../store/data';
import { CHARACTERS, getCharacterGreeting } from '../store/characters';
import type { DrinkCategory } from '../types';

export function CategoryScreen() {
  const { setCategory, setPhase, currentCharacterId } = useAppStore();
  const char = CHARACTERS[currentCharacterId];
  const greeting = getCharacterGreeting(char);

  return (
    <VNScene
      characterId={currentCharacterId}
      dialog={greeting}
      choices={CATEGORIES.map(cat => ({
        label: `${cat.emoji}  ${cat.label}`,
        onClick: () => { setCategory(cat.id); setPhase('ordering_drink'); },
      }))}
    />
  );
}

export function DrinkScreen() {
  const { currentOrder, setDrink, setPhase, currentCharacterId } = useAppStore();
  const drinks = DRINKS[currentOrder.category!] || [];
  const catLabel = CATEGORIES.find(c => c.id === currentOrder.category)?.label || '';
  const char = CHARACTERS[currentCharacterId];

  return (
    <VNScene
      characterId={currentCharacterId}
      dialog={`${catLabel}! 좋은 선택이에요 😊\n어떤 걸로 드시겠어요?`}
      choices={drinks.map(d => ({
        label: `${d.emoji}  ${d.name}`,
        onClick: () => { setDrink(d); setPhase('ordering_temperature'); },
      }))}
    />
  );
}

export function TemperatureScreen() {
  const { currentOrder, setTemperature, setPhase, currentCharacterId } = useAppStore();
  return (
    <VNScene
      characterId={currentCharacterId}
      dialog={`${currentOrder.drink?.name}로 하시는군요!\n온도는 어떻게 해드릴까요?`}
      choices={[
        { label: '♨️  따뜻하게 (Hot)', onClick: () => { setTemperature('hot'); setPhase('ordering_sweetness'); } },
        { label: '🧊  시원하게 (Cold)', onClick: () => { setTemperature('cold'); setPhase('ordering_sweetness'); } },
        { label: '❄️  얼음 가득 (Iced)', onClick: () => { setTemperature('iced'); setPhase('ordering_sweetness'); } },
      ]}
    />
  );
}

export function SweetnessScreen() {
  const { setSweetness, setPhase, currentCharacterId } = useAppStore();
  return (
    <VNScene
      characterId={currentCharacterId}
      dialog={"당도는 어떻게 해드릴까요? 🍯\n취향대로 골라주세요!"}
      choices={[
        { label: '🌿  덜 달게', onClick: () => { setSweetness('less'); setPhase('ordering_ice'); } },
        { label: '⚖️  보통', onClick: () => { setSweetness('normal'); setPhase('ordering_ice'); } },
        { label: '🍬  더 달게', onClick: () => { setSweetness('more'); setPhase('ordering_ice'); } },
      ]}
    />
  );
}

export function IceScreen() {
  const { currentOrder, setIceAmount, setPhase, currentCharacterId } = useAppStore();
  if (currentOrder.temperature === 'hot') return null;
  return (
    <VNScene
      characterId={currentCharacterId}
      dialog={"얼음은 얼마나 넣어드릴까요? 🧊"}
      choices={[
        { label: '🚫  없이', onClick: () => { setIceAmount('none'); setPhase('ordering_toppings'); } },
        { label: '🧊  조금', onClick: () => { setIceAmount('little'); setPhase('ordering_toppings'); } },
        { label: '❄️  보통', onClick: () => { setIceAmount('normal'); setPhase('ordering_toppings'); } },
        { label: '🏔️  가득', onClick: () => { setIceAmount('lots'); setPhase('ordering_toppings'); } },
      ]}
    />
  );
}

export function ToppingsScreen() {
  const { setToppings, setPhase, currentCharacterId } = useAppStore();
  const [selected, setSelected] = useState<string[]>([]);
  const char = CHARACTERS[currentCharacterId];
  const toggle = (id: string) =>
    setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  return (
    <div style={{ position:'fixed',inset:0,zIndex:10,display:'flex',alignItems:'flex-end',pointerEvents:'none' }}>
      <motion.div initial={{y:50,opacity:0}} animate={{y:0,opacity:1}} transition={{type:'spring',stiffness:160,damping:22}}
        style={{position:'absolute',bottom:0,left:'50%',transform:'translateX(-50%)',zIndex:1}}>
        <CharacterSVG id={currentCharacterId} height={560}/>
      </motion.div>
      <div style={{position:'relative',zIndex:2,width:'100%',padding:'0 22px 26px',display:'flex',gap:14,alignItems:'flex-end',pointerEvents:'auto'}}>
        <div style={{flex:1,maxWidth:500}}>
          <NamePlate name={char.name} icon={char.icon} accentColor={char.accentColor} accentText={char.accentText}/>
          <DialogBox>토핑은 뭘 올려드릴까요? 🍡 복수 선택 가능해요!</DialogBox>
        </div>
        <div style={{width:210,display:'flex',flexDirection:'column',gap:7}}>
          {TOPPINGS.map((t,i)=>(
            <motion.div key={t.id} initial={{opacity:0,x:18}} animate={{opacity:1,x:0}} transition={{delay:0.28+i*0.06}}>
              <ChoiceBtn onClick={()=>toggle(t.id)} selected={selected.includes(t.id)} icon={t.emoji} accentColor={char.accentColor}>{t.label}</ChoiceBtn>
            </motion.div>
          ))}
          <motion.button whileHover={{scale:1.03}} whileTap={{scale:0.97}}
            onClick={()=>{setToppings(selected);setPhase('order_confirm');}}
            style={{
              width:'100%',padding:'13px 20px',
              background:char.accentColor,border:`1.5px solid ${char.borderColor}`,
              borderRadius:28,color:char.accentText,fontSize:14,fontWeight:700,cursor:'pointer',
              boxShadow:`0 3px 14px ${char.accentColor}55`,
            }}>
            {selected.length===0?'✓  없이 완료':`✓  ${selected.length}개 완료`}
          </motion.button>
        </div>
      </div>
    </div>
  );
}

export function OrderConfirmScreen() {
  const { currentOrder, setPhase, currentCharacterId } = useAppStore();
  const sweetnessLabel = {less:'덜 달게',normal:'보통',more:'더 달게'};
  const tempLabel = {hot:'따뜻하게 ♨️',cold:'시원하게 🧊',iced:'얼음 가득 ❄️'};
  const toppingNames = currentOrder.toppings?.map(id=>TOPPINGS.find(t=>t.id===id)?.label).filter(Boolean);

  return (
    <VNScene
      characterId={currentCharacterId}
      dialog={`주문 내용을 확인해 주세요! ✅\n\n${currentOrder.drink?.emoji} ${currentOrder.drink?.name}\n${tempLabel[currentOrder.temperature!]} · ${sweetnessLabel[currentOrder.sweetness!]}${toppingNames?.length?`\n토핑: ${toppingNames.join(', ')}`:''}` }
      choices={[
        { label: '✓  이대로 주문할게요!', icon: '☕', onClick: () => setPhase('chef_cooking') },
        { label: '↩  다시 주문할게요', onClick: () => setPhase('ordering_category') },
      ]}
    />
  );
}
