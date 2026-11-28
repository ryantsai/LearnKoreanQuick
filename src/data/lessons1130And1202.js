import { decomposeHangulWord } from "../utils/hangul.js";

const words = (entries, partOfSpeech = "noun") => entries.map(([text, roman, zh]) => ({
  text, roman, zh, partOfSpeech, syllables: decomposeHangulWord(text, roman),
}));

const every = words([
  ["날마다", "nal-ma-da", "每天"],
  ["사람마다", "sa-ram-ma-da", "每個人"],
  ["밤마다", "bam-ma-da", "每晚"],
  ["아침마다", "a-chim-ma-da", "每天早上"],
  ["나라마다", "na-ra-ma-da", "每個國家"],
], "expression");

const when = words([
  ["먹을 때", "meo-geul- -ttae", "吃的時候"],
  ["읽을 때", "il-geul- -ttae", "讀的時候"],
  ["입을 때", "i-beul- -ttae", "穿的時候"],
  ["갈 때", "gal- -ttae", "去的時候"],
  ["공부할 때", "gong-bu-hal- -ttae", "讀書的時候"],
], "expression");

const time = words([
  ["작년", "jang-nyeon", "去年"],
  ["올해", "ol-hae", "今年"],
  ["내년", "nae-nyeon", "明年"],
  ["지난주", "ji-nan-ju", "上週"],
  ["이번 주", "i-beon- -ju", "這週"],
  ["다음 주", "da-eum- -ju", "下週"],
  ["지난달", "ji-nan-dal", "上個月"],
  ["이번 달", "i-beon- -dal", "這個月"],
  ["다음 달", "da-eum- -dal", "下個月"],
  ["얼마 전에", "eol-ma- -jeo-ne", "不久之前"],
  ["아까", "a-kka", "剛剛"],
  ["얼마 후에", "eol-ma- -hu-e", "不久之後"],
  ["이따가", "i-tta-ga", "等一下"],
]);

const study = words([
  ["밤", "bam", "夜晚"],
  ["아침", "a-chim", "早上"],
  ["나라", "na-ra", "國家"],
  ["성격", "seong-kkyeok", "個性"],
  ["문화", "mun-hwa", "文化"],
  ["단어", "da-neo", "單字"],
  ["연습", "yeon-seup", "練習"],
]);

const written = words([
  ["오빠에게", "o-ppa-e-ge", "給哥哥（女性稱呼）"],
  ["친구에게", "chin-gu-e-ge", "給朋友"],
  ["언니에게", "eon-ni-e-ge", "給姊姊（女性稱呼）"],
  ["민준에게", "min-ju-ne-ge", "給敏俊"],
], "expression");

const spoken = words([
  ["동생한테", "dong-saeng-han-te", "給弟弟或妹妹"],
  ["조카한테", "jo-ka-han-te", "給姪子女或外甥子女"],
  ["친구한테", "chin-gu-han-te", "給朋友"],
  ["후배한테", "hu-bae-han-te", "給學弟妹或後輩"],
], "expression");

const post = words([
  ["우체국", "u-che-guk", "郵局"],
  ["우체부", "u-che-bu", "郵差"],
  ["우체통", "u-che-tong", "郵筒"],
  ["우표", "u-pyo", "郵票"],
  ["우편봉투", "u-pyeon-bong-tu", "信封"],
  ["택배", "taek-ppae", "宅配"],
  ["박스", "bak-sseu", "箱子"],
  ["소포", "so-po", "包裹"],
  ["일반우편", "il-ban-u-pyeon", "普通郵件"],
  ["등기우편", "deung-gi-u-pyeon", "掛號郵件"],
  ["항공편", "hang-gong-pyeon", "空運"],
  ["선편", "seon-pyeon", "船運"],
]);

const gifts = words([
  ["편지", "pyeon-ji", "信"],
  ["선물", "seon-mul", "禮物"],
  ["반지", "ban-ji", "戒指"],
  ["용돈", "yong-don", "零用錢"],
  ["운동화", "un-dong-hwa", "運動鞋"],
  ["구두", "gu-du", "皮鞋"],
  ["청첩장", "cheong-cheop-jjang", "喜帖"],
  ["홍삼", "hong-sam", "紅蔘"],
  ["가족", "ga-jok", "家人"],
]);

