import type { Lang } from "@/lib/i18n";

export type Tone = "luxury" | "warm" | "bold" | "play";
export type WriterKind = "name" | "hash" | "bio" | "caption";

export type Written = {
  id: string;
  primary: string;
  secondary: string;
  note: string;
};

const STEMS: Record<Lang, string[]> = {
  en: ["velvet", "amber", "linen", "cedar", "saffron", "ivory", "marrow", "north"],
  ar: ["qamar", "layl", "diyar", "nawar", "zahra", "bahr", "ward", "reel"],
  ku: ["zozan", "dilan", "bahdin", "newroz", "avest", "sher", "baran", "rozh"],
};

const TAILS = ["house", "atelier", "desk", "studio", "reel", "majls"];

const WHY: Record<Lang, Record<Tone, string[]>> = {
  en: {
    luxury: ["Short enough to remember, quiet enough to last.", "A name that does not shout.", "Leaves room around the word."],
    warm: ["Easy to say out loud.", "Feels like a place, not a slogan.", "Sounds like an invitation."],
    bold: ["Reads in one glance.", "Stands without extra words.", "No decoration to hide behind."],
    play: ["Light on the tongue.", "A small smile in the letters.", "Does not take itself too seriously."],
  },
  ar: {
    luxury: ["قصير بحيث يُحفظ، وهادئ بحيث يبقى.", "اسم لا يرفع صوته.", "يترك فراغاً حول الكلمة."],
    warm: ["يسهل قوله.", "يشبه مكاناً لا شعاراً.", "يُسمع كدعوة."],
    bold: ["يُقرأ بنظرة.", "يقف بلا زيادة.", "لا زخرفة يختبئ خلفها."],
    play: ["خفيف على اللسان.", "ابتسامة صغيرة في الحروف.", "لا يبالغ في جدّيته."],
  },
  ku: {
    luxury: ["کورتە، و ئارامە، و دمینیت.", "ناڤەکە کو دەنگێ خۆ بلند ناکەت.", "دەوروبەرێ پەیڤێ بەتاڵ دھێلیت."],
    warm: ["ب ساناهی دهێتە گۆتن.", "وەک جهەکە، نە وەک شعارەک.", "وەک بانگهێشتنەک دهێتە بیستن."],
    bold: ["ب ئێک نێڕین دهێتە خواندن.", "بێ زێدە دهێتە سەر پێ.", "تشت نینە دا خۆ پێڤە بشاریت."],
    play: ["ل سەر زاران سووکە.", "بستەکەکا بچووک د تیپان دا.", "خۆ گەلەک ب جددی ناگریت."],
  },
};

const HASH_POOL: Record<Lang, Record<Tone, string[]>> = {
  en: {
    luxury: ["#QuietGold", "#Atelier", "#NightCloth", "#SlowLight"],
    warm: ["#ComeIn", "#TableForTwo", "#SoftHour", "#HeldLight"],
    bold: ["#NoFilterNeeded", "#StandClose", "#CutClean", "#LookOnce"],
    play: ["#LittleJoy", "#AfterTea", "#Wink", "#LooseThread"],
  },
  ar: {
    luxury: ["#ذهب_هادئ", "#مشغل", "#قماش_الليل", "#ضوء_بطيء"],
    warm: ["#تفضل", "#مائدة", "#ساعة_ناعمة", "#ضوء_محفوظ"],
    bold: ["#بلا_زيادة", "#قريب", "#قطع_نظيف", "#نظرة"],
    play: ["#فرح_صغير", "#بعد_الشاي", "#غمز", "#خيط_ناقص"],
  },
  ku: {
    luxury: ["#زێڕێ_ئارام", "#کارگە", "#کراسێ_شەڤێ", "#ڕوناهیا_هێدی"],
    warm: ["#وەرە", "#مێز", "#دەمژمێرا_نەرم", "#ڕوناهی"],
    bold: ["#بێ_زێدە", "#نێزیک", "#بڕینەکا_پاقژ", "#نێڕین"],
    play: ["#کێفا_بچووک", "#پشتی_چاێ", "#چاو", "#ڕیشال"],
  },
};

