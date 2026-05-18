import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useMemo } from 'react';
import { VNScene, NamePlate, DialogBox, ChoiceBtn } from '../components/VNLayout';
import { CharacterSVG } from '../components/CharacterSVGs';
import { useAppStore } from '../store/useAppStore';
import { WEATHER_OPTIONS, MOOD_OPTIONS, TOPPINGS } from '../store/data';
import { CHARACTERS } from '../store/characters';

/* ─── Chef Cooking — gains affinity on completion ─── */
export function ChefCookingScreen() {
  const { currentOrder, setPhase, currentCharacterId, gainAffinity } = useAppStore();
  const [progress, setProgress] = useState(0);
  const char = CHARACTERS[currentCharacterId];
  const steps = ['재료를 꺼내고 있어요...','정성껏 만드는 중이에요! 🥄','거의 다 됐어요... ✨','완성! 잠깐만요 😊'];
  const stepIdx = Math.min(Math.floor(progress/26), steps.length-1);

  useEffect(()=>{
    const iv = setInterval(()=>{
      setProgress(p=>{
        if(p>=100){
          clearInterval(iv);
          // Gain affinity for this character when order completes!
          gainAffinity(currentCharacterId);
          setTimeout(()=>setPhase('manager_chat'),700);
          return 100;
        }
        return p+1.2;
      });
    },72);
    return()=>clearInterval(iv);
  },[setPhase,gainAffinity,currentCharacterId]);

  return(
    <div style={{position:'fixed',inset:0,zIndex:10,display:'flex',alignItems:'flex-end',pointerEvents:'none'}}>
      <motion.div initial={{y:40,opacity:0}} animate={{y:0,opacity:1}} transition={{type:'spring',stiffness:160,damping:22}}
        style={{position:'absolute',bottom:0,left:'50%',transform:'translateX(-50%)',zIndex:1}}>
        <motion.div animate={progress<60?{rotate:[-2,2,-1,1,0]}:{rotate:0}} transition={{repeat:progress<60?Infinity:0,duration:0.8}}>
          <CharacterSVG id={currentCharacterId} mood="working" height={560}/>
        </motion.div>
      </motion.div>
      <div style={{position:'relative',zIndex:2,width:'100%',padding:'0 22px 26px',display:'flex',gap:14,alignItems:'flex-end',pointerEvents:'auto'}}>
        <div style={{flex:1,maxWidth:500}}>
          <NamePlate name={char.name} icon={char.icon} accentColor={char.accentColor} accentText={char.accentText}/>
          <DialogBox>
            {steps[stepIdx]}
            <div style={{marginTop:14,height:8,background:'rgba(0,0,0,0.07)',borderRadius:99,overflow:'hidden'}}>
              <motion.div style={{height:'100%',background:`linear-gradient(90deg,${char.accentColor},${char.accentColor}AA)`,borderRadius:99,width:`${progress}%`}}/>
            </div>
            <div style={{fontSize:11,color:'#8A7050',marginTop:5}}>
              {currentOrder.drink?.emoji} {currentOrder.drink?.name} 제조 중... {Math.round(progress)}%
            </div>
          </DialogBox>
        </div>
        <motion.div animate={{y:[0,-12,0]}} transition={{repeat:Infinity,duration:2.5,ease:'easeInOut'}}
          style={{fontSize:64,filter:'drop-shadow(0 8px 14px rgba(0,0,0,0.18))',flexShrink:0,pointerEvents:'none'}}>
          {progress>55?(currentOrder.drink?.emoji||'☕'):'🥤'}
        </motion.div>
      </div>
    </div>
  );
}

/* ─── Manager Chat ─── */
const QUESTIONS = [
  {dialog:'안녕하세요! 저는 매니저 레아예요 😊\n오늘 날씨가 어떠셨나요?',type:'weather'},
  {dialog:'그렇군요!\n오늘 기분은 어떠세요?',type:'mood'},
  {dialog:'오늘 어떤 하루를 보내셨어요?\n기억에 남는 순간이 있었나요?',type:'text'},
];

