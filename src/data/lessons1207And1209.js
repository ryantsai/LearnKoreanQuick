import { decomposeHangulWord } from "../utils/hangul.js";

const words = (entries, partOfSpeech) => entries.map(([text, roman, zh]) => ({
  text, roman, zh, partOfSpeech, syllables: decomposeHangulWord(text, roman),
}));

const intent = words([
  ["먹겠습니다", "meok-kket-sseum-ni-da", "我要吃"],
  ["오겠습니다", "o-get-sseum-ni-da", "我會來"],
  ["가겠습니다", "ga-get-sseum-ni-da", "我會去"],
  ["뵙겠습니다", "boep-kket-sseum-ni-da", "我會拜見您"],
  ["공부하겠습니다", "gong-bu-ha-get-sseum-ni-da", "我會用功讀書"],
], "predicate");

const inference = words([
  ["피곤하겠습니다", "pi-gon-ha-get-sseum-ni-da", "想必很累"],
  ["좋겠습니다", "jo-ket-sseum-ni-da", "想必很好"],
  ["아프겠어요", "a-peu-ge-sseo-yo", "一定很痛吧"],
  ["맛있겠어요", "ma-sit-kke-sseo-yo", "看起來很好吃"],
], "predicate");

const greetings = words([
  ["처음 뵙겠습니다", "cheo-eum- -boep-kket-sseum-ni-da", "初次見面"],
  ["잘 먹겠습니다", "jal- -meok-kket-sseum-ni-da", "我開動了"],
  ["먼저 실례하겠습니다", "meon-jeo- -sil-lye-ha-get-sseum-ni-da", "我先失陪了"],
  ["말씀 좀 묻겠습니다", "mal-sseum- -jom- -mut-kket-sseum-ni-da", "想請問您一件事"],
  ["다녀오겠습니다", "da-nyeo-o-get-sseum-ni-da", "我出門了"],
], "expression");

const exam = words([
  ["한국어능력시험", "han-gu-geo-neung-nyeok-ssi-heom", "韓語能力測驗"],
  ["시험", "si-heom", "考試"],
  ["성적", "seong-jeok", "成績"],
  ["냄새", "naem-sae", "氣味"],
  ["하와이", "ha-wa-i", "夏威夷"],
  ["기분", "gi-bun", "心情"],
], "noun");

const examActions = words([
  ["시험을 보다", "si-heo-meul- -bo-da", "參加考試"],
  ["통과하다", "tong-gwa-ha-da", "通過"],
  ["뵙다", "boep-tta", "拜見（長輩）"],
  ["드시다", "deu-si-da", "吃、喝（敬語）"],
  ["피곤하다", "pi-gon-ha-da", "疲累"],
], "predicate");

const adverbs = words([
  ["열심히", "yeol-ssim-hi", "努力地"],
  ["나중에", "na-jung-e", "之後"],
  ["아주", "a-ju", "非常"],
  ["먼저", "meon-jeo", "先"],
], "expression");

const wishes = words([
  ["먹고 싶다", "meok-kko- -sip-tta", "想吃"],
  ["읽고 싶다", "il-kko- -sip-tta", "想讀"],
  ["고백하고 싶다", "go-bae-ka-go- -sip-tta", "想告白"],
  ["사귀고 싶다", "sa-gwi-go- -sip-tta", "想交往"],
  ["헤어지고 싶다", "he-eo-ji-go- -sip-tta", "想分手"],
], "expression");

const others = words([
  ["춤추고 싶어하다", "chum-chu-go- -si-peo-ha-da", "想跳舞"],
  ["노래를 부르고 싶어하다", "no-rae-reul- -bu-reu-go- -si-peo-ha-da", "想唱歌"],
  ["토론하고 싶어하다", "to-ron-ha-go- -si-peo-ha-da", "想討論"],
  ["보내고 싶어하다", "bo-nae-go- -si-peo-ha-da", "想度過、想寄送"],
  ["쓸고 싶어하다", "sseul-go- -si-peo-ha-da", "想打掃"],
], "expression");

const majors = words([
  ["중어중문과", "jung-eo-jung-mun-kkwa", "中文系"],
  ["영어영문과", "yeong-eo-yeong-mun-kkwa", "英文系"],
  ["경제학과", "gyeong-je-hak-kkwa", "經濟系"],
  ["경영학과", "gyeong-yeong-hak-kkwa", "企管系"],
  ["컴퓨터 공학과", "keom-pyu-teo- -gong-hak-kkwa", "資工系"],
  ["의학과", "ui-hak-kkwa", "醫學系"],
  ["법학과", "beo-pak-kkwa", "法律系"],
  ["교육학과", "gyo-yu-kak-kkwa", "教育系"],
  ["수학과", "su-hak-kkwa", "數學系"],
  ["물리학과", "mul-li-hak-kkwa", "物理系"],
  ["화학과", "hwa-hak-kkwa", "化學系"],
  ["체육학과", "che-yu-kak-kkwa", "體育系"],
], "noun");