const BIO: Record<Lang, Record<Tone, string[]>> = {
  en: {
    luxury: ["{topic}. Kept quiet, finished by hand.", "A small house for {topic}.", "Evenings reserved for {topic}."],
    warm: ["{topic}, and the chair next to it.", "Here for {topic}. Stay if you like.", "The door is open. Inside: {topic}."],
    bold: ["{topic}. That is the whole sign.", "Only {topic}.", "No preface. {topic}."],
    play: ["{topic}, mostly. Tea sometimes.", "Making a fuss about {topic}.", "{topic}, if the light is kind."],
  },
  ar: {
    luxury: ["{topic}. بهدوء، وبيد.", "بيت صغير لـ {topic}.", "المساء محجوز لـ {topic}."],
    warm: ["{topic}، والكرسي الذي بجانبه.", "هنا من أجل {topic}.", "الباب مفتوح. في الداخل: {topic}."],
    bold: ["{topic}. هذه اللافتة كلها.", "فقط {topic}.", "بلا مقدمة. {topic}."],
    play: ["{topic}، في الأغلب. والشاي أحياناً.", "نُكثر الحديث عن {topic}.", "{topic}، إذا كان الضوء لطيفاً."],
  },
  ku: {
    luxury: ["{topic}. ب ئارامی، و ب دەست.", "مالەکا بچووک بۆ {topic}.", "ئێڤار بۆ {topic} هاتیە هێلان."],
    warm: ["{topic}، و کورسیا تەنێ وێ.", "ل ڤێرە بۆ {topic}.", "دەرگەه ڤەکرییە. د ناڤدا: {topic}."],
    bold: ["{topic}. ئەڤە هەمی تابلۆیە.", "تنێ {topic}.", "بێ پێشگۆتن. {topic}."],
    play: ["{topic}، پتر. و هندی جاران چا.", "گەلەک باسێ {topic} دکەین.", "{topic}، ئەگەر ڕوناهی نەرم بیت."],
  },
};

const CAPTION: Record<Lang, Record<Tone, string[]>> = {
  en: {
    luxury: [
      "{topic} — left on the table after the room went quiet.",
      "A note on {topic}. No second line.",
      "Gold light, then {topic}, then nothing else.",
    ],
    warm: ["Come closer. This is {topic}.", "Saved this hour for {topic}.", "Sit. {topic} can wait with you."],
    bold: ["{topic}.", "Look: {topic}.", "Said once: {topic}."],
    play: [
      "{topic}. We can pretend it was an accident.",
      "If {topic} had a sound, it would be a laugh.",
      "Brought {topic}. Forgot the excuse.",
    ],
  },
  ar: {
    luxury: [
      "{topic} — تُرك على الطاولة بعدما هدأ المكان.",
      "ملاحظة عن {topic}. بلا سطر ثان.",
      "ضوء ذهب، ثم {topic}، ثم لا شيء غيره.",
    ],
    warm: ["اقترب. هذا {topic}.", "حفظنا هذه الساعة لـ {topic}.", "اجلس. {topic} ينتظر معك."],
    bold: ["{topic}.", "انظر: {topic}.", "قِيل مرة: {topic}."],
    play: ["{topic}. نقدر نقول إنها صدفة.", "لو كان لـ {topic} صوت، لكان ضحكة.", "جئنا بـ {topic}. نسينا العذر."],
  },
  ku: {
    luxury: [
      "{topic} — ل سەر مێزێ ما پشتی جه ئارام بوو.",
      "تێبینیەک ل سەر {topic}. بێ ڕستەیا دووێ.",
      "ڕوناهیا زێڕی، پاشێ {topic}، پاشێ تشتەکێ دی نینە.",
    ],
    warm: ["نێزیک ببە. ئەڤە {topic} ە.", "ئەڤ دەمژمێرە بۆ {topic} هاتیە هێلان.", "ڕۆنە. {topic} دگەل تە دمینیت."],
    bold: ["{topic}.", "بنێڕە: {topic}.", "جارەک هاتە گۆتن: {topic}."],
    play: ["{topic}. دشێین بێژین قەزا بوو.", "ئەگەر {topic} دەنگ هەبایە، کەن بوو.", "{topic} هێنا. عەذر ژبیرکر."],
  },
};