export function ManagerChatScreen() {
  const { setConversation,setPhase } = useAppStore();
  // Manager chat always uses 'rea' character visually
  const managerCharId = 'rea' as const;
  const [step,setStep]=useState(0);
  const [inputText,setInputText]=useState('');
  const [selWeather,setSelWeather]=useState('');
  const [selMood,setSelMood]=useState('');
  const char = CHARACTERS[managerCharId];
  const q=QUESTIONS[step];

  const handleWeather=(id:string,_l:string,_e:string)=>{
    if(selWeather)return;setSelWeather(id);setConversation({weather:id});
    setTimeout(()=>setStep(1),500);
  };
  const handleMood=(id:string,_l:string,_e:string)=>{
    if(selMood)return;setSelMood(id);setConversation({mood:id});
    setTimeout(()=>setStep(2),500);
  };
  const handleText=()=>{
    if(!inputText.trim())return;
    setConversation({dayHighlight:inputText});
    setTimeout(()=>setPhase('diary_writing'),400);
  };

  if(step===0) return <VNScene characterId={managerCharId} dialog={q.dialog}
    choices={WEATHER_OPTIONS.map(w=>({label:`${w.emoji}  ${w.label}`,onClick:()=>handleWeather(w.id,w.label,w.emoji)}))} />;
  if(step===1) return <VNScene characterId={managerCharId} dialog={q.dialog}
    choices={MOOD_OPTIONS.map(m=>({label:`${m.emoji}  ${m.label}`,onClick:()=>handleMood(m.id,m.label,m.emoji)}))} />;

  return(
    <div style={{position:'fixed',inset:0,zIndex:10,display:'flex',alignItems:'flex-end',pointerEvents:'none'}}>
      <motion.div initial={{y:40,opacity:0}} animate={{y:0,opacity:1}} transition={{type:'spring',stiffness:160,damping:22}}
        style={{position:'absolute',bottom:0,left:'50%',transform:'translateX(-50%)',zIndex:1}}>
        <CharacterSVG id={managerCharId} height={560}/>
      </motion.div>
      <div style={{position:'relative',zIndex:2,width:'100%',padding:'0 22px 26px',pointerEvents:'auto'}}>
        <NamePlate name={char.name} icon={char.icon} accentColor={char.accentColor} accentText={char.accentText}/>
        <DialogBox>{q.dialog}</DialogBox>
        <div style={{marginTop:10,display:'flex',gap:10}}>
          <textarea value={inputText} onChange={e=>setInputText(e.target.value)}
            onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();handleText();}}}
            placeholder="오늘 있었던 일을 이야기해주세요..." autoFocus
            style={{flex:1,padding:'12px 18px',background:'rgba(255,252,244,0.95)',border:'1.5px solid rgba(200,180,120,0.4)',
              borderRadius:14,fontSize:14,color:'#2A1A0A',resize:'none',height:72,outline:'none',lineHeight:1.65}}/>
          <motion.button whileHover={{scale:1.04}} whileTap={{scale:0.96}} onClick={handleText}
            style={{padding:'0 24px',background:char.accentColor,border:`1.5px solid ${char.borderColor}`,
              borderRadius:14,color:char.accentText,fontSize:14,fontWeight:700,cursor:'pointer',alignSelf:'flex-end',height:48}}>전송</motion.button>
        </div>
      </div>
    </div>
  );
}

/* ─── Diary Writing ─── */
const SUGGESTED_TAGS=['#일상','#감사','#힘들었어','#소소한행복','#성장','#도전','#휴식','#가족','#친구','#맛있었어','#날씨좋다','#피곤','#설레는날','#기억하고싶어'];