const conversationWords = words([
  ["관우", "gwa-nu", "冠宇"],
  ["씨", "ssi", "先生／小姐"],
  ["한국어를", "han-gu-geo-reul", "韓語（受詞）"],
  ["공부합니까", "gong-bu-ham-ni-kka", "學習嗎"],
  ["아니요", "a-ni-yo", "不"],
  ["시간이", "si-ga-ni", "時間（主格）"],
  ["있을", "i-sseul", "有（修飾 때）"],
  ["때만", "ttae-man", "只有在……的時候"],
  ["공부해요", "gong-bu-hae-yo", "學習"],
  ["그래요", "geu-rae-yo", "是嗎"],
  ["그러면", "geu-reo-myeon", "那麼"],
  ["왜", "wae", "為什麼"],
  ["이렇게", "i-reo-ke", "這麼"],
  ["잘해요", "jal-hae-yo", "做得好"],
  ["단어를", "da-neo-reul", "單字（受詞）"],
  ["많이", "ma-ni", "很多"],
  ["외우고", "oe-u-go", "背誦並且"],
  ["연습을", "yeon-seu-beul", "練習（受詞）"],
  ["하기", "ha-gi", "做（名詞形）"],
  ["때문이에요", "ttae-mu-ni-e-yo", "是因為……"],
  ["민준", "min-jun", "敏俊"],
  ["씨는", "ssi-neun", "先生／小姐（主題）"],
  ["중국어를", "jung-gu-geo-reul", "中文（受詞）"],
  ["가끔", "ga-kkeum", "偶爾"],
  ["해요", "hae-yo", "做"],
  ["이", "i", "這"],
  ["근처에는", "geun-cheo-e-neun", "在這附近"],
  ["우체국이", "u-che-gu-gi", "郵局（主格）"],
  ["있어요", "i-sseo-yo", "有"],
  ["없어요", "eop-sseo-yo", "沒有"],
  ["그렇지만", "geu-reo-chi-man", "但是"],
  ["편의점", "pyeo-nui-jeom", "便利商店"],
  ["앞에", "a-pe", "在前面"],
  ["보내요", "bo-nae-yo", "寄送"],
  ["가족에게", "ga-jo-ge-ge", "給家人"],
  ["소포를", "so-po-reul", "包裹（受詞）"],
  ["보내려고", "bo-nae-ryeo-go", "打算寄送"],
  ["지하철", "ji-ha-cheol", "地鐵"],
  ["역", "yeok", "車站"],
  ["근처에", "geun-cheo-e", "在附近"],
  ["고마워요", "go-ma-wo-yo", "謝謝"],
], "expression");

const lexicon = new Map([...every, ...post, ...gifts, ...conversationWords].map((word) => [word.text, word]));

function line(speaker, ko, zh) {
  const tokens = ko.match(/[가-힣]+/gu).map((text) => {
    const word = lexicon.get(text);
    if (!word) throw new Error(`Missing dialogue word: ${text}`);
    return word;
  });
  return { speaker, ko, zh, tokens };
}

const prompt = (page, ko, zh, pattern) => ({ page: `第 ${page} 頁`, ko, zh, pattern });
const review = (answer) => ({ value: answer.zh, answer });

