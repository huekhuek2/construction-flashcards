export type VocabularyItem = {
  id: string;
  category: string;
  japanese: string;
  reading: string;
  korean: string;
  meaning: string;
};

export const vocabulary: VocabularyItem[] = [
  // 1. 현장 기본 및 안전
  { id: '1-1', category: '현장 기본 및 안전', japanese: '現場', reading: 'げんば (Genba)', korean: '겐바', meaning: '현장' },
  { id: '1-2', category: '현장 기본 및 안전', japanese: '安全第一', reading: 'あんぜんだいいち (Anzen Daiichi)', korean: '안젠다이이치', meaning: '안전제일' },
  { id: '1-3', category: '현장 기본 및 안전', japanese: '朝礼', reading: 'ちょうれい (Chorei)', korean: '쵸레이', meaning: '아침 조회' },
  { id: '1-4', category: '현장 기본 및 안전', japanese: '危険', reading: 'きけん (Kiken)', korean: '키켄', meaning: '위험' },
  { id: '1-5', category: '현장 기본 및 안전', japanese: '注意', reading: 'ちゅうい (Chui)', korean: '츄이', meaning: '주의' },
  { id: '1-6', category: '현장 기본 및 안전', japanese: 'ヘルメット', reading: 'へるめっと (Herumetto)', korean: '헤루멧토', meaning: '안전모' },
  { id: '1-7', category: '현장 기본 및 안전', japanese: '安全帯', reading: 'あんぜんたい (Anzentai)', korean: '안젠타이', meaning: '안전벨트 (안전대)' },
  { id: '1-8', category: '현장 기본 및 안전', japanese: '足場', reading: 'あしば (Ashiba)', korean: '아시바', meaning: '비계, 작업 발판' },
  { id: '1-9', category: '현장 기본 및 안전', japanese: 'KY / 危険予知', reading: 'きけんよち (Kiken Yochi)', korean: '키켄요치', meaning: '위험예지 (KY)' },
  { id: '1-10', category: '현장 기본 및 안전', japanese: '職長', reading: 'しょくちょう (Shokucho)', korean: '쇼쿠쵸', meaning: '작업반장, 직장' },

  // 2. 용접
  { id: '2-1', category: '용접', japanese: '溶接', reading: 'ようせつ (Yosetsu)', korean: '요-세츠', meaning: '용접' },
  { id: '2-2', category: '용접', japanese: 'アーク溶接', reading: 'あーくようせつ (Aku Yosetsu)', korean: '아-쿠요-세츠', meaning: '아크 용접' },
  { id: '2-3', category: '용접', japanese: '溶接機', reading: 'ようせつき (Yosetsuki)', korean: '요-세츠키', meaning: '용접기' },
  { id: '2-4', category: '용접', japanese: 'トーチ', reading: 'とーち (Tochi)', korean: '토-치', meaning: '토치' },
  { id: '2-5', category: '용접', japanese: '溶接棒', reading: 'ようせつぼう (Yosetsubo)', korean: '요-세츠보-', meaning: '용접봉' },
  { id: '2-6', category: '용접', japanese: 'スラグ', reading: 'すらぐ (Suragu)', korean: '스라구', meaning: '슬래그 (용접 찌꺼기)' },
  { id: '2-7', category: '용접', japanese: '火花', reading: 'ひばな (Hibana)', korean: '히바나', meaning: '불꽃' },
  { id: '2-8', category: '용접', japanese: '保護面', reading: 'ほごめん (Hogomen)', korean: '호고멘', meaning: '보호면 (용접면)' },
  { id: '2-9', category: '용접', japanese: '開先', reading: 'かいさき (Kaisaki)', korean: '카이사키', meaning: '개선 (용접 홈)' },
  { id: '2-10', category: '용접', japanese: 'グラインダー', reading: 'ぐらいんだー (Gurainda)', korean: '구라인다-', meaning: '그라인더 (연마기)' },

  // 3. 배관
  { id: '3-1', category: '배관', japanese: '配管', reading: 'はいかん (Haikan)', korean: '하이칸', meaning: '배관' },
  { id: '3-2', category: '배관', japanese: 'パイプ', reading: 'ぱいぷ (Paipu)', korean: '파이푸', meaning: '파이프' },
  { id: '3-3', category: '배관', japanese: 'バルブ', reading: 'ばるぶ (Barubu)', korean: '바루부', meaning: '밸브' },
  { id: '3-4', category: '배관', japanese: '継手', reading: 'つぎて (Tsugite)', korean: '츠기테', meaning: '이음쇠, 조인트' },
  { id: '3-5', category: '배관', japanese: 'フランジ', reading: 'ふらんじ (Furanji)', korean: '후란지', meaning: '플랜지' },
  { id: '3-6', category: '배관', japanese: '水漏れ', reading: 'みずもれ (Mizumore)', korean: '미즈모레', meaning: '누수 (물이 샘)' },
  { id: '3-7', category: '배관', japanese: 'パイプレンチ', reading: 'ぱいぷれんち (Paipurenchi)', korean: '파이푸렌치', meaning: '파이프 렌치' },
  { id: '3-8', category: '배관', japanese: 'シールテープ', reading: 'しーるてーぷ (Shirutepu)', korean: '시-루테-푸', meaning: '씰 테이프' },
  { id: '3-9', category: '배관', japanese: '寸法', reading: 'すんぽう (Sunpo)', korean: '슨포-', meaning: '치수, 사이즈' },
  { id: '3-10', category: '배관', japanese: '配管工', reading: 'はいかんこう (Haikanko)', korean: '하이칸코-', meaning: '배관공' },

  // 4. 철골
  { id: '4-1', category: '철골', japanese: '鉄骨', reading: 'てっこつ (Tekkotsu)', korean: '텟코츠', meaning: '철골' },
  { id: '4-2', category: '철골', japanese: 'ボルト', reading: 'ぼると (Boruto)', korean: '보루토', meaning: '볼트' },
  { id: '4-3', category: '철골', japanese: 'ナット', reading: 'なっと (Natto)', korean: '낫토', meaning: '너트' },
  { id: '4-4', category: '철골', japanese: '鉄筋', reading: 'てっきん (Tekkin)', korean: '텍킨', meaning: '철근' },
  { id: '4-5', category: '철골', japanese: 'H鋼', reading: 'えいちこう (Eichiko)', korean: '에이치코-', meaning: 'H빔 (H형강)' },
  { id: '4-6', category: '철골', japanese: 'クレーン', reading: 'くれーん (Kuren)', korean: '쿠레-ン', meaning: '크레인' },
  { id: '4-7', category: '철골', japanese: '玉掛け', reading: 'たまがけ (Tamagake)', korean: '타마가케', meaning: '줄걸이 작업' },
  { id: '4-8', category: '철골', japanese: 'トルクレンチ', reading: 'とるくれんち (Torukurenchi)', korean: '토루쿠렌치', meaning: '토크 렌치' },
  { id: '4-9', category: '철골', japanese: '締め付け', reading: 'しめつけ (Shimetsuke)', korean: '시메츠케', meaning: '조임, 체결' },
  { id: '4-10', category: '철골', japanese: '梁', reading: 'はり (Hari)', korean: '하리', meaning: '보 (가로대)' },

  // 5. 공구 및 작업 동사
  { id: '5-1', category: '공구 및 작업 동사', japanese: '工具', reading: 'こうぐ (Kogu)', korean: '코-구', meaning: '공구' },
  { id: '5-2', category: '공구 및 작업 동사', japanese: 'ハンマー', reading: 'はんまー (Hanma)', korean: '함마-', meaning: '망치' },
  { id: '5-3', category: '공구 및 작업 동사', japanese: '番線', reading: 'ばんせん (Bansen)', korean: '반센', meaning: '굵은 철사 (반생이)' },
  { id: '5-4', category: '공구 및 작업 동사', japanese: 'シノ', reading: 'しの (Shino)', korean: '시노', meaning: '시노 (철사 엮는 공구)' },
  { id: '5-5', category: '공구 및 작업 동사', japanese: 'スケール / メジャー', reading: 'すけーる (Sukeru) / めじゃー (Mejya)', korean: '스케-루 / 메쟈-', meaning: '줄자' },
  { id: '5-6', category: '공구 및 작업 동사', japanese: '片付ける', reading: 'かたづける (Katazukeru)', korean: '카타즈케루', meaning: '정리하다, 치우다' },
  { id: '5-7', category: '공구 및 작업 동사', japanese: '運ぶ', reading: 'はこぶ (Hakobu)', korean: '하코부', meaning: '나르다, 운반하다' },
  { id: '5-8', category: '공구 및 작업 동사', japanese: '切る', reading: 'きる (Kiru)', korean: '키루', meaning: '자르다' },
  { id: '5-9', category: '공구 및 작업 동사', japanese: '測る', reading: 'はかる (Hakaru)', korean: '하카루', meaning: '재다, 측정하다' },
  { id: '5-10', category: '공구 및 작업 동사', japanese: 'ご安全に!', reading: 'ごあんぜんに (Goanzen-ni)', korean: '고안젠니!', meaning: '안전하십시오!' },
];