const study = words([
  ["전공", "jeon-gong", "主修"],
  ["디자인", "di-ja-in", "設計"],
  ["경제학", "gyeong-je-hak", "經濟學"],
  ["소설책", "so-seol-chaek", "小說書"],
  ["과장님", "gwa-jang-nim", "課長"],
  ["파티", "pa-ti", "派對"],
], "noun");

const lexical = words([
  ["관우", "gwa-nu", "冠宇"],
  ["씨", "ssi", "先生／小姐"],
  ["한국어능력시험을", "han-gu-geo-neung-nyeok-ssi-heo-meul", "韓語能力測驗（受詞）"],
  ["봤어요", "bwa-sseo-yo", "考過了"],
  ["네", "ne", "是"],
  ["작년에", "jang-nyeo-ne", "去年"],
  ["한", "han", "一"],
  ["번", "beon", "次"],
  ["봤지만", "bwat-jji-man", "考過，但是"],
  ["통과하지", "tong-gwa-ha-ji", "通過（接否定）"],
  ["못했어요", "mo-tae-sseo-yo", "沒能做到"],
  ["그래요", "geu-rae-yo", "是嗎"],
  ["그러면", "geu-reo-myeon", "那麼"],
  ["올해", "ol-hae", "今年"],
  ["다시", "da-si", "再一次"],
  ["봐요", "bwa-yo", "應考"],
  ["보려고", "bo-ryeo-go", "打算應考"],
  ["해요", "hae-yo", "做"],
  ["공부하겠어요", "gong-bu-ha-ge-sseo-yo", "我會用功讀書"],
  ["공부하세요", "gong-bu-ha-se-yo", "請用功讀書"],
  ["전공이", "jeon-gong-i", "主修（主格）"],
  ["뭐예요", "mwo-ye-yo", "是什麼"],
  ["전", "jeon", "我（저는 的縮寫）"],
  ["경제학을", "gyeong-je-ha-geul", "經濟學（受詞）"],
  ["공부했어요", "gong-bu-hae-sseo-yo", "學過"],
  ["한국", "han-guk", "韓國"],
  ["가면", "ga-myeon", "如果去"],
  ["계속", "gye-sok", "繼續"],
  ["공부해요", "gong-bu-hae-yo", "學習"],
  ["아니요", "a-ni-yo", "不"],
  ["한국에서", "han-gu-ge-seo", "在韓國"],
  ["디자인을", "di-ja-i-neul", "設計（受詞）"],
  ["공부하고", "gong-bu-ha-go", "學習（接 싶다）"],
  ["싶어요", "si-peo-yo", "想要"],
], "expression");

const dictionary = new Map([...lexical, ...adverbs].map((word) => [word.text, word]));

function line(speaker, ko, zh) {
  const tokens = ko.match(/[가-힣]+/gu).map((text) => {
    const word = dictionary.get(text);
    if (!word) throw new Error(`Missing December dialogue token: ${text}`);
    return word;
  });
  return { speaker, ko, zh, tokens };
}

const prompt = (page, ko, zh, pattern) => ({ page: `第 ${page} 頁`, ko, zh, pattern });
const review = (answer) => ({ value: answer.zh, answer });