export const lesson1130 = {
  id: "b1-34", label: "初級1-34", titleKo: "날마다 한국어를 공부합니까?", titleZh: "每天都讀韓文嗎？",
  theme: "學習習慣與時間", heroEmoji: "📚", sourcePdf: "docs/lessons/new/1130.pdf",
  dialogues: [{ title: "本課對話：每天都讀韓文嗎？", lines: [
    line("민준", "관우 씨, 날마다 한국어를 공부합니까?", "冠宇先生，你每天都讀韓文嗎？"),
    line("관우", "아니요, 시간이 있을 때만 공부해요.", "不，我只有在有時間的時候才讀。"),
    line("민준", "그래요? 그러면 왜 이렇게 잘해요?", "是嗎？那你為什麼說得這麼好？"),
    line("관우", "단어를 많이 외우고 연습을 많이 하기 때문이에요. 민준 씨는 날마다 중국어를 공부해요?", "因為我背很多單字，也常常練習。敏俊先生每天都讀中文嗎？"),
    line("민준", "아니요, 가끔 해요.", "不，我偶爾讀。"),
  ] }],
  vocabulary: [...time, ...study, ...words([
    ["외우다", "oe-u-da", "背誦"], ["다르다", "da-reu-da", "不同"],
  ], "predicate"), ...words([["가끔", "ga-kkeum", "偶爾"], ["자주", "ja-ju", "經常"]], "expression")],
  guide: {
    label: "마다、(으)ㄹ 때", title: "說明頻率與動作發生的時機",
    hint: "名詞後接 마다 表示「每……」。動詞詞幹後接 -(으)ㄹ 때 表示「做某事的時候」。",
    sections: [
      { heading: "第 3 頁｜名詞 + 마다", words: every },
      { heading: "第 6 頁｜動詞 + (으)ㄹ 때", words: when },
      { heading: "第 9 頁｜年、週、月與前後", words: time },
    ],
    practice: {
      heading: "時間與習慣練習", hint: "先用韓文說出時間，再用自己的作息回答。", valueSuffix: "",
      items: [...every, ...when].map(review),
      prompts: [
        prompt(5, "운동 자주 해요?", "你常運動嗎？", "네, ______."),
        prompt(5, "야식을 자주 먹어요?", "你常吃宵夜嗎？", "네, ______."),
        prompt(5, "수영을 자주 해요?", "你常游泳嗎？", "네, ______."),
        prompt(5, "한국 문화와 대만 문화가 많이 다릅니까?", "韓國和台灣的文化差異很大嗎？", "그렇습니다. ______."),
        prompt(8, "언제 음악을 듣습니까?", "你什麼時候聽音樂？", "공부하다 → ______"),
        prompt(8, "언제 친구를 만났어요?", "你什麼時候見到朋友？", "저녁을 먹다 → ______"),
        prompt(8, "동생이 언제 집에 왔어요?", "弟弟或妹妹什麼時候回家的？", "책을 읽다 → ______"),
        prompt(8, "언제 한국어를 공부해요?", "你什麼時候讀韓文？", "시간이 있다 → ______"),
        prompt(10, "언제부터 한국어를 공부했어요?", "你從什麼時候開始學韓文？"),
        prompt(10, "언제 한국에 갑니까?", "你什麼時候去韓國？"),
        prompt(10, "언제 시간이 있어요? 같이 영화를 봐요.", "你什麼時候有空？一起看電影吧。"),
        prompt(10, "많이 기다렸어요?", "你等很久了嗎？", "아니요, ______ 왔어요."),
        prompt(12, "날마다 한국어를 공부합니까?", "你每天都讀韓文嗎？"),
        prompt(12, "날마다 운동을 합니까?", "你每天都運動嗎？"),
        prompt(12, "언제 TV를 봅니까?", "你什麼時候看電視？"),
        prompt(12, "언제 쇼핑을 합니까?", "你什麼時候去購物？"),
      ],
    },
    references: [
      { heading: "第 4 頁｜마다 例句", entries: [
        { label: "날마다 공원에서 운동을 합니다.", text: "每天在公園運動。" },
        { label: "사람마다 성격이 다릅니다.", text: "每個人的個性都不同。" },
        { label: "밤마다 야식을 먹습니다.", text: "每晚都吃宵夜。" },
        { label: "아침마다 수영장에서 수영을 해요.", text: "每天早上都在游泳池游泳。" },
        { label: "나라마다 문화가 다릅니다.", text: "每個國家的文化都不同。" },
      ] },
      { heading: "第 7 頁｜(으)ㄹ 때 例句", entries: [
        { label: "저녁 먹을 때 친구를 만났어요.", text: "吃晚餐時遇到了朋友。" },
        { label: "책을 읽을 때 동생이 집에 왔어요.", text: "我看書時，弟弟或妹妹回家了。" },
        { label: "옷을 입을 때 전화가 왔어요.", text: "穿衣服時，電話響了。" },
        { label: "학교에 갈 때 연락줘요.", text: "去學校時請聯絡我。" },
        { label: "공부할 때 음악을 듣지 마세요.", text: "讀書時請不要聽音樂。" },
      ] },
    ],
    sourceNotes: [{ heading: "選擇語尾", lines: [
      "詞幹以子音結尾時接 -을 때，如 먹다 → 먹을 때。母音結尾接 -ㄹ 때，如 가다 → 갈 때。ㄹ 結尾直接加 때，如 살다 → 살 때。",
      "在 때 後加 만 可以限定時間。시간이 있을 때만 공부해요 表示「只有在有時間時才讀書」。",
    ] }],
  },
};

