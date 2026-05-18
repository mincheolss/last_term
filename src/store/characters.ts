export type CharacterId = 'yuri' | 'rea' | 'coco' | 'sol' | 'milo' | 'hana';
export type CharacterRarity = 'normal' | 'epic';

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  nameEn: string;
  role: string;
  icon: string;
  rarity: CharacterRarity;
  // Appearance weight — normal: 20 each (80% total), epic: 10 each (20% total)
  weight: number;
  accentColor: string;
  accentText: string;
  borderColor: string;
  greetings: string[];   // randomly picked, no time dependency
  book: {
    tagline: string;
    description: string;
    traits: string[];
    favoriteOrder: string;
    secretStory: string;
    quote: string;
  };
  palette: {
    hair: string;
    skin: string;
    outfit1: string;
    outfit2: string;
    accent: string;
    eyes: string;
  };
}

export const CHARACTERS: Record<CharacterId, CharacterProfile> = {
  /* ── NORMAL ── weight 20 each */
  yuri: {
    id: 'yuri', name: '유리', nameEn: 'Yuri', role: '요리사', icon: '🍳',
    rarity: 'normal', weight: 20,
    accentColor: '#3A5A30', accentText: '#F0F8E8', borderColor: 'rgba(100,160,70,0.5)',
    greetings: [
      '안녕하세요! 오늘도 맛있는 하루 제가 책임질게요 ☀️',
      '갓 구운 빵 냄새에 이끌려 오셨나요? 😊',
      '어서오세요! 오늘 뭐 드실지 골라볼까요?',
      '기다렸어요! 오늘의 추천 음료 들어볼래요?',
    ],
    book: {
      tagline: '매일 아침을 빵 굽는 향기로 채우는 소녀',
      description: '이 카페의 요리사. 새벽 5시에 일어나 매일 빵을 구워요. 손에 밀가루 묻히는 걸 좋아하고, 새로운 레시피 개발에 진심인 타입. 겉으로는 밝고 에너지 넘쳐 보이지만, 사실 완벽주의자라 스스로에게 엄격해요.',
      traits: ['새벽형 인간', '완벽주의자', '요리 덕후', '수다쟁이'],
      favoriteOrder: '카모마일 차 + 크림치즈 폼',
      secretStory: '원래 제빵사가 꿈이었는데, 이 카페를 우연히 들렀다가 주인에게 스카우트 됐어요. 지금도 빵집 오픈이 꿈이지만... 이 카페가 너무 좋아서 아직 못 떠나고 있어요.',
      quote: '"음식 하나에 정성을 다하면, 먹는 사람의 하루가 달라져요."',
    },
    palette: { hair: '#5A3018', skin: '#F4C8A0', outfit1: '#FAFAF8', outfit2: '#3A5A30', accent: '#F5C870', eyes: '#3A6830' },
  },

  rea: {
    id: 'rea', name: '레아', nameEn: 'Rea', role: '매니저', icon: '📋',
    rarity: 'normal', weight: 20,
    accentColor: '#2A4A6E', accentText: '#E8F4FF', borderColor: 'rgba(80,130,200,0.5)',
    greetings: [
      '오늘 하루는 잘 보내고 계신가요? 😊',
      '어서오세요. 오늘의 메뉴 도와드릴게요.',
      '음료 한 잔으로 재충전하러 오셨군요!',
      '무엇을 드릴까요? 딱 맞는 음료 추천해 드릴게요.',
    ],
    book: {
      tagline: '카페의 모든 것을 꿰뚫는 꼼꼼한 매니저',
      description: '카페의 매니저. 안경과 항상 들고 다니는 노트가 트레이드마크. 카페의 모든 운영을 완벽하게 관리하는 사람. 냉철해 보이지만 실은 손님들의 이름과 즐겨찾는 메뉴를 모두 기억하는 따뜻한 사람이에요.',
      traits: ['꼼꼼함', '기억력 천재', '커피 전문가', '은근 다정'],
      favoriteOrder: '아이스 아메리카노 (설탕 없음)',
      secretStory: '대학에서 경영학을 전공했지만 카페 일을 하면서 처음으로 "내 자리를 찾았다"는 느낌을 받았어요. 언젠가 이 카페를 이어받고 싶다는 꿈이 있어요.',
      quote: '"모든 손님에게는 저마다의 이야기가 있어요. 저는 그걸 기억하고 싶어요."',
    },
    palette: { hair: '#2A1E18', skin: '#F4C8A0', outfit1: '#4A6080', outfit2: '#F8F4F0', accent: '#C09040', eyes: '#3A5060' },
  },

  coco: {
    id: 'coco', name: '코코', nameEn: 'Coco', role: '바리스타', icon: '🍹',
    rarity: 'normal', weight: 20,
    accentColor: '#7A3A2A', accentText: '#FFF0E8', borderColor: 'rgba(180,100,60,0.5)',
    greetings: [
      '어서오세요! 오늘 특별한 음료 드려볼게요 ☕',
      '하루 마무리 음료로 뭐가 좋을까요?',
      '제가 특별하게 만들어 드릴게요!',
      '오늘은 어떤 이야기를 담아드릴까요?',
    ],
    book: {
      tagline: '노을이 지는 시간을 가장 사랑하는 바리스타',
      description: '저녁 시프트를 맡은 바리스타. 라테아트가 특기이고, 손님마다 다른 그림을 그려준다는 소문이 있어요. 자유로운 영혼의 소유자로, 여행 사진으로 가득 찬 카메라를 항상 들고 다녀요.',
      traits: ['라테아트 장인', '여행광', '노을 매니아', '즉흥적'],
      favoriteOrder: '카라멜 라테 (아이스, 얼음 많이)',
      secretStory: '원래 사진작가가 꿈이었어요. 세계 각지를 돌아다니다가 포르투갈의 작은 카페에서 바리스타를 만났고, 그 사람에게 커피를 배웠어요. 언젠가 여행하며 카페를 여는 게 꿈이에요.',
      quote: '"커피 한 잔에도 이야기가 담겨있어요. 오늘 어떤 이야기를 담아드릴까요?"',
    },
    palette: { hair: '#8B4A18', skin: '#F0C090', outfit1: '#2A3050', outfit2: '#C08040', accent: '#E0A030', eyes: '#7A4A18' },
  },

  hana: {
    id: 'hana', name: '하나', nameEn: 'Hana', role: '플로리스트 알바', icon: '🌸',
    rarity: 'normal', weight: 20,
    accentColor: '#8A3050', accentText: '#FFE8F4', borderColor: 'rgba(200,80,120,0.5)',
    greetings: [
      '어서오세요! 오늘도 꽃처럼 싱그러운 하루 보내세요 🌸',
      '꽃 냄새 좋죠? 오늘 납품하고 잠깐 카운터 보고 있어요!',
      '아침 이슬이 맺힌 꽃처럼, 싱그럽게 시작해요!',
      '어떤 음료로 드릴까요? 제가 활짝 웃으며 만들어 드릴게요 😊',
    ],
    book: {
      tagline: '꽃을 닮은 이른 아침의 임시 바리스타',
      description: '근처 꽃집을 운영하면서 카페에 꽃을 납품하는 아르바이트생. 원래 바리스타가 아닌데 유리가 바쁘면 대신 카운터를 지켜요. 꽃 이야기라면 몇 시간도 할 수 있는 꽃 덕후. 밝고 에너지 넘치는 성격으로 카페 분위기를 환하게 만들어줘요.',
      traits: ['꽃 전문가', '아침형 인간', '수다쟁이', '따뜻한 미소'],
      favoriteOrder: '딸기 에이드 (얼음 가득, 덜 달게)',
      secretStory: '꽃집 창업 자금을 모으려고 이 카페에서 알바를 시작했는데, 벌써 2년째예요. 카페 사람들이 너무 좋아서 꽃집이 잘 돼도 계속 오고 싶다는 생각을 해요.',
      quote: '"꽃은 말이 없지만, 있는 것만으로도 공간이 달라지잖아요. 사람도 마찬가지예요."',
    },
    palette: { hair: '#C07050', skin: '#F8D0B0', outfit1: '#F0E8F8', outfit2: '#E080A0', accent: '#F0A0C0', eyes: '#C04878' },
  },

  /* ── EPIC ── weight 10 each (각 10% = 총 20%) */
  sol: {
    id: 'sol', name: '솔', nameEn: 'Sol', role: '야간 바리스타 ✦', icon: '🌙',
    rarity: 'epic', weight: 10,
    accentColor: '#1A1E40', accentText: '#C8D4FF', borderColor: 'rgba(100,110,200,0.5)',
    greetings: [
      '어서오세요... 오늘 밤 분위기가 좋네요 🌙',
      '달빛 아래서 한 잔 어떠세요?',
      '오늘 하루 수고하셨어요. 어떤 음료가 좋을까요?',
      '조용한 카페, 마음에 드세요? 오래 계셔도 좋아요.',
    ],
    book: {
      tagline: '밤의 카페를 지키는 조용하고 깊은 청년',
      description: '야간 시프트를 담당하는 바리스타. 말수가 적지만 음악 취향이 독특하고, 카페에 항상 좋은 재즈를 틀어준다고 유명해요. 책을 읽는 걸 좋아하고, 카페 문을 닫으면 혼자 소설을 쓴다는 소문이 있어요.',
      traits: ['야행성', '음악 수집가', '독서광', '비밀주의'],
      favoriteOrder: '콜드브루 (얼음 없음)',
      secretStory: '소설을 쓰고 있어요. 밤마다 손님들을 관찰하며 영감을 얻는다고 해요. 언젠가 이 카페를 배경으로 한 소설을 출판하는 게 꿈이에요. 아직 아무에게도 말하지 않은 비밀이에요.',
      quote: '"밤은 낮에 할 수 없는 생각을 할 수 있는 시간이에요."',
    },
    palette: { hair: '#1A1A2A', skin: '#E8C4A0', outfit1: '#1A2040', outfit2: '#6070A0', accent: '#8090D0', eyes: '#4050A0' },
  },

  milo: {
    id: 'milo', name: '밀로', nameEn: 'Milo', role: '새벽 주방장 ✦', icon: '🌅',
    rarity: 'epic', weight: 10,
    accentColor: '#4A2A5A', accentText: '#F0D8FF', borderColor: 'rgba(150,80,180,0.5)',
    greetings: [
      '왔군요... 오늘 어떤 하루를 보내셨나요? ✨',
      '조용히 앉아 계셔도 괜찮아요. 음료 뭘 드릴까요?',
      '이 카페엔 비밀이 있어요. 오늘 음료를 마시면서 천천히 찾아봐요.',
      '반가워요. 어떤 음료로 드릴까요?',
    ],
    book: {
      tagline: '잠든 세상에서 홀로 카페를 준비하는 새벽의 요리사',
      description: '새벽에 카페를 준비하는 주방장. 아무도 없는 카페를 혼자 지키며 그 날의 재료를 준비해요. 말이 없고 신비로운 분위기지만, 손님들에게만큼은 특별히 다정해요. 만드는 음료 하나하나에 의미를 담는 타입이에요.',
      traits: ['새벽 수호자', '신비로운', '손이 느리고 정성스러운', '고양이 집사'],
      favoriteOrder: '루이보스 차 (따뜻하게, 꿀 조금)',
      secretStory: '고양이 세 마리를 키우고 있어요. 카페 창고에 몰래 들어오는 길고양이를 못 쫓아내서 밥을 주다가 입양하게 됐어요. 이름은 각각 새벽, 별, 달이에요.',
      quote: '"새벽은 어제와 오늘 사이의 틈새예요. 여기선 누구든 솔직해질 수 있어요."',
    },
    palette: { hair: '#2A1830', skin: '#ECC4A0', outfit1: '#2A2040', outfit2: '#8050A0', accent: '#C080D0', eyes: '#6040A0' },
  },
};

/* ── Weighted random character selection ──
   Total weight = 20+20+20+20+10+10 = 100
   Normal (yuri/rea/coco/hana): 20% each = 80% total
   Epic  (sol/milo):            10% each = 20% total
*/
const CHAR_IDS = Object.keys(CHARACTERS) as CharacterId[];
const TOTAL_WEIGHT = CHAR_IDS.reduce((sum, id) => sum + CHARACTERS[id].weight, 0);

export function getRandomCharacter(): CharacterId {
  let rand = Math.random() * TOTAL_WEIGHT;
  for (const id of CHAR_IDS) {
    rand -= CHARACTERS[id].weight;
    if (rand <= 0) return id;
  }
  return CHAR_IDS[0];
}

export function getCharacterGreeting(char: CharacterProfile): string {
  return char.greetings[Math.floor(Math.random() * char.greetings.length)];
}

// Keep for backward compat (used in some screens)
export function getCharacterByHour(_hour: number): CharacterId {
  return getRandomCharacter();
}
