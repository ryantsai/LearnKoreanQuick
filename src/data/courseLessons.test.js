import { describe, expect, test } from "vitest";
import { existsSync } from "node:fs";
import path from "node:path";
import { courseLessons } from "./courseLessons.js";
import { courseMetadata } from "./courseMetadata.js";
import { formatCourseLabel } from "../utils/courseLabel.js";

describe("courseLessons", () => {
  test("contains every PDF-backed lesson with dialogues and vocabulary", () => {
    expect(courseLessons.map((lesson) => lesson.id)).toEqual([
      "l2-1",
      "l2-2",
      "l2-3",
      "l2-4",
      "l2-5",
      "l2-6",
      "b1-1",
      "b1-2",
      "b1-3",
      "b1-4",
      "b1-5",
      "b1-6",
      "b1-7",
      "b1-8",
      "b1-9",
      "b1-10",
      "b1-11",
      "b1-12",
      "b1-13",
      "b1-14",
      "b1-15",
      "b1-16",
      "b1-17",
      "b1-18",
      "b1-19",
      "b1-20",
      "b1-21",
      "b1-22",
      "b1-23",
      "b1-24",
      "b1-25",
      "b1-26",
      "b1-27",
      "b1-28",
      "b1-29",
      "b1-30",
      "b1-31",
      "b1-32",
      "b1-33",
      "b1-34",
      "b1-35",
      "b1-36",
      "b1-37"
    ]);

    for (const lesson of courseLessons) {
      if (courseMetadata[lesson.id]) {
        expect(lesson.label).toBe(formatCourseLabel(courseMetadata[lesson.id]));
      } else {
        expect(lesson.label).toBe(lesson.id.startsWith("l2-")
          ? lesson.id.toUpperCase()
          : lesson.id.replace("b1-", "初級1-"));
      }
      expect(lesson.titleKo.length).toBeGreaterThan(0);
      expect(lesson.dialogues.length).toBeGreaterThanOrEqual(1);
      expect(lesson.vocabulary.length).toBeGreaterThanOrEqual(12);
      if (lesson.media?.hero) expect(lesson.media.hero).toMatch(/assets\/course-lessons\/.+\.png$/);
      else expect(lesson.heroEmoji).toBeTruthy();

      for (const imagePath of [
        ...(lesson.media?.hero ? [lesson.media.hero] : []),
        ...lesson.dialogues.map((dialogue) => dialogue.image).filter(Boolean),
        ...lesson.dialogues.map((dialogue) => dialogue.objectImage).filter(Boolean),
      ]) {
        const publicPath = imagePath.slice(imagePath.indexOf("assets/"));
        expect(existsSync(path.join(process.cwd(), "public", publicPath))).toBe(true);
      }

      for (const dialogue of lesson.dialogues) {
        expect(dialogue.lines.length).toBeGreaterThanOrEqual(4);
        for (const line of dialogue.lines) {
          expect(line.speaker.length).toBeGreaterThan(0);
          expect(line.ko.length).toBeGreaterThan(0);
          expect(line.zh.length).toBeGreaterThan(0);
          if (!/^_+[.。]?$/u.test(line.ko)) expect(line.tokens.length).toBeGreaterThan(0);
          for (const token of line.tokens) {
            expect(token.text.length).toBeGreaterThan(0);
            expect(token.roman.length).toBeGreaterThan(0);
            expect(token.zh.length).toBeGreaterThan(0);
          }
        }
      }

      for (const word of lesson.vocabulary) {
        expect(word.text.length).toBeGreaterThan(0);
        expect(word.roman.length).toBeGreaterThan(0);
        expect(word.zh.length).toBeGreaterThan(0);
        expect(word.syllables).toHaveLength([...word.text].length);
        if (word.image) {
          expect(word.image).toMatch(/assets\/course-lessons\/.+\.png$/);
          const publicPath = word.image.slice(word.image.indexOf("assets/"));
          expect(existsSync(path.join(process.cwd(), "public", publicPath))).toBe(true);
        } else expect(lesson.media?.hero).toBeUndefined();
      }
    }
  });

  test("maps official metadata only to existing stable lesson IDs", () => {
    const ids = new Set(courseLessons.map((lesson) => lesson.id));
    for (const [id, metadata] of Object.entries(courseMetadata)) {
      expect(ids.has(id)).toBe(true);
      expect(Object.keys(metadata).sort()).toEqual(["date", "name", "sessionCount", "sessionNumber"]);
      expect(() => formatCourseLabel(metadata)).not.toThrow();
    }
  });

  test("names all verified lessons and preserves the unmatched lesson", () => {
    expect(Object.keys(courseMetadata)).toHaveLength(42);
    expect(courseLessons.filter((lesson) => lesson.courseMetadata)).toHaveLength(42);
    expect(courseLessons.filter((lesson) => !lesson.courseMetadata).map((lesson) => lesson.id))
      .toEqual(["b1-15"]);
    expect(courseLessons.find((lesson) => lesson.id === "b1-15").label).toBe("初級1-15");
  });

  test.each([
    ["b1-36", "3/6堂-20261207(一)", "1207", "열심히 공부하겠어요.", "민준"],
    ["b1-37", "4/6堂-20261209(三)", "1209", "한국에서 디자인을 공부하고 싶어요.", "정희"],
  ])("registers %s with its scheduled title, handout and speakers", (id, session, pdf, title, speaker) => {
    const lesson = courseLessons.find((item) => item.id === id);
    expect(lesson.label).toBe(`韓語1級主修會話(七)-${session}`);
    expect(lesson.sourcePdf).toBe(`docs/lessons/new/${pdf}.pdf`);
    expect(lesson.titleKo).toBe(title);
    expect([...new Set(lesson.dialogues[0].lines.map((line) => line.speaker))]).toEqual([speaker, "관우"]);
    expect(lesson.guide.practice.prompts).toHaveLength(16);
  });

  test("preserves official session ordering where legacy lesson numbers differ", () => {
    const label = (id) => courseLessons.find((lesson) => lesson.id === id).label;
    expect(label("b1-3")).toBe("韓語1級主修會話(一)-3/6堂-20260706(一)");
    expect(label("b1-5")).toBe("韓語1級主修會話(一)-6/6堂-20260715(三)");
    expect(label("b1-6")).toBe("韓語1級主修會話(一)-5/6堂-20260713(一)");
  });

  // Every guide word must keep its romanization aligned with its Hangul
  // syllables so the word inspector can break it down correctly.
  const assertWord = (word) => {
    expect(word.text.length).toBeGreaterThan(0);
    expect(word.roman.length).toBeGreaterThan(0);
    expect(word.zh.length).toBeGreaterThan(0);
    expect(word.syllables).toHaveLength([...word.text].length);
  };

  const assertGuide = (guide) => {
    expect(guide).toBeDefined();
    expect(guide.label.length).toBeGreaterThan(0);
    expect(guide.title.length).toBeGreaterThan(0);
    expect(guide.hint.length).toBeGreaterThan(0);
    expect(guide.sections.length).toBeGreaterThanOrEqual(1);

    for (const section of guide.sections) {
      expect(section.words.length).toBeGreaterThanOrEqual(1);
      for (const entry of section.words) {
        assertWord(entry);
      }
    }

    expect(guide.practice.heading.length).toBeGreaterThan(0);
    expect(guide.practice.items.length).toBeGreaterThanOrEqual(1);
    for (const item of guide.practice.items) {
      expect(item.value.length).toBeGreaterThan(0);
      assertWord(item.answer);
    }
  };

  test("includes November 23 as session 6 with the source dialogue and open exercises", () => {
    const lesson = courseLessons.find((item) => item.id === "b1-33");
    expect(lesson.label).toBe("韓語1級主修會話(六)-6/6堂-20261123(一)");
    expect(lesson.titleKo).toBe("운동을 잘 못해요.");
    expect(lesson.sourcePdf).toBe("docs/lessons/new/1123.pdf");
    expect(lesson.dialogues[0].lines.map(({ speaker, ko }) => [speaker, ko])).toEqual([
      ["관우", "정희 씨, 내일 수영을 같이 해요?"],
      ["정희", "수영이요? 저는 수영을 잘 못해요."],
      ["관우", "그래요? 그럼 무슨 운동 좋아해요?"],
      ["정희", "글쎄요..저는 운동을 잘 못해요."],
    ]);
    expect(lesson.dialogues.slice(2).map(({ lines }) =>
      lines.filter(({ speaker, ko }) => speaker === "B" && ko.includes("__________")).length))
      .toEqual([4, 4, 4, 4, 5]);
    assertGuide(lesson.guide);
    expect(lesson.guide.sections.map(({ words }) => words.length)).toEqual([6, 5, 5, 8]);
    const words = [...lesson.vocabulary, ...lesson.guide.sections.flatMap((section) => section.words),
      ...lesson.dialogues.flatMap(({ lines }) => lines.flatMap(({ tokens }) => tokens))];
    for (const word of words) {
      expect(word.roman.split("-").filter(Boolean), word.text).toHaveLength([...word.text].length);
      expect(word.syllables.map(({ block }) => block).join("")).toBe(word.text);
    }
  });

  test("adds the verified October 8 text without inventing exercise answers or publishing source images", () => {
    const lesson = courseLessons.find((item) => item.id === "b1-22");
    expect(lesson.label).toBe("韓語1級主修會話(五)-1/6堂-20261008(四)");
    expect(lesson.titleKo).toBe("시간이 있으면 같이 커피를 마셔요.");
    expect(lesson.dialogues.map((dialogue) => dialogue.lines.length)).toEqual([4, 8, 6]);
    expect(lesson.dialogues[0].lines[1].ko).toBe("미안해요. 퇴근한 후에 일이 있어요.");
    expect(lesson.dialogues[0].lines[1].zh).toBe("對不起，下班之後有事。");
    expect(lesson.dialogues[2].lines.filter((line) => /^_+$/.test(line.ko))).toHaveLength(3);
    expect(lesson.vocabulary).toHaveLength(26);
    assertGuide(lesson.guide);
    expect(lesson.guide.sections.map((section) => section.words.length)).toEqual([5, 6, 10]);
    expect(lesson.guide.practice.prompts).toHaveLength(5);
    expect(lesson.guide.practice.prompts[1].ko).toContain("답장을 받다");
    expect(lesson.guide.practice.prompts[3].ko).toContain("영화를 보다");
    expect(lesson.guide.sourceNotes[1].lines[0]).toContain("中文附錄");
    expect(lesson.media).toBeUndefined();
    expect(lesson.dialogues.every((dialogue) => !dialogue.image && !dialogue.objectImage)).toBe(true);
    expect(lesson.vocabulary.every((word) => !word.image)).toBe(true);
    const words = [...lesson.dialogues.flatMap((dialogue) => dialogue.lines.flatMap((line) => line.tokens)),
      ...lesson.vocabulary, ...lesson.guide.sections.flatMap((section) => section.words),
      ...lesson.guide.practice.items.map((item) => item.answer)];
    for (const word of words) expect(word.roman.split("-").filter(Boolean)).toHaveLength([...word.text].length);
  });

  test("adds the October 13 and 15 text without source images and keeps romanization aligned", () => {
    const lesson1013 = courseLessons.find((item) => item.id === "b1-23");
    expect(lesson1013.label).toBe("韓語1級主修會話(五)-2/6堂-20261013(二)");
    expect(lesson1013.titleKo).toBe("나오기 전에 샤워했어요.");
    expect(lesson1013.dialogues.map((dialogue) => dialogue.lines.length)).toEqual([4, 8, 8]);
    expect(lesson1013.vocabulary).toHaveLength(23);
    assertGuide(lesson1013.guide);
    expect(lesson1013.guide.sections.map((section) => section.words.length)).toEqual([6, 6, 10]);
    expect(lesson1013.guide.practice.prompts).toHaveLength(4);

    const lesson1015 = courseLessons.find((item) => item.id === "b1-24");
    expect(lesson1015.label).toBe("韓語1級主修會話(五)-3/6堂-20261015(四)");
    expect(lesson1015.titleKo).toBe("한국어는 좀 어렵지만 재미있어요.");
    expect(lesson1015.dialogues.map((dialogue) => dialogue.lines.length)).toEqual([4, 5, 6]);
    expect(lesson1015.vocabulary).toHaveLength(21);
    assertGuide(lesson1015.guide);
    expect(lesson1015.guide.sections.map((section) => section.words.length)).toEqual([6, 4, 4]);
    expect(lesson1015.guide.practice.prompts).toHaveLength(4);

    for (const lesson of [lesson1013, lesson1015]) {
      expect(lesson.media).toBeUndefined();
      expect(lesson.heroEmoji).toBeTruthy();
      expect(lesson.dialogues.every((dialogue) => !dialogue.image && !dialogue.objectImage)).toBe(true);
      expect(lesson.vocabulary.every((word) => !word.image)).toBe(true);
      const words = [
        ...lesson.dialogues.flatMap((dialogue) => dialogue.lines.flatMap((lineItem) => lineItem.tokens)),
        ...lesson.vocabulary,
        ...lesson.guide.sections.flatMap((section) => section.words),
        ...lesson.guide.practice.items.map((item) => item.answer),
      ];
      for (const word of words) expect(word.roman.split("-").filter(Boolean)).toHaveLength([...word.text].length);
    }
  });

  test("adds the October 19 and 21 handouts with verified metadata and open exercises", () => {
    const lesson1019 = courseLessons.find((item) => item.id === "b1-25");
    expect(lesson1019.label).toBe("韓語1級主修會話(五)-4/6堂-20261019(一)");
    expect(lesson1019.titleKo).toBe("영화를 같이 볼까요?");
    expect(lesson1019.sourcePdf).toBe("docs/lessons/new/1019.pdf");
    expect(lesson1019.dialogues.map((dialogue) => dialogue.lines.length)).toEqual([6, 6, 8, 6]);
    expect(lesson1019.dialogues[0].lines[2].ko).toBe("시간 있으면 같이 영화를 볼까요?");
    expect(lesson1019.vocabulary).toHaveLength(21);
    expect(lesson1019.guide.sections.map((section) => section.words.length)).toEqual([3, 3, 10]);
    expect(lesson1019.guide.practice.prompts).toHaveLength(5);
    expect(lesson1019.guide.practice.items).toHaveLength(2);
    expect(lesson1019.dialogues[2].lines.filter((entry) => entry.ko === "__________")).toHaveLength(3);
    expect(lesson1019.guide.sourceNotes[0].lines.join(" ")).toContain("長輩、上司");

    const lesson1021 = courseLessons.find((item) => item.id === "b1-26");
    expect(lesson1021.label).toBe("韓語1級主修會話(五)-5/6堂-20261021(三)");
    expect(lesson1021.titleKo).toBe("버스로 가면 시간이 많이 걸려요.");
    expect(lesson1021.sourcePdf).toBe("docs/lessons/new/1021.pdf");
    expect(lesson1021.dialogues.map((dialogue) => dialogue.lines.length)).toEqual([6, 15, 6, 6]);
    expect(lesson1021.dialogues[0].lines[0].ko).toContain("지우펀(九份)이");
    expect(lesson1021.dialogues[0].lines[0].spokenKo).toBe("관우 씨, 지우펀이 어디 있어요?");
    expect(lesson1021.dialogues[0].lines[5].spokenKo).toContain("사십 분");
    expect(lesson1021.dialogues[3].lines[2].spokenKo).toContain("백일 빌딩");
    expect(lesson1021.vocabulary).toHaveLength(12);
    expect(lesson1021.guide.sections.map((section) => section.words.length)).toEqual([6, 8, 3, 10, 3, 8]);
    expect(lesson1021.guide.practice.prompts).toHaveLength(6);
    expect(lesson1021.guide.practice.items).toHaveLength(6);
    expect(lesson1021.dialogues[3].lines.filter((entry) => entry.ko === "__________")).toHaveLength(3);

    for (const lesson of [lesson1019, lesson1021]) {
      assertGuide(lesson.guide);
      expect(lesson.media).toBeUndefined();
      expect(lesson.heroEmoji).toBeTruthy();
      expect(lesson.dialogues.every((dialogue) => !dialogue.image && !dialogue.objectImage)).toBe(true);
      expect(lesson.vocabulary.every((entry) => !entry.image)).toBe(true);
      expect(lesson.guide.references[0].entries).toHaveLength(6);
      const words = [
        ...lesson.dialogues.flatMap((dialogue) => dialogue.lines.flatMap((entry) => entry.tokens)),
        ...lesson.vocabulary, ...lesson.guide.sections.flatMap((section) => section.words),
        ...lesson.guide.practice.items.map((item) => item.answer),
      ];
      for (const entry of words) expect(entry.roman.split("-").filter(Boolean), entry.text).toHaveLength([...entry.text].length);
    }
  });

  test("L3 exposes a numbers learning guide with a single grid and price practice", () => {
    const l3 = courseLessons.find((lesson) => lesson.id === "l2-3");
    assertGuide(l3.guide);
    expect(l3.guide.sections).toHaveLength(1);
    expect(l3.guide.sections[0].words).toHaveLength(18);
    expect(l3.guide.practice.items).toHaveLength(8);
  });

  test("L4 exposes a dates learning guide with weekday/month/day grids and date practice", () => {
    const l4 = courseLessons.find((lesson) => lesson.id === "l2-4");
    assertGuide(l4.guide);
    expect(l4.guide.sections).toHaveLength(3);
    expect(l4.guide.sections.map((section) => section.words.length)).toEqual([7, 12, 12]);
    expect(l4.guide.practice.items.length).toBeGreaterThanOrEqual(6);
  });

  test("b1-8 preserves the -고 guide, source references, and open prompts", () => {
    const b18 = courseLessons.find((lesson) => lesson.id === "b1-8");
    expect(b18.dialogues).toHaveLength(4);
    expect(b18.dialogues.map((dialogue) => dialogue.lines.length)).toEqual([4, 4, 4, 4]);
    expect(b18.vocabulary).toHaveLength(18);
    assertGuide(b18.guide);
    expect(b18.guide.practice.prompts).toHaveLength(9);
    expect(b18.guide.sourceNotes).toHaveLength(1);
    expect(b18.guide.references).toHaveLength(1);
    expect(b18.guide.references[0].entries).toHaveLength(4);

    const words = [
      ...b18.dialogues.flatMap((dialogue) => dialogue.lines.flatMap((lineItem) => lineItem.tokens)),
      ...b18.vocabulary,
      ...b18.guide.sections.flatMap((section) => section.words),
      ...b18.guide.practice.items.map((item) => item.answer)
    ];
    for (const item of words) {
      expect(item.roman.split("-").filter(Boolean)).toHaveLength([...item.text].length);
    }
  });

  test("b1-7 preserves the 장소 dialogue, fixed examples, open prompts, and PDF appendices", () => {
    const b17 = courseLessons.find((lesson) => lesson.id === "b1-7");
    expect(b17.sourcePdf).toBe("docs/lessons/new/0804.pdf");
    expect(b17.dialogues).toHaveLength(1);
    expect(b17.dialogues[0].lines).toHaveLength(5);
    expect(b17.vocabulary).toHaveLength(12);
    assertGuide(b17.guide);
    expect(b17.guide.practice.items).toHaveLength(9);
    expect(b17.guide.practice.prompts).toHaveLength(6);
    expect(b17.guide.sourceNotes).toHaveLength(6);
    expect(b17.guide.references).toHaveLength(2);
    expect(b17.guide.references[0].entries).toHaveLength(5);
    expect(b17.guide.references[1].entries).toHaveLength(5);

    const words = [
      ...b17.dialogues.flatMap((dialogue) => dialogue.lines.flatMap((lineItem) => lineItem.tokens)),
      ...b17.vocabulary,
      ...b17.guide.sections.flatMap((section) => section.words),
      ...b17.guide.practice.items.map((item) => item.answer)
    ];
    for (const item of words) {
      expect(item.roman.split("-").filter(Boolean)).toHaveLength([...item.text].length);
    }
  });

  test("adds the 0811 and 0813 lessons with their printed grammar focus", () => {
    const b19 = courseLessons.find((lesson) => lesson.id === "b1-9");
    const b110 = courseLessons.find((lesson) => lesson.id === "b1-10");

    expect(b19.sourcePdf).toBe("docs/lessons/new/0811.pdf");
    expect(b19.titleKo).toContain("습하고 덥습니다");
    expect(b19.guide.title).toContain("-고");
    expect(b19.vocabulary).toHaveLength(12);

    expect(b110.sourcePdf).toBe("docs/lessons/new/0813.pdf");
    expect(b110.titleKo).toContain("안 합니까");
    expect(b110.guide.title).toContain("못");
    expect(b110.vocabulary).toHaveLength(12);
  });

  test("adds the 0817 and 0819 lessons with past tense and noun-linking vocabulary", () => {
    const b111 = courseLessons.find((lesson) => lesson.id === "b1-11");
    const b112 = courseLessons.find((lesson) => lesson.id === "b1-12");

    expect(b111.sourcePdf).toBe("docs/lessons/new/0817.pdf");
    expect(b111.titleKo).toContain("뭐 했습니까");
    expect(b111.guide.title).toContain("-았／었／였-");
    expect(b111.vocabulary).toHaveLength(16);
    expect(b111.guide.practice.prompts).toHaveLength(4);

    expect(b112.sourcePdf).toBe("docs/lessons/new/0819.pdf");
    expect(b112.titleKo).toContain("김밥하고 라면");
    expect(b112.guide.title).toContain("하고、와／과");
    expect(b112.vocabulary).toHaveLength(20);
    expect(b112.guide.practice.prompts).toHaveLength(5);
  });

  test("adds the 0901 and 0903 lessons with both Korean number systems", () => {
    const b113 = courseLessons.find((lesson) => lesson.id === "b1-13");
    const b114 = courseLessons.find((lesson) => lesson.id === "b1-14");

    expect(b113.sourcePdf).toBe("docs/lessons/new/0901.pdf");
    expect(b113.titleKo).toContain("전화 번호도 압니까");
    expect(b113.guide.title).toContain("몇 번");
    expect(b113.vocabulary).toHaveLength(17);
    expect(b113.guide.practice.prompts).toHaveLength(5);

    expect(b114.sourcePdf).toBe("docs/lessons/new/0903.pdf");
    expect(b114.titleKo).toContain("외국 사람이 많습니까");
    expect(b114.guide.title).toContain("數冠形詞");
    expect(b114.vocabulary).toHaveLength(19);
    expect(b114.guide.practice.prompts).toHaveLength(5);
  });

  test("adds the 0914 and 0916 lessons with informal copula and date vocabulary", () => {
    const b117 = courseLessons.find((lesson) => lesson.id === "b1-17");
    const b118 = courseLessons.find((lesson) => lesson.id === "b1-18");

    expect(b117.sourcePdf).toBe("docs/lessons/new/0914.pdf");
    expect(b117.titleKo).toBe("이건 로션이에요?");
    expect(b117.dialogues[0].lines).toHaveLength(5);
    expect(b117.vocabulary).toHaveLength(23);
    expect(b117.guide.title).toContain("아니에요");
    expect(b117.guide.practice.prompts).toHaveLength(3);

    expect(b118.sourcePdf).toBe("docs/lessons/new/0916.pdf");
    expect(b118.titleKo).toBe("며칠 한국에 갑니까?");
    expect(b118.dialogues[0].lines).toHaveLength(4);
    expect(b118.vocabulary).toHaveLength(27);
    expect(b118.guide.sections.some((section) => section.heading.includes("에"))).toBe(true);
    expect(b118.guide.practice.prompts).toHaveLength(6);
  });
  test("adds the October 28 and November 3 handouts with reviewed dialogue and open exercises", () => {
    const october = courseLessons.find((item) => item.id === "b1-27");
    const november = courseLessons.find((item) => item.id === "b1-28");
    expect(october.label).toBe("韓語1級主修會話(五)-6/6堂-20261028(三)");
    expect(november.label).toBe("韓語1級主修會話(六)-1/6堂-20261103(二)");
    expect(october.dialogues[0].lines[3].spokenKo).toContain("삼십 분");
    expect(november.dialogues[0].lines[1].spokenKo).toContain("이 년");
    expect(november.dialogues[0].lines[4].ko).toBe("왜 한국어를 배우고 싶었어요?");
    expect(november.guide.sourceNotes[1].lines[0]).toContain("與韓文對話中的學習動機不同");
    for (const lesson of [october, november]) {
      assertGuide(lesson.guide);
      expect(lesson.dialogues.at(-1).lines.some((line) => line.ko === "__________")).toBe(true);
      const words = [...lesson.vocabulary, ...lesson.dialogues.flatMap((dialogue) => dialogue.lines.flatMap((line) => line.tokens)), ...lesson.guide.sections.flatMap((section) => section.words), ...lesson.guide.practice.items.map((item) => item.answer)];
      for (const word of words) expect(word.roman.split("-").filter(Boolean)).toHaveLength([...word.text].length);
    }
  });

});