export const lesson1207 = {
  id: "b1-36", label: "初級1-36", titleKo: "열심히 공부하겠어요.", titleZh: "要努力讀書。",
  theme: "決心、推測與日常招呼", heroEmoji: "📝", sourcePdf: "docs/lessons/new/1207.pdf",
  dialogues: [{ title: "本課對話：再考一次韓語能力測驗", lines: [
    line("민준", "관우 씨, 한국어능력시험을 봤어요?", "冠宇先生，你考過韓語能力測驗嗎？"),
    line("관우", "네, 작년에 한 번 봤지만 통과하지 못했어요.", "是，去年考過一次，但沒有通過。"),
    line("민준", "그래요? 그러면 올해 다시 봐요?", "是嗎？那麼今年會再考嗎？"),
    line("관우", "네, 다시 보려고 해요. 열심히 공부하겠어요.", "是，我打算再考。我會努力讀書。"),
    line("민준", "열심히 공부하세요.", "請努力讀書吧。"),
  ] }],
  vocabulary: [...exam, ...examActions, ...adverbs],
  guide: {
    label: "-겠-", title: "用 -겠- 表達意志與推測",
    hint: "把 겠 放在詞幹與語尾之間。自己決定要做某事時用 -겠어요 或 -겠습니다，也可以根據線索推測別人的狀態。",
    sections: [
      { heading: "第 4–5 頁｜表達決心", words: intent },
      { heading: "第 7–8 頁｜推測狀態", words: inference },
      { heading: "第 10 頁｜固定招呼用語", words: greetings },
    ],
    practice: {
      heading: "從情境選擇 겠 的意思", hint: "先判斷說話者是在表達決心、推測，還是在使用固定招呼。", valueSuffix: "",
      items: [...intent, ...inference].map(review),
      prompts: [
        prompt(6, "언제 옵니까?", "你什麼時候來？請用 겠 表達意願。"),
        prompt(6, "저녁을 먼저 드세요.", "請先吃晚餐。", "네, 그럼 먼저 ______."),
        prompt(6, "언제 회사 갑니까?", "你什麼時候去公司？"),
        prompt(6, "안녕히 가세요.", "請慢走。", "네, 안녕히 계세요. 나중에 ______."),
        prompt(9, "이 음식의 냄새가 아주 좋습니다.", "食物聞起來很香。你猜味道如何？"),
        prompt(9, "저는 내일 하와이에 여행가요.", "對方明天去夏威夷。猜猜對方的心情。", "그래요? 기분이 ______."),
        prompt(9, "어제 새벽 3시까지 일했어요.", "對方工作到凌晨三點。猜猜現在的狀態。"),
        prompt(9, "저는 매일 도서관에서 한국어를 공부해요.", "對方每天都在圖書館讀韓文。推測成績如何。"),
        prompt(11, "안녕하세요. 처음 뵙겠습니다.", "初次見面時如何回應？"),
        prompt(11, "먼저 먹어요.", "用開動前的招呼語回答。"),
        prompt(11, "지금 갑니까?", "要先離開時如何告辭？"),
        prompt(11, "7시 50분이에요. 빨리 학교 가요.", "出門上學時怎麼說？"),
        prompt(13, "한국어 공부를 열심히 하세요.", "用 겠 表示自己會用功。"),
        prompt(13, "다음 주 시간 있을 때 우리 집에 와요.", "如果下週有空，會如何回應邀約？", "네, 시간 있으면 ______."),
        prompt(13, "어제 안 잤어요.", "猜猜昨晚沒睡的人現在感覺如何。"),
        prompt(13, "저는 한국어능력시험 통과했어요.", "對方通過考試。猜猜對方的心情。"),
      ],
    },
    references: [
      { heading: "第 4–5 頁｜表達意志或詢問意願", entries: [
        { label: "먼저 저녁을 먹겠습니다.", text: "我會先吃晚餐。" },
        { label: "다음 주에 다시 오겠습니다.", text: "我下週會再來。" },
        { label: "한국어를 열심히 공부하겠습니다.", text: "我會努力學韓文。" },
        { label: "내일 학교에 가겠습니다.", text: "我明天會去學校。" },
        { label: "나중에 뵙겠습니다.", text: "稍後再見。" },
        { label: "커피를 마시겠습니까?", text: "您要喝咖啡嗎？" },
        { label: "어떻게 하겠습니까?", text: "您打算怎麼做？" },
        { label: "지금 가겠어요?", text: "你要現在去嗎？" },
        { label: "뭘 드시겠습니까?", text: "您想吃點什麼？" },
      ] },
      { heading: "第 8 頁｜根據線索推測", entries: [
        { label: "이 김치찌개는 맛있겠어요.", text: "這鍋泡菜鍋看起來很好吃。" },
        { label: "내일 태국에 가요? 기분이 좋겠어요!", text: "你明天去泰國？心情一定很好吧！" },
        { label: "어제 안 잤어요? 피곤하겠어요.", text: "你昨天沒睡？一定很累吧。" },
        { label: "그 사람이 아주 열심히 공부해요. 성적이 좋겠어요.", text: "那個人讀書很用功，成績應該很好。" },
      ] },
    ],
    sourceNotes: [{ heading: "意願與固定用語", lines: [
      "겠 和表示過去的 았／었 一樣，位於詞幹與句末語尾之間。例如 먹 + 겠 + 습니다 → 먹겠습니다。",
      "陳述自己的決心時用第一人稱。向對方提問時，뭘 드시겠습니까? 表示「您想吃點什麼？」。",
      "餐前說 잘 먹겠습니다，餐後說 잘 먹었습니다。出門時說 다녀오겠습니다，回來時說 다녀왔습니다。",
    ] }],
  },
};