const SHOWN: Record<Lang, Record<Tone, string[]>> = {
  en: {
    luxury: ["The Quiet Desk", "Gold Hour", "House of Cloth", "Slow Room"],
    warm: ["Come Sit", "Second Cup", "Open Door", "Near Light"],
    bold: ["Stand Here", "One Line", "No Extra", "Said Once"],
    play: ["Almost Serious", "Tea First", "Loose Thread", "Small Joke"],
  },
  ar: {
    luxury: ["المكتب الهادئ", "ساعة الذهب", "بيت القماش", "الغرفة البطيئة"],
    warm: ["تفضل اجلس", "الفنجان الثاني", "الباب المفتوح", "الضوء القريب"],
    bold: ["قف هنا", "سطر واحد", "بلا زيادة", "قيل مرة"],
    play: ["شبه جاد", "الشاي أولاً", "خيط ناقص", "مزحة صغيرة"],
  },
  ku: {
    luxury: ["مێزا ئارام", "دەمژمێرا زێڕی", "مالا کراسی", "ژوورا هێدی"],
    warm: ["ڕۆنە", "فنجانا دووێ", "دەرگەهێ ڤەکری", "ڕوناهیا نێزیک"],
    bold: ["ل ڤێرە ڕابوەستە", "ئێک ڕستە", "بێ زێدە", "جارەک هاتە گۆتن"],
    play: ["نێزیکی جیدد", "سەرەتا چا", "ڕیشالا ڤەکری", "کەنەکا بچووک"],
  },
};

function hash(text: string): number {
  let n = 0;
  for (let i = 0; i < text.length; i += 1) n = (n * 33 + text.charCodeAt(i)) >>> 0;
  return n;
}

function pick<T>(list: T[], seed: number, index: number): T {
  return list[(seed + index) % list.length] as T;
}

function slugTag(topic: string, lang: Lang): string {
  const cleaned = topic
    .trim()
    .replace(/\s+/g, lang === "en" ? "" : "_")
    .replace(/[^\p{L}\p{N}_]/gu, "");
  if (!cleaned) return lang === "en" ? "#Sheikhy" : "#شيخي";
  return `#${cleaned.slice(0, 28)}`;
}

function fill(template: string, topic: string): string {
  return template.replaceAll("{topic}", topic.trim());
}

export function writePieces(opts: {
  lang: Lang;
  tone: Tone;
  kind: WriterKind;
  topic: string;
  salt: number;
}): Written[] {
  const topic = opts.topic.trim();
  const seed = hash(`${opts.lang}|${opts.tone}|${opts.kind}|${topic}|${opts.salt}`);
  const notes = WHY[opts.lang][opts.tone];

  if (opts.kind === "name") {
    return [0, 1, 2, 3].map((i) => {
      const stem = pick(STEMS[opts.lang], seed, i);
      const tail = pick(TAILS, seed, i + 2);
      const handle = `${stem}${tail}${((seed + i) % 90) + 10}`.slice(0, 24);
      return {
        id: `name-${i}`,
        primary: `@${handle}`,
        secondary: pick(SHOWN[opts.lang][opts.tone], seed, i),
        note: pick(notes, seed, i),
      };
    });
  }

  if (opts.kind === "hash") {
    const pool = HASH_POOL[opts.lang][opts.tone];
    return [0, 1, 2].map((i) => {
      const tags = [slugTag(topic, opts.lang), pick(pool, seed, i), pick(pool, seed, i + 2), "#SHEIKHY"];
      return {
        id: `hash-${i}`,
        primary: [...new Set(tags)].join("  "),
        secondary: "",
        note: pick(notes, seed, i),
      };
    });
  }

  const bank = opts.kind === "bio" ? BIO : CAPTION;
  const lines = bank[opts.lang][opts.tone];
  return [0, 1, 2].map((i) => ({
    id: `${opts.kind}-${i}`,
    primary: fill(pick(lines, seed, i), topic),
    secondary: "",
    note: pick(notes, seed, i),
  }));
}