export function DiaryWritingScreen() {
  const {currentOrder,conversation,saveDiary,setPhase,currentDraft,setDraft,diaryEntries}=useAppStore();
  const [isSaving,setIsSaving]=useState(false);
  const [tags,setTags]=useState<string[]>([]);
  const [tagInput,setTagInput]=useState('');
  const today=new Date().toLocaleDateString('ko-KR',{year:'numeric',month:'long',day:'numeric',weekday:'long'});
  const wE:Record<string,string>={sunny:'☀️',cloudy:'☁️',rainy:'🌧️',snowy:'❄️',windy:'💨',foggy:'🌫️'};
  const mE:Record<string,string>={happy:'😊',calm:'😌',tired:'😴',sad:'😢',excited:'🤩',anxious:'😟',angry:'😤',grateful:'🥹'};
  const related=useMemo(()=>diaryEntries.filter(e=>e.mood===conversation.mood||e.weather===conversation.weather).slice(0,2),[diaryEntries,conversation.mood,conversation.weather]);
  const addTag=(tag:string)=>{const t=tag.startsWith('#')?tag:`#${tag}`;if(!tags.includes(t)&&tags.length<8)setTags(p=>[...p,t]);setTagInput('');};

  return(
    <div style={{position:'fixed',inset:0,zIndex:10,display:'flex',alignItems:'center',justifyContent:'center',padding:'70px 24px 24px'}}>
      <motion.div initial={{opacity:0,scale:0.97,y:12}} animate={{opacity:1,scale:1,y:0}} transition={{duration:0.45,ease:[0.22,1,0.36,1]}}
        style={{width:'100%',maxWidth:600,background:'rgba(255,253,248,0.97)',borderRadius:18,overflow:'hidden',boxShadow:'0 8px 40px rgba(0,0,0,0.2)',border:'1.5px solid rgba(200,180,120,0.4)'}}>
        <div style={{background:'#3A5A30',padding:'14px 22px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div>
            <div style={{fontSize:11,color:'rgba(255,255,255,0.6)',marginBottom:3,fontFamily:'var(--font-hand)'}}>{today}</div>
            <div style={{display:'flex',gap:10,alignItems:'center'}}>
              <span style={{fontSize:18}}>{wE[conversation.weather||'']||'🌤'}</span>
              <span style={{fontSize:18}}>{mE[conversation.mood||'']||'😊'}</span>
              <span style={{fontSize:12,color:'rgba(255,255,255,0.8)',fontFamily:'var(--font-hand)'}}>{currentOrder.drink?.emoji} {currentOrder.drink?.name}</span>
            </div>
          </div>
          <span style={{fontSize:24,opacity:0.4}}>📖</span>
        </div>
        {related.length>0&&(
          <div style={{background:'rgba(90,130,70,0.08)',padding:'7px 18px',fontSize:11,color:'#6A7A50',borderBottom:'1px solid rgba(200,180,120,0.2)'}}>
            💡 비슷한 날의 일기: {related.map(e=>`${wE[e.weather]||''}${mE[e.mood]||''} ${e.date}`).join(' / ')}
          </div>
        )}
        <textarea value={currentDraft} onChange={e=>setDraft(e.target.value)}
          placeholder={`오늘 하루를 기록해보세요...\n\n${conversation.dayHighlight?`"${conversation.dayHighlight}"`:''}`}
          style={{width:'100%',minHeight:200,padding:'20px 22px',background:'transparent',border:'none',borderBottom:'1px solid rgba(200,180,120,0.2)',fontSize:15,lineHeight:2.1,color:'#2A1A0A',resize:'none',outline:'none',boxSizing:'border-box',backgroundImage:'repeating-linear-gradient(transparent, transparent calc(2.1em - 1px), rgba(180,150,80,0.18) calc(2.1em - 1px), rgba(180,150,80,0.18) 2.1em)'}}/>
        <div style={{padding:'10px 18px',borderBottom:'1px solid rgba(200,180,120,0.15)'}}>
          <div style={{display:'flex',flexWrap:'wrap',gap:5,marginBottom:7}}>
            {tags.map(t=>(
              <span key={t} style={{background:'#4A7A38',color:'white',borderRadius:20,padding:'3px 10px',fontSize:12,display:'flex',alignItems:'center',gap:4}}>
                {t}<button onClick={()=>setTags(p=>p.filter(x=>x!==t))} style={{background:'none',border:'none',cursor:'pointer',color:'rgba(255,255,255,0.7)',fontSize:13,padding:0}}>×</button>
              </span>
            ))}
          </div>
          <input value={tagInput} onChange={e=>setTagInput(e.target.value)}
            onKeyDown={e=>{if(e.key==='Enter'&&tagInput.trim()){e.preventDefault();addTag(tagInput.trim());}}}
            placeholder="# 태그 추가 (Enter)"
            style={{width:'100%',padding:'6px 12px',background:'rgba(0,0,0,0.04)',border:'1px solid rgba(200,180,120,0.3)',borderRadius:8,fontSize:12,color:'#2A1A0A',outline:'none',marginBottom:7}}/>
          <div style={{display:'flex',flexWrap:'wrap',gap:5}}>
            {SUGGESTED_TAGS.filter(t=>!tags.includes(t)).slice(0,10).map(t=>(
              <button key={t} onClick={()=>addTag(t)} style={{padding:'3px 9px',borderRadius:14,border:'1px solid rgba(180,150,80,0.3)',background:'rgba(90,130,70,0.07)',fontSize:11,cursor:'pointer',color:'#5A7A40'}}>{t}</button>
            ))}
          </div>
        </div>
        <div style={{padding:'12px 20px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <span style={{fontSize:11,color:'#A09070'}}>{currentDraft.length>0?`${currentDraft.length}자`:'일기를 작성해주세요'}{tags.length>0&&` · 태그 ${tags.length}개`}</span>
          <motion.button whileHover={{scale:1.03,y:-1}} whileTap={{scale:0.97}}
            onClick={()=>{if(!currentDraft.trim()||isSaving)return;setIsSaving(true);setTimeout(()=>{saveDiary(currentDraft,tags);setPhase('drink_served');},700);}}
            disabled={!currentDraft.trim()||isSaving}
            style={{padding:'10px 24px',background:currentDraft.trim()?'#3A5A30':'rgba(0,0,0,0.1)',border:'1.5px solid rgba(100,160,70,0.4)',borderRadius:24,color:'white',fontSize:14,fontWeight:700,cursor:currentDraft.trim()?'pointer':'not-allowed',opacity:isSaving?0.7:1}}>
            {isSaving?'저장 중...':'저장하고 음료 받기 ☕'}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

/* ─── Drink Served → explore ─── */
export function DrinkServedScreen() {
  const { currentOrder, setPhase, currentCharacterId } = useAppStore();
  return (
    <VNScene
      characterId={currentCharacterId}
      dialog={`주문하신 ${currentOrder.drink?.name} 나왔습니다! 🎉\n오늘 일기도 잘 저장됐어요. 카페를 자유롭게 둘러보세요 ☕`}
      choices={[
        { label: '🏡  카페 둘러보기', onClick: () => setPhase('explore') },
        { label: '📖  일기장 보기', onClick: () => useAppStore.getState().setSidebarOpen(true) },
      ]}
    />
  );
}