export const lesson1209 = {
  id: "b1-37", label: "初級1-37", titleKo: "한국에서 디자인을 공부하고 싶어요.", titleZh: "想在韓國讀設計。",
  theme: "自己的願望、他人的願望與大學科系", heroEmoji: "🎓", sourcePdf: "docs/lessons/new/1209.pdf",
  dialogues: [{ title: "本課對話：想在韓國讀什麼？", lines: [
    line("정희", "관우 씨, 전공이 뭐예요?", "冠宇先生，你的主修是什麼？"),
    line("관우", "전 경제학을 공부했어요.", "我讀過經濟學。"),
    line("정희", "그래요? 그러면 나중에 한국 가면 계속 경제학을 공부해요?", "是嗎？那以後去了韓國，你會繼續讀經濟學嗎？"),
    line("관우", "아니요, 한국에서 디자인을 공부하고 싶어요.", "不，我想在韓國讀設計。"),
  ] }],
  vocabulary: [...majors, ...study],
  guide: {
    label: "-고 싶다、-고 싶어하다", title: "說出自己和別人想做的事",
    hint: "動詞詞幹接 -고 싶다 表達自己的願望，也能用在問句詢問對方的願望。描述第三人稱的願望時練習用 -고 싶어하다。",
    sections: [
      { heading: "第 4 頁｜我想做的事", words: wishes },
      { heading: "第 7 頁｜別人想做的事", words: others },
      { heading: "第 10 頁｜大學科系", words: majors },
    ],
    practice: {
      heading: "談願望與主修", hint: "先找出是誰想做這件事，再選擇適合的句型。", valueSuffix: "",
      items: [...wishes, ...others].map(review),
      prompts: [
        prompt(6, "뭐 먹고 싶습니까?", "你想吃什麼？"),
        prompt(6, "오늘 뭐 해요?", "今天想做什麼？"),
        prompt(6, "내년 뭐 하고 싶어요?", "明年想做什麼？"),
        prompt(6, "주말 어디 가고 싶어요?", "週末想去哪裡？"),
        prompt(9, "민준 씨가 춤을 배워요?", "用「敏俊想跳舞」回答。"),
        prompt(9, "정희 씨는 왜 노래방에 갔어요?", "用「正熙想在 KTV 唱歌」回答。"),
        prompt(9, "과장님이 왜 이 일을 결정 안 해요?", "用「課長想再討論」回答。"),
        prompt(9, "관우 씨는 왜 파티에 안 가요?", "試著解釋冠宇的想法。"),
        prompt(11, "전공이 무엇입니까?", "你的主修是什麼？"),
        prompt(11, "한국에서 뭐 공부하고 싶습니까?", "你想在韓國學什麼？"),
        prompt(11, "친구가 대학교에서 뭐 배웠습니까?", "朋友在大學學了什麼？"),
        prompt(11, "그 사람은 운동 잘해요.", "選擇適合的科系完成句子。", "네, ______을/를 전공했어요."),
        prompt(13, "왜 한국어를 공부합니까?", "你為什麼學韓文？", "한국에서 ______."),
        prompt(13, "지금 뭐 하고 싶어요?", "現在想做什麼？"),
        prompt(13, "대학교에서 뭐 공부했어요?", "你在大學讀了什麼？"),
        prompt(13, "오늘 퇴근한 후에 뭐해요?", "今天下班後要做什麼？"),
      ],
    },
    references: [
      { heading: "第 5 頁｜說自己的願望", entries: [
        { label: "된장찌개를 먹고 싶습니다.", text: "我想吃大醬鍋。" },
        { label: "한국어로 된 소설책을 읽고 싶어요.", text: "我想讀用韓文寫的小說。" },
        { label: "내일 오빠한테 고백하고 싶어요.", text: "明天我想向那位哥哥告白。" },
        { label: "그 후배하고 사귀고 싶습니다.", text: "我想跟那位學弟妹交往。" },
        { label: "여자 친구하고 헤어지고 싶어요.", text: "我想跟女朋友分手。" },
      ] },
      { heading: "第 8 頁｜說別人的願望", entries: [
        { label: "민준 씨가 춤추고 싶어해요.", text: "敏俊想跳舞。" },
        { label: "정희 씨가 노래방에서 노래를 부르고 싶어합니다.", text: "正熙想在 KTV 唱歌。" },
        { label: "과장님이 이 일을 다시 토론하고 싶어합니다.", text: "課長想再討論這件事。" },
        { label: "관우 씨는 혼자서 크리스마스를 보내고 싶어합니다.", text: "冠宇想自己過聖誕節。" },
      ] },
    ],
    sourceNotes: [{ heading: "願望與計畫", lines: [
      "-고 싶다 表示想做某件事。-(으)려고 하다 表示已有打算。兩種句型都接在動詞詞幹後。",
      "課表與對話使用 싶어요。講義封面的句子是 한국에서 디자인을 공부하고 싶습니다，語氣較正式。",
    ] }],
  },
};