export const lesson1202 = {
  id: "b1-35", label: "初級1-35", titleKo: "가족에게 소포를 보내려고 합니다.", titleZh: "打算寄包裹給家人。",
  theme: "授予對象與郵務", heroEmoji: "📦", sourcePdf: "docs/lessons/new/1202.pdf",
  dialogues: [{ title: "本課對話：寄包裹給家人", lines: [
    line("민준", "이 근처에는 우체국이 있어요?", "這附近有郵局嗎？"),
    line("관우", "우체국 없어요. 그렇지만 편의점 앞에 우체통 있어요. 편지 보내요?", "沒有郵局，不過便利商店前面有郵筒。你要寄信嗎？"),
    line("민준", "아니요. 가족에게 소포를 보내려고 해요.", "不，我打算寄包裹給家人。"),
    line("관우", "그러면 지하철 역 근처에 우체국이 있어요.", "那麼，地鐵站附近有一間郵局。"),
    line("민준", "그래요? 고마워요.", "是嗎？謝謝。"),
  ] }],
  vocabulary: [...post, ...gifts, ...words([
    ["보내다", "bo-nae-da", "寄送"], ["고백하다", "go-bae-ka-da", "告白"],
    ["가르쳐 주다", "ga-reu-chyeo- -ju-da", "教導"], ["필요하다", "pi-ryo-ha-da", "需要"],
    ["고맙다", "go-map-tta", "感謝"],
  ], "predicate")],
  guide: {
    label: "에게、한테", title: "指出收件人與接受動作的對象",
    hint: "把 에게 或 한테 接在人名或稱謂後，表示東西給誰、話對誰說。에게 常見於書面，한테 常用於口語。",
    sections: [
      { heading: "第 3 頁｜名詞 + 에게", words: written },
      { heading: "第 6 頁｜名詞 + 한테", words: spoken },
      { heading: "第 9 頁｜郵局與寄送方式", words: post },
    ],
    practice: {
      heading: "收件人與郵務練習", hint: "先說出授予對象，再說明想寄的物品。", valueSuffix: "",
      items: [...written, ...spoken].map(review),
      prompts: [
        prompt(5, "누구에게 편지를 보냅니까?", "你寄信給誰？"),
        prompt(5, "왜 선물을 샀어요?", "你為什麼買禮物？", "______려고 합니다."),
        prompt(5, "이 크리스마스 카드는 누구에게 줍니까?", "這張聖誕卡要給誰？"),
        prompt(5, "왜 반지를 샀습니까?", "你為什麼買戒指？"),
        prompt(8, "누구한테 카드를 보냅니까?", "你寄卡片給誰？"),
        prompt(8, "왜 구두를 샀어요?", "你為什麼買皮鞋？"),
        prompt(8, "이 청첩장은 누구한테 주려고 해요?", "你打算把這張喜帖給誰？"),
        prompt(8, "왜 홍삼을 샀습니까?", "你為什麼買紅蔘？"),
        prompt(10, "카드를 보내려고 합니다. ______", "你要寄卡片。根據對方的回答，補上問路的句子。", "백화점 옆에 있습니다."),
        prompt(10, "소포를 보내려고 합니다. 어떤 거 더 빠릅니까?", "比較空運和海運的速度。", "______"),
        prompt(10, "택배를 보내려고 합니다. ______이/가 있습니까?", "要寄宅配。填入可以買來裝東西的物品。", "네, 한 개에 2000원입니다."),
        prompt(10, "요금이 너무 비쌉니다. 그러면 ______으로 보내세요. 하지만 시간 좀 걸려요.", "費用太貴。填入較便宜但較慢的寄送方式。"),
        prompt(12, "카드를 왜 샀어요?", "你為什麼買卡片？"),
        prompt(12, "편지를 보낼 때 뭐 필요해요?", "寄信時需要什麼？", "봉투하고 ______"),
        prompt(12, "왜 구두를 샀어요?", "你為什麼買皮鞋？", "동생 ______"),
        prompt(12, "왜 한국어로 편지를 씁니까?", "你為什麼用韓文寫信？", "______려고 합니다."),
      ],
    },
    references: [
      { heading: "第 4 頁｜에게 例句", entries: [
        { label: "오빠에게 고백했습니다.", text: "我向那位哥哥告白了。" },
        { label: "친구에게 편지를 보냈습니다.", text: "我寄了信給朋友。" },
        { label: "언니에게 선물을 주었어요.", text: "我送了禮物給姊姊。" },
        { label: "민준에게 그 일을 말합니다.", text: "我把那件事告訴敏俊。" },
      ] },
      { heading: "第 7 頁｜한테 例句", entries: [
        { label: "동생한테 용돈을 주었어요.", text: "我給了弟弟或妹妹零用錢。" },
        { label: "조카한테 운동화를 선물했어요.", text: "我買了運動鞋送給姪子女或外甥子女。" },
        { label: "친구한테 한국어를 가르쳐 줘요.", text: "我教朋友韓文。" },
        { label: "후배한테 사진을 보내려고 합니다.", text: "我打算把照片寄給學弟妹。" },
      ] },
    ],
    sourceNotes: [{ heading: "說出寄送的對象和目的", lines: [
      "寄給誰放在 에게 或 한테 前面，寄什麼用 을／를 標記。친구에게 편지를 보냅니다 表示「寄信給朋友」。",
      "보내다 加上 -려고 하다 成為 보내려고 하다，表示打算寄送。標題使用正式語尾 합니다，對話中使用 해요。",
    ] }],
  },
};
