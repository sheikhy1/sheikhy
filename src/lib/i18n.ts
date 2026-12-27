export type Lang = "ar" | "en" | "ku";

export type Dict = {
  localName: string;
  kicker: string;
  title: string;
  lede: string;
  nav: { studio: string; instagram: string; tiktok: string; writers: string; guide: string };
  deskLabel: string;
  placeholder: string;
  paste: string;
  clear: string;
  read: string;
  reading: string;
  samples: string;
  sampleIg: string;
  sampleTt: string;
  sampleStory: string;
  recent: string;
  none: string;
  clipboardBlocked: string;
  clipboardEmpty: string;
  emptyLink: string;
  pasted: string;
  platform: string;
  kind: string;
  handle: string;
  code: string;
  file: string;
  open: string;
  copyLink: string;
  copyFile: string;
  copied: string;
  author: string;
  caption: string;
  unavailable: string;
  invalid: string;
  wrongHouse: string;
  igNote: string;
  ttNote: string;
  prefer: string;
  kinds: {
    reel: string;
    story: string;
    highlight: string;
    post: string;
    profile: string;
    tv: string;
    video: string;
    sound: string;
    photo: string;
    unknown: string;
  };
  platforms: { instagram: string; tiktok: string; unknown: string };
  qualities: { hd: string; fhd: string; uhd: string };
  igTitle: string;
  igLede: string;
  igModes: { id: string; label: string; hint: string }[];
  ttTitle: string;
  ttLede: string;
  mp4: string;
  mp3: string;
  quality: string;
  honesty: string;
  ledgerTitle: string;
  ledgerLede: string;
  fromIg: string;
  fromTt: string;
  igItems: string[];
  ttItems: string[];
  writersTitle: string;
  writersLede: string;
  wName: string;
  wHash: string;
  wBio: string;
  wCaption: string;
  topic: string;
  topicPh: string;
  tone: string;
  tones: { id: "luxury" | "warm" | "bold" | "play"; label: string }[];
  make: string;
  copy: string;
  why: string;
  display: string;
  emptyTopic: string;
  guideTitle: string;
  guideLede: string;
  stepsTitle: string;
  steps: { title: string; body: string }[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  footer: string;
  devices: string;
  houseIg: string;
  houseTt: string;
  openHouse: string;
};

const en: Dict = {
  localName: "Sheikhy",
  kicker: "A majlis for two houses",
  title: "Paste the link. Keep the file.",
  lede:
    "Paste an Instagram or TikTok link. The video, photo, or sound saves on this device. TikTok video has no watermark.",
  nav: {
    studio: "Studio",
    instagram: "Instagram",
    tiktok: "TikTok",
    writers: "Writers",
    guide: "Guide",
  },
  deskLabel: "The desk",
  placeholder: "Paste an Instagram or TikTok link",
  paste: "Paste",
  clear: "Clear",
  read: "Download",
  reading: "Fetching",
  samples: "Try",
  sampleIg: "A reel",
  sampleTt: "A TikTok",
  sampleStory: "A story",
  recent: "On this device",
  none: "Nothing kept yet.",
  clipboardBlocked: "The browser blocked the clipboard. Paste the link by hand.",
  clipboardEmpty: "The clipboard is empty. Copy a link, then tap Paste.",
  emptyLink: "Paste a link first.",
  pasted: "Pasted.",
  platform: "House",
  kind: "Piece",
  handle: "Handle",
  code: "Mark",
  file: "File name",
  open: "Open the original",
  copyLink: "Copy link",
  copyFile: "Copy file name",
  copied: "Copied",
  author: "Maker",
  caption: "Title",
  unavailable: "No file came back. The post may be private, deleted, or the story may have expired.",
  invalid: "That is not a link we can read. Use a full Instagram or TikTok address.",
  wrongHouse: "This link belongs to the other house. The files are still here.",
  igNote: "Tap a button to save the file on this device.",
  ttNote: "HD has no TikTok watermark. MP3 is the sound alone.",
  prefer: "Name it as",
  kinds: {
    reel: "Reel",
    story: "Story",
    highlight: "Highlight",
    post: "Post",
    profile: "Profile",
    tv: "IGTV",
    video: "Video",
    sound: "Sound",
    photo: "Photo",
    unknown: "Link",
  },
  platforms: { instagram: "Instagram", tiktok: "TikTok", unknown: "Other" },
  qualities: { hd: "HD", fhd: "Full HD", uhd: "4K" },
  igTitle: "Instagram house",
  igLede:
    "Reels, stories, photos, posts, highlights, a story look, and a profile look — one desk. Pick the piece you expect, then read the link.",
  igModes: [
    { id: "video", label: "Video", hint: "A video post or IGTV." },
    { id: "story", label: "Story", hint: "A story address, or a name to open stories." },
    { id: "photo", label: "Photo", hint: "A still, or a carousel." },
    { id: "reel", label: "Reels", hint: "A reel address." },
    { id: "post", label: "Post", hint: "A post, one frame or many." },
    { id: "highlight", label: "Highlight", hint: "A highlight tray." },
    { id: "storyView", label: "Story look", hint: "We recognize the story and open it." },
    { id: "profile", label: "Profile look", hint: "A name, or @handle." },
  ],
  ttTitle: "TikTok house",
  ttLede: "Video or sound. Choose how you would name the file — picture quality, or audio only.",
  mp4: "Video",
  mp3: "Audio",
  quality: "Picture",
  honesty: "Paste a TikTok link. The video arrives without the watermark, and the sound arrives as MP3.",
  ledgerTitle: "What was folded in",
  ledgerLede: "Both houses on one desk. Paste a link, then save the file.",
  fromIg: "From the Instagram desk",
  fromTt: "From the TikTok desk",
  igItems: [
    "Video",
    "Story",
    "Photo",
    "Reels",
    "Post and carousel",
    "Highlight",
    "Story look",
    "Profile look",
    "Name writer",
    "Hashtag writer",
    "Bio writer",
    "Caption writer",
  ],
  ttItems: [
    "Video reading",
    "Audio name (MP3)",
    "HD",
    "Full HD",
    "4K",
    "Video without watermark",
    "How to copy a link",
    "Questions",
    "Phone, tablet, computer",
    "No account",
  ],
  writersTitle: "The writers",
  writersLede: "Usernames, hashtags, bios, and captions, in your brand's voice. Nothing is sent away.",
  wName: "Name",
  wHash: "Hashtags",
  wBio: "Bio",
  wCaption: "Caption",
  topic: "Subject",
  topicPh: "Night market, a new café, Bahdinan gold…",
  tone: "Tone",
  tones: [
    { id: "luxury", label: "Quiet gold" },
    { id: "warm", label: "Warm" },
    { id: "bold", label: "Bold" },
    { id: "play", label: "Light" },
  ],
  make: "Write",
  copy: "Copy",
  why: "Why it holds",
  display: "Shown name",
  emptyTopic: "Write a subject first.",
  guideTitle: "How a link is read",
  guideLede: "Three quiet steps. No app to install. No sign-in.",
  stepsTitle: "The order",
  steps: [
    {
      title: "Copy the link",
      body: "On Instagram or TikTok, open Share and choose Copy link.",
    },
    {
      title: "Lay it on the desk",
      body: "Come back to SHEIKHY and paste. A bare @name is read as an Instagram profile.",
    },
    {
      title: "Save the file",
      body: "Download buttons appear for video, photo, or sound. Tap one and the file lands in your downloads.",
    },
  ],
  faqTitle: "Questions",
  faqs: [
    {
      q: "Is it free?",
      a: "Yes. It lives in the browser. No account, no fee.",
    },
    {
      q: "Does it download the video?",
      a: "Yes. Paste a public Instagram or TikTok link and tap Download. The file saves on this device.",
    },
    {
      q: "Will you remove the TikTok watermark?",
      a: "The HD button is the video without the TikTok mark. MP3 is only the sound.",
    },
    {
      q: "What about private accounts?",
      a: "If the post is not public, TikTok will not share a title. We still describe the shape of the link.",
    },
    {
      q: "Stories?",
      a: "A story or highlight link is named. Stories disappear after a day on Instagram. We do not store them.",
    },
    {
      q: "iPhone and Android?",
      a: "Safari, Chrome, and the rest. Paste from the share sheet. The short list of links you read stays on this device only.",
    },
    {
      q: "Which languages?",
      a: "Arabic, English, and Badini Kurdish.",
    },
  ],
  footer: "SHEIKHY saves the public file. Private posts stay closed.",
  devices: "Any browser. No install.",
  houseIg: "Instagram",
  houseTt: "TikTok",
  openHouse: "Open this house",
};

const ar: Dict = {
  localName: "شيخي",
  kicker: "مجلس لبيتين",
  title: "الصق الرابط. خذ الملف.",
  lede:
    "الصق رابط إنستغرام أو تيك توك. يُحفَظ الفيديو أو الصورة أو الصوت على جهازك. فيديو تيك توك بلا علامة.",
  nav: {
    studio: "الاستوديو",
    instagram: "إنستغرام",
    tiktok: "تيك توك",
    writers: "الكُتّاب",
    guide: "الدليل",
  },
  deskLabel: "المكتب",
  placeholder: "الصق رابط إنستغرام أو تيك توك",
  paste: "لصق",
  clear: "مسح",
  read: "تنزيل",
  reading: "جارٍ الجلب",
  samples: "جرّب",
  sampleIg: "ريل",
  sampleTt: "تيك توك",
  sampleStory: "ستوري",
  recent: "السجل على هذا الجهاز",
  none: "لا شيء محفوظ بعد.",
  clipboardBlocked: "المتصفح منع الوصول إلى الحافظة. الصق الرابط يدوياً.",
  clipboardEmpty: "الحافظة فارغة. انسخ الرابط ثم اضغط لصق.",
  emptyLink: "الصق الرابط أولاً.",
  pasted: "تم اللصق.",
  platform: "البيت",
  kind: "القطعة",
  handle: "الحساب",
  code: "العلامة",
  file: "اسم الملف",
  open: "افتح الأصل",
  copyLink: "انسخ الرابط",
  copyFile: "انسخ اسم الملف",
  copied: "تم النسخ",
  author: "الصاحب",
  caption: "العنوان",
  unavailable: "لم يظهر ملف. قد يكون الحساب خاصاً، أو الرابط محذوفاً، أو انتهت صلاحية القصة.",
  invalid: "هذا ليس رابطاً صالحاً. استخدم عنوان إنستغرام أو تيك توك كاملاً.",
  wrongHouse: "هذا الرابط من الجهة الأخرى. الملفات ظاهرة على أي حال.",
  igNote: "اضغط الزر حتى يُحفَظ الملف على جهازك.",
  ttNote: "HD بلا علامة تيك توك. MP3 هو الصوت وحده.",
  prefer: "سمِّه كـ",
  kinds: {
    reel: "ريل",
    story: "ستوري",
    highlight: "هايلايت",
    post: "منشور",
    profile: "حساب",
    tv: "آي جي تي في",
    video: "فيديو",
    sound: "صوت",
    photo: "صورة",
    unknown: "رابط",
  },
  platforms: { instagram: "إنستغرام", tiktok: "تيك توك", unknown: "غيره" },
  qualities: { hd: "HD", fhd: "فل إتش دي", uhd: "4K" },
  igTitle: "بيت إنستغرام",
  igLede: "ريلز، ستوري، صور، منشورات، هايلايت، نظرة على الستوري، ونظرة على الحساب — مكتب واحد. اختر القطعة التي تنتظرها، ثم اقرأ الرابط.",
  igModes: [
    { id: "video", label: "فيديو", hint: "منشور فيديو أو آي جي تي في." },
    { id: "story", label: "ستوري", hint: "رابط ستوري، أو اسم لفتح الستوريز." },
    { id: "photo", label: "صورة", hint: "صورة ثابتة أو ألبوم." },
    { id: "reel", label: "ريلز", hint: "عنوان ريل." },
    { id: "post", label: "منشور", hint: "منشور بلقطة أو بعدة لقطات." },
    { id: "highlight", label: "هايلايت", hint: "شريط هايلايت." },
    { id: "storyView", label: "نظر الستوري", hint: "نتعرّف على الستوري ونفتحه." },
    { id: "profile", label: "نظر الحساب", hint: "اسم، أو @حساب." },
  ],
  ttTitle: "بيت تيك توك",
  ttLede: "فيديو أو صوت. اختر كيف تسمّي الملف — جودة الصورة، أو الصوت وحده.",
  mp4: "فيديو",
  mp3: "صوت",
  quality: "الصورة",
  honesty: "الصق رابط تيك توك. يُنزَّل الفيديو بلا علامة، والصوت بصيغة MP3.",
  ledgerTitle: "ما انطوى في البيت",
  ledgerLede: "البيتان على مكتب واحد. الصق الرابط، ثم نزّل الملف.",
  fromIg: "من مكتب إنستغرام",
  fromTt: "من مكتب تيك توك",
  igItems: [
    "فيديو",
    "ستوري",
    "صورة",
    "ريلز",
    "منشور وألبوم",
    "هايلايت",
    "نظر الستوري",
    "نظر الحساب",
    "كاتب الأسماء",
    "كاتب الهاشتاغ",
    "كاتب النبذة",
    "كاتب الوصف",
  ],
  ttItems: [
    "قراءة الفيديو",
    "اسم الصوت (MP3)",
    "HD",
    "فل إتش دي",
    "4K",
    "فيديو بلا علامة",
    "كيف تنسخ الرابط",
    "أسئلة",
    "هاتف، لوحي، كمبيوتر",
    "بلا حساب",
  ],
  writersTitle: "الكُتّاب",
  writersLede: "أسماء، وهاشتاغ، ونبذة، ووصف، بأسلوب صفحتك. لا يُرسَل شيء خارج جهازك.",
  wName: "اسم",
  wHash: "هاشتاغ",
  wBio: "نبذة",
  wCaption: "وصف",
  topic: "الموضوع",
  topicPh: "سوق الليل، مقهى جديد، ذهب بادينان…",
  tone: "النبرة",
  tones: [
    { id: "luxury", label: "ذهب هادئ" },
    { id: "warm", label: "دافئ" },
    { id: "bold", label: "حاد" },
    { id: "play", label: "خفيف" },
  ],
  make: "اكتب",
  copy: "انسخ",
  why: "لماذا يثبت",
  display: "الاسم الظاهر",
  emptyTopic: "اكتب الموضوع أولاً.",
  guideTitle: "كيف يُقرأ الرابط",
  guideLede: "ثلاث خطوات هادئة. بلا تطبيق. بلا تسجيل.",
  stepsTitle: "الترتيب",
  steps: [
    { title: "انسخ الرابط", body: "من إنستغرام أو تيك توك، افتح مشاركة واختر نسخ الرابط." },
    { title: "ضعه على المكتب", body: "ارجع إلى شيخي والصق. الاسم المجرّد مثل @name يُقرأ كحساب إنستغرام." },
    { title: "نزّل الملف", body: "تظهر أزرار للفيديو أو الصورة أو الصوت. اضغط واحداً ويُحفَظ عندك." },
  ],
  faqTitle: "أسئلة",
  faqs: [
    { q: "هل هو مجاني؟", a: "نعم. يعيش في المتصفح. بلا حساب وبلا رسوم." },
    {
      q: "هل ينزّل الفيديو؟",
      a: "نعم. الصق رابط إنستغرام أو تيك توك العام واضغط تنزيل. يُحفَظ الملف على جهازك.",
    },
    { q: "هل تزيلون علامة تيك توك؟", a: "زر HD هو الفيديو بلا العلامة. MP3 صوت فقط." },
    {
      q: "والحسابات الخاصة؟",
      a: "إذا لم يكن المنشور عاماً، لا يشارك تيك توك العنوان. ويبقى وصف شكل الرابط.",
    },
    {
      q: "الستوري؟",
      a: "رابط الستوري أو الهايلايت يُسمّى باسم المستخدم. الستوري يختفي بعد يوم على إنستغرام. لا نخزّنه.",
    },
    {
      q: "آيفون وأندرويد؟",
      a: "سفاري وكروم وما تبقى. الصق من ورقة المشاركة. قائمة الروابط تبقى على هذا الجهاز فقط.",
    },
    { q: "أي لغات؟", a: "العربية، والإنجليزية، والكردية البادينية." },
  ],
  footer: "شيخي يحفظ الملف العام. المنشور الخاص يبقى مغلقاً.",
  devices: "أي متصفح. بلا تثبيت.",
  houseIg: "إنستغرام",
  houseTt: "تيك توك",
  openHouse: "افتح هذا البيت",
};

const ku: Dict = {
  localName: "شێخی",
  kicker: "ئێک مەجلیس بۆ دوو مالان",
  title: "لینکێ بنڤیسە. پەڕگێ بگرە.",
  lede:
    "لینکا ئینستاگرامێ یان تیکتۆکێ بنڤیسە. ڤیدیۆ یان وێنە یان دەنگ ل سەر ئامێرا تە دمینیت. ڤیدیۆیا تیکتۆکێ بێ نیشانەیە.",
  nav: {
    studio: "ستودیۆ",
    instagram: "ئینستاگرام",
    tiktok: "تیکتۆک",
    writers: "نڤیسەر",
    guide: "ڕێبەر",
  },
  deskLabel: "مێز",
  placeholder: "لینکا ئینستاگرامێ یان تیکتۆکێ بنڤیسە",
  paste: "دانان",
  clear: "ژێبرن",
  read: "داگرتن",
  reading: "دئینین",
  samples: "تاقیکرن",
  sampleIg: "ڕیل",
  sampleTt: "تیکتۆک",
  sampleStory: "چیرۆک",
  recent: "ل سەر ڤێ ئامێرێ هاتینە خواندن",
  none: "هێشتا تشت نەهاتیە هێلان.",
  clipboardBlocked: "وێبگەڕێ دەستێ کلیپبۆردێ گرت. لینکێ ب دەستێ خۆ بنڤیسە.",
  clipboardEmpty: "کلیپبۆرد ڤالا یە. لینکێ کۆپی کە، پاشێ دانان لێدە.",
  emptyLink: "سەرەتا لینکێ بنڤیسە.",
  pasted: "هاتە دانان.",
  platform: "مال",
  kind: "پارچە",
  handle: "هەژمار",
  code: "نیشان",
  file: "ناڤێ پەڕگە",
  open: "ئەسڵی ڤەکە",
  copyLink: "لینکێ کۆپی کە",
  copyFile: "ناڤێ پەڕگە کۆپی کە",
  copied: "هاتە کۆپیکرن",
  author: "خاوەن",
  caption: "سەرناڤ",
  unavailable: "پەڕگە نەهات. دبیت هەژمار تایبەت بیت، یان لینک هاتییە ژێبرن، یان چیرۆک دوماهیک بوو.",
  invalid: "ئەڤە نە لینکەکا ئەم بشێین بخوینین. ناڤنیشانەکا تەمام یا ئینستاگرامێ یان تیکتۆکێ بکاربینە.",
  wrongHouse: "ئەڤ لینکە ژ مالێ دی یە. پەڕگە ل سەر جە هەنە.",
  igNote: "دوگما زێڕین لێدە دا پەڕگە ل سەر ئامێرا تە بهێتە هێلان.",
  ttNote: "HD بێ نیشانەیا تیکتۆکێ یە. MP3 تنێ دەنگە.",
  prefer: "ناڤێ وێ بکە وەک",
  kinds: {
    reel: "ڕیل",
    story: "چیرۆک",
    highlight: "هایلایت",
    post: "پۆست",
    profile: "هەژمار",
    tv: "آی جی تی ڤی",
    video: "ڤیدیۆ",
    sound: "دەنگ",
    photo: "وێنە",
    unknown: "لینک",
  },
  platforms: { instagram: "ئینستاگرام", tiktok: "تیکتۆک", unknown: "یێ دی" },
  qualities: { hd: "HD", fhd: "فول HD", uhd: "4K" },
  igTitle: "مالا ئینستاگرامێ",
  igLede:
    "ڕیل، چیرۆک، وێنە، پۆست، هایلایت، نێڕینا چیرۆکێ، و نێڕینا هەژمارێ — ئێک مێز. پارچا تە دڤێت هەلبژێرە، پاشێ لینکێ بخوینە.",
  igModes: [
    { id: "video", label: "ڤیدیۆ", hint: "پۆستەکا ڤیدیۆ یان آی جی تی ڤی." },
    { id: "story", label: "چیرۆک", hint: "لینکا چیرۆکێ، یان ناڤەک بۆ ڤەکرنا چیرۆکان." },
    { id: "photo", label: "وێنە", hint: "وێنەیەکێ ساکن یان ئەلبوم." },
    { id: "reel", label: "ڕیل", hint: "ناڤنیشانا ڕیلێ." },
    { id: "post", label: "پۆست", hint: "پۆست ب ئێک وێنە یان ب گەلەکان." },
    { id: "highlight", label: "هایلایت", hint: "شریتا هایلایتێ." },
    { id: "storyView", label: "نێڕینا چیرۆکێ", hint: "ئەم چیرۆکێ ناسیین و ڤەدکەین." },
    { id: "profile", label: "نێڕینا هەژمارێ", hint: "ناڤ، یان @هەژمار." },
  ],
  ttTitle: "مالا تیکتۆکێ",
  ttLede: "ڤیدیۆ یان دەنگ. هەلبژێرە تۆ چاوا ناڤێ پەڕگە ددەی — کوالیتیا وێنەی، یان تنێ دەنگ.",
  mp4: "ڤیدیۆ",
  mp3: "دەنگ",
  quality: "وێنە",
  honesty: "لینکا تیکتۆکێ بنڤیسە. ڤیدیۆ بێ نیشانە دهێت، و دەنگ وەک MP3.",
  ledgerTitle: "چی هاتە تێکەلکرن",
  ledgerLede: "هەر دوو مال ل سەر ئێک مێزێ. لینکێ بنڤیسە، پاشێ پەڕگێ دابگرە.",
  fromIg: "ژ مێزا ئینستاگرامێ",
  fromTt: "ژ مێزا تیکتۆکێ",
  igItems: [
    "ڤیدیۆ",
    "چیرۆک",
    "وێنە",
    "ڕیل",
    "پۆست و ئەلبوم",
    "هایلایت",
    "نێڕینا چیرۆکێ",
    "نێڕینا هەژمارێ",
    "نڤیسەرێ ناڤان",
    "نڤیسەرێ هاشتاگێ",
    "نڤیسەرێ بایۆیێ",
    "نڤیسەرێ کابشنێ",
  ],
  ttItems: [
    "خواندنا ڤیدیۆیێ",
    "ناڤێ دەنگی (MP3)",
    "HD",
    "فول HD",
    "4K",
    "ڤیدیۆ بێ نیشانە",
    "چاوا لینک دهێتە کۆپیکرن",
    "پرسیار",
    "مۆبایل، تابلێت، کۆمپیوتەر",
    "بێ هەژمار",
  ],
  writersTitle: "نڤیسەر",
  writersLede: "ناڤ، هاشتاگ، بایۆ، و کابشن، ب زمانێ کوردی. تشت ناهێتە شاندن ژ دەرڤەیا ئامێرا تە.",
  wName: "ناڤ",
  wHash: "هاشتاگ",
  wBio: "بایۆ",
  wCaption: "کابشن",
  topic: "بابەت",
  topicPh: "بازارا شەڤێ، قاوەخانەکا نوو، زێڕێ بادینان…",
  tone: "شێواز",
  tones: [
    { id: "luxury", label: "زێڕێن ئارام" },
    { id: "warm", label: "گەرم" },
    { id: "bold", label: "توند" },
    { id: "play", label: "سووک" },
  ],
  make: "بنڤیسە",
  copy: "کۆپی کە",
  why: "بۆچی دمینیت",
  display: "ناڤێ دیار",
  emptyTopic: "سەرەتا بابەتێ بنڤیسە.",
  guideTitle: "لینک چاوا دهێتە خواندن",
  guideLede: "سێ گاڤێن ئارام. بێ ئەپ. بێ تۆمارکرن.",
  stepsTitle: "ڕێز",
  steps: [
    { title: "لینکێ کۆپی کە", body: "ل سەر ئینستاگرامێ یان تیکتۆکێ، پارڤەکرنێ ڤەکە و کۆپیکرنا لینکێ هەلبژێرە." },
    {
      title: "ل سەر مێزێ بدانە",
      body: "ڤەگەڕە شێخی و بنڤیسە. ناڤەکێ تەنیا وەک @name وەک هەژمارا ئینستاگرامێ دهێتە خواندن.",
    },
    {
      title: "پەڕگێ دابگرە",
      body: "دوگمێن زێڕین بۆ ڤیدیۆ یان وێنە یان دەنگ دەردکەڤن. ئێکێ لێدە و پەڕگە ل سەر ئامێرا تە دمینیت.",
    },
  ],
  faqTitle: "پرسیار",
  faqs: [
    { q: "بەلاشە؟", a: "ئەرێ. د ناڤ وێبگەڕێ دا دژیت. بێ هەژمار و بێ کرێ." },
    {
      q: "ڤیدیۆیێ دادگریت؟",
      a: "ئەرێ. لینکەکا ئاشکرا یا ئینستاگرامێ یان تیکتۆکێ بنڤیسە و دوگما زێڕین لێدە. پەڕگە ل سەر ئامێرا تە دمینیت.",
    },
    { q: "نیشانەیا ئاڤێ یا تیکتۆکێ لێدکەنەڤە؟", a: "دوگما HD ڤیدیۆیا بێ نیشانەیە. MP3 تنێ دەنگە." },
    {
      q: "هەژمارێن تایبەت؟",
      a: "ئەگەر پۆست نە ئاشکرا بیت، تیکتۆک سەرناڤی نادەت. ئەم هەر شێوازێ لینکێ دبێژین.",
    },
    {
      q: "چیرۆک؟",
      a: "لینکا چیرۆکێ یان هایلایتێ دهێتە ناڤدان. چیرۆک پشتی ڕۆژەکێ ل ئینستاگرامێ بەرزە دبیت. ئەم وێ ناهێلین.",
    },
    {
      q: "ئایفۆن و ئەندرۆید؟",
      a: "سافاری و کرۆم و یێن دی. ژ پەڕا پارڤەکرنێ بنڤیسە. لیستا کورت یا لینکێن تە خواندین تنێ ل سەر ڤێ ئامێرێ دمینیت.",
    },
    { q: "کێژ زمان؟", a: "عەرەبی، ئینگلیزی، و کوردیا بادینی." },
  ],
  footer: "شێخی پەڕگا ئاشکرا دگریت. یا تایبەت گرتی دمینیت.",
  devices: "هەر وێبگەڕەک. بێ دانان.",
  houseIg: "ئینستاگرام",
  houseTt: "تیکتۆک",
  openHouse: "ڤێ مالێ ڤەکە",
};

export const dictionaries: Record<Lang, Dict> = { ar, en, ku };

export const LANGS: { id: Lang; label: string }[] = [
  { id: "ar", label: "العربية" },
  { id: "en", label: "English" },
  { id: "ku", label: "بادینی" },
];
