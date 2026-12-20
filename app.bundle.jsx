// ====================
// File: src/data/teamimData.js
// ====================
// מילון נתוני טעמי המקרא - שמות, תווים, דרגות וכללים
const TAAM_LEVELS = {
  EMPEROR: 0, // קיסר
  KING: 1,    // מלך
  DUKE: 2,    // משנה
  COUNT: 3,   // שליש
  SERVANT: 4  // משרת
};

const LEVEL_INFO = {
  [TAAM_LEVELS.EMPEROR]: {
    id: 0,
    nameHe: 'קיסר',
    nameEn: 'Emperor',
    color: '#2563eb', // blue
    bgLight: 'bg-blue-50',
    border: 'border-blue-600',
    text: 'text-blue-700',
    badge: 'bg-blue-600 text-white',
    description: 'מפסיקים ראשיים: מחלקים את הפסוק לשני חלקיו העיקריים (סילוק ואתנחתא).'
  },
  [TAAM_LEVELS.KING]: {
    id: 1,
    nameHe: 'מלך',
    nameEn: 'King',
    color: '#dc2626', // red
    bgLight: 'bg-red-50',
    border: 'border-red-600',
    text: 'text-red-700',
    badge: 'bg-red-600 text-white',
    description: 'מפסיקים ברמה 2: מחלקים את חצי הפסוק לפסוקיות משנה (טיפחא, זקף, סגולתא, רביע, תביר).'
  },
  [TAAM_LEVELS.DUKE]: {
    id: 2,
    nameHe: 'משנה',
    nameEn: 'Duke',
    color: '#ea580c', // orange
    bgLight: 'bg-orange-50',
    border: 'border-orange-500',
    text: 'text-orange-700',
    badge: 'bg-orange-500 text-white',
    description: 'מפסיקים ברמה 3: מחלקים את תחום המלך לביטויים קצרים (פשטא, זרקא, יתיב, תביר לפני טיפחא).'
  },
  [TAAM_LEVELS.COUNT]: {
    id: 3,
    nameHe: 'שליש',
    nameEn: 'Count',
    color: '#16a34a', // green
    bgLight: 'bg-green-50',
    border: 'border-green-600',
    text: 'text-green-700',
    badge: 'bg-green-600 text-white',
    description: 'מפסיקים ברמה 4: חלוקות עדינות בתחילת ביטויים ארוכים (גרש, גרשיים, פזר, תלישא גדולה, מונח לגרמיה).'
  },
  [TAAM_LEVELS.SERVANT]: {
    id: 4,
    nameHe: 'משרת',
    nameEn: 'Servant',
    color: '#64748b', // slate
    bgLight: 'bg-slate-50',
    border: 'border-slate-500',
    text: 'text-slate-700',
    badge: 'bg-slate-600 text-white',
    description: 'טעמים מחברים: אינם מפסיקים, אלא מחברים מוזיקלית ותחבירית את המילה אל הטעם הבא אחריה.'
  }
};

// רשימת כל הטעמים המלאה
const TEAMIM_LIST = [
  // 1. קיסרים
  {
    char: '\u05C3',
    nameHe: 'סוֹף פָּסוּק / סִלּוּק',
    nameEn: 'Sof Pasuk / Siluk',
    level: TAAM_LEVELS.EMPEROR,
    position: 'תחת האות',
    tone: 'הפסקה מוחלטת בסיום הפסוק',
    desc: 'הטעם החותם את הפסוק. מופיע תמיד בסוף הפסוק (האות המוטעמת מקבלת סילוק, וסוף המילה מקבלת סוף פסוק ׃).',
    servants: ['מֵרְכָא', 'טִפְּחָא (מלך קודם)']
  },
  {
    char: '\u0591',
    nameHe: 'אֶתְנַחְתָּא / אֶתְנָח',
    nameEn: 'Etnachta',
    level: TAAM_LEVELS.EMPEROR,
    position: 'תחת האות',
    tone: 'הפסקה גדולה באמצע הפסוק',
    desc: 'מחלק את הפסוק לשני חצאיו. לא יכול להיות יותר מאתנחתא אחת בפסוק. קודמת לו תמיד טיפחא.',
    servants: ['מוּנַח', 'מֵרְכָא', 'טִפְּחָא (מלך קודם)']
  },

  // 2. מלכים
  {
    char: '\u0592',
    nameHe: 'סֶגּוֹל / סְגוֹלְתָּא',
    nameEn: 'Segolta',
    level: TAAM_LEVELS.KING,
    position: 'מעל האות (שלוש נקודות)',
    tone: 'הפסקה ראשית בחצי הראשון',
    desc: 'מופיע רק בחצי הפסוק שלפני אתנחתא, כאשר יש מספיק מילים לפני הזקף. תמיד מלווה בזרקא לפניו.',
    servants: ['מוּנַח']
  },
  {
    char: '\u0593',
    nameHe: 'שַׁלְשֶׁלֶת',
    nameEn: 'Shalshelet',
    level: TAAM_LEVELS.KING,
    position: 'מעל האות עם קו פסיק',
    tone: 'סלסול מתמשך נדיר (רק 4 פעמים בתורה!)',
    desc: 'טעם נדיר ומיוחד המופיע במקום סגולתא במילה הראשונה (כמו "וַיִּתְמַהְמָהּ" בבראשית יט).',
    servants: ['ללא משרת']
  },
  {
    char: '\u0594',
    nameHe: 'זָקֵף קָטוֹן',
    nameEn: 'Zakef Katan',
    level: TAAM_LEVELS.KING,
    position: 'מעל האות',
    tone: 'הפסקה בולטת',
    desc: 'המלך הנפוץ ביותר. מחלק את חצי הפסוק שקודם לטיפחא. מורכב משתי נקודות מאונכות מעל האות.',
    servants: ['מוּנַח', 'מַהְפַּךְ']
  },
  {
    char: '\u0595',
    nameHe: 'זָקֵף גָּדוֹל',
    nameEn: 'Zakef Gadol',
    level: TAAM_LEVELS.KING,
    position: 'מעל האות (עם קו מימין)',
    tone: 'הפסקה מודגשת במילה בודדת',
    desc: 'מופיע במקום זקף קטון כשהמילה בודדת ואין לה משרת לפניו.',
    servants: ['ללא משרת']
  },
  {
    char: '\u0596',
    nameHe: 'טִפְּחָא / טַרְחָא',
    nameEn: 'Tipecha',
    level: TAAM_LEVELS.KING,
    position: 'תחת האות',
    tone: 'הפסקה מתונה לפני קיסר',
    desc: 'המלך הצמוד לקיסר. מופיע תמיד במילה שלפני אתנחתא או סוף פסוק (כשאין מילה בודדת).',
    servants: ['מֵרְכָא', 'דַּרְגָּא']
  },

  // 3. משנים
  {
    char: '\u0597',
    nameHe: 'רְבִיעַ / רְבִיעִי',
    nameEn: 'Revia',
    level: TAAM_LEVELS.DUKE,
    position: 'מעל האות (נקודה בצורת מעוין)',
    tone: 'הפסקה שקולה ורגועה',
    desc: 'מפסיק עצמאי חשוב בחלוקת משנה של זקף, סגולתא או טיפחא. משרתו הנאמן הוא מונח.',
    servants: ['מוּנַח', 'דַּרְגָּא']
  },
  {
    char: '\u05AE',
    nameHe: 'זַרְקָא',
    nameEn: 'Zarka',
    level: TAAM_LEVELS.DUKE,
    position: 'מעל האות האחרונה',
    tone: 'מנגינה זורקת לפני סגולתא',
    desc: 'מקדים ומשרת את הסגולתא (מבחינה תחבירית הוא משנה המפסיק לפניו).',
    servants: ['מוּנַח']
  },
  {
    char: '\u0599',
    nameHe: 'פַּשְׁטָא',
    nameEn: 'Pashta',
    level: TAAM_LEVELS.DUKE,
    position: 'מעל האות האחרונה (מלרע)',
    tone: 'הפסקה קלה לפני זקף',
    desc: 'מפסיק משנה לפני זקף קטון. מוצב תמיד מעל האות האחרונה של המילה (ואם ההטעמה מלעיל נכתבת פעמיים).',
    servants: ['מַהְפַּךְ', 'מֵרְכָא']
  },
  {
    char: '\u059A',
    nameHe: 'יְתִיב',
    nameEn: 'Yetiv',
    level: TAAM_LEVELS.DUKE,
    position: 'לפני האות הראשונה (מלעיל)',
    tone: 'הפסקה במילה מלעיל ללא משרת',
    desc: 'בא במקום פשטא כשההטעמה מלעיל והמילה ללא משרת.',
    servants: ['ללא משרת']
  },
  {
    char: '\u059B',
    nameHe: 'תְּבִיר',
    nameEn: 'Tevir',
    level: TAAM_LEVELS.DUKE,
    position: 'תחת האות',
    tone: 'הפסקה שבורה',
    desc: 'מפסיק לפני טיפחא כאשר יש יותר ממילה אחת לפני הטיפחא. משרתיו הם דרגא או מרכא.',
    servants: ['דַּרְגָּא', 'מֵרְכָא']
  },

  // 4. שלישים
  {
    char: '\u05A1',
    nameHe: 'פָּזֵר',
    nameEn: 'Pazer',
    level: TAAM_LEVELS.COUNT,
    position: 'מעל האות',
    tone: 'הפסקה רחבה ומפוזרת',
    desc: 'מפסיק בתחילת פסוקית ארוכה לפני רביע או גרש.',
    servants: ['מוּנַח']
  },
  {
    char: '\u059F',
    nameHe: 'קַרְנֵי פָרָה / פָּזֵר גָּדוֹל',
    nameEn: 'Karney Parah',
    level: TAAM_LEVELS.COUNT,
    position: 'מעל האות (שתי קרניים)',
    tone: 'סלסול נדיר מאוד (16 פעמים בתנ"ך)',
    desc: 'בא במקום פזר במקרים מיוחדים. משרתו הוא ירח בן יומו.',
    servants: ['יֶרַח בֶּן יוֹמוֹ']
  },
  {
    char: '\u05A0',
    nameHe: 'תְּלִישָׁא גְדוֹלָה',
    nameEn: 'Telisha Gedolah',
    level: TAAM_LEVELS.COUNT,
    position: 'מעל האות הראשונה (עיגול עם זנב שמאלה)',
    tone: 'משיכה חזקה בתחילת ביטוי',
    desc: 'טעם מפסיק בראש מילה לפני פשטא, גרש או פזר.',
    servants: ['ללא משרת']
  },
  {
    char: '\u059C',
    nameHe: 'גֵּרֵשׁ / אַזְלָא / טַרְסָא',
    nameEn: 'Geresh',
    level: TAAM_LEVELS.COUNT,
    position: 'מעל האות',
    tone: 'הפסקה מהירה וקצרה',
    desc: 'מפסיק קל לפני רביע או זקף. משרתו הנאמן הוא קדמא.',
    servants: ['קַדְמָא']
  },
  {
    char: '\u059E',
    nameHe: 'גֵּרְשַׁיִם / שְׁנֵי גְרִישִׁין',
    nameEn: 'Gershayim',
    level: TAAM_LEVELS.COUNT,
    position: 'מעל האות (שני קווים)',
    tone: 'הפסקה כפולה במילה ללא קדמא',
    desc: 'בא במקום גֵרש כשהמילה מוטעמת מלעיל או ללא משרת.',
    servants: ['ללא משרת']
  },
  {
    char: '_MUNACH_LEGARMEH',
    charDisplay: '\u05A3 ׀',
    nameHe: 'לְגַרְמֵיהּ',
    nameEn: 'Munach Legarmeh',
    level: TAAM_LEVELS.COUNT,
    position: 'מונח תחת האות + קו פָסֵק ׀ אחרי המילה',
    tone: 'הפסקה של מונח עצמאי',
    desc: 'נראה כמו משרת מונח אך מלווה בקו פסיק (׀) ולכן הוא טעם מפסיק (שליש)! מופיע לפני רביע.',
    servants: ['מוּנַח', 'מֵרְכָא']
  },

  // 5. משרתים
  {
    char: '\u05A3',
    nameHe: 'מוּנַח / שׁוֹפָר הוֹלֵךְ',
    nameEn: 'Munach',
    level: TAAM_LEVELS.SERVANT,
    position: 'תחת האות (זווית ישרה ימינה)',
    tone: 'הנחה וחיבור קדימה',
    desc: 'המשרת הנפוץ ביותר. משרת את זקף קטון, רביע, סגולתא, פשטא, אתנחתא.',
    serves: 'זקף, רביע, סגולתא, פשטא'
  },
  {
    char: '\u05A5',
    nameHe: 'מֵרְכָא / מַאֲרִיךְ',
    nameEn: 'Merekha',
    level: TAAM_LEVELS.SERVANT,
    position: 'תחת האות (קו נטוי שמאלה)',
    tone: 'חיבור שקט וזורם',
    desc: 'המשרת העיקרי של סוף פסוק, אתנחתא וטיפחא.',
    serves: 'סילוק, אתנחתא, טיפחא, תביר'
  },
  {
    char: '\u05A4',
    nameHe: 'מַהְפַּךְ / שׁוֹפָר מְהֻפָּךְ',
    nameEn: 'Mahpakh',
    level: TAAM_LEVELS.SERVANT,
    position: 'תחת האות (זווית ישרה שמאלה)',
    tone: 'היפוך צליל מהיר',
    desc: 'משרת בעיקר את הפשטא והזקף במילים מוטעמות מלרע.',
    serves: 'פשטא, זקף'
  },
  {
    char: '\u05A7',
    nameHe: 'דַּרְגָּא',
    nameEn: 'Darga',
    level: TAAM_LEVELS.SERVANT,
    position: 'תחת האות (כמו מדרגה מתעקלת)',
    tone: 'מדרגה מוזיקלית עולה ויורדת',
    desc: 'משרת מובהק של התביר (ולעיתים טיפחא ורביע).',
    serves: 'תביר'
  },
  {
    char: '\u05A8',
    nameHe: 'קַדְמָא / אַזְלָא',
    nameEn: 'Kadma',
    level: TAAM_LEVELS.SERVANT,
    position: 'מעל האות (זהה לגרש אך משרת)',
    tone: 'הקדמה והליכה קדימה',
    desc: 'משרת בעיקר את הגרש או התלישא הקטנה.',
    serves: 'גרש, תלישא'
  },
  {
    char: '\u05A9',
    nameHe: 'תְּלִישָׁא קְטַנָּה',
    nameEn: 'Telisha Ketanah',
    level: TAAM_LEVELS.SERVANT,
    position: 'מעל האות האחרונה (עיגול עם זנב ימינה)',
    tone: 'חיבור זורם קדימה',
    desc: 'משרתת את הקדמא או הפשטא.',
    serves: 'קדמא, פשטא'
  },
  {
    char: '\u05A6',
    nameHe: 'מֵרְכָא כְפוּלָה',
    nameEn: 'Merekha Kefulah',
    level: TAAM_LEVELS.SERVANT,
    position: 'תחת האות (שני קווים)',
    tone: 'חיבור מודגש כפול (נדיר)',
    desc: 'משרת מודגש המופיע בעיקר לפני טיפחא (14 פעמים בתורה בלבד).',
    serves: 'טיפחא'
  },
  {
    char: '\u05AA',
    nameHe: 'יֶרַח בֶּן יוֹמוֹ / גַּלְגַּל',
    nameEn: 'Yerach Ben Yomo',
    level: TAAM_LEVELS.SERVANT,
    position: 'תחת האות (חצי ירח פתוח למעלה)',
    tone: 'סלסול חיבור נדיר',
    desc: 'משרת ייחודי לטעם קרני פרה.',
    serves: 'קרני פרה'
  }
];

// מפה מהירה לפי תו יוניקוד
const CHAR_TO_TAAM = {};
TEAMIM_LIST.forEach(t => {
  if (t.char !== '_MUNACH_LEGARMEH') {
    CHAR_TO_TAAM[t.char] = t;
  }
});


// ====================
// File: src/data/versesData.js
// ====================
// מאגר פסוקי מקרא עשיר לתרגול ולמעבדה עם חלוקה אמיתית והסברים דידקטיים
// מקיף פסוקים קלאסיים מכל חלקי התורה וההפטרות (מערכת כ"א ספרים)

const VERSES_DATABASE = [
  {
    id: 'bereshit-1-3',
    sefer: 'Bereshit',
    seferHe: 'בראשית',
    perek: 1,
    perekHe: 'א',
    pasuk: 3,
    pasukHe: 'ג',
    difficulty: 'קל',
    text: 'וַיֹּ֥אמֶר אֱלֹהִ֖ים יְהִ֣י א֑וֹר וַֽיְהִי־אֽוֹר׃',
    translation: 'And God said: Let there be light; and there was light.',
    explanation: 'פסוק קצר וברור. אתנחתא במילה "א֑וֹר" מחלקת את הפסוק לשני חצאים (קיסר). בחצי הראשון "אֱלֹהִ֖ים" בטיפחא (מלך) לפני האתנחתא, והמילה "וַיֹּ֥אמֶר" במרכא (משרת). בחצי השני "וַֽיְהִי־אֽוֹר׃" מחובר במקף ומסתיים בסילוק (קיסר).',
    hint: 'מצא היכן נמצאת האתנחתא המחלקת את הפסוק לשתיים, והיכן הטיפחא המקדימה אותה.',
    trueDivisions: [
      { gap: 1, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 3, level: 0, taamName: 'אֶתְנַחְתָּא', rank: 'קיסר' },
    ]
  },
  {
    id: 'bereshit-1-1',
    sefer: 'Bereshit',
    seferHe: 'בראשית',
    perek: 1,
    perekHe: 'א',
    pasuk: 1,
    pasukHe: 'א',
    difficulty: 'בינוני',
    text: 'בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם וְאֵ֥ת הָאָֽרֶץ׃',
    translation: 'In the beginning God created the heaven and the earth.',
    explanation: 'האתנחתא נמצאת ב"אֱלֹהִ֑ים" (קיסר). לפניה "בְּרֵאשִׁ֖ית" בטיפחא (מלך) ו"בָּרָ֣א" במונח (משרת). בחצי השני טיפחא ב"הַשָּׁמַ֖יִם" (מלך) וסילוק ב"הָאָֽרֶץ׃".',
    hint: 'הפסוק מתחלק באלוקים. שים לב לטיפחא במילה הראשונה ולטיפחא שבחצי השני.',
    trueDivisions: [
      { gap: 0, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 2, level: 0, taamName: 'אֶתְנַחְתָּא', rank: 'קיסר' },
      { gap: 4, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'bereshit-1-2',
    sefer: 'Bereshit',
    seferHe: 'בראשית',
    perek: 1,
    perekHe: 'א',
    pasuk: 2,
    pasukHe: 'ב',
    difficulty: 'מתקדם',
    text: 'וְהָאָ֗רֶץ הָיְתָ֥ה תֹ֙הוּ֙ וָבֹ֔הוּ וְחֹ֖שֶׁךְ עַל־פְּנֵ֣י תְה֑וֹם וְר֣וּחַ אֱלֹהִ֔ים מְרַחֶ֖פֶת עַל־פְּנֵ֥י הַמָּֽיִם׃',
    translation: 'Now the earth was unformed and void, and darkness was upon the face of the deep...',
    explanation: 'פסוק מורכב ומרתק עם זקף קטון (וָבֹ֔הוּ), רביע (וְהָאָ֗רֶץ), פשטא (תֹ֙הוּ֙), טיפחא (וְחֹ֖שֶׁךְ), אתנחתא (תְה֑וֹם), זקף שני (אֱלֹהִ֔ים), טיפחא שנייה (מְרַחֶ֖פֶת) וסילוק.',
    hint: 'שים לב לזקפים בשני חצאי הפסוק וחלוקות המשנה שלפניהם.',
    trueDivisions: [
      { gap: 0, level: 2, taamName: 'רְבִיעַ', rank: 'משנה' },
      { gap: 2, level: 2, taamName: 'פַּשְׁטָא', rank: 'משנה' },
      { gap: 3, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 4, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 6, level: 0, taamName: 'אֶתְנַחְתָּא', rank: 'קיסר' },
      { gap: 8, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 9, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'bereshit-1-4',
    sefer: 'Bereshit',
    seferHe: 'בראשית',
    perek: 1,
    perekHe: 'א',
    pasuk: 4,
    pasukHe: 'ד',
    difficulty: 'בינוני',
    text: 'וַיַּ֧רְא אֱלֹהִ֛ים אֶת־הָא֖וֹר כִּי־ט֑וֹב וַיַּבְדֵּ֣ל אֱלֹהִ֔ים בֵּ֥ין הָא֖וֹר וּבֵ֥ין הַחֹֽשֶׁךְ׃',
    translation: 'And God saw the light, that it was good; and God divided the light from the darkness.',
    explanation: 'אתנחתא ב"כִּי־ט֑וֹב". לפניה טיפחא ב"אֶת־הָא֖וֹר", ותביר ב"אֱלֹהִ֛ים" עם דרגא ב"וַיַּ֧רְא". בחצי השני זקף ב"אֱלֹהִ֔ים" וטיפחא ב"הָא֖וֹר".',
    hint: 'זהה את האתנחתא, ולאחר מכן את הטיפחא והתביר שמקדימים אותה.',
    trueDivisions: [
      { gap: 1, level: 1, taamName: 'תְּבִיר', rank: 'מלך' },
      { gap: 2, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 3, level: 0, taamName: 'אֶתְנַחְתָּא', rank: 'קיסר' },
      { gap: 5, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 7, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'bereshit-1-5',
    sefer: 'Bereshit',
    seferHe: 'בראשית',
    perek: 1,
    perekHe: 'א',
    pasuk: 5,
    pasukHe: 'ה',
    difficulty: 'בינוני',
    text: 'וַיִּקְרָ֨א אֱלֹהִ֤ים ׀ לָאוֹר֙ י֔וֹם וְלַחֹ֖שֶׁךְ קָ֣רָא לָ֑יְלָה וַֽיְהִי־עֶ֥רֶב וַֽיְהִי־בֹ֖קֶר י֥וֹם אֶחָֽד׃',
    translation: 'And God called the light Day, and the darkness He called Night. And there was evening and there was morning, one day.',
    explanation: 'אתנחתא במילה "לָ֑יְלָה". לפניה זקף ב"י֔וֹם" וטיפחא ב"וְלַחֹ֖שֶׁךְ". בחצי השני טיפחא ב"וַֽיְהִי־בֹ֖קֶר" וסילוק ב"אֶחָֽד׃". שים לב למונח לגרמיה ב"אֱלֹהִ֤ים ׀" ופשטא ב"לָאוֹר֙".',
    hint: 'מצא את האתנחתא המבדילה בין קריאת השמות לבריאת היום הראשון, וסמן את הזקף והטיפחאות.',
    trueDivisions: [
      { gap: 3, level: 2, taamName: 'פַּשְׁטָא', rank: 'משנה' },
      { gap: 4, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 5, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 7, level: 0, taamName: 'אֶתְנַחְתָּא', rank: 'קיסר' },
      { gap: 9, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'devarim-6-4',
    sefer: 'Devarim',
    seferHe: 'דברים',
    perek: 6,
    perekHe: 'ו',
    pasuk: 4,
    pasukHe: 'ד',
    difficulty: 'קל',
    text: 'שְׁמַ֖ע יִשְׂרָאֵ֑ל יְהוָ֥ה אֱלֹהֵ֖ינוּ יְהוָ֥ה אֶחָֽד׃',
    translation: 'Hear, O Israel: the LORD our God, the LORD is one.',
    explanation: 'פסוק שמע ישראל: אתנחתא ב"יִשְׂרָאֵ֑ל" עם טיפחא מקדימה ב"שְׁמַ֖ע". בחצי השני טיפחא ב"אֱלֹהֵ֖ינוּ" וסילוק ב"אֶחָֽד׃".',
    hint: 'חצי ראשון: "שמע ישראל". חצי שני: "ה\' אלוהינו ה\' אחד".',
    trueDivisions: [
      { gap: 0, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 1, level: 0, taamName: 'אֶתְנַחְתָּא', rank: 'קיסר' },
      { gap: 3, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'devarim-6-5',
    sefer: 'Devarim',
    seferHe: 'דברים',
    perek: 6,
    perekHe: 'ו',
    pasuk: 5,
    pasukHe: 'ה',
    difficulty: 'בינוני',
    text: 'וְאָ֣הַבְתָּ֔ אֵ֖ת יְהוָ֣ה אֱלֹהֶ֑יךָ בְּכָל־לְבָבְךָ֥ וּבְכָל־נַפְשְׁךָ֖ וּבְכָל־מְאֹדֶֽךָ׃',
    translation: 'And thou shalt love the LORD thy God with all thy heart, and with all thy soul, and with all thy might.',
    explanation: 'אתנחתא ב"אֱלֹהֶ֑יךָ". לפניה זקף ב"וְאָ֣הַבְתָּ֔" וטיפחא ב"אֵ֖ת". בחצי השני טיפחא ב"וּבְכָל־נַפְשְׁךָ֖" וסילוק ב"וּבְכָל־מְאֹדֶֽךָ׃".',
    hint: 'הפסוק נחלק בציווי האהבה (עד "אלוהיך") ובשלושת חלקי ההתמסרות (לבבך, נפשך, מאדך).',
    trueDivisions: [
      { gap: 0, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 1, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 3, level: 0, taamName: 'אֶתְנַחְתָּא', rank: 'קיסר' },
      { gap: 5, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'bamidbar-6-24',
    sefer: 'Bamidbar',
    seferHe: 'במדבר',
    perek: 6,
    perekHe: 'ו',
    pasuk: 24,
    pasukHe: 'כד',
    difficulty: 'קל',
    text: 'יְבָרֶכְךָ֥ יְהוָ֖ה וְיִשְׁמְרֶֽךָ׃',
    translation: 'The LORD bless thee, and keep thee.',
    explanation: 'דוגמה קלאסית וחשובה לפסוק קצרצר ללא אתנחתא כלל! הפסוק אינו מתחלק לשני חצאים (אין קיסר אתנחתא), אלא מכיל מלך אחד בלבד בטיפחא ("יְהוָ֖ה") המוביל ישירות לסילוק ("וְיִשְׁמְרֶֽךָ׃").',
    hint: 'שים לב: בפסוק זה אין אתנחתא! סמן רק את הטיפחא לפני הסילוק.',
    trueDivisions: [
      { gap: 1, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'bamidbar-6-25',
    sefer: 'Bamidbar',
    seferHe: 'במדבר',
    perek: 6,
    perekHe: 'ו',
    pasuk: 25,
    pasukHe: 'כה',
    difficulty: 'קל',
    text: 'יָאֵ֨ר יְהוָ֧ה ׀ פָּנָ֛יו אֵלֶ֖יךָ וִירֻחֻנֶּֽךָּ׃',
    translation: 'The LORD make His face to shine upon thee, and be gracious unto thee.',
    explanation: 'פסוק ללא אתנחתא: "פָּנָ֛יו" בתביר (מלך), "אֵלֶ֖יךָ" בטיפחא (מלך) וסילוק ב"וִירֻחֻנֶּֽךָּ׃". לפני התביר יש מונח לגרמיה ("יְהוָ֧ה ׀").',
    hint: 'גם כאן אין אתנחתא, אך יש שרשרת מלכים: תביר וטיפחא.',
    trueDivisions: [
      { gap: 3, level: 1, taamName: 'תְּבִיר', rank: 'מלך' },
      { gap: 4, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'bamidbar-6-26',
    sefer: 'Bamidbar',
    seferHe: 'במדבר',
    perek: 6,
    perekHe: 'ו',
    pasuk: 26,
    pasukHe: 'כו',
    difficulty: 'קל',
    text: 'יִשָּׂ֨א יְהוָ֥ה ׀ פָּנָ֛יו אֵלֶ֖יךָ וְיָשֵׂ֥ם לְךָ֖ שָׁלֽוֹם׃',
    translation: 'The LORD lift up His countenance upon thee, and give thee peace.',
    explanation: 'הפסוק השלישי בברכת כהנים: תביר ב"פָּנָ֛יו", טיפחא שנייה ב"לְךָ֖" וסילוק ב"שָׁלֽוֹם׃".',
    hint: 'זהה את חלוקת התביר והטיפחא המכוונות לסיום ברכת השלום.',
    trueDivisions: [
      { gap: 3, level: 1, taamName: 'תְּבִיר', rank: 'מלך' },
      { gap: 4, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 6, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'shemot-20-2',
    sefer: 'Shemot',
    seferHe: 'שמות',
    perek: 20,
    perekHe: 'כ',
    pasuk: 2,
    pasukHe: 'ב',
    difficulty: 'בינוני',
    text: 'אָֽנֹכִ֖י יְהוָ֣ה אֱלֹהֶ֑יךָ אֲשֶׁ֧ר הוֹצֵאתִ֛יךָ מֵאֶ֥רֶץ מִצְרַ֖יִם מִבֵּ֥ית עֲבָדִֽים׃',
    translation: 'I am the LORD thy God, who brought thee out of the land of Egypt, out of the house of bondage.',
    explanation: 'הדיבר הראשון מעשרת הדיברות: אתנחתא ב"אֱלֹהֶ֑יךָ" מחלקת בין הצהרת האדונות לבין יציאת מצרים. בחצי הראשון טיפחא ב"אָֽנֹכִ֖י". בחצי השני תביר ב"הוֹצֵאתִ֛יךָ", טיפחא ב"מִצְרַ֖יִם" וסילוק ב"עֲבָדִֽים׃".',
    hint: 'חלק בין הכרת ה\' ("אנכי ה\' אלהיך") לבין תיאור פדות מצרים.',
    trueDivisions: [
      { gap: 0, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 2, level: 0, taamName: 'אֶתְנַחְתָּא', rank: 'קיסר' },
      { gap: 4, level: 1, taamName: 'תְּבִיר', rank: 'מלך' },
      { gap: 6, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'vayikra-19-18',
    sefer: 'Vayikra',
    seferHe: 'ויקרא',
    perek: 19,
    perekHe: 'יט',
    pasuk: 18,
    pasukHe: 'יח',
    difficulty: 'בינוני',
    text: 'לֹֽא־תִקֹּ֤ם וְלֹֽא־תִטֹּר֙ אֶת־בְּנֵ֣י עַמֶּ֔ךָ וְאָֽהַבְתָּ֥ לְרֵעֲךָ֖ כָּמ֑וֹךָ אֲנִ֖י יְהוָֽה׃',
    translation: 'Thou shalt not take vengeance, nor bear any grudge... but thou shalt love thy neighbour as thyself: I am the LORD.',
    explanation: 'פסוק מופתי של כלל גדול בתורה: אתנחתא במילה "כָּמ֑וֹךָ"! בחצי הראשון זקף ב"עַמֶּ֔ךָ" וטיפחא ב"לְרֵעֲךָ֖". בחצי השני טיפחא ב"אֲנִ֖י" וסילוק ב"יְהוָֽה׃".',
    hint: 'האתנחתא נמצאת ב"כמוך", והחצי האחרון מסיים בחותם "אני ה\'".',
    trueDivisions: [
      { gap: 1, level: 2, taamName: 'פַּשְׁטָא', rank: 'משנה' },
      { gap: 3, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 5, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 6, level: 0, taamName: 'אֶתְנַחְתָּא', rank: 'קיסר' },
      { gap: 7, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'bereshit-12-1',
    sefer: 'Bereshit',
    seferHe: 'בראשית',
    perek: 12,
    perekHe: 'יב',
    pasuk: 1,
    pasukHe: 'א',
    difficulty: 'מתקדם',
    text: 'וַיֹּ֤אמֶר יְהוָה֙ אֶל־אַבְרָ֔ם לֶךְ־לְךָ֛ מֵאַרְצְךָ֥ וּמִמּֽוֹלַדְתְּךָ֖ וּמִבֵּ֣ית אָבִ֑יךָ אֶל־הָאָ֖רֶץ אֲשֶׁ֥ר אַרְאֶֽךָּ׃',
    translation: 'Now the LORD said unto Abram: Get thee out of thy country, and from thy kindred...',
    explanation: 'אתנחתא ב"אָבִ֑יךָ". לפניה זקף ב"אַבְרָ֔ם", תביר ב"לֶךְ־לְךָ֛", טיפחא ב"וּמִמּֽוֹלַדְתְּךָ֖". בחצי השני טיפחא ב"אֶל־הָאָ֖רֶץ".',
    hint: 'שים לב לשרשרת המפסיקים: זקף, תביר, טיפחא עד האתנחתא.',
    trueDivisions: [
      { gap: 1, level: 2, taamName: 'פַּשְׁטָא', rank: 'משנה' },
      { gap: 2, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 3, level: 1, taamName: 'תְּבִיר', rank: 'מלך' },
      { gap: 5, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 7, level: 0, taamName: 'אֶתְנַחְתָּא', rank: 'קיסר' },
      { gap: 8, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'bereshit-22-1',
    sefer: 'Bereshit',
    seferHe: 'בראשית',
    perek: 22,
    perekHe: 'כב',
    pasuk: 1,
    pasukHe: 'א',
    difficulty: 'בינוני',
    text: 'וַיְהִ֗י אַחַר֙ הַדְּבָרִ֣ים הָאֵ֔לֶּה וְהָ֣אֱלֹהִ֔ים נִסָּ֖ה אֶת־אַבְרָהָ֑ם וַיֹּ֣אמֶר אֵלָ֔יו אַבְרָהָ֖ם וַיֹּ֥אמֶר הִנֵּֽנִי׃',
    translation: 'And it came to pass after these things, that God did prove Abraham...',
    explanation: 'פתיחת עקידת יצחק: אתנחתא ב"אֶת־אַבְרָהָ֑ם". בחצי הראשון שני זקפים: "הָאֵ֔לֶּה" ו"וְהָ֣אֱלֹהִ֔ים", וטיפחא ב"נִסָּ֖ה". בחצי השני זקף ב"אֵלָ֔יו", טיפחא ב"אַבְרָהָ֖ם" וסילוק ב"הִנֵּֽנִי׃".',
    hint: 'זהה את האתנחתא המחלקת בין הצגת הניסיון לבין קריאת ה\' ומענה אברהם.',
    trueDivisions: [
      { gap: 0, level: 2, taamName: 'רְבִיעַ', rank: 'משנה' },
      { gap: 1, level: 2, taamName: 'פַּשְׁטָא', rank: 'משנה' },
      { gap: 3, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 4, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 5, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 6, level: 0, taamName: 'אֶתְנַחְתָּא', rank: 'קיסר' },
      { gap: 8, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 9, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'yeshayahu-6-3',
    sefer: 'Yeshayahu',
    seferHe: 'ישעיהו',
    perek: 6,
    perekHe: 'ו',
    pasuk: 3,
    pasukHe: 'ג',
    difficulty: 'מתקדם',
    text: 'וְקָרָ֨א זֶ֤ה אֶל־זֶה֙ וְאָמַ֔ר קָד֧וֹשׁ ׀ קָד֛וֹשׁ קָד֖וֹשׁ יְהוָ֣ה צְבָא֑וֹת מְלֹ֥א כָל־הָאָ֖רֶץ כְּבוֹדֽוֹ׃',
    translation: 'And one called unto another, and said: Holy, holy, holy, is the LORD of hosts; the whole earth is full of His glory.',
    explanation: 'פסוק הקדושה: אתנחתא ב"צְבָא֑וֹת". לפניה זקף ב"וְאָמַ֔ר", תביר ב"קָד֛וֹשׁ" וטיפחא ב"קָד֖וֹשׁ". בחצי השני טיפחא ב"כָל־הָאָ֖רֶץ" וסילוק ב"כְּבוֹדֽוֹ׃".',
    hint: 'שים לב לחלוקה בין קריאת המלאכים בשמים ("קדוש... ה\' צבאות") לבין כבודו בארץ.',
    trueDivisions: [
      { gap: 2, level: 2, taamName: 'פַּשְׁטָא', rank: 'משנה' },
      { gap: 3, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 6, level: 1, taamName: 'תְּבִיר', rank: 'מלך' },
      { gap: 7, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 9, level: 0, taamName: 'אֶתְנַחְתָּא', rank: 'קיסר' },
      { gap: 11, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'bereshit-1-26',
    sefer: 'Bereshit',
    seferHe: 'בראשית',
    perek: 1,
    perekHe: 'א',
    pasuk: 26,
    pasukHe: 'כו',
    difficulty: 'למדנים',
    text: 'וַיֹּ֣אמֶר אֱלֹהִ֔ים נַֽעֲשֶׂ֥ה אָדָ֛ם בְּצַלְמֵ֖נוּ כִּדְמוּתֵ֑נוּ וְיִרְדּוּ֩ בִדְגַ֨ת הַיָּ֜ם וּבְע֣וֹף הַשָּׁמַ֗יִם וּבַבְּהֵמָה֙ וּבְכָל־הָאָ֔רֶץ וּבְכָל־הָרֶ֖מֶשׂ הָֽרֹמֵ֥שׂ עַל־הָאָֽרֶץ׃',
    translation: 'And God said: Let us make man in our image, after our likeness...',
    explanation: 'פסוק מרובה מילים ואינטנסיבי: אתנחתא ב"כִּדְמוּתֵ֑נוּ". בחצי הראשון זקף ב"אֱלֹהִ֔ים", תביר ב"אָדָ֛ם" וטיפחא ב"בְּצַלְמֵ֖נוּ". בחצי השני סגולתא ב"הַיָּ֜ם", רביע ב"הַשָּׁמַ֗יִם", זקף ב"הָאָ֔רֶץ", טיפחא ב"הָרֶ֖מֶשׂ" וסילוק ב"הָאָֽרֶץ׃".',
    hint: 'האתנחתא מחלקת בין כוונת הבריאה ("בדמותנו") לבין השלטת האדם בעולם.',
    trueDivisions: [
      { gap: 1, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 3, level: 1, taamName: 'תְּבִיר', rank: 'מלך' },
      { gap: 4, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 5, level: 0, taamName: 'אֶתְנַחְתָּא', rank: 'קיסר' },
      { gap: 8, level: 3, taamName: 'גֵּרֵשׁ', rank: 'שליש' },
      { gap: 10, level: 2, taamName: 'רְבִיעַ', rank: 'משנה' },
      { gap: 11, level: 2, taamName: 'פַּשְׁטָא', rank: 'משנה' },
      { gap: 12, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 13, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'devarim-10-12',
    sefer: 'Devarim',
    seferHe: 'דברים',
    perek: 10,
    perekHe: 'י',
    pasuk: 12,
    pasukHe: 'יב',
    difficulty: 'למדנים',
    text: 'וְעַתָּה֙ יִשְׂרָאֵ֔ל מָ֚ה יְהוָ֣ה אֱלֹהֶ֔יךָ שֹׁאֵ֖ל מֵעִמָּ֑ךְ כִּ֣י אִם־לְיִרְאָ֞ה אֶת־יְהוָ֣ה אֱלֹהֶ֗יךָ לָלֶ֤כֶת בְּכָל־דְּרָכָיו֙ וּלְאַהֲבָ֣ה אֹת֔וֹ וְלַֽעֲבֹד֙ אֶת־יְהוָ֣ה אֱלֹהֶ֔יךָ בְּכָל־לְבָבְךָ֖ וּבְכָל־נַפְשֶֽׁךָ׃',
    translation: 'And now, Israel, what doth the LORD thy God require of thee, but to fear the LORD thy God...',
    explanation: 'פסוק ארוך ומורכב במיוחד: אתנחתא ב"מֵעִמָּ֑ךְ" שמסיימת את שאלת הפתיחה. בחצי השני סגולתא ב"אִם־לְיִרְאָ֞ה", רביע ב"אֱלֹהֶ֗יךָ", זקף ב"אֹת֔וֹ", זקף נוסף ב"אֱלֹהֶ֔יךָ", טיפחא ב"בְּכָל־לְבָבְךָ֖" וסילוק ב"נַפְשֶֽׁךָ׃".',
    hint: 'חלק בין שאלת משה ("מה ה\' שואל מעמך") לבין פירוט התביעה האמונית.',
    trueDivisions: [
      { gap: 0, level: 2, taamName: 'פַּשְׁטָא', rank: 'משנה' },
      { gap: 1, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 2, level: 2, taamName: 'יְתִיב', rank: 'משנה' },
      { gap: 4, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 5, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 6, level: 0, taamName: 'אֶתְנַחְתָּא', rank: 'קיסר' },
      { gap: 8, level: 3, taamName: 'גֵּרְשַׁיִם', rank: 'שליש' },
      { gap: 10, level: 2, taamName: 'רְבִיעַ', rank: 'משנה' },
      { gap: 12, level: 2, taamName: 'פַּשְׁטָא', rank: 'משנה' },
      { gap: 14, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 15, level: 2, taamName: 'פַּשְׁטָא', rank: 'משנה' },
      { gap: 17, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 18, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  },
  {
    id: 'shemot-14-13',
    sefer: 'Shemot',
    seferHe: 'שמות',
    perek: 14,
    perekHe: 'יד',
    pasuk: 13,
    pasukHe: 'יג',
    difficulty: 'למדנים',
    text: 'וַיֹּ֨אמֶר מֹשֶׁ֣ה אֶל־הָעָם֮ אַל־תִּירָאוּ֒ הִתְיַצְּב֗וּ וּרְאוּ֙ אֶת־יְשׁוּעַ֣ת יְהוָ֔ה אֲשֶׁר־יַעֲשֶׂ֥ה לָכֶ֖ם הַיּ֑וֹם כִּ֠י אֲשֶׁ֨ר רְאִיתֶ֤ם אֶת־מִצְרַ֙יִם֙ הַיּ֔וֹם לֹ֥א תֹסִ֛יפוּ לִרְאֹתָ֥ם ע֖וֹד עַד־עוֹלָֽם׃',
    translation: 'And Moses said unto the people: Fear ye not, stand still, and see the salvation of the LORD...',
    explanation: 'קריעת ים סוף: אתנחתא ב"הַיּ֑וֹם". בחצי הראשון זרקא וסגול (אל־העם / תיראו), רביע (התייצבו), זקף (ה\') וטיפחא (לכם). בחצי השני זקף (היום), תביר (תוסיפו), טיפחא (עוד) וסילוק (עולם).',
    hint: 'האתנחתא מחלקת בין הבטחת הישועה לבין ביטול פחד מצרים לעולמים.',
    trueDivisions: [
      { gap: 2, level: 2, taamName: 'זַרְקָא', rank: 'משנה' },
      { gap: 3, level: 1, taamName: 'סֶגּוֹלְתָּא', rank: 'מלך' },
      { gap: 4, level: 2, taamName: 'רְבִיעַ', rank: 'משנה' },
      { gap: 5, level: 2, taamName: 'פַּשְׁטָא', rank: 'משנה' },
      { gap: 7, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 9, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
      { gap: 10, level: 0, taamName: 'אֶתְנַחְתָּא', rank: 'קיסר' },
      { gap: 11, level: 3, taamName: 'תְּלִישָׁא גְדוֹלָה', rank: 'שליש' },
      { gap: 14, level: 2, taamName: 'פַּשְׁטָא', rank: 'משנה' },
      { gap: 15, level: 1, taamName: 'זָקֵף קָטָן', rank: 'מלך' },
      { gap: 17, level: 1, taamName: 'תְּבִיר', rank: 'מלך' },
      { gap: 19, level: 1, taamName: 'טִפְחָא', rank: 'מלך' },
    ]
  }
];

// עזרה לשליפת פסוק לפי מזהה או ספר/פרק/פסוק
function findVerse(sefer, perek, pasuk) {
  return VERSES_DATABASE.find(v => 
    v.sefer.toLowerCase() === sefer.toLowerCase() && 
    Number(v.perek) === Number(perek) && 
    Number(v.pasuk) === Number(pasuk)
  ) || VERSES_DATABASE[0];
}


// ====================
// File: src/data/etnachtaVersesData.js
// ====================
// מאגר מקיף של 75 פסוקים מכל חלקי התנ"ך לאימון במציאת החציה הראשית (האתנחתא)
// מנוקד בדייקנות עם ניקוד מלא, מופרד לטקסט ללא טעמים לעומת טקסט מוטעם מלא, אינדקס חציה והסבר תחבירי

const ETNACHTA_VERSES = [
  {
    id: 'bereshit-1-1',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 1,
    perekHe: 'א',
    pasuk: 1,
    pasukHe: 'א',
    category: 'תורה',
    difficulty: 'קל',
    text: 'בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם וְאֵ֥ת הָאָֽרֶץ׃',
    textClean: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ׃',
    wordsWithTeamim: ['בְּרֵאשִׁ֖ית', 'בָּרָ֣א', 'אֱלֹהִ֑ים', 'אֵ֥ת', 'הַשָּׁמַ֖יִם', 'וְאֵ֥ת', 'הָאָֽרֶץ׃'],
    cleanWords: ['בְּרֵאשִׁית', 'בָּרָא', 'אֱלֹהִים', 'אֵת', 'הַשָּׁמַיִם', 'וְאֵת', 'הָאָרֶץ׃'],
    etnachtaIndex: 2,
    etnachtaWord: 'אֱלֹהִים',
    explanation: 'החצי הראשון מציג את פעולת הבריאה הראשונית ("בראשית ברא אלהים"), והחצי השני מפרט את שני מושאי הבריאה הכלליים: "את השמים ואת הארץ".'
  },
  {
    id: 'bereshit-1-2',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 1,
    perekHe: 'א',
    pasuk: 2,
    pasukHe: 'ב',
    category: 'תורה',
    difficulty: 'מתקדם',
    text: 'וְהָאָ֗רֶץ הָיְתָ֥ה תֹ֙הוּ֙ וָבֹ֔הוּ וְחֹ֖שֶׁךְ עַל־פְּנֵ֣י תְה֑וֹם וְר֣וּחַ אֱלֹהִ֔ים מְרַחֶ֖פֶת עַל־פְּנֵ֥י הַמָּֽיִם׃',
    textClean: 'וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם׃',
    wordsWithTeamim: ['וְהָאָ֗רֶץ', 'הָיְתָ֥ה', 'תֹ֙הוּ֙', 'וָבֹ֔הוּ', 'וְחֹ֖שֶׁךְ', 'עַל־פְּנֵ֣י', 'תְה֑וֹם', 'וְר֣וּחַ', 'אֱלֹהִ֔ים', 'מְרַחֶ֖פֶת', 'עַל־פְּנֵ֥י', 'הַמָּֽיִם׃'],
    cleanWords: ['וְהָאָרֶץ', 'הָיְתָה', 'תֹהוּ', 'וָבֹהוּ', 'וְחֹשֶׁךְ', 'עַל־פְּנֵי', 'תְהוֹם', 'וְרוּחַ', 'אֱלֹהִים', 'מְרַחֶפֶת', 'עַל־פְּנֵי', 'הַמָּיִם׃'],
    etnachtaIndex: 6,
    etnachtaWord: 'תְהוֹם',
    explanation: 'החצי הראשון מתאר את מצב העולם הדומם ("תהו ובהו וחשך על פני תהום"), והחצי השני מציג את תנועת רוח אלוהים המרחפת מעל המים.'
  },
  {
    id: 'bereshit-1-3',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 1,
    perekHe: 'א',
    pasuk: 3,
    pasukHe: 'ג',
    category: 'תורה',
    difficulty: 'קל',
    text: 'וַיֹּ֥אמֶר אֱלֹהִ֖ים יְהִ֣י א֑וֹר וַֽיְהִי־אֽוֹר׃',
    textClean: 'וַיֹּאמֶר אֱלֹהִים יְהִי אוֹר וַיְהִי־אוֹר׃',
    wordsWithTeamim: ['וַיֹּ֥אמֶר', 'אֱלֹהִ֖ים', 'יְהִ֣י', 'א֑וֹר', 'וַֽיְהִי־אֽוֹר׃'],
    cleanWords: ['וַיֹּאמֶר', 'אֱלֹהִים', 'יְהִי', 'אוֹר', 'וַיְהִי־אוֹר׃'],
    etnachtaIndex: 3,
    etnachtaWord: 'אוֹר',
    explanation: 'החצי הראשון כולל את אמירת הציווי האלוהי ("ויאמר אלהים יהי אור"), והחצי השני חותם בהתגשמות המיידית של המאמר: "ויהי אור".'
  },
  {
    id: 'bereshit-1-4',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 1,
    perekHe: 'א',
    pasuk: 4,
    pasukHe: 'ד',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'וַיַּ֧רְא אֱלֹהִ֛ים אֶת־הָא֖וֹר כִּי־ט֑וֹב וַיַּבְדֵּ֣ל אֱלֹהִ֔ים בֵּ֥ין הָא֖וֹר וּבֵ֥ין הַחֹֽשֶׁךְ׃',
    textClean: 'וַיַּרְא אֱלֹהִים אֶת־הָאוֹר כִּי־טוֹב וַיַּבְדֵּל אֱלֹהִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ׃',
    wordsWithTeamim: ['וַיַּ֧רְא', 'אֱלֹהִ֛ים', 'אֶת־הָא֖וֹר', 'כִּי־ט֑וֹב', 'וַיַּבְדֵּ֣ל', 'אֱלֹהִ֔ים', 'בֵּ֥ין', 'הָא֖וֹר', 'וּבֵ֥ין', 'הַחֹֽשֶׁךְ׃'],
    cleanWords: ['וַיַּרְא', 'אֱלֹהִים', 'אֶת־הָאוֹר', 'כִּי־טוֹב', 'וַיַּבְדֵּל', 'אֱלֹהִים', 'בֵּין', 'הָאוֹר', 'וּבֵין', 'הַחֹשֶׁךְ׃'],
    etnachtaIndex: 3,
    etnachtaWord: 'כִּי־טוֹב',
    explanation: 'החצי הראשון מציג את ראיית האור והערכתו ("וירא אלהים... כי טוב"), והחצי השני מציג את פעולת ההבדלה בין האור לחושך.'
  },
  {
    id: 'bereshit-1-5',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 1,
    perekHe: 'א',
    pasuk: 5,
    pasukHe: 'ה',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'וַיִּקְרָ֨א אֱלֹהִ֤ים ׀ לָאוֹר֙ י֔וֹם וְלַחֹ֖שֶׁךְ קָ֣רָא לָ֑יְלָה וַֽיְהִי־עֶ֥רֶב וַֽיְהִי־בֹ֖קֶר י֥וֹם אֶחָֽד׃',
    textClean: 'וַיִּקְרָא אֱלֹהִים לָאוֹר יוֹם וְלַחֹשֶׁךְ קָרָא לָיְלָה וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד׃',
    wordsWithTeamim: ['וַיִּקְרָ֨א', 'אֱלֹהִ֤ים', '׀', 'לָאוֹר֙', 'י֔וֹם', 'וְלַחֹ֖שֶׁךְ', 'קָ֣רָא', 'לָ֑יְלָה', 'וַֽיְהִי־עֶ֥רֶב', 'וַֽיְהִי־בֹ֖קֶר', 'י֥וֹם', 'אֶחָֽד׃'],
    cleanWords: ['וַיִּקְרָא', 'אֱלֹהִים', 'לָאוֹר', 'יוֹם', 'וְלַחֹשֶׁךְ', 'קָרָא', 'לָיְלָה', 'וַיְהִי־עֶרֶב', 'וַיְהִי־בֹקֶר', 'יוֹם', 'אֶחָד׃'],
    etnachtaIndex: 7,
    etnachtaWord: 'וַיְהִי־עֶרֶב',
    explanation: 'החצי הראשון מוקדש למתן השמות לאור ולחושך ("לילה"), והחצי השני חותם את היממה כולה: "ויהי ערב ויהי בקר יום אחד".'
  },
  {
    id: 'bereshit-1-26',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 1,
    perekHe: 'א',
    pasuk: 26,
    pasukHe: 'כו',
    category: 'תורה',
    difficulty: 'מתקדם',
    text: 'וַיֹּ֣אמֶר אֱלֹהִ֔ים נַֽעֲשֶׂ֥ה אָדָ֛ם בְּצַלְמֵ֖נוּ כִּדְמוּתֵ֑נוּ וְיִרְדּוּ֩ בִדְגַ֨ת הַיָּ֜ם וּבְע֣וֹף הַשָּׁמַ֗יִם וּבַבְּהֵמָה֙ וּבְכָל־הָאָ֔רֶץ וּבְכָל־הָרֶ֖מֶשׂ הָֽרֹמֵ֥שׂ עַל־הָאָֽרֶץ׃',
    textClean: 'וַיֹּאמֶר אֱלֹהִים נַעֲשֶׂה אָדָם בְּצַלְמֵנוּ כִּדְמוּתֵנוּ וְיִרְדּוּ בִדְגַת הַיָּם וּבְעוֹף הַשָּׁמַיִם וּבַבְּהֵמָה וּבְכָל־הָאָרֶץ וּבְכָל־הָרֶמֶשׂ הָרֹמֵשׂ עַל־הָאָרֶץ׃',
    wordsWithTeamim: ['וַיֹּ֣אמֶר', 'אֱלֹהִ֔ים', 'נַֽעֲשֶׂ֥ה', 'אָדָ֛ם', 'בְּצַלְמֵ֖נוּ', 'כִּדְמוּתֵ֑נוּ', 'וְיִרְדּוּ֩', 'בִדְגַ֨ת', 'הַיָּ֜ם', 'וּבְע֣וֹף', 'הַשָּׁמַ֗יִם', 'וּבַבְּהֵמָה֙', 'וּבְכָל־הָאָ֔רֶץ', 'וּבְכָל־הָרֶ֖מֶשׂ', 'הָֽרֹמֵ֥שׂ', 'עַל־הָאָֽרֶץ׃'],
    cleanWords: ['וַיֹּאמֶר', 'אֱלֹהִים', 'נַעֲשֶׂה', 'אָדָם', 'בְּצַלְמֵנוּ', 'כִּדְמוּתֵנוּ', 'וְיִרְדּוּ', 'בִדְגַת', 'הַיָּם', 'וּבְעוֹף', 'הַשָּׁמַיִם', 'וּבַבְּהֵמָה', 'וּבְכָל־הָאָרֶץ', 'וּבְכָל־הָרֶמֶשׂ', 'הָרֹמֵשׂ', 'עַל־הָאָרֶץ׃'],
    etnachtaIndex: 5,
    etnachtaWord: 'כִּדְמוּתֵנוּ',
    explanation: 'החצי הראשון מציג את החלטת הבריאה ומהות האדם ("בצלמנו כדמותנו"), והחצי השני מפרט את ייעודו לשלוט בברואים בכל רחבי הארץ.'
  },
  {
    id: 'bereshit-1-27',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 1,
    perekHe: 'א',
    pasuk: 27,
    pasukHe: 'כז',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'וַיִּבְרָ֨א אֱלֹהִ֤ים ׀ אֶת־הָאָדָם֙ בְּצַלְמ֔וֹ בְּצֶ֥לֶם אֱלֹהִ֖ים בָּרָ֣א אֹת֑וֹ זָכָ֥ר וּנְקֵבָ֖ה בָּרָ֥א אֹתָֽם׃',
    textClean: 'וַיִּבְרָא אֱלֹהִים אֶת־הָאָדָם בְּצַלְמוֹ בְּצֶלֶם אֱלֹהִים בָּרָא אֹתוֹ זָכָר וּנְקֵבָה בָּרָא אֹתָם׃',
    wordsWithTeamim: ['וַיִּבְרָ֨א', 'אֱלֹהִ֤ים', '׀', 'אֶת־הָאָדָם֙', 'בְּצַלְמ֔וֹ', 'בְּצֶ֥לֶם', 'אֱלֹהִ֖ים', 'בָּרָ֣א', 'אֹת֑וֹ', 'זָכָ֥ר', 'וּנְקֵבָ֖ה', 'בָּרָ֥א', 'אֹתָֽם׃'],
    cleanWords: ['וַיִּבְרָא', 'אֱלֹהִים', 'אֶת־הָאָדָם', 'בְּצַלְמוֹ', 'בְּצֶלֶם', 'אֱלֹהִים', 'בָּרָא', 'אֹתוֹ', 'זָכָר', 'וּנְקֵבָה', 'בָּרָא', 'אֹתָם׃'],
    etnachtaIndex: 8,
    etnachtaWord: 'זָכָר',
    explanation: 'החצי הראשון מדגיש את בריאת האדם בצלם אלוהים ("ברא אתו"), והחצי השני מציג את השניות המינית של האנושות: "זכר ונקבה ברא אתם".'
  },
  {
    id: 'bereshit-2-1',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 2,
    perekHe: 'ב',
    pasuk: 1,
    pasukHe: 'א',
    category: 'תורה',
    difficulty: 'קל',
    text: 'וַיְכֻלּ֛וּ הַשָּׁמַ֥יִם וְהָאָ֖רֶץ וְכָל־צְבָאָֽם׃',
    textClean: 'וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ וְכָל־צְבָאָם׃',
    wordsWithTeamim: ['וַיְכֻלּ֛וּ', 'הַשָּׁמַ֥יִם', 'וְהָאָ֖רֶץ', 'וְכָל־צְבָאָֽם׃'],
    cleanWords: ['וַיְכֻלּוּ', 'הַשָּׁמַיִם', 'וְהָאָרֶץ', 'וְכָל־צְבָאָם׃'],
    etnachtaIndex: -1,
    etnachtaWord: '',
    explanation: 'פסוק קצרצר ללא אתנחתא! טיפחא על "וְהָאָ֖רֶץ" מובילה ישירות לסילוק.'
  },
  {
    id: 'bereshit-2-2',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 2,
    perekHe: 'ב',
    pasuk: 2,
    pasukHe: 'ב',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'וַיְכַ֤ל אֱלֹהִים֙ בַּיּ֣וֹם הַשְּׁבִיעִ֔י מְלַאכְתּ֖וֹ אֲשֶׁ֣ר עָשָׂ֑ה וַיִּשְׁבֹּת֙ בַּיּ֣וֹם הַשְּׁבִיעִ֔י מִכָּל־מְלַאכְתּ֖וֹ אֲשֶׁ֥ר עָשָֽׂה׃',
    textClean: 'וַיְכַל אֱלֹהִים בַּיּוֹם הַשְּׁבִיעִי מְלַאכְתּוֹ אֲשֶׁר עָשָׂה וַיִּשְׁבֹּת בַּיּוֹם הַשְּׁבִיעִי מִכָּל־מְלַאכְתּוֹ אֲשֶׁר עָשָׂה׃',
    wordsWithTeamim: ['וַיְכַ֤ל', 'אֱלֹהִים֙', 'בַּיּ֣וֹם', 'הַשְּׁבִיעִ֔י', 'מְלַאכְתּ֖וֹ', 'אֲשֶׁ֣ר', 'עָשָׂ֑ה', 'וַיִּשְׁבֹּת֙', 'בַּיּ֣וֹם', 'הַשְּׁבִיעִ֔י', 'מִכָּל־מְלַאכְתּ֖וֹ', 'אֲשֶׁ֥ר', 'עָשָֽׂה׃'],
    cleanWords: ['וַיְכַל', 'אֱלֹהִים', 'בַּיּוֹם', 'הַשְּׁבִיעִי', 'מְלַאכְתּוֹ', 'אֲשֶׁר', 'עָשָׂה', 'וַיִּשְׁבֹּת', 'בַּיּוֹם', 'הַשְּׁבִיעִי', 'מִכָּל־מְלַאכְתּוֹ', 'אֲשֶׁר', 'עָשָׂה׃'],
    etnachtaIndex: 6,
    etnachtaWord: 'עָשָׂה',
    explanation: 'החצי הראשון מציין את סיום המלאכה ביום השביעי, והחצי השני מציין את השביתה עצמה מכל מלאכה.'
  },
  {
    id: 'bereshit-2-3',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 2,
    perekHe: 'ב',
    pasuk: 3,
    pasukHe: 'ג',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'וַיְבָ֤רֶךְ אֱלֹהִים֙ אֶת־י֣וֹם הַשְּׁבִיעִ֔י וַיְקַדֵּ֖שׁ אֹת֑וֹ כִּ֣י ב֤וֹ שָׁבַת֙ מִכָּל־מְלַאכְתּ֔וֹ אֲשֶׁר־בָּרָ֥א אֱלֹהִ֖ים לַעֲשֽׂוֹת׃',
    textClean: 'וַיְבָרֶךְ אֱלֹהִים אֶת־יוֹם הַשְּׁבִיעִי וַיְקַדֵּשׁ אֹתוֹ כִּי בוֹ שָׁבַת מִכָּל־מְלַאכְתּוֹ אֲשֶׁר־בָּרָא אֱלֹהִים לַעֲשׂוֹת׃',
    wordsWithTeamim: ['וַיְבָ֤רֶךְ', 'אֱלֹהִים֙', 'אֶת־י֣וֹם', 'הַשְּׁבִיעִ֔י', 'וַיְקַדֵּ֖שׁ', 'אֹת֑וֹ', 'כִּ֣י', 'ב֤וֹ', 'שָׁבַת֙', 'מִכָּל־מְלַאכְתּ֔וֹ', 'אֲשֶׁר־בָּרָ֥א', 'אֱלֹהִ֖ים', 'לַעֲשֽׂוֹת׃'],
    cleanWords: ['וַיְבָרֶךְ', 'אֱלֹהִים', 'אֶת־יוֹם', 'הַשְּׁבִיעִי', 'וַיְקַדֵּשׁ', 'אֹתוֹ', 'כִּי', 'בוֹ', 'שָׁבַת', 'מִכָּל־מְלַאכְתּוֹ', 'אֲשֶׁר־בָּרָא', 'אֱלֹהִים', 'לַעֲשׂוֹת׃'],
    etnachtaIndex: 5,
    etnachtaWord: 'אֹתוֹ',
    explanation: 'החצי הראשון מציין את הברכה והקידוש של יום השבת ("ויקדש אתו"), והחצי השני מנמק: "כי בו שבת מכל מלאכתו...".'
  },
  {
    id: 'bereshit-2-7',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 2,
    perekHe: 'ב',
    pasuk: 7,
    pasukHe: 'ז',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'וַיִּיצֶר֩ יְהוָ֨ה אֱלֹהִ֜ים אֶת־הָאָדָ֗ם עָפָר֙ מִן־הָ֣אֲדָמָ֔ה וַיִּפַּ֥ח בְּאַפָּ֖יו נִשְׁמַ֣ת חַיִּ֑ים וַֽיְהִ֥י הָֽאָדָ֖ם לְנֶ֥פֶשׁ חַיָּֽה׃',
    textClean: 'וַיִּיצֶר יְהוָה אֱלֹהִים אֶת־הָאָדָם עָפָר מִן־הָאֲדָמָה וַיִּפַּח בְּאַפָּיו נִשְׁמַת חַיִּים וַיְהִי הָאָדָם לְנֶפֶשׁ חַיָּה׃',
    wordsWithTeamim: ['וַיִּיצֶר֩', 'יְהוָ֨ה', 'אֱלֹהִ֜ים', 'אֶת־הָאָדָ֗ם', 'עָפָר֙', 'מִן־הָ֣אֲדָמָ֔ה', 'וַיִּפַּ֥ח', 'בְּאַפָּ֖יו', 'נִשְׁמַ֣ת', 'חַיִּ֑ים', 'וַֽיְהִ֥י', 'הָֽאָדָ֖ם', 'לְנֶ֥פֶשׁ', 'חַיָּֽה׃'],
    cleanWords: ['וַיִּיצֶר', 'יְהוָה', 'אֱלֹהִים', 'אֶת־הָאָדָם', 'עָפָר', 'מִן־הָאֲדָמָה', 'וַיִּפַּח', 'בְּאַפָּיו', 'נִשְׁמַת', 'חַיִּים', 'וַיְהִי', 'הָאָדָם', 'לְנֶפֶשׁ', 'חַיָּה׃'],
    etnachtaIndex: 9,
    etnachtaWord: 'חַיִּים',
    explanation: 'החצי הראשון מציג את יצירת הגוף ונפיחת נשמת החיים, והחצי השני חותם בתוצאה: "ויהי האדם לנפש חיה".'
  },
  {
    id: 'bereshit-4-9',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 4,
    perekHe: 'ד',
    pasuk: 9,
    pasukHe: 'ט',
    category: 'תורה',
    difficulty: 'קל',
    text: 'וַיֹּ֤אמֶר יְהוָה֙ אֶל־קַ֔יִן אֵ֖י הֶ֣בֶל אָחִ֑יךָ וַיֹּ֙אמֶר֙ לֹ֣א יָדַ֔עְתִּי הֲשֹׁמֵ֥ר אָחִ֖י אָנֹֽכִי׃',
    textClean: 'וַיֹּאמֶר יְהוָה אֶל־קַיִן אֵי הֶבֶל אָחִיךָ וַיֹּאמֶר לֹא יָדַעְתִּי הֲשֹׁמֵר אָחִי אָנֹכִי׃',
    wordsWithTeamim: ['וַיֹּ֤אמֶר', 'יְהוָה֙', 'אֶל־קַ֔יִן', 'אֵ֖י', 'הֶ֣בֶל', 'אָחִ֑יךָ', 'וַיֹּ֙אמֶר֙', 'לֹ֣א', 'יָדַ֔עְתִּי', 'הֲשֹׁמֵ֥ר', 'אָחִ֖י', 'אָנֹֽכִי׃'],
    cleanWords: ['וַיֹּאמֶר', 'יְהוָה', 'אֶל־קַיִן', 'אֵי', 'הֶבֶל', 'אָחִיךָ', 'וַיֹּאמֶר', 'לֹא', 'יָדַעְתִּי', 'הֲשֹׁמֵר', 'אָחִי', 'אָנֹכִי׃'],
    etnachtaIndex: 5,
    etnachtaWord: 'אָחִיךָ',
    explanation: 'החצי הראשון הוא שאלת ה\' לקין ("אי הבל אחיך"), והחצי השני הוא תשובתו המתחמקת של קין: "לא ידעתי, השמר אחי אנכי".'
  },
  {
    id: 'bereshit-8-22',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 8,
    perekHe: 'ח',
    pasuk: 22,
    pasukHe: 'כב',
    category: 'תורה',
    difficulty: 'מתקדם',
    text: 'עֹ֗ד כָּל־יְמֵ֣י הָאָ֔רֶץ זֶ֧רַע וְקָצִ֛יר וְקֹ֥ר וָחֹ֛ם וְקַ֥יִץ וָחֹ֖רֶף וְי֥וֹם וָלַ֑יְלָה לֹ֥א יִשְׁבֹּֽתוּ׃',
    textClean: 'עֹד כָּל־יְמֵי הָאָרֶץ זֶרַע וְקָצִיר וְקֹר וָחֹם וְקַיִץ וָחֹרֶף וְיוֹם וָלַיְלָה לֹא יִשְׁבֹּתוּ׃',
    wordsWithTeamim: ['עֹ֗ד', 'כָּל־יְמֵ֣י', 'הָאָ֔רֶץ', 'זֶ֧רַע', 'וְקָצִ֛יר', 'וְקֹ֥ר', 'וָחֹ֛ם', 'וְקַ֥יִץ', 'וָחֹ֖רֶף', 'וְי֥וֹם', 'וָלַ֑יְלָה', 'לֹ֥א', 'יִשְׁבֹּֽתוּ׃'],
    cleanWords: ['עֹד', 'כָּל־יְמֵי', 'הָאָרֶץ', 'זֶרַע', 'וְקָצִיר', 'וְקֹר', 'וָחֹם', 'וְקַיִץ', 'וָחֹרֶף', 'וְיוֹם', 'וָלַיְלָה', 'לֹא', 'יִשְׁבֹּתוּ׃'],
    etnachtaIndex: 10,
    etnachtaWord: 'וָלַיְלָה',
    explanation: 'החצי הראשון מונה את כל עונות השנה והמחזורים ("זרע וקציר... ויום ולילה"), והחצי השני חותם בקביעה הנצחית: "לא ישבתו".'
  },
  {
    id: 'bereshit-9-13',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 9,
    perekHe: 'ט',
    pasuk: 13,
    pasukHe: 'יג',
    category: 'תורה',
    difficulty: 'קל',
    text: 'אֶת־קַשְׁתִּ֕י נָתַ֖תִּי בֶּֽעָנָ֑ן וְהָיְתָה֙ לְא֣וֹת בְּרִ֔ית בֵּינִ֖י וּבֵ֥ין הָאָֽרֶץ׃',
    textClean: 'אֶת־קַשְׁתִּי נָתַתִּי בֶּעָנָן וְהָיְתָה לְאוֹת בְּרִית בֵּינִי וּבֵין הָאָרֶץ׃',
    wordsWithTeamim: ['אֶת־קַשְׁתִּ֕י', 'נָתַ֖תִּי', 'בֶּֽעָנָ֑ן', 'וְהָיְתָה֙', 'לְא֣וֹת', 'בְּרִ֔ית', 'בֵּינִ֖י', 'וּבֵ֥ין', 'הָאָֽרֶץ׃'],
    cleanWords: ['אֶת־קַשְׁתִּי', 'נָתַתִּי', 'בֶּעָנָן', 'וְהָיְתָה', 'לְאוֹת', 'בְּרִית', 'בֵּינִי', 'וּבֵין', 'הָאָרֶץ׃'],
    etnachtaIndex: 2,
    etnachtaWord: 'בֶּעָנָן',
    explanation: 'החצי הראשון מציג את הצבת הקשת בענן, והחצי השני מגדיר את תפקידה כאות ברית בין ה\' לארץ.'
  },
  {
    id: 'bereshit-12-1',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 12,
    perekHe: 'יב',
    pasuk: 1,
    pasukHe: 'א',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'וַיֹּ֤אמֶר יְהוָה֙ אֶל־אַבְרָ֔ם לֶךְ־לְךָ֛ מֵאַרְצְךָ֥ וּמִמּֽוֹלַדְתְּךָ֖ וּמִבֵּ֣ית אָבִ֑יךָ אֶל־הָאָ֖רֶץ אֲשֶׁ֥ר אַרְאֶֽךָּ׃',
    textClean: 'וַיֹּאמֶר יְהוָה אֶל־אַבְרָם לֶךְ־לְךָ מֵאַרְצְךָ וּמִמּוֹלַדְתְּךָ וּמִבֵּית אָבִיךָ אֶל־הָאָרֶץ אֲשֶׁר אַרְאֶךָּ׃',
    wordsWithTeamim: ['וַיֹּ֤אמֶר', 'יְהוָה֙', 'אֶל־אַבְרָ֔ם', 'לֶךְ־לְךָ֛', 'מֵאַרְצְךָ֥', 'וּמִמּֽוֹלַדְתְּךָ֖', 'וּמִבֵּ֣ית', 'אָבִ֑יךָ', 'אֶל־הָאָ֖רֶץ', 'אֲשֶׁ֥ר', 'אַרְאֶֽךָּ׃'],
    cleanWords: ['וַיֹּאמֶר', 'יְהוָה', 'אֶל־אַבְרָם', 'לֶךְ־לְךָ', 'מֵאַרְצְךָ', 'וּמִמּוֹלַדְתְּךָ', 'וּמִבֵּית', 'אָבִיךָ', 'אֶל־הָאָרֶץ', 'אֲשֶׁר', 'אַרְאֶךָּ׃'],
    etnachtaIndex: 7,
    etnachtaWord: 'אָבִיךָ',
    explanation: 'החצי הראשון מפרט את העזיבה המדורגת של העבר ("מארצך וממולדתך ומבית אביך"), והחצי השני מציב את היעד: "אל הארץ אשר אראך".'
  },
  {
    id: 'bereshit-12-2',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 12,
    perekHe: 'יב',
    pasuk: 2,
    pasukHe: 'ב',
    category: 'תורה',
    difficulty: 'קל',
    text: 'וְאֶֽעֶשְׂךָ֙ לְג֣וֹי גָּד֔וֹל וַאֲבָ֣רֶכְךָ֔ וַאֲגַדְּלָ֖ה שְׁמֶ֑ךָ וֶהְיֵ֖ה בְּרָכָֽה׃',
    textClean: 'וְאֶעֶשְׂךָ לְגוֹי גָּדוֹל וַאֲבָרֶכְךָ וַאֲגַדְּלָה שְׁמֶךָ וֶהְיֵה בְּרָכָה׃',
    wordsWithTeamim: ['וְאֶֽעֶשְׂךָ֙', 'לְג֣וֹי', 'גָּד֔וֹל', 'וַאֲבָ֣רֶכְךָ֔', 'וַאֲגַדְּלָ֖ה', 'שְׁמֶ֑ךָ', 'וֶהְיֵ֖ה', 'בְּרָכָֽה׃'],
    cleanWords: ['וְאֶעֶשְׂךָ', 'לְגוֹי', 'גָּדוֹל', 'וַאֲבָרֶכְךָ', 'וַאֲגַדְּלָה', 'שְׁמֶךָ', 'וֶהְיֵה', 'בְּרָכָה׃'],
    etnachtaIndex: 5,
    etnachtaWord: 'שְׁמֶךָ',
    explanation: 'החצי הראשון מונה שלוש ברכות אישיות לאברם ("ואעשך... ואברכך ואגדלה שמך"), והחצי השני חותם בייעוד הכולל: "והיה ברכה".'
  },
  {
    id: 'bereshit-15-6',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 15,
    perekHe: 'טו',
    pasuk: 6,
    pasukHe: 'ו',
    category: 'תורה',
    difficulty: 'קל',
    text: 'וְהֶאֱמִ֖ן בַּֽיהוָ֑ה וַיַּחְשְׁבֶ֥הָ לּ֖וֹ צְדָקָֽה׃',
    textClean: 'וְהֶאֱמִן בַּיהוָה וַיַּחְשְׁבֶהָ לּוֹ צְדָקָה׃',
    wordsWithTeamim: ['וְהֶאֱמִ֖ן', 'בַּֽיהוָ֑ה', 'וַיַּחְשְׁבֶ֥הָ', 'לּ֖וֹ', 'צְדָקָֽה׃'],
    cleanWords: ['וְהֶאֱמִן', 'בַּיהוָה', 'וַיַּחְשְׁבֶהָ', 'לּוֹ', 'צְדָקָה׃'],
    etnachtaIndex: 1,
    etnachtaWord: 'בַּיהוָה',
    explanation: 'החצי הראשון מתאר את אמונת אברם בה\' ("והאמן ביהוה"), והחצי השני מציין את ערכה: "ויחשבה לו צדקה".'
  },
  {
    id: 'bereshit-18-25',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 18,
    perekHe: 'יח',
    pasuk: 25,
    pasukHe: 'כה',
    category: 'תורה',
    difficulty: 'מתקדם',
    text: 'חָלִ֨לָה לְּךָ֜ מֵעֲשֹׂ֣ת ׀ כַּדָּבָ֣ר הַזֶּ֗ה לְהָמִ֤ית צַדִּיק֙ עִם־רָשָׁ֔ע וְהָיָ֥ה כַצַּדִּ֖יק כָּרָשָׁ֑ע חָלִ֥לָה לָּ֖ךְ הֲשֹׁפֵט֙ כָּל־הָאָ֔רֶץ לֹ֥א יַעֲשֶׂ֖ה מִשְׁפָּֽט׃',
    textClean: 'חָלִלָה לְּךָ מֵעֲשֹׂת כַּדָּבָר הַזֶּה לְהָמִית צַדִּיק עִם־רָשָׁע וְהָיָה כַצַּדִּיק כָּרָשָׁע חָלִלָה לָּךְ הֲשֹׁפֵט כָּל־הָאָרֶץ לֹא יַעֲשֶׂה מִשְׁפָּט׃',
    wordsWithTeamim: ['חָלִ֨לָה', 'לְּךָ֜', 'מֵעֲשֹׂ֣ת', '׀', 'כַּדָּבָ֣ר', 'הַזֶּ֗ה', 'לְהָמִ֤ית', 'צַדִּיק֙', 'עִם־רָשָׁ֔ע', 'וְהָיָ֥ה', 'כַצַּדִּ֖יק', 'כָּרָשָׁ֑ע', 'חָלִ֥לָה', 'לָּ֖ךְ', 'הֲשֹׁפֵט֙', 'כָּל־הָאָ֔רֶץ', 'לֹ֥א', 'יַעֲשֶׂ֖ה', 'מִשְׁפָּֽט׃'],
    cleanWords: ['חָלִלָה', 'לְּךָ', 'מֵעֲשֹׂת', 'כַּדָּבָר', 'הַזֶּה', 'לְהָמִית', 'צַדִּיק', 'עִם־רָשָׁע', 'וְהָיָה', 'כַצַּדִּיק', 'כָּרָשָׁע', 'חָלִלָה', 'לָּךְ', 'הֲשֹׁפֵט', 'כָּל־הָאָרֶץ', 'לֹא', 'יַעֲשֶׂה', 'מִשְׁפָּט׃'],
    etnachtaIndex: 11,
    etnachtaWord: 'חָלִלָה',
    explanation: 'החצי הראשון הוא זעקת אברהם על השוואת צדיק לרשע, והחצי השני מציב את העיקרון המוסרי העליון: "השופט כל הארץ לא יעשה משפט".'
  },
  {
    id: 'bereshit-22-1',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 22,
    perekHe: 'כב',
    pasuk: 1,
    pasukHe: 'א',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'וַיְהִ֗י אַחַר֙ הַדְּבָרִ֣ים הָאֵ֔לֶּה וְהָ֣אֱלֹהִ֔ים נִסָּ֖ה אֶת־אַבְרָהָ֑ם וַיֹּ֣אמֶר אֵלָ֔יו אַבְרָהָ֖ם וַיֹּ֥אמֶר הִנֵּֽנִי׃',
    textClean: 'וַיְהִי אַחַר הַדְּבָרִים הָאֵלֶּה וְהָאֱלֹהִים נִסָּה אֶת־אַבְרָהָם וַיֹּאמֶר אֵלָיו אַבְרָהָם וַיֹּאמֶר הִנֵּנִי׃',
    wordsWithTeamim: ['וַיְהִ֗י', 'אַחַר֙', 'הַדְּבָרִ֣ים', 'הָאֵ֔לֶּה', 'וְהָ֣אֱלֹהִ֔ים', 'נִסָּ֖ה', 'אֶת־אַבְרָהָ֑ם', 'וַיֹּ֣אמֶר', 'אֵלָ֔יו', 'אַבְרָהָ֖ם', 'וַיֹּ֥אמֶר', 'הִנֵּֽנִי׃'],
    cleanWords: ['וַיְהִי', 'אַחַר', 'הַדְּבָרִים', 'הָאֵלֶּה', 'וְהָאֱלֹהִים', 'נִסָּה', 'אֶת־אַבְרָהָם', 'וַיֹּאמֶר', 'אֵלָיו', 'אַבְרָהָם', 'וַיֹּאמֶר', 'הִנֵּנִי׃'],
    etnachtaIndex: 6,
    etnachtaWord: 'אֶת־אַבְרָהָם',
    explanation: 'החצי הראשון מציג את תחילת הניסיון ("והאלהים נסה את אברהם"), והחצי השני מציג את קריאת ה\' ואת מענה הנכונות של אברהם: "הנני".'
  },
  {
    id: 'bereshit-22-12',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 22,
    perekHe: 'כב',
    pasuk: 12,
    pasukHe: 'יב',
    category: 'תורה',
    difficulty: 'מתקדם',
    text: 'וַיֹּ֗אמֶר אַל־תִּשְׁלַ֤ח יָדְךָ֙ אֶל־הַנַּ֔עַר וְאַל־תַּ֥עַשׂ ל֖וֹ מְא֑וּמָה כִּ֣י ׀ עַתָּ֣ה יָדַ֗עְתִּי כִּֽי־יְרֵ֤א אֱלֹהִים֙ אַ֔תָּה וְלֹ֥א חָשַׂ֛כְתָּ אֶת־בִּנְךָ֥ אֶת־יְחִידְךָ֖ מִמֶּֽנִּי׃',
    textClean: 'וַיֹּאמֶר אַל־תִּשְׁלַח יָדְךָ אֶל־הַנַּעַר וְאַל־תַּעַשׂ לוֹ מְאוּמָה כִּי עַתָּה יָדַעְתִּי כִּי־יְרֵא אֱלֹהִים אַתָּה וְלֹא חָשַׂכְתָּ אֶת־בִּנְךָ אֶת־יְחִידְךָ מִמֶּנִּי׃',
    wordsWithTeamim: ['וַיֹּ֗אמֶר', 'אַל־תִּשְׁלַ֤ח', 'יָדְךָ֙', 'אֶל־הַנַּ֔עַר', 'וְאַל־תַּ֥עַשׂ', 'ל֖וֹ', 'מְא֑וּמָה', 'כִּ֣י', '׀', 'עַתָּ֣ה', 'יָדַ֗עְתִּי', 'כִּֽי־יְרֵ֤א', 'אֱלֹהִים֙', 'אַ֔תָּה', 'וְלֹ֥א', 'חָשַׂ֛כְתָּ', 'אֶת־בִּנְךָ֥', 'אֶת־יְחִידְךָ֖', 'מִמֶּֽנִּי׃'],
    cleanWords: ['וַיֹּאמֶר', 'אַל־תִּשְׁלַח', 'יָדְךָ', 'אֶל־הַנַּעַר', 'וְאַל־תַּעַשׂ', 'לוֹ', 'מְאוּמָה', 'כִּי', 'עַתָּה', 'יָדַעְתִּי', 'כִּי־יְרֵא', 'אֱלֹהִים', 'אַתָּה', 'וְלֹא', 'חָשַׂכְתָּ', 'אֶת־בִּנְךָ', 'אֶת־יְחִידְךָ', 'מִמֶּנִּי׃'],
    etnachtaIndex: 6,
    etnachtaWord: 'מְאוּמָה',
    explanation: 'החצי הראשון הוא הצו לעצור את העקידה ("ואל תעש לו מאומה"), והחצי השני הוא עדות המלאך: "כי עתה ידעתי כי ירא אלהים אתה...".'
  },
  {
    id: 'bereshit-28-12',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 28,
    perekHe: 'כח',
    pasuk: 12,
    pasukHe: 'יב',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'וַֽיַּחֲלֹ֗ם וְהִנֵּ֤ה סֻלָּם֙ מֻצָּ֣ב אַ֔רְצָה וְרֹאשׁ֖וֹ מַגִּ֣יעַ הַשָּׁמָ֑יְמָה וְהִנֵּה֙ מַלְאֲכֵ֣י אֱלֹהִ֔ים עֹלִ֥ים וְיֹרְדִ֖ים בּֽוֹ׃',
    textClean: 'וַיַּחֲלֹם וְהִנֵּה סֻלָּם מֻצָּב אַרְצָה וְרֹאשׁוֹ מַגִּיעַ הַשָּׁמָיְמָה וְהִנֵּה מַלְאֲכֵי אֱלֹהִים עֹלִים וְיֹרְדִים בּוֹ׃',
    wordsWithTeamim: ['וַֽיַּחֲלֹ֗ם', 'וְהִנֵּ֤ה', 'סֻלָּם֙', 'מֻצָּ֣ב', 'אַ֔רְצָה', 'וְרֹאשׁ֖וֹ', 'מַגִּ֣יעַ', 'הַשָּׁמָ֑יְמָה', 'וְהִנֵּה֙', 'מַלְאֲכֵ֣י', 'אֱלֹהִ֔ים', 'עֹלִ֥ים', 'וְיֹרְדִ֖ים', 'בּֽוֹ׃'],
    cleanWords: ['וַיַּחֲלֹם', 'וְהִנֵּה', 'סֻלָּם', 'מֻצָּב', 'אַרְצָה', 'וְרֹאשׁוֹ', 'מַגִּיעַ', 'הַשָּׁמָיְמָה', 'וְהִנֵּה', 'מַלְאֲכֵי', 'אֱלֹהִים', 'עֹלִים', 'וְיֹרְדִים', 'בּוֹ׃'],
    etnachtaIndex: 7,
    etnachtaWord: 'הַשָּׁמָיְמָה',
    explanation: 'החצי הראשון מתאר את מבנה הסולם המחבר ארץ ושמים, והחצי השני מתאר את המתרחש עליו: "והנה מלאכי אלהים עלים וירדים בו".'
  },
  {
    id: 'bereshit-28-16',
    seferHe: 'בראשית',
    sefer: 'Bereshit',
    perek: 28,
    perekHe: 'כח',
    pasuk: 16,
    pasukHe: 'טז',
    category: 'תורה',
    difficulty: 'קל',
    text: 'וַיִּיקַ֣ץ יַעֲקֹב֮ מִשְּׁנָתוֹ֒ וַיֹּ֕אמֶר אָכֵן֙ יֵ֣שׁ יְהוָ֔ה בַּמָּק֖וֹם הַזֶּ֑ה וְאָנֹכִ֖י לֹ֥א יָדָֽעְתִּי׃',
    textClean: 'וַיִּיקַץ יַעֲקֹב מִשְּׁנָתוֹ וַיֹּאמֶר אָכֵן יֵשׁ יְהוָה בַּמָּקוֹם הַזֶּה וְאָנֹכִי לֹא יָדָעְתִּי׃',
    wordsWithTeamim: ['וַיִּיקַ֣ץ', 'יַעֲקֹב֮', 'מִשְּׁנָתוֹ֒', 'וַיֹּ֕אמֶר', 'אָכֵן֙', 'יֵ֣שׁ', 'יְהוָ֔ה', 'בַּמָּק֖וֹם', 'הַזֶּ֑ה', 'וְאָנֹכִ֖י', 'לֹ֥א', 'יָדָֽעְתִּי׃'],
    cleanWords: ['וַיִּיקַץ', 'יַעֲקֹב', 'מִשְּׁנָתוֹ', 'וַיֹּאמֶר', 'אָכֵן', 'יֵשׁ', 'יְהוָה', 'בַּמָּקוֹם', 'הַזֶּה', 'וְאָנֹכִי', 'לֹא', 'יָדָעְתִּי׃'],
    etnachtaIndex: 8,
    etnachtaWord: 'הַזֶּה',
    explanation: 'החצי הראשון מציג את יקיצת יעקב והכרתו בנוכחות ה\' במקום, והחצי השני מביע את הפתעתו: "ואנכי לא ידעתי".'
  },
  {
    id: 'shemot-3-2',
    seferHe: 'שמות',
    sefer: 'Shemot',
    perek: 3,
    perekHe: 'ג',
    pasuk: 2,
    pasukHe: 'ב',
    category: 'תורה',
    difficulty: 'מתקדם',
    text: 'וַ֠יֵּרָא מַלְאַ֨ךְ יְהוָ֥ה אֵלָ֛יו בְּלַבַּת־אֵ֖שׁ מִתּ֣וֹךְ הַסְּנֶ֑ה וַיַּ֗רְא וְהִנֵּ֤ה הַסְּנֶה֙ בֹּעֵ֣ר בָּאֵ֔שׁ וְהַסְּנֶ֖ה אֵינֶ֥נּוּ אֻכָּֽל׃',
    textClean: 'וַיֵּרָא מַלְאַךְ יְהוָה אֵלָיו בְּלַבַּת־אֵשׁ מִתּוֹךְ הַסְּנֶה וַיַּרְא וְהִנֵּה הַסְּנֶה בֹּעֵר בָּאֵשׁ וְהַסְּנֶה אֵינֶנּוּ אֻכָּל׃',
    wordsWithTeamim: ['וַ֠יֵּרָא', 'מַלְאַ֨ךְ', 'יְהוָ֥ה', 'אֵלָ֛יו', 'בְּלַבַּת־אֵ֖שׁ', 'מִתּ֣וֹךְ', 'הַסְּנֶ֑ה', 'וַיַּ֗רְא', 'וְהִנֵּ֤ה', 'הַסְּנֶה֙', 'בֹּעֵ֣ר', 'בָּאֵ֔שׁ', 'וְהַסְּנֶ֖ה', 'אֵינֶ֥נּוּ', 'אֻכָּֽל׃'],
    cleanWords: ['וַיֵּרָא', 'מַלְאַךְ', 'יְהוָה', 'אֵלָיו', 'בְּלַבַּת־אֵשׁ', 'מִתּוֹךְ', 'הַסְּנֶה', 'וַיַּרְא', 'וְהִנֵּה', 'הַסְּנֶה', 'בֹּעֵר', 'בָּאֵשׁ', 'וְהַסְּנֶה', 'אֵינֶנּוּ', 'אֻכָּל׃'],
    etnachtaIndex: 6,
    etnachtaWord: 'הַסְּנֶה',
    explanation: 'החצי הראשון מתאר את התגלות המלאך בלבת אש מתוך הסנה, והחצי השני מתאר את הפלא שראה משה: "והסנה איננו אכל".'
  },
  {
    id: 'shemot-3-5',
    seferHe: 'שמות',
    sefer: 'Shemot',
    perek: 3,
    perekHe: 'ג',
    pasuk: 5,
    pasukHe: 'ה',
    category: 'תורה',
    difficulty: 'קל',
    text: 'וַיֹּ֖אמֶר אַל־תִּקְרַ֣ב הֲלֹ֑ם שַׁל־נְעָלֶ֙יךָ֙ מֵעַ֣ל רַגְלֶ֔יךָ כִּ֣י הַמָּק֗וֹם אֲשֶׁ֤ר אַתָּה֙ עוֹמֵ֣ד עָלָ֔יו אַדְמַת־קֹ֖דֶשׁ הֽוּא׃',
    textClean: 'וַיֹּאמֶר אַל־תִּקְרַב הֲלֹם שַׁל־נְעָלֶיךָ מֵעַל רַגְלֶיךָ כִּי הַמָּקוֹם אֲשֶׁר אַתָּה עוֹמֵד עָלָיו אַדְמַת־קֹדֶשׁ הוּא׃',
    wordsWithTeamim: ['וַיֹּ֖אמֶר', 'אַל־תִּקְרַ֣ב', 'הֲלֹ֑ם', 'שַׁל־נְעָלֶ֙יךָ֙', 'מֵעַ֣ל', 'רַגְלֶ֔יךָ', 'כִּ֣י', 'הַמָּק֗וֹם', 'אֲשֶׁ֤ר', 'אַתָּה֙', 'עוֹמֵ֣ד', 'עָלָ֔יו', 'אַדְמַת־קֹ֖דֶשׁ', 'הֽוּא׃'],
    cleanWords: ['וַיֹּאמֶר', 'אַל־תִּקְרַב', 'הֲלֹם', 'שַׁל־נְעָלֶיךָ', 'מֵעַל', 'רַגְלֶיךָ', 'כִּי', 'הַמָּקוֹם', 'אֲשֶׁר', 'אַתָּה', 'עוֹמֵד', 'עָלָיו', 'אַדְמַת־קֹדֶשׁ', 'הוּא׃'],
    etnachtaIndex: 2,
    etnachtaWord: 'הֲלֹם',
    explanation: 'החצי הראשון כולל את הצו הראשוני להתרחק ("אל תקרב הלם"), והחצי השני מפרט את חליצת הנעליים ואת קדושת המקום.'
  },
  {
    id: 'shemot-14-13',
    seferHe: 'שמות',
    sefer: 'Shemot',
    perek: 14,
    perekHe: 'יד',
    pasuk: 13,
    pasukHe: 'יג',
    category: 'תורה',
    difficulty: 'מתקדם',
    text: 'וַיֹּ֨אמֶר מֹשֶׁ֣ה אֶל־הָעָם֮ אַל־תִּירָאוּ֒ הִתְיַצְּב֗וּ וּרְאוּ֙ אֶת־יְשׁוּעַ֣ת יְהוָ֔ה אֲשֶׁר־יַעֲשֶׂ֥ה לָכֶ֖ם הַיּ֑וֹם כִּ֠י אֲשֶׁ֨ר רְאִיתֶ֤ם אֶת־מִצְרַ֙יִם֙ הַיּ֔וֹם לֹ֥א תֹסִ֛יפוּ לִרְאֹתָ֥ם ע֖וֹד עַד־עוֹלָֽם׃',
    textClean: 'וַיֹּאמֶר מֹשֶׁה אֶל־הָעָם אַל־תִּירָאוּ הִתְיַצְּבוּ וּרְאוּ אֶת־יְשׁוּעַת יְהוָה אֲשֶׁר־יַעֲשֶׂה לָכֶם הַיּוֹם כִּי אֲשֶׁר רְאִיתֶם אֶת־מִצְרַיִם הַיּוֹם לֹא תֹסִיפוּ לִרְאֹתָם עוֹד עַד־עוֹלָם׃',
    wordsWithTeamim: ['וַיֹּ֨אמֶר', 'מֹשֶׁ֣ה', 'אֶל־הָעָם֮', 'אַל־תִּירָאוּ֒', 'הִתְיַצְּב֗וּ', 'וּרְאוּ֙', 'אֶת־יְשׁוּעַ֣ת', 'יְהוָ֔ה', 'אֲשֶׁר־יַעֲשֶׂ֥ה', 'לָכֶ֖ם', 'הַיּ֑וֹם', 'כִּ֠י', 'אֲשֶׁ֨ר', 'רְאִיתֶ֤ם', 'אֶת־מִצְרַ֙יִם֙', 'הַיּ֔וֹם', 'לֹ֥א', 'תֹסִ֛יפוּ', 'לִרְאֹתָ֥ם', 'ע֖וֹד', 'עַד־עוֹלָֽם׃'],
    cleanWords: ['וַיֹּאמֶר', 'מֹשֶׁה', 'אֶל־הָעָם', 'אַל־תִּירָאוּ', 'הִתְיַצְּבוּ', 'וּרְאוּ', 'אֶת־יְשׁוּעַת', 'יְהוָה', 'אֲשֶׁר־יַעֲשֶׂה', 'לָכֶם', 'הַיּוֹם', 'כִּי', 'אֲשֶׁר', 'רְאִיתֶם', 'אֶת־מִצְרַיִם', 'הַיּוֹם', 'לֹא', 'תֹסִיפוּ', 'לִרְאֹתָם', 'עוֹד', 'עַד־עוֹלָם׃'],
    etnachtaIndex: 10,
    etnachtaWord: 'הַיּוֹם',
    explanation: 'החצי הראשון קורא לביטחון וראיית ישועת ה\' היום, והחצי השני מבטיח את ביטול איום מצרים לעולמים.'
  },
  {
    id: 'shemot-14-14',
    seferHe: 'שמות',
    sefer: 'Shemot',
    perek: 14,
    perekHe: 'יד',
    pasuk: 14,
    pasukHe: 'יד',
    category: 'תורה',
    difficulty: 'קל',
    text: 'יְהוָ֖ה יִלָּחֵ֣ם לָכֶ֑ם וְאַתֶּ֖ם תַּחֲרִישֽׁוּן׃',
    textClean: 'יְהוָה יִלָּחֵם לָכֶם וְאַתֶּם תַּחֲרִישׁוּן׃',
    wordsWithTeamim: ['יְהוָ֖ה', 'יִלָּחֵ֣ם', 'לָכֶ֑ם', 'וְאַתֶּ֖ם', 'תַּחֲרִישֽׁוּן׃'],
    cleanWords: ['יְהוָה', 'יִלָּחֵם', 'לָכֶם', 'וְאַתֶּם', 'תַּחֲרִישׁוּן׃'],
    etnachtaIndex: 2,
    etnachtaWord: 'לָכֶם',
    explanation: 'פסוק עוצמתי וקצרצר: החצי הראשון מבטיח "יהוה ילחם לכם", והחצי השני מציג את תפקיד העם: "ואתם תחרישון".'
  },
  {
    id: 'shemot-15-1',
    seferHe: 'שמות',
    sefer: 'Shemot',
    perek: 15,
    perekHe: 'טו',
    pasuk: 1,
    pasukHe: 'א',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'אָ֣ז יָשִֽׁיר־מֹשֶׁה֩ וּבְנֵ֨י יִשְׂרָאֵ֜ל אֶת־הַשִּׁירָ֤ה הַזֹּאת֙ לַֽיהוָ֔ה וַיֹּאמְר֖וּ לֵאמֹ֑ר אָשִׁ֤ירָה לַּֽיהוָה֙ כִּֽי־גָאֹ֣ה גָּאָ֔ה ס֥וּס וְרֹכְב֖וֹ רָמָ֥ה בַיָּֽם׃',
    textClean: 'אָז יָשִׁיר־מֹשֶׁה וּבְנֵי יִשְׂרָאֵל אֶת־הַשִּׁירָה הַזֹּאת לַיהוָה וַיֹּאמְרוּ לֵאמֹר אָשִׁירָה לַּיהוָה כִּי־גָאֹה גָּאָה סוּס וְרֹכְבוֹ רָמָה בַיָּם׃',
    wordsWithTeamim: ['אָ֣ז', 'יָשִֽׁיר־מֹשֶׁה֩', 'וּבְנֵ֨י', 'יִשְׂרָאֵ֜ל', 'אֶת־הַשִּׁירָ֤ה', 'הַזֹּאת֙', 'לַֽיהוָ֔ה', 'וַיֹּאמְר֖וּ', 'לֵאמֹ֑ר', 'אָשִׁ֤ירָה', 'לַּֽיהוָה֙', 'כִּֽי־גָאֹ֣ה', 'גָּאָ֔ה', 'ס֥וּס', 'וְרֹכְב֖וֹ', 'רָמָ֥ה', 'בַיָּֽם׃'],
    cleanWords: ['אָז', 'יָשִׁיר־מֹשֶׁה', 'וּבְנֵי', 'יִשְׂרָאֵל', 'אֶת־הַשִּׁירָה', 'הַזֹּאת', 'לַיהוָה', 'וַיֹּאמְרוּ', 'לֵאמֹר', 'אָשִׁירָה', 'לַּיהוָה', 'כִּי־גָאֹה', 'גָּאָה', 'סוּס', 'וְרֹכְבוֹ', 'רָמָה', 'בַיָּם׃'],
    etnachtaIndex: 8,
    etnachtaWord: 'לֵאמֹר',
    explanation: 'החצי הראשון מתאר את פתיחת שירת משה וישראל ("ויאמרו לאמר"), והחצי השני כולל את מילות הפתיחה של השירה עצמה.'
  },
  {
    id: 'shemot-15-2',
    seferHe: 'שמות',
    sefer: 'Shemot',
    perek: 15,
    perekHe: 'טו',
    pasuk: 2,
    pasukHe: 'ב',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'עָזִּ֤י וְזִמְרָת֙ יָ֔הּ וַֽיְהִי־לִ֖י לִישׁוּעָ֑ה זֶ֤ה אֵלִי֙ וְאַנְוֵ֔הוּ אֱלֹהֵ֥י אָבִ֖י וַאֲרֹמְמֶֽנְהוּ׃',
    textClean: 'עָזִּי וְזִמְרָת יָהּ וַיְהִי־לִי לִישׁוּעָה זֶה אֵלִי וְאַנְוֵהוּ אֱלֹהֵי אָבִי וַאֲרֹמְמֶנְהוּ׃',
    wordsWithTeamim: ['עָזִּ֤י', 'וְזִמְרָת֙', 'יָ֔הּ', 'וַֽיְהִי־לִ֖י', 'לִישׁוּעָ֑ה', 'זֶ֤ה', 'אֵלִי֙', 'וְאַנְוֵ֔הוּ', 'אֱלֹהֵ֥י', 'אָבִ֖י', 'וַאֲרֹמְמֶֽנְהוּ׃'],
    cleanWords: ['עָזִּי', 'וְזִמְרָת', 'יָהּ', 'וַיְהִי־לִי', 'לִישׁוּעָה', 'זֶה', 'אֵלִי', 'וְאַנְוֵהוּ', 'אֱלֹהֵי', 'אָבִי', 'וַאֲרֹמְמֶנְהוּ׃'],
    etnachtaIndex: 4,
    etnachtaWord: 'לִישׁוּעָה',
    explanation: 'החצי הראשון מכריז על ה\' כמקור העוז והישועה, והחצי השני מציג את ההתקשרות האישית: "זה אלי ואנוהו, אלהי אבי וארוממנהו".'
  },
  {
    id: 'shemot-15-11',
    seferHe: 'שמות',
    sefer: 'Shemot',
    perek: 15,
    perekHe: 'טו',
    pasuk: 11,
    pasukHe: 'יא',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'מִֽי־כָמֹ֤כָה בָּֽאֵלִם֙ יְהוָ֔ה מִ֥י כָּמֹ֖כָה נֶאְדָּ֣ר בַּקֹּ֑דֶשׁ נוֹרָ֥א תְהִלֹּ֖ת עֹ֥שֵׂה פֶֽלֶא׃',
    textClean: 'מִי־כָמֹכָה בָּאֵלִם יְהוָה מִי כָּמֹכָה נֶאְדָּר בַּקֹּדֶשׁ נוֹרָא תְהִלֹּת עֹשֵׂה פֶלֶא׃',
    wordsWithTeamim: ['מִֽי־כָמֹ֤כָה', 'בָּֽאֵלִם֙', 'יְהוָ֔ה', 'מִ֥י', 'כָּמֹ֖כָה', 'נֶאְדָּ֣ר', 'בַּקֹּ֑דֶשׁ', 'נוֹרָ֥א', 'תְהִלֹּ֖ת', 'עֹ֥שֵׂה', 'פֶֽלֶא׃'],
    cleanWords: ['מִי־כָמֹכָה', 'בָּאֵלִם', 'יְהוָה', 'מִי', 'כָּמֹכָה', 'נֶאְדָּר', 'בַּקֹּדֶשׁ', 'נוֹרָא', 'תְהִלֹּת', 'עֹשֵׂה', 'פֶלֶא׃'],
    etnachtaIndex: 6,
    etnachtaWord: 'בַּקֹּדֶשׁ',
    explanation: 'החצי הראשון מציג את הקריאה הכפולה "מי כמכה", והחצי השני חותם בתיאור מעשיו הנשגבים: "נורא תהלת עשה פלא".'
  },
  {
    id: 'shemot-15-18',
    seferHe: 'שמות',
    sefer: 'Shemot',
    perek: 15,
    perekHe: 'טו',
    pasuk: 18,
    pasukHe: 'יח',
    category: 'תורה',
    difficulty: 'קל',
    text: 'יְהוָ֥ה ׀ יִמְלֹ֖ךְ לְעֹלָ֥ם וָעֶֽד׃',
    textClean: 'יְהוָה יִמְלֹךְ לְעֹלָם וָעֶד׃',
    wordsWithTeamim: ['יְהוָ֥ה', '׀', 'יִמְלֹ֖ךְ', 'לְעֹלָ֥ם', 'וָעֶֽד׃'],
    cleanWords: ['יְהוָה', 'יִמְלֹךְ', 'לְעֹלָם', 'וָעֶד׃'],
    etnachtaIndex: -1,
    etnachtaWord: '',
    explanation: 'פסוק מיוחד נוסף ללא אתנחתא! מונח לגרמיה ("יהוה ׀"), טיפחא ("ימלך") וסילוק ("לעלם ועד").'
  },
  {
    id: 'shemot-20-2',
    seferHe: 'שמות',
    sefer: 'Shemot',
    perek: 20,
    perekHe: 'כ',
    pasuk: 2,
    pasukHe: 'ב',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'אָֽנֹכִ֖י יְהוָ֣ה אֱלֹהֶ֑יךָ אֲשֶׁ֧ר הוֹצֵאתִ֛יךָ מֵאֶ֥רֶץ מִצְרַ֖יִם מִבֵּ֥ית עֲבָדִֽים׃',
    textClean: 'אָנֹכִי יְהוָה אֱלֹהֶיךָ אֲשֶׁר הוֹצֵאתִיךָ מֵאֶרֶץ מִצְרַיִם מִבֵּית עֲבָדִים׃',
    wordsWithTeamim: ['אָֽנֹכִ֖י', 'יְהוָ֣ה', 'אֱלֹהֶ֑יךָ', 'אֲשֶׁ֧ר', 'הוֹצֵאתִ֛יךָ', 'מֵאֶ֥רֶץ', 'מִצְרַ֖יִם', 'מִבֵּ֥ית', 'עֲבָדִֽים׃'],
    cleanWords: ['אָנֹכִי', 'יְהוָה', 'אֱלֹהֶיךָ', 'אֲשֶׁר', 'הוֹצֵאתִיךָ', 'מֵאֶרֶץ', 'מִצְרַיִם', 'מִבֵּית', 'עֲבָדִים׃'],
    etnachtaIndex: 2,
    etnachtaWord: 'אֱלֹהֶיךָ',
    explanation: 'הדיבר הראשון: החצי הראשון מצהיר על האדונות האלוהית ("אנכי ה\' אלהיך"), והחצי השני על מעשה הגאולה ההיסטורי ממצרים.'
  },
  {
    id: 'shemot-20-8',
    seferHe: 'שמות',
    sefer: 'Shemot',
    perek: 20,
    perekHe: 'כ',
    pasuk: 8,
    pasukHe: 'ח',
    category: 'תורה',
    difficulty: 'קל',
    text: 'זָכ֛וֹר אֶת־י֥וֹם הַשַּׁבָּ֖ת לְקַדְּשֽׁוֹ׃',
    textClean: 'זָכוֹר אֶת־יוֹם הַשַּׁבָּת לְקַדְּשׁוֹ׃',
    wordsWithTeamim: ['זָכ֛וֹר', 'אֶת־י֥וֹם', 'הַשַּׁבָּ֖ת', 'לְקַדְּשֽׁוֹ׃'],
    cleanWords: ['זָכוֹר', 'אֶת־יוֹם', 'הַשַּׁבָּת', 'לְקַדְּשׁוֹ׃'],
    etnachtaIndex: -1,
    etnachtaWord: '',
    explanation: 'פסוק מצוות השבת - קצרצר ללא אתנחתא! תביר ("זכור"), טיפחא ("השבת") וסילוק ("לקדשו").'
  },
  {
    id: 'shemot-20-12',
    seferHe: 'שמות',
    sefer: 'Shemot',
    perek: 20,
    perekHe: 'כ',
    pasuk: 12,
    pasukHe: 'יב',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'כַּבֵּ֥ד אֶת־אָבִ֖יךָ וְאֶת־אִמֶּ֑ךָ לְמַ֙עַן֙ יַאֲרִכ֣וּן יָמֶ֔יךָ עַ֚ל הָאֲדָמָ֔ה אֲשֶׁר־יְהוָ֥ה אֱלֹהֶ֖יךָ נֹתֵ֥ן לָֽךְ׃',
    textClean: 'כַּבֵּד אֶת־אָבִיךָ וְאֶת־אִמֶּךָ לְמַעַן יַאֲרִכוּן יָמֶיךָ עַל הָאֲדָמָה אֲשֶׁר־יְהוָה אֱלֹהֶיךָ נֹתֵן לָךְ׃',
    wordsWithTeamim: ['כַּבֵּ֥ד', 'אֶת־אָבִ֖יךָ', 'וְאֶת־אִמֶּ֑ךָ', 'לְמַ֙עַן֙', 'יַאֲרִכ֣וּן', 'יָמֶ֔יךָ', 'עַ֚ל', 'הָאֲדָמָ֔ה', 'אֲשֶׁר־יְהוָ֥ה', 'אֱלֹהֶ֖יךָ', 'נֹתֵ֥ן', 'לָֽךְ׃'],
    cleanWords: ['כַּבֵּד', 'אֶת־אָבִיךָ', 'וְאֶת־אִמֶּךָ', 'לְמַעַן', 'יַאֲרִכוּן', 'יָמֶיךָ', 'עַל', 'הָאֲדָמָה', 'אֲשֶׁר־יְהוָה', 'אֱלֹהֶיךָ', 'נֹתֵן', 'לָךְ׃'],
    etnachtaIndex: 2,
    etnachtaWord: 'וְאֶת־אִמֶּךָ',
    explanation: 'החצי הראשון מצווה על כיבוד הורים, והחצי השני מפרט את השכר: אריכות ימים על האדמה אשר ה\' נותן לך.'
  },
  {
    id: 'shemot-23-2',
    seferHe: 'שמות',
    sefer: 'Shemot',
    perek: 23,
    perekHe: 'כג',
    pasuk: 2,
    pasukHe: 'ב',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'לֹֽא־תִהְיֶ֥ה אַחֲרֵֽי־רַבִּ֖ים לְרָעֹ֑ת וְלֹא־תַעֲנֶ֣ה עַל־רִ֗ב לִנְטֹת֙ אַחֲרֵ֣י רַבִּ֔ים לְהַטֹּֽת׃',
    textClean: 'לֹא־תִהְיֶה אַחֲרֵי־רַבִּים לְרָעֹת וְלֹא־תַעֲנֶה עַל־רִב לִנְטֹת אַחֲרֵי רַבִּים לְהַטֹּת׃',
    wordsWithTeamim: ['לֹֽא־תִהְיֶ֥ה', 'אַחֲרֵֽי־רַבִּ֖ים', 'לְרָעֹ֑ת', 'וְלֹא־תַעֲנֶ֣ה', 'עַל־רִ֗ב', 'לִנְטֹת֙', 'אַחֲרֵ֣י', 'רַבִּ֔ים', 'לְהַטֹּֽת׃'],
    cleanWords: ['לֹא־תִהְיֶה', 'אַחֲרֵי־רַבִּים', 'לְרָעֹת', 'וְלֹא־תַעֲנֶה', 'עַל־רִב', 'לִנְטֹת', 'אַחֲרֵי', 'רַבִּים', 'לְהַטֹּת׃'],
    etnachtaIndex: 2,
    etnachtaWord: 'לְרָעֹת',
    explanation: 'החצי הראשון קובע את האיסור העקרוני ללכת אחרי רבים לרעות, והחצי השני מיישם זאת בדיני עדות ומשפט.'
  },
  {
    id: 'shemot-34-6',
    seferHe: 'שמות',
    sefer: 'Shemot',
    perek: 34,
    perekHe: 'לד',
    pasuk: 6,
    pasukHe: 'ו',
    category: 'תורה',
    difficulty: 'מתקדם',
    text: 'וַיַּעֲבֹ֨ר יְהוָ֥ה ׀ עַל־פָּנָיו֮ וַיִּקְרָא֒ יְהוָ֣ה ׀ יְהוָ֔ה אֵ֥ל רַח֖וּם וְחַנּ֑וּן אֶ֥רֶךְ אַפַּ֖יִם וְרַב־חֶ֥סֶד וֶאֱמֶֽת׃',
    textClean: 'וַיַּעֲבֹר יְהוָה עַל־פָּנָיו וַיִּקְרָא יְהוָה יְהוָה אֵל רַחוּם וְחַנּוּן אֶרֶךְ אַפַּיִם וְרַב־חֶסֶד וֶאֱמֶת׃',
    wordsWithTeamim: ['וַיַּעֲבֹ֨ר', 'יְהוָ֥ה', '׀', 'עַל־פָּנָיו֮', 'וַיִּקְרָא֒', 'יְהוָ֣ה', '׀', 'יְהוָ֔ה', 'אֵ֥ל', 'רַח֖וּם', 'וְחַנּ֑וּן', 'אֶ֥רֶךְ', 'אַפַּ֖יִם', 'וְרַב־חֶ֥סֶד', 'וֶאֱמֶֽת׃'],
    cleanWords: ['וַיַּעֲבֹר', 'יְהוָה', 'עַל־פָּנָיו', 'וַיִּקְרָא', 'יְהוָה', 'יְהוָה', 'אֵל', 'רַחוּם', 'וְחַנּוּן', 'אֶרֶךְ', 'אַפַּיִם', 'וְרַב־חֶסֶד', 'וֶאֱמֶת׃'],
    etnachtaIndex: 10,
    etnachtaWord: 'אַפַּיִם',
    explanation: 'י"ג מידות הרחמים: החצי הראשון מתאר את מעבר ה\' וקריאת שמותיו עד "רחום וחנון", והחצי השני ממשיך: "ארך אפים ורב חסד ואמת".'
  },
  {
    id: 'vayikra-19-2',
    seferHe: 'ויקרא',
    sefer: 'Vayikra',
    perek: 19,
    perekHe: 'יט',
    pasuk: 2,
    pasukHe: 'ב',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'דַּבֵּ֞ר אֶל־כָּל־עֲדַ֧ת בְּנֵי־יִשְׂרָאֵ֛ל וְאָמַרְתָּ֥ אֲלֵהֶ֖ם קְדֹשִׁ֣ים תִּהְי֑וּ כִּ֣י קָד֔וֹשׁ אֲנִ֖י יְהוָ֥ה אֱלֹהֵיכֶֽם׃',
    textClean: 'דַּבֵּר אֶל־כָּל־עֲדַת בְּנֵי־יִשְׂרָאֵל וְאָמַרְתָּ אֲלֵהֶם קְדֹשִׁים תִּהְיוּ כִּי קָדוֹשׁ אֲנִי יְהוָה אֱלֹהֵיכֶם׃',
    wordsWithTeamim: ['דַּבֵּ֞ר', 'אֶל־כָּל־עֲדַ֧ת', 'בְּנֵי־יִשְׂרָאֵ֛ל', 'וְאָמַרְתָּ֥', 'אֲלֵהֶ֖ם', 'קְדֹשִׁ֣ים', 'תִּהְי֑וּ', 'כִּ֣י', 'קָד֔וֹשׁ', 'אֲנִ֖י', 'יְהוָ֥ה', 'אֱלֹהֵיכֶֽם׃'],
    cleanWords: ['דַּבֵּר', 'אֶל־כָּל־עֲדַת', 'בְּנֵי־יִשְׂרָאֵל', 'וְאָמַרְתָּ', 'אֲלֵהֶם', 'קְדֹשִׁים', 'תִּהְיוּ', 'כִּי', 'קָדוֹשׁ', 'אֲנִי', 'יְהוָה', 'אֱלֹהֵיכֶם׃'],
    etnachtaIndex: 6,
    etnachtaWord: 'תִּהְיוּ',
    explanation: 'החצי הראשון מוסר את הצו לכל ישראל: "קדשים תהיו", והחצי השני מנמק: "כי קדוש אני ה\' אלהיכם".'
  },
  {
    id: 'vayikra-19-14',
    seferHe: 'ויקרא',
    sefer: 'Vayikra',
    perek: 19,
    perekHe: 'יט',
    pasuk: 14,
    pasukHe: 'יד',
    category: 'תורה',
    difficulty: 'קל',
    text: 'לֹא־תְקַלֵּ֣ל חֵרֵ֔שׁ וְלִפְנֵ֣י עִוֵּ֔ר לֹ֥א תִתֵּ֖ן מִכְשֹׁ֑ל וְיָרֵ֥אתָ מֵּאֱלֹהֶ֖יךָ אֲנִ֥י יְהוָֽה׃',
    textClean: 'לֹא־תְקַלֵּל חֵרֵשׁ וְלִפְנֵי עִוֵּר לֹא תִתֵּן מִכְשֹׁל וְיָרֵאתָ מֵּאֱלֹהֶיךָ אֲנִי יְהוָה׃',
    wordsWithTeamim: ['לֹא־תְקַלֵּ֣ל', 'חֵרֵ֔שׁ', 'וְלִפְנֵ֣י', 'עִוֵּ֔ר', 'לֹ֥א', 'תִתֵּ֖ן', 'מִכְשֹׁ֑ל', 'וְיָרֵ֥אתָ', 'מֵּאֱלֹהֶ֖יךָ', 'אֲנִ֥י', 'יְהוָֽה׃'],
    cleanWords: ['לֹא־תְקַלֵּל', 'חֵרֵשׁ', 'וְלִפְנֵי', 'עִוֵּר', 'לֹא', 'תִתֵּן', 'מִכְשֹׁל', 'וְיָרֵאתָ', 'מֵּאֱלֹהֶיךָ', 'אֲנִי', 'יְהוָה׃'],
    etnachtaIndex: 6,
    etnachtaWord: 'מִכְשֹׁל',
    explanation: 'החצי הראשון אוסר פגיעה בחלשים (חרש ועיוור), והחצי השני מציב את תביעת היראה: "ויראת מאלהיך אני ה\'".'
  },
  {
    id: 'vayikra-19-17',
    seferHe: 'ויקרא',
    sefer: 'Vayikra',
    perek: 19,
    perekHe: 'יט',
    pasuk: 17,
    pasukHe: 'יז',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'לֹֽא־תִשְׂנָ֥א אֶת־אָחִ֖יךָ בִּלְבָבֶ֑ךָ הוֹכֵ֤חַ תּוֹכִ֙יחַ֙ אֶת־עֲמִיתֶ֔ךָ וְלֹא־תִשָּׂ֥א עָלָ֖יו חֵֽטְא׃',
    textClean: 'לֹא־תִשְׂנָא אֶת־אָחִיךָ בִּלְבָבֶךָ הוֹכֵחַ תּוֹכִיחַ אֶת־עֲמִיתֶךָ וְלֹא־תִשָּׂא עָלָיו חֵטְא׃',
    wordsWithTeamim: ['לֹֽא־תִשְׂנָ֥א', 'אֶת־אָחִ֖יךָ', 'בִּלְבָבֶ֑ךָ', 'הוֹכֵ֤חַ', 'תּוֹכִ֙יחַ֙', 'אֶת־עֲמִיתֶ֔ךָ', 'וְלֹא־תִשָּׂ֥א', 'עָלָ֖יו', 'חֵֽטְא׃'],
    cleanWords: ['לֹא־תִשְׂנָא', 'אֶת־אָחִיךָ', 'בִּלְבָבֶךָ', 'הוֹכֵחַ', 'תּוֹכִיחַ', 'אֶת־עֲמִיתֶךָ', 'וְלֹא־תִשָּׂא', 'עָלָיו', 'חֵטְא׃'],
    etnachtaIndex: 2,
    etnachtaWord: 'בִּלְבָבֶךָ',
    explanation: 'החצי הראשון אוסר שנאה שבלב ("בלבבך"), והחצי השני מציע את הפתרון החיובי: "הוכח תוכיח את עמיתך...".'
  },
  {
    id: 'vayikra-19-18',
    seferHe: 'ויקרא',
    sefer: 'Vayikra',
    perek: 19,
    perekHe: 'יט',
    pasuk: 18,
    pasukHe: 'יח',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'לֹֽא־תִקֹּ֤ם וְלֹֽא־תִטֹּר֙ אֶת־בְּנֵ֣י עַמֶּ֔ךָ וְאָֽהַבְתָּ֥ לְרֵעֲךָ֖ כָּמ֑וֹךָ אֲנִ֖י יְהוָֽה׃',
    textClean: 'לֹא־תִקֹּם וְלֹא־תִטֹּר אֶת־בְּנֵי עַמֶּךָ וְאָהַבְתָּ לְרֵעֲךָ כָּמוֹךָ אֲנִי יְהוָה׃',
    wordsWithTeamim: ['לֹֽא־תִקֹּ֤ם', 'וְלֹֽא־תִטֹּר֙', 'אֶת־בְּנֵ֣י', 'עַמֶּ֔ךָ', 'וְאָֽהַבְתָּ֥', 'לְרֵעֲךָ֖', 'כָּמ֑וֹךָ', 'אֲנִ֖י', 'יְהוָֽה׃'],
    cleanWords: ['לֹא־תִקֹּם', 'וְלֹא־תִטֹּר', 'אֶת־בְּנֵי', 'עַמֶּךָ', 'וְאָהַבְתָּ', 'לְרֵעֲךָ', 'כָּמוֹךָ', 'אֲנִי', 'יְהוָה׃'],
    etnachtaIndex: 6,
    etnachtaWord: 'כָּמוֹךָ',
    explanation: 'החצי הראשון מגיע לשיאו בציווי "ואהבת לרעך כמוך", והחצי השני חותם בחותם המלכות: "אני ה\'".'
  },
  {
    id: 'vayikra-19-32',
    seferHe: 'ויקרא',
    sefer: 'Vayikra',
    perek: 19,
    perekHe: 'יט',
    pasuk: 32,
    pasukHe: 'לב',
    category: 'תורה',
    difficulty: 'קל',
    text: 'מִפְּנֵ֤י שֵׂיבָה֙ תָּק֔וּם וְהָדַרְתָּ֖ פְּנֵ֣י זָקֵ֑ן וְיָרֵ֥אתָ מֵּאֱלֹהֶ֖יךָ אֲנִ֥י יְהוָֽה׃',
    textClean: 'מִפְּנֵי שֵׂיבָה תָּקוּם וְהָדַרְתָּ פְּנֵי זָקֵן וְיָרֵאתָ מֵּאֱלֹהֶיךָ אֲנִי יְהוָה׃',
    wordsWithTeamim: ['מִפְּנֵ֤י', 'שֵׂיבָה֙', 'תָּק֔וּם', 'וְהָדַרְתָּ֖', 'פְּנֵ֣י', 'זָקֵ֑ן', 'וְיָרֵ֥אתָ', 'מֵּאֱלֹהֶ֖יךָ', 'אֲנִ֥י', 'יְהוָֽה׃'],
    cleanWords: ['מִפְּנֵי', 'שֵׂיבָה', 'תָּקוּם', 'וְהָדַרְתָּ', 'פְּנֵי', 'זָקֵן', 'וְיָרֵאתָ', 'מֵּאֱלֹהֶיךָ', 'אֲנִי', 'יְהוָה׃'],
    etnachtaIndex: 5,
    etnachtaWord: 'זָקֵן',
    explanation: 'החצי הראשון מצווה על כיבוד זקנים, והחצי השני מציב את היראה: "ויראת מאלהיך אני ה\'".'
  },
  {
    id: 'vayikra-25-10',
    seferHe: 'ויקרא',
    sefer: 'Vayikra',
    perek: 25,
    perekHe: 'כה',
    pasuk: 10,
    pasukHe: 'י',
    category: 'תורה',
    difficulty: 'מתקדם',
    text: 'וְקִדַּשְׁתֶּ֗ם אֵ֣ת שְׁנַ֤ת הַחֲמִשִּׁים֙ שָׁנָ֔ה וּקְרָאתֶ֥ם דְּר֛וֹר בָּאָ֖רֶץ לְכָל־יֹשְׁבֶ֑יהָ יוֹבֵ֥ל הִוא֙ תִּהְיֶ֣ה לָכֶ֔ם וְשַׁבְתֶּ֗ם אִ֚ישׁ אֶל־אֲחֻזָּת֔וֹ וְאִ֥ישׁ אֶל־מִשְׁפַּחְתּ֖וֹ תָּשֻֽׁבוּ׃',
    textClean: 'וְקִדַּשְׁתֶּם אֵת שְׁנַת הַחֲמִשִּׁים שָׁנָה וּקְרָאתֶם דְּרוֹר בָּאָרֶץ לְכָל־יֹשְׁבֶיהָ יוֹבֵל הִוא תִּהְיֶה לָכֶם וְשַׁבְתֶּם אִישׁ אֶל־אֲחֻזָּתוֹ וְאִישׁ אֶל־מִשְׁפַּחְתּוֹ תָּשֻׁבוּ׃',
    wordsWithTeamim: ['וְקִדַּשְׁתֶּ֗ם', 'אֵ֣ת', 'שְׁנַ֤ת', 'הַחֲמִשִּׁים֙', 'שָׁנָ֔ה', 'וּקְרָאתֶ֥ם', 'דְּר֛וֹר', 'בָּאָ֖רֶץ', 'לְכָל־יֹשְׁבֶ֑יהָ', 'יוֹבֵ֥ל', 'הִוא֙', 'תִּהְיֶ֣ה', 'לָכֶ֔ם', 'וְשַׁבְתֶּ֗ם', 'אִ֚ישׁ', 'אֶל־אֲחֻזָּת֔וֹ', 'וְאִ֥ישׁ', 'אֶל־מִשְׁפַּחְתּ֖וֹ', 'תָּשֻֽׁבוּ׃'],
    cleanWords: ['וְקִדַּשְׁתֶּם', 'אֵת', 'שְׁנַת', 'הַחֲמִשִּׁים', 'שָׁנָה', 'וּקְרָאתֶם', 'דְּרוֹר', 'בָּאָרֶץ', 'לְכָל־יֹשְׁבֶיהָ', 'יוֹבֵל', 'הִוא', 'תִּהְיֶה', 'לָכֶם', 'וְשַׁבְתֶּם', 'אִישׁ', 'אֶל־אֲחֻזָּתוֹ', 'וְאִישׁ', 'אֶל־מִשְׁפַּחְתּוֹ', 'תָּשֻׁבוּ׃'],
    etnachtaIndex: 8,
    etnachtaWord: 'לְכָל־יֹשְׁבֶיהָ',
    explanation: 'החצי הראשון מכריז על שנת היובל וקריאת דרור לכל יושבי הארץ, והחצי השני מפרט את השבת כל איש לאחוזתו ולמשפחתו.'
  },
  {
    id: 'bamidbar-6-24',
    seferHe: 'במדבר',
    sefer: 'Bamidbar',
    perek: 6,
    perekHe: 'ו',
    pasuk: 24,
    pasukHe: 'כד',
    category: 'תורה',
    difficulty: 'קל',
    text: 'יְבָרֶכְךָ֥ יְהוָ֖ה וְיִשְׁמְרֶֽךָ׃',
    textClean: 'יְבָרֶכְךָ יְהוָה וְיִשְׁמְרֶךָ׃',
    wordsWithTeamim: ['יְבָרֶכְךָ֥', 'יְהוָ֖ה', 'וְיִשְׁמְרֶֽךָ׃'],
    cleanWords: ['יְבָרֶכְךָ', 'יְהוָה', 'וְיִשְׁמְרֶךָ׃'],
    etnachtaIndex: -1,
    etnachtaWord: '',
    explanation: 'פסוק קצרצר ומיוחד ללא אתנחתא! טיפחא על "יהוה" וסילוק על "וישמרך".'
  },
  {
    id: 'bamidbar-6-25',
    seferHe: 'במדבר',
    sefer: 'Bamidbar',
    perek: 6,
    perekHe: 'ו',
    pasuk: 25,
    pasukHe: 'כה',
    category: 'תורה',
    difficulty: 'קל',
    text: 'יָאֵ֨ר יְהוָ֧ה ׀ פָּנָ֛יו אֵלֶ֖יךָ וִירֻחֻנֶּֽךָּ׃',
    textClean: 'יָאֵר יְהוָה פָּנָיו אֵלֶיךָ וִירֻחֻנֶּךָּ׃',
    wordsWithTeamim: ['יָאֵ֨ר', 'יְהוָ֧ה', '׀', 'פָּנָ֛יו', 'אֵלֶ֖יךָ', 'וִירֻחֻנֶּֽךָּ׃'],
    cleanWords: ['יָאֵר', 'יְהוָה', 'פָּנָיו', 'אֵלֶיךָ', 'וִירֻחֻנֶּךָּ׃'],
    etnachtaIndex: -1,
    etnachtaWord: '',
    explanation: 'פסוק ברכת כהנים ב\' ללא אתנחתא: תביר ב"פניו", טיפחא ב"אליך" וסילוק ב"ויחנך".'
  },
  {
    id: 'bamidbar-6-26',
    seferHe: 'במדבר',
    sefer: 'Bamidbar',
    perek: 6,
    perekHe: 'ו',
    pasuk: 26,
    pasukHe: 'כו',
    category: 'תורה',
    difficulty: 'קל',
    text: 'יִשָּׂ֨א יְהוָ֥ה ׀ פָּנָ֛יו אֵלֶ֖יךָ וְיָשֵׂ֥ם לְךָ֖ שָׁלֽוֹם׃',
    textClean: 'יִשָּׂא יְהוָה פָּנָיו אֵלֶיךָ וְיָשֵׂם לְךָ שָׁלוֹם׃',
    wordsWithTeamim: ['יִשָּׂ֨א', 'יְהוָ֥ה', '׀', 'פָּנָ֛יו', 'אֵלֶ֖יךָ', 'וְיָשֵׂ֥ם', 'לְךָ֖', 'שָׁלֽוֹם׃'],
    cleanWords: ['יִשָּׂא', 'יְהוָה', 'פָּנָיו', 'אֵלֶיךָ', 'וְיָשֵׂם', 'לְךָ', 'שָׁלוֹם׃'],
    etnachtaIndex: -1,
    etnachtaWord: '',
    explanation: 'פסוק ברכת כהנים ג\' ללא אתנחתא: חותם את הברכה בברכת השלום.'
  },
  {
    id: 'bamidbar-10-35',
    seferHe: 'במדבר',
    sefer: 'Bamidbar',
    perek: 10,
    perekHe: 'י',
    pasuk: 35,
    pasukHe: 'לה',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'וַיְהִ֛י בִּנְסֹ֥עַ הָאָרֹ֖ן וַיֹּ֣אמֶר מֹשֶׁ֑ה קוּמָ֣ה ׀ יְהוָ֗ה וְיָפֻ֙צוּ֙ אֹֽיְבֶ֔יךָ וְיָנֻ֥סוּ מְשַׂנְאֶ֖יךָ מִפָּנֶֽיךָ׃',
    textClean: 'וַיְהִי בִּנְסֹעַ הָאָרֹן וַיֹּאמֶר מֹשֶׁה קוּמָה יְהוָה וְיָפֻצוּ אֹיְבֶיךָ וְיָנֻסוּ מְשַׂנְאֶיךָ מִפָּנֶיךָ׃',
    wordsWithTeamim: ['וַיְהִ֛י', 'בִּנְסֹ֥עַ', 'הָאָרֹ֖ן', 'וַיֹּ֣אמֶר', 'מֹשֶׁ֑ה', 'קוּמָ֣ה', '׀', 'יְהוָ֗ה', 'וְיָפֻ֙צוּ֙', 'אֹֽיְבֶ֔יךָ', 'וְיָנֻ֥סוּ', 'מְשַׂנְאֶ֖יךָ', 'מִפָּנֶֽיךָ׃'],
    cleanWords: ['וַיְהִי', 'בִּנְסֹעַ', 'הָאָרֹן', 'וַיֹּאמֶר', 'מֹשֶׁה', 'קוּמָה', 'יְהוָה', 'וְיָפֻצוּ', 'אֹיְבֶיךָ', 'וְיָנֻסוּ', 'מְשַׂנְאֶיךָ', 'מִפָּנֶיךָ׃'],
    etnachtaIndex: 4,
    etnachtaWord: 'מֹשֶׁה',
    explanation: 'החצי הראשון מציג את נסיעת הארון וקריאת משה ("ויאמר משה"), והחצי השני כולל את התפילה: "קומה ה\' ויפצו איביך...".'
  },
  {
    id: 'bamidbar-10-36',
    seferHe: 'במדבר',
    sefer: 'Bamidbar',
    perek: 10,
    perekHe: 'י',
    pasuk: 36,
    pasukHe: 'לו',
    category: 'תורה',
    difficulty: 'קל',
    text: 'וּבְנֻחֹ֖ה יֹאמַ֑ר שׁוּבָ֣ה יְהוָ֔ה רִֽבְבוֹת יִרְכֵ֖י אַלְפֵ֥י יִשְׂרָאֵֽל׃',
    textClean: 'וּבְנֻחֹה יֹאמַר שׁוּבָה יְהוָה רִבְבוֹת יִרְכֵי אַלְפֵי יִשְׂרָאֵל׃',
    wordsWithTeamim: ['וּבְנֻחֹ֖ה', 'יֹאמַ֑ר', 'שׁוּבָ֣ה', 'יְהוָ֔ה', 'רִֽבְבוֹת', 'יִרְכֵ֖י', 'אַלְפֵ֥י', 'יִשְׂרָאֵֽל׃'],
    cleanWords: ['וּבְנֻחֹה', 'יֹאמַר', 'שׁוּבָה', 'יְהוָה', 'רִבְבוֹת', 'יִרְכֵי', 'אַלְפֵי', 'יִשְׂרָאֵל׃'],
    etnachtaIndex: 1,
    etnachtaWord: 'יֹאמַר',
    explanation: 'החצי הראשון מציג את חניית הארון ("ובנחה יאמר"), והחצי השני את תפילת השבת ה\' לרבבות אלפי ישראל.'
  },
  {
    id: 'bamidbar-23-10',
    seferHe: 'במדבר',
    sefer: 'Bamidbar',
    perek: 23,
    perekHe: 'כג',
    pasuk: 10,
    pasukHe: 'י',
    category: 'תורה',
    difficulty: 'מתקדם',
    text: 'מִ֤י מָנָה֙ עֲפַ֣ר יַעֲקֹ֔ב וּמִסְפָּ֖ר אֶת־רֹ֣בַע יִשְׂרָאֵ֑ל תָּמֹ֤ת נַפְשִׁי֙ מ֣וֹת יְשָׁרִ֔ים וּתְהִ֥י אַחֲרִיתִ֖י כָּמֹֽהוּ׃',
    textClean: 'מִי מָנָה עֲפַר יַעֲקֹב וּמִסְפָּר אֶת־רֹבַע יִשְׂרָאֵל תָּמֹת נַפְשִׁי מוֹת יְשָׁרִים וּתְהִי אַחֲרִיתִי כָּמֹהוּ׃',
    wordsWithTeamim: ['מִ֤י', 'מָנָה֙', 'עֲפַ֣ר', 'יַעֲקֹ֔ב', 'וּמִסְפָּ֖ר', 'אֶת־רֹ֣בַע', 'יִשְׂרָאֵ֑ל', 'תָּמֹ֤ת', 'נַפְשִׁי֙', 'מ֣וֹת', 'יְשָׁרִ֔ים', 'וּתְהִ֥י', 'אַחֲרִיתִ֖י', 'כָּמֹֽהוּ׃'],
    cleanWords: ['מִי', 'מָנָה', 'עֲפַר', 'יַעֲקֹב', 'וּמִסְפָּר', 'אֶת־רֹבַע', 'יִשְׂרָאֵל', 'תָּמֹת', 'נַפְשִׁי', 'מוֹת', 'יְשָׁרִים', 'וּתְהִי', 'אַחֲרִיתִי', 'כָּמֹהוּ׃'],
    etnachtaIndex: 6,
    etnachtaWord: 'יִשְׂרָאֵל',
    explanation: 'החצי הראשון מתפעל מריבוי עם ישראל, והחצי השני מביע את משאלת בלעם האישית: "תמת נפשי מות ישרים...".'
  },
  {
    id: 'bamidbar-24-5',
    seferHe: 'במדבר',
    sefer: 'Bamidbar',
    perek: 24,
    perekHe: 'כד',
    pasuk: 5,
    pasukHe: 'ה',
    category: 'תורה',
    difficulty: 'קל',
    text: 'מַה־טֹּ֥בוּ אֹהָלֶ֖יךָ יַעֲקֹ֑ב מִשְׁכְּנֹתֶ֖יךָ יִשְׂרָאֵֽל׃',
    textClean: 'מַה־טֹּבוּ אֹהָלֶיךָ יַעֲקֹב מִשְׁכְּנֹתֶיךָ יִשְׂרָאֵל׃',
    wordsWithTeamim: ['מַה־טֹּ֥בוּ', 'אֹהָלֶ֖יךָ', 'יַעֲקֹ֑ב', 'מִשְׁכְּנֹתֶ֖יךָ', 'יִשְׂרָאֵֽל׃'],
    cleanWords: ['מַה־טֹּבוּ', 'אֹהָלֶיךָ', 'יַעֲקֹב', 'מִשְׁכְּנֹתֶיךָ', 'יִשְׂרָאֵל׃'],
    etnachtaIndex: 2,
    etnachtaWord: 'יַעֲקֹב',
    explanation: 'תקבולת מושלמת: החצי הראשון מהלל את "אהליך יעקב", והחצי השני את "משכנתיך ישראל".'
  },
  {
    id: 'devarim-4-4',
    seferHe: 'דברים',
    sefer: 'Devarim',
    perek: 4,
    perekHe: 'ד',
    pasuk: 4,
    pasukHe: 'ד',
    category: 'תורה',
    difficulty: 'קל',
    text: 'וְאַתֶּם֙ הַדְּבֵקִ֔ים בַּיהוָ֖ה אֱלֹהֵיכֶ֑ם חַיִּ֥ים כֻּלְּכֶ֖ם הַיּֽוֹם׃',
    textClean: 'וְאַתֶּם הַדְּבֵקִים בַּיהוָה אֱלֹהֵיכֶם חַיִּים כֻּלְּכֶם הַיּוֹם׃',
    wordsWithTeamim: ['וְאַתֶּם֙', 'הַדְּבֵקִ֔ים', 'בַּיהוָ֖ה', 'אֱלֹהֵיכֶ֑ם', 'חַיִּ֥ים', 'כֻּלְּכֶ֖ם', 'הַיּֽוֹם׃'],
    cleanWords: ['וְאַתֶּם', 'הַדְּבֵקִים', 'בַּיהוָה', 'אֱלֹהֵיכֶם', 'חַיִּים', 'כֻּלְּכֶם', 'הַיּוֹם׃'],
    etnachtaIndex: 3,
    etnachtaWord: 'אֱלֹהֵיכֶם',
    explanation: 'החצי הראשון מגדיר את הדבקות בה\' אלוהיכם, והחצי השני מבטיח את החיים: "חיים כלכם היום".'
  },
  {
    id: 'devarim-4-39',
    seferHe: 'דברים',
    sefer: 'Devarim',
    perek: 4,
    perekHe: 'ד',
    pasuk: 39,
    pasukHe: 'לט',
    category: 'תורה',
    difficulty: 'מתקדם',
    text: 'וְיָדַעְתָּ֣ הַיּ֗וֹם וַהֲשֵׁבֹתָ֮ אֶל־לְבָבֶךָ֒ כִּ֤י יְהוָה֙ ה֣וּא הָֽאֱלֹהִ֔ים בַּשָּׁמַ֣יִם מִמַּ֔עַל וְעַל־הָאָ֖רֶץ מִתָּ֑חַת אֵ֖ין עֽוֹד׃',
    textClean: 'וְיָדַעְתָּ הַיּוֹם וַהֲשֵׁבֹתָ אֶל־לְבָבֶךָ כִּי יְהוָה הוּא הָאֱלֹהִים בַּשָּׁמַיִם מִמַּעַל וְעַל־הָאָרֶץ מִתָּחַת אֵין עוֹד׃',
    wordsWithTeamim: ['וְיָדַעְתָּ֣', 'הַיּ֗וֹם', 'וַהֲשֵׁבֹתָ֮', 'אֶל־לְבָבֶךָ֒', 'כִּ֤י', 'יְהוָה֙', 'ה֣וּא', 'הָֽאֱלֹהִ֔ים', 'בַּשָּׁמַ֣יִם', 'מִמַּ֔עַל', 'וְעַל־הָאָ֖רֶץ', 'מִתָּ֑חַת', 'אֵ֖ין', 'עֽוֹד׃'],
    cleanWords: ['וְיָדַעְתָּ', 'הַיּוֹם', 'וַהֲשֵׁבֹתָ', 'אֶל־לְבָבֶךָ', 'כִּי', 'יְהוָה', 'הוּא', 'הָאֱלֹהִים', 'בַּשָּׁמַיִם', 'מִמַּעַל', 'וְעַל־הָאָרֶץ', 'מִתָּחַת', 'אֵין', 'עוֹד׃'],
    etnachtaIndex: 11,
    etnachtaWord: 'מִתָּחַת',
    explanation: 'החצי הראשון מצהיר שה\' הוא האלוהים בשמים ובארץ, והחצי השני חותם בקביעה המוחלטת: "אין עוד".'
  },
  {
    id: 'devarim-6-4',
    seferHe: 'דברים',
    sefer: 'Devarim',
    perek: 6,
    perekHe: 'ו',
    pasuk: 4,
    pasukHe: 'ד',
    category: 'תורה',
    difficulty: 'קל',
    text: 'שְׁמַ֖ע יִשְׂרָאֵ֑ל יְהוָ֥ה אֱלֹהֵ֖ינוּ יְהוָ֥ה אֶחָֽד׃',
    textClean: 'שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד׃',
    wordsWithTeamim: ['שְׁמַ֖ע', 'יִשְׂרָאֵ֑ל', 'יְהוָ֥ה', 'אֱלֹהֵ֖ינוּ', 'יְהוָ֥ה', 'אֶחָֽד׃'],
    cleanWords: ['שְׁמַע', 'יִשְׂרָאֵל', 'יְהוָה', 'אֱלֹהֵינוּ', 'יְהוָה', 'אֶחָד׃'],
    etnachtaIndex: 1,
    etnachtaWord: 'יִשְׂרָאֵל',
    explanation: 'פסוק שמע ישראל: החצי הראשון פונה לישראל, והחצי השני מכריז על אחדות ה\'.'
  },
  {
    id: 'devarim-6-5',
    seferHe: 'דברים',
    sefer: 'Devarim',
    perek: 6,
    perekHe: 'ו',
    pasuk: 5,
    pasukHe: 'ה',
    category: 'תורה',
    difficulty: 'בינוני',
    text: 'וְאָ֣הַבְתָּ֔ אֵ֖ת יְהוָ֣ה אֱלֹהֶ֑יךָ בְּכָל־לְבָבְךָ֥ וּבְכָל־נַפְשְׁךָ֖ וּבְכָל־מְאֹדֶֽךָ׃',
    textClean: 'וְאָהַבְתָּ אֵת יְהוָה אֱלֹהֶיךָ בְּכָל־לְבָבְךָ וּבְכָל־נַפְשְׁךָ וּבְכָל־מְאֹדֶךָ׃',
    wordsWithTeamim: ['וְאָ֣הַבְתָּ֔', 'אֵ֖ת', 'יְהוָ֣ה', 'אֱלֹהֶ֑יךָ', 'בְּכָל־לְבָבְךָ֥', 'וּבְכָל־נַפְשְׁךָ֖', 'וּבְכָל־מְאֹדֶֽךָ׃'],
    cleanWords: ['וְאָהַבְתָּ', 'אֵת', 'יְהוָה', 'אֱלֹהֶיךָ', 'בְּכָל־לְבָבְךָ', 'וּבְכָל־נַפְשְׁךָ', 'וּבְכָל־מְאֹדֶךָ׃'],
    etnachtaIndex: 3,
    etnachtaWord: 'אֱלֹהֶיךָ',
    explanation: 'החצי הראשון מציב את מצוות האהבה ("ואהבת את ה\' אלהיך"), והחצי השני מפרט את אופן ההתמסרות בשלושת הכוחות.'
  },
  {
    id: 'devarim-8-3',
    seferHe: 'דברים',
    sefer: 'Devarim',
    perek: 8,
    perekHe: 'ח',
    pasuk: 3,
    pasukHe: 'ג',
    category: 'תורה',
    difficulty: 'מתקדם',
    text: 'וַֽיְעַנְּךָ֮ וַיַּרְעִבֶךָ֒ וַיַּֽאֲכִֽלְךָ֤ אֶת־הַמָּן֙ אֲשֶׁ֣ר לֹא־יָדַ֔עְתָּ וְלֹ֥א יָדְע֖וּן אֲבֹתֶ֑יךָ לְמַ֗עַן הוֹדִֽעֲךָ֙ כִּ֠י לֹ֣א עַל־הַלֶּ֤חֶם לְבַדּוֹ֙ יִחְיֶ֣ה הָֽאָדָ֔ם כִּ֛י עַל־כָּל־מוֹצָ֥א פִֽי־יְהוָ֖ה יִחְיֶ֥ה הָאָדָֽם׃',
    textClean: 'וַיְעַנְּךָ וַיַּרְעִבֶךָ וַיַּאֲכִלְךָ אֶת־הַמָּן אֲשֶׁר לֹא־יָדַעְתָּ וְלֹא יָדְעוּן אֲבֹתֶיךָ לְמַעַן הוֹדִעֲךָ כִּי לֹא עַל־הַלֶּחֶם לְבַדּוֹ יִחְיֶה הָאָדָם כִּי עַל־כָּל־מוֹצָא פִי־יְהוָה יִחְיֶה הָאָדָם׃',
    wordsWithTeamim: ['וַֽיְעַנְּךָ֮', 'וַיַּרְעִבֶךָ֒', 'וַיַּֽאֲכִֽלְךָ֤', 'אֶת־הַמָּן֙', 'אֲשֶׁ֣ר', 'לֹא־יָדַ֔עְתָּ', 'וְלֹ֥א', 'יָדְע֖וּן', 'אֲבֹתֶ֑יךָ', 'לְמַ֗עַן', 'הוֹדִֽעֲךָ֙', 'כִּ֠י', 'לֹ֣א', 'עַל־הַלֶּ֤חֶם', 'לְבַדּוֹ֙', 'יִחְיֶ֣ה', 'הָֽאָדָ֔ם', 'כִּ֛י', 'עַל־כָּל־מוֹצָ֥א', 'פִֽי־יְהוָ֖ה', 'יִחְיֶ֥ה', 'הָאָדָֽם׃'],
    cleanWords: ['וַיְעַנְּךָ', 'וַיַּרְעִבֶךָ', 'וַיַּאֲכִלְךָ', 'אֶת־הַמָּן', 'אֲשֶׁר', 'לֹא־יָדַעְתָּ', 'וְלֹא', 'יָדְעוּן', 'אֲבֹתֶיךָ', 'לְמַעַן', 'הוֹדִעֲךָ', 'כִּי', 'לֹא', 'עַל־הַלֶּחֶם', 'לְבַדּוֹ', 'יִחְיֶה', 'הָאָדָם', 'כִּי', 'עַל־כָּל־מוֹצָא', 'פִי־יְהוָה', 'יִחְיֶה', 'הָאָדָם׃'],
    etnachtaIndex: 8,
    etnachtaWord: 'אֲבֹתֶיךָ',
    explanation: 'החצי הראשון מזכיר את האכלת המן במדבר, והחצי השני מציג את הלקח הנצחי: "כי לא על הלחם לבדו יחיה האדם...".'
  },
  {
    id: 'devarim-10-12',
    seferHe: 'דברים',
    sefer: 'Devarim',
    perek: 10,
    perekHe: 'י',
    pasuk: 12,
    pasukHe: 'יב',
    category: 'תורה',
    difficulty: 'מתקדם',
    text: 'וְעַתָּה֙ יִשְׂרָאֵ֔ל מָ֚ה יְהוָ֣ה אֱלֹהֶ֔יךָ שֹׁאֵ֖ל מֵעִמָּ֑ךְ כִּ֣י אִם־לְיִרְאָ֞ה אֶת־יְהוָ֣ה אֱלֹהֶ֗יךָ לָלֶ֤כֶת בְּכָל־דְּרָכָיו֙ וּלְאַהֲבָ֣ה אֹת֔וֹ וְלַֽעֲבֹד֙ אֶת־יְהוָ֣ה אֱלֹהֶ֔יךָ בְּכָל־לְבָבְךָ֖ וּבְכָל־נַפְשֶֽׁךָ׃',
    textClean: 'וְעַתָּה יִשְׂרָאֵל מָה יְהוָה אֱלֹהֶיךָ שֹׁאֵל מֵעִמָּךְ כִּי אִם־לְיִרְאָה אֶת־יְהוָה אֱלֹהֶיךָ לָלֶכֶת בְּכָל־דְּרָכָיו וּלְאַהֲבָה אֹתוֹ וְלַעֲבֹד אֶת־יְהוָה אֱלֹהֶיךָ בְּכָל־לְבָבְךָ וּבְכָל־נַפְשֶׁךָ׃',
    wordsWithTeamim: ['וְעַתָּה֙', 'יִשְׂרָאֵ֔ל', 'מָ֚ה', 'יְהוָ֣ה', 'אֱלֹהֶ֔יךָ', 'שֹׁאֵ֖ל', 'מֵעִמָּ֑ךְ', 'כִּ֣י', 'אִם־לְיִרְאָ֞ה', 'אֶת־יְהוָ֣ה', 'אֱלֹהֶ֗יךָ', 'לָלֶ֤כֶת', 'בְּכָל־דְּרָכָיו֙', 'וּלְאַהֲבָ֣ה', 'אֹת֔וֹ', 'וְלַֽעֲבֹד֙', 'אֶת־יְהוָ֣ה', 'אֱלֹהֶ֔יךָ', 'בְּכָל־לְבָבְךָ֖', 'וּבְכָל־נַפְשֶֽׁךָ׃'],
    cleanWords: ['וְעַתָּה', 'יִשְׂרָאֵל', 'מָה', 'יְהוָה', 'אֱלֹהֶיךָ', 'שֹׁאֵל', 'מֵעִמָּךְ', 'כִּי', 'אִם־לְיִרְאָה', 'אֶת־יְהוָה', 'אֱלֹהֶיךָ', 'לָלֶכֶת', 'בְּכָל־דְּרָכָיו', 'וּלְאַהֲבָה', 'אֹתוֹ', 'וְלַעֲבֹד', 'אֶת־יְהוָה', 'אֱלֹהֶיךָ', 'בְּכָל־לְבָבְךָ', 'וּבְכָל־נַפְשֶׁךָ׃'],
    etnachtaIndex: 6,
    etnachtaWord: 'מֵעִמָּךְ',
    explanation: 'החצי הראשון שואל "מה ה\' אלהיך שאל מעמך", והחצי השני מפרט את חמשת עיקרי עבודת ה\'.'
  },
  {
    id: 'devarim-16-20',
    seferHe: 'דברים',
    sefer: 'Devarim',
    perek: 16,
    perekHe: 'טז',
    pasuk: 20,
    pasukHe: 'כ',
    category: 'תורה',
    difficulty: 'קל',
    text: 'צֶ֥דֶק צֶ֖דֶק תִּרְדֹּ֑ף לְמַ֤עַן תִּֽחְיֶה֙ וְיָרַשְׁתָּ֣ אֶת־הָאָ֔רֶץ אֲשֶׁר־יְהוָ֥ה אֱלֹהֶ֖יךָ נֹתֵ֥ן לָֽךְ׃',
    textClean: 'צֶדֶק צֶדֶק תִּרְדֹּף לְמַעַן תִּחְיֶה וְיָרַשְׁתָּ אֶת־הָאָרֶץ אֲשֶׁר־יְהוָה אֱלֹהֶיךָ נֹתֵן לָךְ׃',
    wordsWithTeamim: ['צֶ֥דֶק', 'צֶ֖דֶק', 'תִּרְדֹּ֑ף', 'לְמַ֤עַן', 'תִּֽחְיֶה֙', 'וְיָרַשְׁתָּ֣', 'אֶת־הָאָ֔רֶץ', 'אֲשֶׁר־יְהוָ֥ה', 'אֱלֹהֶ֖יךָ', 'נֹתֵ֥ן', 'לָֽךְ׃'],
    cleanWords: ['צֶדֶק', 'צֶדֶק', 'תִּרְדֹּף', 'לְמַעַן', 'תִּחְיֶה', 'וְיָרַשְׁתָּ', 'אֶת־הָאָרֶץ', 'אֲשֶׁר־יְהוָה', 'אֱלֹהֶיךָ', 'נֹתֵן', 'לָךְ׃'],
    etnachtaIndex: 2,
    etnachtaWord: 'תִּרְדֹּף',
    explanation: 'החצי הראשון מציב את הצו התקיף: "צדק צדק תרדף", והחצי השני מבטיח את התוצאה: "למען תחיה וירשת את הארץ...".'
  },
  {
    id: 'devarim-30-11',
    seferHe: 'דברים',
    sefer: 'Devarim',
    perek: 30,
    perekHe: 'ל',
    pasuk: 11,
    pasukHe: 'יא',
    category: 'תורה',
    difficulty: 'קל',
    text: 'כִּ֚י הַמִּצְוָ֣ה הַזֹּ֔את אֲשֶׁ֛ר אָנֹכִ֥י מְצַוְּךָ֖ הַיּ֑וֹם לֹֽא־נִפְלֵאת֥ הִוא֙ מִמְּךָ֔ וְלֹ֥א רְחֹקָ֖ה הִֽוא׃',
    textClean: 'כִּי הַמִּצְוָה הַזֹּאת אֲשֶׁר אָנֹכִי מְצַוְּךָ הַיּוֹם לֹא־נִפְלֵאת הִוא מִמְּךָ וְלֹא רְחֹקָה הִוא׃',
    wordsWithTeamim: ['כִּ֚י', 'הַמִּצְוָ֣ה', 'הַזֹּ֔את', 'אֲשֶׁ֛ר', 'אָנֹכִ֥י', 'מְצַוְּךָ֖', 'הַיּ֑וֹם', 'לֹֽא־נִפְלֵאת֥', 'הִוא֙', 'מִמְּךָ֔', 'וְלֹ֥א', 'רְחֹקָ֖ה', 'הִֽוא׃'],
    cleanWords: ['כִּי', 'הַמִּצְוָה', 'הַזֹּאת', 'אֲשֶׁר', 'אָנֹכִי', 'מְצַוְּךָ', 'הַיּוֹם', 'לֹא־נִפְלֵאת', 'הִוא', 'מִמְּךָ', 'וְלֹא', 'רְחֹקָה', 'הִוא׃'],
    etnachtaIndex: 6,
    etnachtaWord: 'הַיּוֹם',
    explanation: 'החצי הראשון מגדיר את המצווה המדוברת, והחצי השני מדגיש את נגישותה: "לא נפלאת הוא ממך ולא רחוקה הוא".'
  },
  {
    id: 'devarim-30-14',
    seferHe: 'דברים',
    sefer: 'Devarim',
    perek: 30,
    perekHe: 'ל',
    pasuk: 14,
    pasukHe: 'יד',
    category: 'תורה',
    difficulty: 'קל',
    text: 'כִּֽי־קָר֥וֹב אֵלֶ֛יךָ הַדָּבָ֖ר מְאֹ֑ד בְּפִ֥יךָ וּבִֽלְבָבְךָ֖ לַעֲשֹׂתֽוֹ׃',
    textClean: 'כִּי־קָרוֹב אֵלֶיךָ הַדָּבָר מְאֹד בְּפִיךָ וּבִלְבָבְךָ לַעֲשֹׂתוֹ׃',
    wordsWithTeamim: ['כִּֽי־קָר֥וֹב', 'אֵלֶ֛יךָ', 'הַדָּבָ֖ר', 'מְאֹ֑ד', 'בְּפִ֥יךָ', 'וּבִֽלְבָבְךָ֖', 'לַעֲשֹׂתֽוֹ׃'],
    cleanWords: ['כִּי־קָרוֹב', 'אֵלֶיךָ', 'הַדָּבָר', 'מְאֹד', 'בְּפִיךָ', 'וּבִלְבָבְךָ', 'לַעֲשֹׂתוֹ׃'],
    etnachtaIndex: 3,
    etnachtaWord: 'מְאֹד',
    explanation: 'החצי הראשון מצהיר "כי קרוב אליך הדבר מאד", והחצי השני מפרט היכן: "בפיך ובלבבך לעשתו".'
  },
  {
    id: 'devarim-33-1',
    seferHe: 'דברים',
    sefer: 'Devarim',
    perek: 33,
    perekHe: 'לג',
    pasuk: 1,
    pasukHe: 'א',
    category: 'תורה',
    difficulty: 'קל',
    text: 'וְזֹ֣את הַבְּרָכָ֗ה אֲשֶׁ֨ר בֵּרַ֥ךְ מֹשֶׁ֛ה אִ֥ישׁ הָאֱלֹהִ֖ים אֶת־בְּנֵ֣י יִשְׂרָאֵ֑ל לִפְנֵ֖י מוֹתֽוֹ׃',
    textClean: 'וְזֹאת הַבְּרָכָה אֲשֶׁר בֵּרַךְ מֹשֶׁה אִישׁ הָאֱלֹהִים אֶת־בְּנֵי יִשְׂרָאֵל לִפְנֵי מוֹתוֹ׃',
    wordsWithTeamim: ['וְזֹ֣את', 'הַבְּרָכָ֗ה', 'אֲשֶׁ֨ר', 'בֵּרַ֥ךְ', 'מֹשֶׁ֛ה', 'אִ֥ישׁ', 'הָאֱלֹהִ֖ים', 'אֶת־בְּנֵ֣י', 'יִשְׂרָאֵ֑ל', 'לִפְנֵ֖י', 'מוֹתֽוֹ׃'],
    cleanWords: ['וְזֹאת', 'הַבְּרָכָה', 'אֲשֶׁר', 'בֵּרַךְ', 'מֹשֶׁה', 'אִישׁ', 'הָאֱלֹהִים', 'אֶת־בְּנֵי', 'יִשְׂרָאֵל', 'לִפְנֵי', 'מוֹתוֹ׃'],
    etnachtaIndex: 8,
    etnachtaWord: 'יִשְׂרָאֵל',
    explanation: 'החצי הראשון מציג את הברכה שבירך משה איש האלוהים את ישראל, והחצי השני מציין את מועדה: "לפני מותו".'
  },
  {
    id: 'yehoshua-1-8',
    seferHe: 'יהושע',
    sefer: 'Yehoshua',
    perek: 1,
    perekHe: 'א',
    pasuk: 8,
    pasukHe: 'ח',
    category: 'נביאים',
    difficulty: 'מתקדם',
    text: 'לֹֽא־יָמ֡וּשׁ סֵפֶר֩ הַתּוֹרָ֨ה הַזֶּ֜ה מִפִּ֗יךָ וְהָגִ֤יתָ בּוֹ֙ יוֹמָ֣ם וָלַ֔יְלָה לְמַ֙עַן֙ תִּשְׁמֹ֣ר לַעֲשׂ֔וֹת כְּכָל־הַכָּת֖וּב בּ֑וֹ כִּי־אָ֛ז תַּצְלִ֥יחַ אֶת־דְּרָכֶ֖ךָ וְאָ֥ז תַּשְׂכִּֽיל׃',
    textClean: 'לֹא־יָמוּשׁ סֵפֶר הַתּוֹרָה הַזֶּה מִפִּיךָ וְהָגִיתָ בּוֹ יוֹמָם וָלַיְלָה לְמַעַן תִּשְׁמֹר לַעֲשׂוֹת כְּכָל־הַכָּתוּב בּוֹ כִּי־אָז תַּצְלִיחַ אֶת־דְּרָכֶךָ וְאָז תַּשְׂכִּיל׃',
    wordsWithTeamim: ['לֹֽא־יָמ֡וּשׁ', 'סֵפֶר֩', 'הַתּוֹרָ֨ה', 'הַזֶּ֜ה', 'מִפִּ֗יךָ', 'וְהָגִ֤יתָ', 'בּוֹ֙', 'יוֹמָ֣ם', 'וָלַ֔יְלָה', 'לְמַ֙עַן֙', 'תִּשְׁמֹ֣ר', 'לַעֲשׂ֔וֹת', 'כְּכָל־הַכָּת֖וּב', 'בּ֑וֹ', 'כִּי־אָ֛ז', 'תַּצְלִ֥יחַ', 'אֶת־דְּרָכֶ֖ךָ', 'וְאָ֥ז', 'תַּשְׂכִּֽיל׃'],
    cleanWords: ['לֹא־יָמוּשׁ', 'סֵפֶר', 'הַתּוֹרָה', 'הַזֶּה', 'מִפִּיךָ', 'וְהָגִיתָ', 'בּוֹ', 'יוֹמָם', 'וָלַיְלָה', 'לְמַעַן', 'תִּשְׁמֹר', 'לַעֲשׂוֹת', 'כְּכָל־הַכָּתוּב', 'בּוֹ', 'כִּי־אָז', 'תַּצְלִיחַ', 'אֶת־דְּרָכֶךָ', 'וְאָז', 'תַּשְׂכִּיל׃'],
    etnachtaIndex: 13,
    etnachtaWord: 'בּוֹ',
    explanation: 'החצי הראשון מצווה על לימוד התורה ושמירתה, והחצי השני מבטיח את ההצלחה וההשכלה הנובעות מכך.'
  },
  {
    id: 'yehoshua-1-9',
    seferHe: 'יהושע',
    sefer: 'Yehoshua',
    perek: 1,
    perekHe: 'א',
    pasuk: 9,
    pasukHe: 'ט',
    category: 'נביאים',
    difficulty: 'בינוני',
    text: 'הֲל֤וֹא צִוִּיתִ֙יךָ֙ חֲזַ֣ק וֶאֱמָ֔ץ אַֽל־תַּעֲרֹ֖ץ וְאַל־תֵּחָ֑ת כִּ֤י עִמְּךָ֙ יְהוָ֣ה אֱלֹהֶ֔יךָ בְּכֹ֖ל אֲשֶׁ֥ר תֵּלֵֽךְ׃',
    textClean: 'הֲלוֹא צִוִּיתִיךָ חֲזַק וֶאֱמָץ אַל־תַּעֲרֹץ וְאַל־תֵּחָת כִּי עִמְּךָ יְהוָה אֱלֹהֶיךָ בְּכֹל אֲשֶׁר תֵּלֵךְ׃',
    wordsWithTeamim: ['הֲל֤וֹא', 'צִוִּיתִ֙יךָ֙', 'חֲזַ֣ק', 'וֶאֱמָ֔ץ', 'אַֽל־תַּעֲרֹ֖ץ', 'וְאַל־תֵּחָ֑ת', 'כִּ֤י', 'עִמְּךָ֙', 'יְהוָ֣ה', 'אֱלֹהֶ֔יךָ', 'בְּכֹ֖ל', 'אֲשֶׁ֥ר', 'תֵּלֵֽךְ׃'],
    cleanWords: ['הֲלוֹא', 'צִוִּיתִיךָ', 'חֲזַק', 'וֶאֱמָץ', 'אַל־תַּעֲרֹץ', 'וְאַל־תֵּחָת', 'כִּי', 'עִמְּךָ', 'יְהוָה', 'אֱלֹהֶיךָ', 'בְּכֹל', 'אֲשֶׁר', 'תֵּלֵךְ׃'],
    etnachtaIndex: 5,
    etnachtaWord: 'וְאַל־תֵּחָת',
    explanation: 'החצי הראשון כולל את העידוד "חזק ואמץ אל תערץ ואל תחת", והחצי השני מנמק: "כי עמך ה\' אלהיך בכל אשר תלך".'
  },
  {
    id: 'yeshayahu-1-2',
    seferHe: 'ישעיהו',
    sefer: 'Yeshayahu',
    perek: 1,
    perekHe: 'א',
    pasuk: 2,
    pasukHe: 'ב',
    category: 'נביאים',
    difficulty: 'קל',
    text: 'שִׁמְע֤וּ שָׁמַ֙יִם֙ וְהַאֲזִ֣ינִי אֶ֔רֶץ כִּ֥י יְהוָ֖ה דִּבֵּ֑ר בָּנִים֙ גִּדַּ֣לְתִּי וְרוֹמַ֔מְתִּי וְהֵ֖ם פָּ֥שְׁעוּ בִֽי׃',
    textClean: 'שִׁמְעוּ שָׁמַיִם וְהַאֲזִינִי אֶרֶץ כִּי יְהוָה דִּבֵּר בָּנִים גִּדַּלְתִּי וְרוֹמַמְתִּי וְהֵם פָּשְׁעוּ בִי׃',
    wordsWithTeamim: ['שִׁמְע֤וּ', 'שָׁמַ֙יִם֙', 'וְהַאֲזִ֣ינִי', 'אֶ֔רֶץ', 'כִּ֥י', 'יְהוָ֖ה', 'דִּבֵּ֑ר', 'בָּנִים֙', 'גִּדַּ֣לְתִּי', 'וְרוֹמַ֔מְתִּי', 'וְהֵ֖ם', 'פָּ֥שְׁעוּ', 'בִֽי׃'],
    cleanWords: ['שִׁמְעוּ', 'שָׁמַיִם', 'וְהַאֲזִינִי', 'אֶרֶץ', 'כִּי', 'יְהוָה', 'דִּבֵּר', 'בָּנִים', 'גִּדַּלְתִּי', 'וְרוֹמַמְתִּי', 'וְהֵם', 'פָּשְׁעוּ', 'בִי׃'],
    etnachtaIndex: 6,
    etnachtaWord: 'דִּבֵּר',
    explanation: 'החצי הראשון קורא לעדות השמים והארץ, והחצי השני מציג את תלונת ה\': "בנים גדלתי ורוממתי והם פשעו בי".'
  },
  {
    id: 'yeshayahu-2-3',
    seferHe: 'ישעיהו',
    sefer: 'Yeshayahu',
    perek: 2,
    perekHe: 'ב',
    pasuk: 3,
    pasukHe: 'ג',
    category: 'נביאים',
    difficulty: 'בינוני',
    text: 'וְֽהָלְכ֞וּ עַמִּ֣ים רַבִּ֗ים וְאָמְרוּ֙ לְכ֣וּ ׀ וְנַעֲלֶ֣ה אֶל־הַר־יְהוָ֗ה אֶל־בֵּית֙ אֱלֹהֵ֣י יַעֲקֹ֔ב וְיֹרֵ֙נוּ֙ מִדְּרָכָ֔יו וְנֵלְכָ֖ה בְּאֹרְחֹתָ֑יו כִּ֤י מִצִּיּוֹן֙ תֵּצֵ֣א תוֹרָ֔ה וּדְבַר־יְהוָ֖ה מִירוּשָׁלִָֽם׃',
    textClean: 'וְהָלְכוּ עַמִּים רַבִּים וְאָמְרוּ לְכוּ וְנַעֲלֶה אֶל־הַר־יְהוָה אֶל־בֵּית אֱלֹהֵי יַעֲקֹב וְיֹרֵנוּ מִדְּרָכָיו וְנֵלְכָה בְּאֹרְחֹתָיו כִּי מִצִּיּוֹן תֵּצֵא תוֹרָה וּדְבַר־יְהוָה מִירוּשָׁלִָם׃',
    wordsWithTeamim: ['וְֽהָלְכ֞וּ', 'עַמִּ֣ים', 'רַבִּ֗ים', 'וְאָמְרוּ֙', 'לְכ֣וּ', '׀', 'וְנַעֲלֶ֣ה', 'אֶל־הַר־יְהוָ֗ה', 'אֶל־בֵּית֙', 'אֱלֹהֵ֣י', 'יַעֲקֹ֔ב', 'וְיֹרֵ֙נוּ֙', 'מִדְּרָכָ֔יו', 'וְנֵלְכָ֖ה', 'בְּאֹרְחֹתָ֑יו', 'כִּ֤י', 'מִצִּיּוֹן֙', 'תֵּצֵ֣א', 'תוֹרָ֔ה', 'וּדְבַר־יְהוָ֖ה', 'מִירוּשָׁלִָֽם׃'],
    cleanWords: ['וְהָלְכוּ', 'עַמִּים', 'רַבִּים', 'וְאָמְרוּ', 'לְכוּ', 'וְנַעֲלֶה', 'אֶל־הַר־יְהוָה', 'אֶל־בֵּית', 'אֱלֹהֵי', 'יַעֲקֹב', 'וְיֹרֵנוּ', 'מִדְּרָכָיו', 'וְנֵלְכָה', 'בְּאֹרְחֹתָיו', 'כִּי', 'מִצִּיּוֹן', 'תֵּצֵא', 'תוֹרָה', 'וּדְבַר־יְהוָה', 'מִירוּשָׁלִָם׃'],
    etnachtaIndex: 14,
    etnachtaWord: 'כִּי',
    explanation: 'החצי הראשון מתאר את עליית העמים ללמוד דרכי ה\', והחצי השני חותם בפסוק הנודע: "כי מציון תצא תורה ודבר ה\' מירושלם".'
  },
  {
    id: 'yeshayahu-2-4',
    seferHe: 'ישעיהו',
    sefer: 'Yeshayahu',
    perek: 2,
    perekHe: 'ב',
    pasuk: 4,
    pasukHe: 'ד',
    category: 'נביאים',
    difficulty: 'מתקדם',
    text: 'וְשָׁפַט֙ בֵּ֣ין הַגּוֹיִ֔ם וְהוֹכִ֖יחַ לְעַמִּ֣ים רַבִּ֑ים וְכִתְּת֨וּ חַרְבוֹתָ֜ם לְאִתִּ֗ים וַחֲנִיתֽוֹתֵיהֶם֙ לְמַזְמֵר֔וֹת לֹא־יִשָּׂ֨א ג֤וֹי אֶל־גּוֹי֙ חֶ֔רֶב וְלֹֽא־יִלְמְד֥וּ ע֖וֹד מִלְחָמָֽה׃',
    textClean: 'וְשָׁפַט בֵּין הַגּוֹיִם וְהוֹכִיחַ לְעַמִּים רַבִּים וְכִתְּתוּ חַרְבוֹתָם לְאִתִּים וַחֲנִיתוֹתֵיהֶם לְמַזְמֵרוֹת לֹא־יִשָּׂא גוֹי אֶל־גּוֹי חֶרֶב וְלֹא־יִלְמְדוּ עוֹד מִלְחָמָה׃',
    wordsWithTeamim: ['וְשָׁפַט֙', 'בֵּ֣ין', 'הַגּוֹיִ֔ם', 'וְהוֹכִ֖יחַ', 'לְעַמִּ֣ים', 'רַבִּ֑ים', 'וְכִתְּת֨וּ', 'חַרְבוֹתָ֜ם', 'לְאִתִּ֗ים', 'וַחֲנִיתֽוֹתֵיהֶם֙', 'לְמַזְמֵר֔וֹת', 'לֹא־יִשָּׂ֨א', 'ג֤וֹי', 'אֶל־גּוֹי֙', 'חֶ֔רֶב', 'וְלֹֽא־יִלְמְד֥וּ', 'ע֖וֹד', 'מִלְחָמָֽה׃'],
    cleanWords: ['וְשָׁפַט', 'בֵּין', 'הַגּוֹיִם', 'וְהוֹכִיחַ', 'לְעַמִּים', 'רַבִּים', 'וְכִתְּתוּ', 'חַרְבוֹתָם', 'לְאִתִּים', 'וַחֲנִיתוֹתֵיהֶם', 'לְמַזְמֵרוֹת', 'לֹא־יִשָּׂא', 'גוֹי', 'אֶל־גּוֹי', 'חֶרֶב', 'וְלֹא־יִלְמְדוּ', 'עוֹד', 'מִלְחָמָה׃'],
    etnachtaIndex: 5,
    etnachtaWord: 'רַבִּים',
    explanation: 'החצי הראשון מתאר את משפט ה\' בין הגוים, והחצי השני את השלום העולמי: "וכתתו חרבותם לאתים...".'
  },
  {
    id: 'yeshayahu-6-3',
    seferHe: 'ישעיהו',
    sefer: 'Yeshayahu',
    perek: 6,
    perekHe: 'ו',
    pasuk: 3,
    pasukHe: 'ג',
    category: 'נביאים',
    difficulty: 'קל',
    text: 'וְקָרָ֨א זֶ֤ה אֶל־זֶה֙ וְאָמַ֔ר קָד֧וֹשׁ ׀ קָד֛וֹשׁ קָד֖וֹשׁ יְהוָ֣ה צְבָא֑וֹת מְלֹ֥א כָל־הָאָ֖רֶץ כְּבוֹדֽוֹ׃',
    textClean: 'וְקָרָא זֶה אֶל־זֶה וְאָמַר קָדוֹשׁ קָדוֹשׁ קָדוֹשׁ יְהוָה צְבָאוֹת מְלֹא כָל־הָאָרֶץ כְּבוֹדוֹ׃',
    wordsWithTeamim: ['וְקָרָ֨א', 'זֶ֤ה', 'אֶל־זֶה֙', 'וְאָמַ֔ר', 'קָד֧וֹשׁ', '׀', 'קָד֛וֹשׁ', 'קָד֖וֹשׁ', 'יְהוָ֣ה', 'צְבָא֑וֹת', 'מְלֹ֥א', 'כָל־הָאָ֖רֶץ', 'כְּבוֹדֽוֹ׃'],
    cleanWords: ['וְקָרָא', 'זֶה', 'אֶל־זֶה', 'וְאָמַר', 'קָדוֹשׁ', 'קָדוֹשׁ', 'קָדוֹשׁ', 'יְהוָה', 'צְבָאוֹת', 'מְלֹא', 'כָל־הָאָרֶץ', 'כְּבוֹדוֹ׃'],
    etnachtaIndex: 9,
    etnachtaWord: 'מְלֹא',
    explanation: 'קדושת המלאכים: החצי הראשון קורא "קדוש קדוש קדוש ה\' צבאות", והחצי השני משלים: "מלא כל הארץ כבודו".'
  },
  {
    id: 'yeshayahu-40-1',
    seferHe: 'ישעיהו',
    sefer: 'Yeshayahu',
    perek: 40,
    perekHe: 'מ',
    pasuk: 1,
    pasukHe: 'א',
    category: 'נביאים',
    difficulty: 'קל',
    text: 'נַחֲמ֥וּ נַחֲמ֖וּ עַמִּ֑י יֹאמַ֖ר אֱלֹהֵיכֶֽם׃',
    textClean: 'נַחֲמוּ נַחֲמוּ עַמִּי יֹאמַר אֱלֹהֵיכֶם׃',
    wordsWithTeamim: ['נַחֲמ֥וּ', 'נַחֲמ֖וּ', 'עַמִּ֑י', 'יֹאמַ֖ר', 'אֱלֹהֵיכֶֽם׃'],
    cleanWords: ['נַחֲמוּ', 'נַחֲמוּ', 'עַמִּי', 'יֹאמַר', 'אֱלֹהֵיכֶם׃'],
    etnachtaIndex: 2,
    etnachtaWord: 'עַמִּי',
    explanation: 'פסוק הנחמה: החצי הראשון קורא "נחמו נחמו עמי", והחצי השני מייחס את הדברים: "יאמר אלהיכם".'
  },
  {
    id: 'yeshayahu-55-6',
    seferHe: 'ישעיהו',
    sefer: 'Yeshayahu',
    perek: 55,
    perekHe: 'נה',
    pasuk: 6,
    pasukHe: 'ו',
    category: 'נביאים',
    difficulty: 'קל',
    text: 'דִּרְשׁ֥וּ יְהוָ֖ה בְּהִמָּצְא֑וֹ קְרָאֻ֖הוּ בִּֽהְיוֹת֥וֹ קָרֽוֹב׃',
    textClean: 'דִּרְשׁוּ יְהוָה בְּהִמָּצְאוֹ קְרָאֻהוּ בִּהְיוֹתוֹ קָרוֹב׃',
    wordsWithTeamim: ['דִּרְשׁ֥וּ', 'יְהוָ֖ה', 'בְּהִמָּצְא֑וֹ', 'קְרָאֻ֖הוּ', 'בִּֽהְיוֹת֥וֹ', 'קָרֽוֹב׃'],
    cleanWords: ['דִּרְשׁוּ', 'יְהוָה', 'בְּהִמָּצְאוֹ', 'קְרָאֻהוּ', 'בִּהְיוֹתוֹ', 'קָרוֹב׃'],
    etnachtaIndex: 2,
    etnachtaWord: 'בְּהִמָּצְאוֹ',
    explanation: 'תקבולת מושלמת: החצי הראשון קורא "דרשו ה\' בהמצאו", והחצי השני "קראהו בהיותו קרוב".'
  },
  {
    id: 'yirmiyahu-9-22',
    seferHe: 'ירמיהו',
    sefer: 'Yirmiyahu',
    perek: 9,
    perekHe: 'ט',
    pasuk: 22,
    pasukHe: 'כב',
    category: 'נביאים',
    difficulty: 'בינוני',
    text: 'כֹּ֣ה ׀ אָמַ֣ר יְהוָ֗ה אַל־יִתְהַלֵּ֤ל חָכָם֙ בְּחָכְמָת֔וֹ וְאַל־יִתְהַלֵּ֥ל הַגִּבּ֖וֹר בִּגְבֽוּרָת֑וֹ אַל־יִתְהַלֵּ֥ל עָשִׁ֖יר בְּעָשְׁרֽוֹ׃',
    textClean: 'כֹּה אָמַר יְהוָה אַל־יִתְהַלֵּל חָכָם בְּחָכְמָתוֹ וְאַל־יִתְהַלֵּל הַגִּבּוֹר בִּגְבוּרָתוֹ אַל־יִתְהַלֵּל עָשִׁיר בְּעָשְׁרוֹ׃',
    wordsWithTeamim: ['כֹּ֣ה', '׀', 'אָמַ֣ר', 'יְהוָ֗ה', 'אַל־יִתְהַלֵּ֤ל', 'חָכָם֙', 'בְּחָכְמָת֔וֹ', 'וְאַל־יִתְהַלֵּ֥ל', 'הַגִּבּ֖וֹר', 'בִּגְבֽוּרָת֑וֹ', 'אַל־יִתְהַלֵּ֥ל', 'עָשִׁ֖יר', 'בְּעָשְׁרֽוֹ׃'],
    cleanWords: ['כֹּה', 'אָמַר', 'יְהוָה', 'אַל־יִתְהַלֵּל', 'חָכָם', 'בְּחָכְמָתוֹ', 'וְאַל־יִתְהַלֵּל', 'הַגִּבּוֹר', 'בִּגְבוּרָתוֹ', 'אַל־יִתְהַלֵּל', 'עָשִׁיר', 'בְּעָשְׁרוֹ׃'],
    etnachtaIndex: 9,
    etnachtaWord: 'אַל־יִתְהַלֵּל',
    explanation: 'החצי הראשון שולל התהללות בחכמה ובגבורה, והחצי השני משלים בשלילת ההתהללות בעושר.'
  },
  {
    id: 'yirmiyahu-9-23',
    seferHe: 'ירמיהו',
    sefer: 'Yirmiyahu',
    perek: 9,
    perekHe: 'ט',
    pasuk: 23,
    pasukHe: 'כג',
    category: 'נביאים',
    difficulty: 'מתקדם',
    text: 'כִּ֣י אִם־בְּזֹ֞את יִתְהַלֵּ֣ל הַמִּתְהַלֵּ֗ל הַשְׂכֵּל֮ וְיָדֹ֣עַ אוֹתִי֒ כִּ֚י אֲנִ֣י יְהוָ֔ה עֹ֥שֶׂה חֶ֛סֶד מִשְׁפָּ֥ט וּצְדָקָ֖ה בָּאָ֑רֶץ כִּֽי־בְאֵ֥לֶּה חָפַ֖צְתִּי נְאֻם־יְהוָֽה׃',
    textClean: 'כִּי אִם־בְּזֹאת יִתְהַלֵּל הַמִּתְהַלֵּל הַשְׂכֵּל וְיָדֹעַ אוֹתִי כִּי אֲנִי יְהוָה עֹשֶׂה חֶסֶד מִשְׁפָּט וּצְדָקָה בָּאָרֶץ כִּי־בְאֵלֶּה חָפַצְתִּי נְאֻם־יְהוָה׃',
    wordsWithTeamim: ['כִּ֣י', 'אִם־בְּזֹ֞את', 'יִתְהַלֵּ֣ל', 'הַמִּתְהַלֵּ֗ל', 'הַשְׂכֵּל֮', 'וְיָדֹ֣עַ', 'אוֹתִי֒', 'כִּ֚י', 'אֲנִ֣י', 'יְהוָ֔ה', 'עֹ֥שֶׂה', 'חֶ֛סֶד', 'מִשְׁפָּ֥ט', 'וּצְדָקָ֖ה', 'בָּאָ֑רֶץ', 'כִּֽי־בְאֵ֥לֶּה', 'חָפַ֖צְתִּי', 'נְאֻם־יְהוָֽה׃'],
    cleanWords: ['כִּי', 'אִם־בְּזֹאת', 'יִתְהַלֵּל', 'הַמִּתְהַלֵּל', 'הַשְׂכֵּל', 'וְיָדֹעַ', 'אוֹתִי', 'כִּי', 'אֲנִי', 'יְהוָה', 'עֹשֶׂה', 'חֶסֶד', 'מִשְׁפָּט', 'וּצְדָקָה', 'בָּאָרֶץ', 'כִּי־בְאֵלֶּה', 'חָפַצְתִּי', 'נְאֻם־יְהוָה׃'],
    etnachtaIndex: 14,
    etnachtaWord: 'בָּאָרֶץ',
    explanation: 'החצי הראשון מציב את מושא ההתהללות הראוי (ידיעת ה\' ועשיית חסד ומשפט בארץ), והחצי השני חותם: "כי באלה חפצתי נאם ה\'".'
  },
  {
    id: 'mikha-6-8',
    seferHe: 'מיכה',
    sefer: 'Mikha',
    perek: 6,
    perekHe: 'ו',
    pasuk: 8,
    pasukHe: 'ח',
    category: 'נביאים',
    difficulty: 'בינוני',
    text: 'הִגִּ֥יד לְךָ֛ אָדָ֖ם מַה־טּ֑וֹב וּמָֽה־יְהוָ֞ה דּוֹרֵ֣שׁ מִמְּךָ֗ כִּ֣י אִם־עֲשׂ֤וֹת מִשְׁפָּט֙ וְאַ֣הֲבַת חֶ֔סֶד וְהַצְנֵ֥עַ לֶ֖כֶת עִם־אֱלֹהֶֽיךָ׃',
    textClean: 'הִגִּיד לְךָ אָדָם מַה־טּוֹב וּמָה־יְהוָה דּוֹרֵשׁ מִמְּךָ כִּי אִם־עֲשׂוֹת מִשְׁפָּט וְאַהֲבַת חֶסֶד וְהַצְנֵעַ לֶכֶת עִם־אֱלֹהֶיךָ׃',
    wordsWithTeamim: ['הִגִּ֥יד', 'לְךָ֛', 'אָדָ֖ם', 'מַה־טּ֑וֹב', 'וּמָֽה־יְהוָ֞ה', 'דּוֹרֵ֣שׁ', 'מִמְּךָ֗', 'כִּ֣י', 'אִם־עֲשׂ֤וֹת', 'מִשְׁפָּט֙', 'וְאַ֣הֲבַת', 'חֶ֔סֶד', 'וְהַצְנֵ֥עַ', 'לֶ֖כֶת', 'עִם־אֱלֹהֶֽיךָ׃'],
    cleanWords: ['הִגִּיד', 'לְךָ', 'אָדָם', 'מַה־טּוֹב', 'וּמָה־יְהוָה', 'דּוֹרֵשׁ', 'מִמְּךָ', 'כִּי', 'אִם־עֲשׂוֹת', 'מִשְׁפָּט', 'וְאַהֲבַת', 'חֶסֶד', 'וְהַצְנֵעַ', 'לֶכֶת', 'עִם־אֱלֹהֶיךָ׃'],
    etnachtaIndex: 3,
    etnachtaWord: 'מַה־טּוֹב',
    explanation: 'החצי הראשון מצהיר "הגיד לך אדם מה טוב", והחצי השני מפרט את שלוש הדרישות: עשיית משפט, אהבת חסד והצנע לכת.'
  },
  {
    id: 'shir hashirim-2-11',
    seferHe: 'שיר השירים',
    sefer: 'Shir HaShirim',
    perek: 2,
    perekHe: 'ב',
    pasuk: 11,
    pasukHe: 'יא',
    category: 'מגילות',
    difficulty: 'קל',
    text: 'כִּֽי־הִנֵּ֥ה הַסְּתָ֖ו עָבָ֑ר הַגֶּ֕שֶׁם חָלַ֖ף הָלַ֥ךְ לֽוֹ׃',
    textClean: 'כִּי־הִנֵּה הַסְּתָו עָבָר הַגֶּשֶׁם חָלַף הָלַךְ לוֹ׃',
    wordsWithTeamim: ['כִּֽי־הִנֵּ֥ה', 'הַסְּתָ֖ו', 'עָבָ֑ר', 'הַגֶּ֕שֶׁם', 'חָלַ֖ף', 'הָלַ֥ךְ', 'לֽוֹ׃'],
    cleanWords: ['כִּי־הִנֵּה', 'הַסְּתָו', 'עָבָר', 'הַגֶּשֶׁם', 'חָלַף', 'הָלַךְ', 'לוֹ׃'],
    etnachtaIndex: 2,
    etnachtaWord: 'עָבָר',
    explanation: 'החצי הראשון מבשר על תום הסתיו ("כי הנה הסתיו עבר"), והחצי השני משלים: "הגשם חלף הלך לו".'
  },
  {
    id: 'shir hashirim-8-6',
    seferHe: 'שיר השירים',
    sefer: 'Shir HaShirim',
    perek: 8,
    perekHe: 'ח',
    pasuk: 6,
    pasukHe: 'ו',
    category: 'מגילות',
    difficulty: 'מתקדם',
    text: 'שִׂימֵ֨נִי כַֽחוֹתָ֜ם עַל־לִבֶּ֗ךָ כַּֽחוֹתָם֙ עַל־זְרוֹעֶ֔ךָ כִּֽי־עַזָּ֤ה כַמָּ֙וֶת֙ אַהֲבָ֔ה קָשָׁ֥ה כִשְׁא֖וֹל קִנְאָ֑ה רְשָׁפֶ֕יהָ רִשְׁפֵּ֕י אֵ֖שׁ שַׁלְהֶ֥בֶתְיָֽה׃',
    textClean: 'שִׂימֵנִי כַחוֹתָם עַל־לִבֶּךָ כַּחוֹתָם עַל־זְרוֹעֶךָ כִּי־עַזָּה כַמָּוֶת אַהֲבָה קָשָׁה כִשְׁאוֹל קִנְאָה רְשָׁפֶיהָ רִשְׁפֵּי אֵשׁ שַׁלְהֶבֶתְיָה׃',
    wordsWithTeamim: ['שִׂימֵ֨נִי', 'כַֽחוֹתָ֜ם', 'עַל־לִבֶּ֗ךָ', 'כַּֽחוֹתָם֙', 'עַל־זְרוֹעֶ֔ךָ', 'כִּֽי־עַזָּ֤ה', 'כַמָּ֙וֶת֙', 'אַהֲבָ֔ה', 'קָשָׁ֥ה', 'כִשְׁא֖וֹל', 'קִנְאָ֑ה', 'רְשָׁפֶ֕יהָ', 'רִשְׁפֵּ֕י', 'אֵ֖שׁ', 'שַׁלְהֶ֥בֶתְיָֽה׃'],
    cleanWords: ['שִׂימֵנִי', 'כַחוֹתָם', 'עַל־לִבֶּךָ', 'כַּחוֹתָם', 'עַל־זְרוֹעֶךָ', 'כִּי־עַזָּה', 'כַמָּוֶת', 'אַהֲבָה', 'קָשָׁה', 'כִשְׁאוֹל', 'קִנְאָה', 'רְשָׁפֶיהָ', 'רִשְׁפֵּי', 'אֵשׁ', 'שַׁלְהֶבֶתְיָה׃'],
    etnachtaIndex: 10,
    etnachtaWord: 'קִנְאָה',
    explanation: 'החצי הראשון קורא לשימת חותם האהבה על הלב והזרוע ומתאר את עוצמתה ("עזה כמות אהבה... קנאה"), והחצי השני מסיים בתיאור רשפי האש שלה.'
  },
  {
    id: 'rut-1-16',
    seferHe: 'רות',
    sefer: 'Rut',
    perek: 1,
    perekHe: 'א',
    pasuk: 16,
    pasukHe: 'טז',
    category: 'מגילות',
    difficulty: 'מתקדם',
    text: 'וַתֹּ֤אמֶר רוּת֙ אַל־תִּפְגְּעִי־בִ֔י לְעָזְבֵ֖ךְ לָשׁ֣וּב מֵאַחֲרָ֑יִךְ כִּ֠י אֶל־אֲשֶׁ֨ר תֵּלְכִ֜י אֵלֵ֗ךְ וּבַאֲשֶׁ֤ר תָּלִ֙ינִי֙ אָלִ֔ין עַמֵּ֣ךְ עַמִּ֔י וֵאלֹהַ֖יִךְ אֱלֹהָֽי׃',
    textClean: 'וַתֹּאמֶר רוּת אַל־תִּפְגְּעִי־בִי לְעָזְבֵךְ לָשׁוּב מֵאַחֲרָיִךְ כִּי אֶל־אֲשֶׁר תֵּלְכִי אֵלֵךְ וּבַאֲשֶׁר תָּלִינִי אָלִין עַמֵּךְ עַמִּי וֵאלֹהַיִךְ אֱלֹהָי׃',
    wordsWithTeamim: ['וַתֹּ֤אמֶר', 'רוּת֙', 'אַל־תִּפְגְּעִי־בִ֔י', 'לְעָזְבֵ֖ךְ', 'לָשׁ֣וּב', 'מֵאַחֲרָ֑יִךְ', 'כִּ֠י', 'אֶל־אֲשֶׁ֨ר', 'תֵּלְכִ֜י', 'אֵלֵ֗ךְ', 'וּבַאֲשֶׁ֤ר', 'תָּלִ֙ינִי֙', 'אָלִ֔ין', 'עַמֵּ֣ךְ', 'עַמִּ֔י', 'וֵאלֹהַ֖יִךְ', 'אֱלֹהָֽי׃'],
    cleanWords: ['וַתֹּאמֶר', 'רוּת', 'אַל־תִּפְגְּעִי־בִי', 'לְעָזְבֵךְ', 'לָשׁוּב', 'מֵאַחֲרָיִךְ', 'כִּי', 'אֶל־אֲשֶׁר', 'תֵּלְכִי', 'אֵלֵךְ', 'וּבַאֲשֶׁר', 'תָּלִינִי', 'אָלִין', 'עַמֵּךְ', 'עַמִּי', 'וֵאלֹהַיִךְ', 'אֱלֹהָי׃'],
    etnachtaIndex: 5,
    etnachtaWord: 'מֵאַחֲרָיִךְ',
    explanation: 'החצי הראשון הוא בקשת רות שלא לעוזבה, והחצי השני הוא שבועת הנאמנות והגיור המפורסמת: "עמך עמי ואלהיך אלהי".'
  },
  {
    id: 'kohelet-1-2',
    seferHe: 'קהלת',
    sefer: 'Kohelet',
    perek: 1,
    perekHe: 'א',
    pasuk: 2,
    pasukHe: 'ב',
    category: 'מגילות',
    difficulty: 'קל',
    text: 'הֲבֵ֤ל הֲבָלִים֙ אָמַ֣ר קֹהֶ֔לֶת הֲבֵ֥ל הֲבָלִ֖ים הַכֹּ֥ל הָֽבֶל׃',
    textClean: 'הֲבֵל הֲבָלִים אָמַר קֹהֶלֶת הֲבֵל הֲבָלִים הַכֹּל הָבֶל׃',
    wordsWithTeamim: ['הֲבֵ֤ל', 'הֲבָלִים֙', 'אָמַ֣ר', 'קֹהֶ֔לֶת', 'הֲבֵ֥ל', 'הֲבָלִ֖ים', 'הַכֹּ֥ל', 'הָֽבֶל׃'],
    cleanWords: ['הֲבֵל', 'הֲבָלִים', 'אָמַר', 'קֹהֶלֶת', 'הֲבֵל', 'הֲבָלִים', 'הַכֹּל', 'הָבֶל׃'],
    etnachtaIndex: -1,
    etnachtaWord: '',
    explanation: 'החצי הראשון פותח בציטוט דברי קהלת, והחצי השני חותם במסקנה הכוללת: "הבל הבלים הכל הבל".'
  },
  {
    id: 'kohelet-3-1',
    seferHe: 'קהלת',
    sefer: 'Kohelet',
    perek: 3,
    perekHe: 'ג',
    pasuk: 1,
    pasukHe: 'א',
    category: 'מגילות',
    difficulty: 'קל',
    text: 'לַכֹּ֖ל זְמָ֑ן וְעֵ֥ת לְכָל־חֵ֖פֶץ תַּ֥חַת הַשָּׁמָֽיִם׃',
    textClean: 'לַכֹּל זְמָן וְעֵת לְכָל־חֵפֶץ תַּחַת הַשָּׁמָיִם׃',
    wordsWithTeamim: ['לַכֹּ֖ל', 'זְמָ֑ן', 'וְעֵ֥ת', 'לְכָל־חֵ֖פֶץ', 'תַּ֥חַת', 'הַשָּׁמָֽיִם׃'],
    cleanWords: ['לַכֹּל', 'זְמָן', 'וְעֵת', 'לְכָל־חֵפֶץ', 'תַּחַת', 'הַשָּׁמָיִם׃'],
    etnachtaIndex: 1,
    etnachtaWord: 'זְמָן',
    explanation: 'החצי הראשון קובע את העיקרון הכללי: "לכל זמן", והחצי השני מפרט: "ועת לכל חפץ תחת השמים".'
  },
  {
    id: 'kohelet-12-13',
    seferHe: 'קהלת',
    sefer: 'Kohelet',
    perek: 12,
    perekHe: 'יב',
    pasuk: 13,
    pasukHe: 'יג',
    category: 'מגילות',
    difficulty: 'בינוני',
    text: 'ס֥וֹף דָּבָ֖ר הַכֹּ֣ל נִשְׁמָ֑ע אֶת־הָאֱלֹהִ֤ים יְרָא֙ וְאֶת־מִצְוֹתָ֣יו שְׁמ֔וֹר כִּי־זֶ֖ה כָּל־הָאָדָֽם׃',
    textClean: 'סוֹף דָּבָר הַכֹּל נִשְׁמָע אֶת־הָאֱלֹהִים יְרָא וְאֶת־מִצְוֹתָיו שְׁמוֹר כִּי־זֶה כָּל־הָאָדָם׃',
    wordsWithTeamim: ['ס֥וֹף', 'דָּבָ֖ר', 'הַכֹּ֣ל', 'נִשְׁמָ֑ע', 'אֶת־הָאֱלֹהִ֤ים', 'יְרָא֙', 'וְאֶת־מִצְוֹתָ֣יו', 'שְׁמ֔וֹר', 'כִּי־זֶ֖ה', 'כָּל־הָאָדָֽם׃'],
    cleanWords: ['סוֹף', 'דָּבָר', 'הַכֹּל', 'נִשְׁמָע', 'אֶת־הָאֱלֹהִים', 'יְרָא', 'וְאֶת־מִצְוֹתָיו', 'שְׁמוֹר', 'כִּי־זֶה', 'כָּל־הָאָדָם׃'],
    etnachtaIndex: 3,
    etnachtaWord: 'נִשְׁמָע',
    explanation: 'סיום ספר קהלת: החצי הראשון מסכם את השמיעה ("סוף דבר הכל נשמע"), והחצי השני מציב את תכלית האדם: "את האלהים ירא ואת מצותיו שמור...".'
  }
];


// ====================
// File: src/data/curriculumData.js
// ====================
// תוכנית הלימודים המלאה לקורס טעמי המקרא

const CURRICULUM = [
  {
    id: 'unit-1',
    number: 1,
    title: 'מבוא לתורת הטעמים ועקרון הדיכוטומיה',
    subtitle: 'שלושת תפקידי הטעמים ושיטת החלוקה לשתיים',
    summary: 'היכרות עם מהות טעמי המקרא: נגינה, פיסוק תחבירי ומסורת הקריאה, והבנת עקרון החלוקה הבינארית שבאמצעותו מפוסק כל פסוק בתנ"ך.',
    sections: [
      {
        heading: 'שלושת התפקידים של טעמי המקרא',
        content: `
טעמי המקרא (הנגינות) הם מערכת סימנים גאונית ועתיקה המלווה את אותיות התנ"ך והניקוד. לטעמים שלושה תפקידים מרכזיים:
1. **תפקיד פיסוקי ותחבירי:** הטעמים מהווים את מערכת סימני הפיסוק של שפת המקרא. הם קובעים היכן נעצרים, היכן מחברים, ומהו המבנה ההגיוני של המשפט.
2. **תפקיד מוזיקלי (נגינה):** לכל טעם מנגינה מסורתית משלו, המשמשת בעת קריאת התורה וההפטרות בציבור.
3. **תפקיד פונטי (הטעמה):** הטעם מסמן איזו הברה במילה יש להטעים - מלעיל (הברה לפני אחרונה) או מלרע (הברה אחרונה).
        `
      },
      {
        heading: 'עקרון הדיכוטומיה (החלוקה לשתיים)',
        content: `
בניגוד לפיסוק המודרני המשתמש בנקודה, פסיק ונקודה-פסיק ללא היררכיה מתמטית, טעמי המקרא פועלים על פי **עקרון הדיכוטומיה (חלוקה בינארית היררכית)**:
* כל פסוק נחלק תחילה ל**שני חצאים** על ידי קיסר (אתנחתא).
* כל חצי פסוק נחלק שוב ל**שני חלקים** על ידי מלך (זקף, טיפחא, סגולתא).
* כל חלק נחלק שוב על ידי משנה, וכך הלאה עד למילים הבודדות.
* המילים שאינן מפסיקות מחוברות ב**טעמים משרתים** למפסיק הבא.
        `
      }
    ],
    quiz: [
      {
        question: 'מהו עקרון הדיכוטומיה בטעמי המקרא?',
        options: [
          'חלוקה היררכית רציפה של כל יחידה לשני חלקים (חלוקה בינארית)',
          'חלוקת הפסוק למילים בעלות משמעות שווה',
          'הפרדה בין שמות עצם לפעלים',
          'קריאת הפסוק במנגינה עולה ויורדת לסירוגין'
        ],
        correctAnswer: 0,
        explanation: 'עקרון הדיכוטומיה קובע שכל יחידת פסוק נחלקת תמיד לשניים על ידי הטעם המפסיק החזק ביותר שבאותה רמה.'
      },
      {
        question: 'איזה משלושת התפקידים של הטעמים קובע את משמעות הפסוק והבנת פשוטו של מקרא?',
        options: [
          'התפקיד הפיסוקי-תחבירי',
          'התפקיד המוזיקלי של הנגינה',
          'סימון גבולות הפרשיות במסורה',
          'התאמת הצבע של הגופן'
        ],
        correctAnswer: 0,
        explanation: 'הפיסוק התחבירי של הטעמים מכריע כיצד להבין את המשפט, כפי שהדגישו גדולי הפרשנים כרש"י, ראב"ע ורד"ק.'
      }
    ],
    practiceVerseId: 'bereshit-1-3'
  },
  {
    id: 'unit-2',
    number: 2,
    title: 'דרגת הקיסרים: סילוק ואתנחתא',
    subtitle: 'שני עמודי התווך של כל פסוק במקרא',
    summary: 'לימוד מעמיק על הקיסרים המחלקים את הפסוק לשתי צלעותיו הראשיות: סילוק בסוף הפסוק ואתנחתא באמצעו.',
    sections: [
      {
        heading: 'הקיסר הראשון: סילוק (סוף פסוק)',
        content: `
הסילוק (מסומן כקו מאונך קטן תחת ההברה המוטעמת, ובסוף המילה מופיע סימן סוף פסוק ׃) הוא הקיסר הראשי של הפסוק.
הוא מסמל את הנחיתה וההפסקה המוחלטת בסוף הפסוק.
לדוגמה: "...וְאֵ֥ת הָאָֽרֶץ׃".
        `
      },
      {
        heading: 'הקיסר השני: אתנחתא (אתנח)',
        content: `
האתנחתא (צורתה כגג משולש הפוך ֑ תחת האות המוטעמת) היא הקיסר המחלק את הפסוק לשתי צלעותיו:
* **צלע א\':** מהמילה הראשונה ועד לאתנחתא.
* **צלע ב\':** מהמילה שאחרי האתנחתא ועד לסילוק.

**כלל ברזל:** בכל פסוק יכולה להופיע לכל היותר **אתנחתא אחת בלבד**! בפסוקים קצרים מאוד (שניים או שלושה מילים) ייתכן שלא תהיה אתנחתא כלל, והסילוק שולט על כל הפסוק.
        `
      }
    ],
    quiz: [
      {
        question: 'כמה אתנחתאות יכולות להיות בפסוק אחד בכ"א ספרים?',
        options: [
          'אחת לכל היותר (או אפס בפסוקים קצרים במיוחד)',
          'בדיוק שתיים - אחת בכל שליש',
          'לפי מספר המילים שבפסוק',
          'לפחות אחת תמיד'
        ],
        correctAnswer: 0,
        explanation: 'בכ"א ספרים לא תיתכן יותר מאתנחתא אחת בפסוק. בפסוקים קצרים במיוחד (כגון "וַיְהִי־כֵן׃") אין אתנחתא כלל.'
      },
      {
        question: 'היכן מוצב סימן האתנחתא במילה?',
        options: [
          'תחת האות המוטעמת של המילה (מלעיל או מלרע)',
          'מעל האות הראשונה של המילה',
          'בסוף המילה אחרי האות האחרונה',
          'מעל האות האחרונה תמיד'
        ],
        correctAnswer: 0,
        explanation: 'האתנחתא מוצבת תמיד תחת האות של ההברה המוטעמת במילה.'
      }
    ],
    practiceVerseId: 'bereshit-1-1'
  },
  {
    id: 'unit-3',
    number: 3,
    title: 'דרגת המלכים: טיפחא וזקף קטן',
    subtitle: 'החלוקה הפנימית של כל חצי פסוק',
    summary: 'הכרת שני המלכים המרכזיים: טיפחא המלווה תמיד את הקיסר, וזקף קטן המחלק את חצי הפסוק שלפניה.',
    sections: [
      {
        heading: 'המלך טיפחא (טרחא)',
        content: `
הטיפחא (סימנה קו נטוי ימינה ֖ מתחת לאות המוטעמת) היא "המשנה למלך" של הקיסר:
* כמעט כל אתנחתא וכל סילוק מקבלים **טיפחא** במילה שלפניהם (אלא אם כן יש מילה אחת בלבד).
* הטיפחא מכינה את השומע לקראת העצירה הגדולה של הקיסר.
* לדוגמה: "וַיֹּ֥אמֶר אֱלֹהִ֖ים [טיפחא] יְהִ֣י א֑וֹר [אתנחתא]".
        `
      },
      {
        heading: 'המלך זקף קטן וזקף גדול',
        content: `
הזקף הקטן (סימנו שתי נקודות מאונכות ֔ מעל האות) הוא המלך המחלק את החלק שלפני הטיפחא:
* כאשר יש מספר מילים לפני הטיפחא, הזקף הקטן מפסיק ביניהן ומחלק את הצלע.
* משרתו הנאמן של הזקף הוא **מונח** (או מהפך).
* כאשר המילה עומדת לבדה ללא משרת לפניה, היא מקבלת לעיתים **זקף גדול** (֔ עם קו זקוף ֕).
        `
      }
    ],
    quiz: [
      {
        question: 'איזה מלך מופיע כמעט תמיד במילה שלפני אתנחתא או סילוק?',
        options: [
          'טִפְחָא',
          'זָקֵף קָטָן',
          'סֶגּוֹלְתָּא',
          'רְבִיעַ'
        ],
        correctAnswer: 0,
        explanation: 'הטיפחא היא המלך המלווה בקביעות את הקיסרים (אתנחתא וסילוק).'
      },
      {
        question: 'מתי יופיע זקף גדול במקום זקף קטן?',
        options: [
          'כאשר המילה מוטעמת מלעיל ועומדת בודדת ללא משרת לפניה',
          'בסוף כל פסוק רביעי',
          'רק בשמות אנשים',
          'כאשר יש שלושה משרתים ברצף'
        ],
        correctAnswer: 0,
        explanation: 'זקף גדול מחליף את זקף קטן כשהמילה בודדת ואין לה משרת שיקדים אותה.'
      }
    ],
    practiceVerseId: 'bereshit-1-3'
  },
  {
    id: 'unit-4',
    number: 4,
    title: 'מלכים מורחבים: סגולתא, רביע ותביר',
    subtitle: 'מבנה פסוקים ארוכים ומורכבים',
    summary: 'הרחבה לפסוקים מרובי מילים: תפקיד הסגולתא בחצי הראשון, הרביע בחלוקת משנה, והתביר כמפסיק לפני טיפחא.',
    sections: [
      {
        heading: 'המלך סגולתא (ושַׁלְשֶׁלֶת)',
        content: `
הסגולתא (שלוש נקודות ֒ מעל האות האחרונה) מופיעה **אך ורק בצלע הראשונה** (לפני אתנחתא), כאשר הצלע ארוכה מאוד ויש בה חלוקה ראשית עוד לפני הזקף.
הסגולתא תמיד מוכרחת לקבל **זרקא** לפניה.
במקרים נדירים במיוחד (רק 4 פעמים בכל התורה!), כשסגולתא אמורה לבוא במילה הראשונה ממש, היא מוחלפת ב**שלשלת** (֓).
        `
      },
      {
        heading: 'הרביע והתביר',
        content: `
* **רביע (֗):** נקודה מרובעת מעל האות. משמש כחלוקת משנה פנימית תחת זקף, סגולתא או טיפחא. משרתו הנפוץ הוא מונח.
* **תביר (֛):** סימן זוויתי תחת האות. מופיע לפני טיפחא כאשר יש יותר ממילה אחת לפני הטיפחא. משרתו הנאמן הוא **דרגא** (֧) או **מרכא** (֥).
        `
      }
    ],
    quiz: [
      {
        question: 'היכן בלבד יכול להופיע הטעם סגולתא?',
        options: [
          'אך ורק בחצי הראשון של הפסוק (לפני אתנחתא)',
          'אך ורק בחצי השני של הפסוק (אחרי אתנחתא)',
          'בסוף הפסוק בלבד',
          'בכל מקום שיש בו מעל עשר מילים'
        ],
        correctAnswer: 0,
        explanation: 'סגולתא מופיעה אך ורק בחצי הראשון של הפסוק, כאשר החצי ארוך דיו.'
      },
      {
        question: 'איזה משרת מלווה בדרך כלל את הטעם תביר?',
        options: [
          'דַּרְגָּא (או מרכא)',
          'מַהְפַּךְ',
          'קַדְמָא',
          'תְּלִישָׁא קְטַנָּה'
        ],
        correctAnswer: 0,
        explanation: 'השילוב הקלאסי "דרגא-תביר" הוא מהצירופים המוכרים והמוזיקליים ביותר בקריאת התורה.'
      }
    ],
    practiceVerseId: 'bereshit-1-4'
  },
  {
    id: 'unit-5',
    number: 5,
    title: 'המשנים והשלישים: פשטא, זרקא, גרש ופזר',
    subtitle: 'דיוק החלוקה הדקה לביטויים קצרים',
    summary: 'הבנת הדרגות הנמוכות יותר של המפסיקים: פשטא ויתיב לפני זקף, גרש ופזר, ותלישא גדולה.',
    sections: [
      {
        heading: 'המשנים: פשטא, יתיב וזרקא',
        content: `
* **פשטא (֙):** קו נטוי מעל האות האחרונה במילה. מפסיק משנה לפני זקף קטן. אם המילה מוטעמת מלעיל, מסמנים שני פשטות - אחת על אות ההטעמה ואחת בסוף המילה.
* **יתיב (֚):** בא במקום פשטא כשהמילה מוטעמת מלעיל וללא משרת לפניה.
* **זרקא (֮):** מופיעה תמיד לפני סגולתא.
        `
      },
      {
        heading: 'השלישים: גרש, פזר, תלישא גדולה ומונח לגרמיה',
        content: `
* **גרש (֜) וגרשיים (֞):** מפסיקים קלים לפני רביע. משרתם הוא קדמא (אזלא-גרש).
* **פזר (֡):** מפסיק בתחילת פסוקיות ארוכות.
* **תלישא גדולה (֠):** עיגול עם קו הפונה שמאלה בראש מילה.
* **מונח לגרמיה (֣ ׀):** מונח מלווה בקו פסק (׀). הופך ממשרת למפסיק!
        `
      }
    ],
    quiz: [
      {
        question: 'מה הופך את הטעם "מונח" ממשרת לטעם מפסיק (מונח לגרמיה)?',
        options: [
          'קו הפָסֵק (׀) הבא מיד לאחר המילה',
          'כאשר הוא מופיע באות אלף',
          'אם הוא מושר במנגינה איטית',
          'כאשר אין אחריו מילה נוספת'
        ],
        correctAnswer: 0,
        explanation: 'מונח לגרמיה מורכב מסימן מונח תחת האות וקו פסק (׀) לאחריה, והוא מתפקד כמפסיק מדרגת שליש.'
      }
    ],
    practiceVerseId: 'bereshit-1-2'
  },
  {
    id: 'unit-6',
    number: 6,
    title: 'המשרתים וחוקי החיבור',
    subtitle: 'הזרימה המוזיקלית והתחבירית של המילים',
    summary: 'הכרת כל הטעמים המשרתים (מחברים) במקרא: מרכא, מונח, מהפך, דרגא, קדמא ושרשראות החיבור שלהם.',
    sections: [
      {
        heading: 'מהו טעם משרת?',
        content: `
בניגוד למפסיקים העוצרים את שטף הקריאה והמשפט, **הטעמים המשרתים** מחברים את המילה בקול רציף אל המילה הבאה אחריה.
מבחינה תחבירית, מילה עם משרת שייכת לאותו הצירוף הלשוני של המילה המפסיקה שאחריה (למשל: סמיכות, תואר ושם עצם, פועל ומושא ישיר).
        `
      },
      {
        heading: 'צמדי המשרתים והמפסיקים הנפוצים',
        content: `
* **מֵרְכָא (֥) -> טִפְחָא / סִלּוּק / אַתְנַחְתָּא**
* **מוּנַח (֣) -> זָקֵף קָטָן / רְבִיעַ / סֶגּוֹלְתָּא**
* **מַהְפַּךְ (֤) -> פַּשְׁטָא** (מהפך-פשטא)
* **דַּרְגָּא (֧) -> תְּבִיר** (דרגא-תביר)
* **קַדְמָא (֨) -> גֵּרֵשׁ** (קדמא ואזלא / גרש)
* **יֶרַח בֶּן יוֹמוֹ (֪) -> קַרְנֵי פָרָה (֟)**
        `
      }
    ],
    quiz: [
      {
        question: 'איזה משרת מקדים בדרך כלל את הטעם פשטא במילים מוטעמות מלרע?',
        options: [
          'מַהְפַּךְ',
          'דַּרְגָּא',
          'יֶרַח בֶּן יוֹמוֹ',
          'מֵרְכָא כְּפוּלָה'
        ],
        correctAnswer: 0,
        explanation: 'הצירוף "מהפך-פשטא" הוא הצמד המובהק ביותר של הפשטא.'
      }
    ],
    practiceVerseId: 'bereshit-12-1'
  },
  {
    id: 'unit-7',
    number: 7,
    title: 'סדנת הטעמה: מחלוקה תחבירית להצבת טעמים',
    subtitle: 'כיצד להטעים פסוק מאפס לפי כללי כ"א ספרים',
    summary: 'סדנה מעשית: כיצד לנתח משפט בתורה ללא טעמים, לחלקו בסוגריים היררכיים (קיסר, מלך, משנה), ולהציב את הטעמים המדויקים באמצעות כפתור "צור טעמים".',
    sections: [
      {
        heading: 'שלבי העבודה להטעמת פסוק',
        content: `
כאשר באים להטעים פסוק בתורה:
1. **שלב א\' (קיסר):** מוצאים את נקודת החלוקה הראשית במשפט - שם מציבים **אתנחתא**.
2. **שלב ב\' (מלכים):**
   * במילה שלפני האתנחתא ובמילה שלפני הסילוק מציבים **טיפחא**.
   * בתוך כל חצי פסוק, מחלקים את החלק שקודם לטיפחא על ידי **זקף** (או סגולתא/רביע).
3. **שלב ג\' (משנים ושלישים):** מחלקים ביטויים ארוכים על ידי פשטא, תביר או גרש.
4. **שלב ד\' (משרתים):** כל מילה שנותרה מקבלת את המשרת המתאים למפסיק הבא.
        `
      }
    ],
    quiz: [
      {
        question: 'באיזה שלב מחלקים את הפסוק לשני חצאיו העיקריים?',
        options: [
          'בשלב הראשון - הצבת הקיסר (אתנחתא)',
          'בשלב האחרון לאחר המשרתים',
          'רק כאשר יש מעל 15 מילים',
          'אין צורך לחלק את הפסוק לשניים'
        ],
        correctAnswer: 0,
        explanation: 'החלוקה מתחילה תמיד מראש ההיררכיה: חלוקת הפסוק לשני חצאיו באמצעות האתנחתא.'
      }
    ],
    practiceVerseId: 'bereshit-1-3'
  }
];


// ====================
// File: src/data/lessonQuizzesData.js
// ====================
// מאגר חידונים אינטראקטיביים מבוססי שיעורים מוקלטים

const LESSON_QUIZZES = [
  {
    id: 'lesson-1-masorah',
    number: 1,
    unitLabel: 'שיעור 1 • יחידה ראשונה',
    title: 'מגילות ומצחפים, מפעל המסורה',
    subtitle: 'חידון הבנה קליל על בסיס הקלטת השיעור הראשון (5 שאלות אמריקאיות)',
    duration: '48:51',
    videoUrl: 'https://learning4.herzog.ac.il/mod/page/view.php?id=591774',
    questions: [
      {
        id: 'q1',
        topic: 'מגילה ומצחף',
        timestamp: '03:02–05:30',
        question: 'מהי התכונה העיקרית המבדילה בין מגילה לבין מצחף?',
        options: [
          'מגילה נכתבת על נייר ומצחף נכתב על קלף',
          'מגילה נכתבת בצד אחד ונגללת, ואילו מצחף נתפר בצדו האחד, נכתב משני צדדיו ומאפשר דפדוף מהיר לכל מקום',
          'במגילה יש סימני ניקוד וטעמים, ואילו במצחף אין',
          'מצחף שימש כבר בימי ירמיהו והמשנה, ואילו מגילה הומצאה בימי הביניים'
        ],
        correctAnswer: 1,
        explanation: 'במגילה היריעות תפורות זו לזו לאורך, כותבים בצד אחד וצריך לגלול. במצחף (קודקס) כותבים משני צדי הקלף ותופרים בצד אחד — מה שחוסך קלף ומאפשר לדפדף ישירות לכל מקום.'
      },
      {
        id: 'q2',
        topic: 'ניקוד וטעמים בזמן חז"ל',
        timestamp: '15:27–18:20',
        question: 'איזו ראיה הובאה בשיעור לכך שמערכת סימני הניקוד והטעמים שלפנינו טרם הייתה קיימת בתקופת התלמוד?',
        options: [
          'בגמרא אין כלל דיונים על מסורת הגייה של התנ"ך',
          'שמות הסימנים (קמץ, חיריק, אתנחתא, זקף קטן) לא מופיעים בתלמוד, וקיימות בו סוגיות של "מקראות שאין להן הכרעה" בפיסוק',
          'בספרי התורה הקדומים נהגו לכתוב בניקוד בבלי בלבד',
          'הרמב"ם כתב שסימני הטעמים נוספו רק בדפוסים הראשונים'
        ],
        correctAnswer: 1,
        explanation: 'הייתה מסורת הגייה בעל פה (כמו זֵכֶר/זָכָר), אך שמות הסימנים הטברניים לא מופיעים בגמרא. גם הסוגיה על "מקראות שאין להן הכרעה" (כגון "מחר אנכי נצב") מלמדת שהפיסוק בסימני הטעמים טרם הוכרע בכתב.'
      },
      {
        id: 'q3',
        topic: 'כתר ארם צובא ולנינגרד',
        timestamp: '09:53–13:50',
        question: 'איזה משפט מתאר נכון את היחס בין כתר ארם צובא לכתב יד לנינגרד?',
        options: [
          'כתב יד לנינגרד הוא המדויק ביותר ועליו סמך הרמב"ם',
          'כתר ארם צובא שרד שלם לגמרי עד היום, וכתב יד לנינגרד ניזוק בחלב',
          'כתר ארם צובא נמצא מדויק ביותר (ועליו סמך הרמב"ם) אך חלקים ממנו חסרים מאז הפרעות בחלב; כתב יד לנינגרד שרד שלם אך יש בו לעיתים אי-התאמות בין הנוסח להערות המסורה',
          'שני כתבי היד מייצגים מסורות שונות לגמרי: הבבלית והתימנית'
        ],
        correctAnswer: 2,
        explanation: 'כתר ארם צובא זכה לחותמת של הרמב"ם ונמצא במחקרי הרב מרדכי ברויר כמדויק ביותר (למרות שחלקים ממנו אבדו לאחר כ"ט בנובמבר). כתב יד לנינגרד שרד שלם לכל התנ"ך כולו, אך נרשמו בו לעיתים אי-התאמות להערות המסורה שלו.'
      },
      {
        id: 'q4',
        topic: 'פרקים לעומת פסוקים',
        timestamp: '35:34–36:25',
        question: 'מה ההבדל ההיסטורי שהוצג בשיעור בין החלוקה לפרקים לבין החלוקה לפסוקים?',
        options: [
          'שתי החלוקות נקבעו בידי בעלי המסורה בטבריה',
          'החלוקה לפסוקים היא חלק ממערכת טעמי המקרא (סוף פסוק), ואילו החלוקה לפרקים ממוספרים היא חלוקה מאוחרת שנעשתה בידי חכם נוצרי',
          'החלוקה לפרקים מופיעה כבר במשנה, והחלוקה לפסוקים מאוחרת ממנה',
          'שתי החלוקות הומצאו יחד עם חידוש הדפוס העברי'
        ],
        correctAnswer: 1,
        explanation: 'החלוקה לפסוקים שייכת למסורת היהודית של טעמי המקרא (סימן "סוף פסוק"). לעומת זאת, מספור הפרקים (א\', ב\', ג\'...) הוא חלוקה מאוחרת של חכם נוצרי שנכנסה גם לשימושנו מטעמי נוחות.'
      },
      {
        id: 'q5',
        topic: 'אחידות נוסח המקרא',
        timestamp: '19:45–25:00, 38:10–47:30',
        question: 'איזו טענה נכונה לפי השיעור לגבי אחידות נוסח התנ"ך לעומת חיבורים אחרים?',
        options: [
          'במשנה ובתפילה נשמרה אחידות מוחלטת, ואילו בספרי התורה יש הבדלים נרחבים בין כל העדות',
          'הודות לבעלי המסורה, נוסח התורה אחיד כמעט לחלוטין (ההבדל היחיד באותיות הנהגות בין ספרי תורה הוא "ויהיו" לעומת "ויהי" כל ימי נח), בעוד שבמשנה ובתפילה חדרו טעויות העתקה ודפוס',
          'בכל חומשי אשכנז מופיע ניקוד עליון, ובחומשי ספרד ניקוד טברני',
          'פוסקי ההלכה הורו לשנות את ספרי התורה בכל מקום שבו דרשה של חז"ל שונה מהכתיב'
        ],
        correctAnswer: 1,
        explanation: 'מפעל בעלי המסורה הביא לאחידות מופלאה בתנ"ך (מול טעויות בולטות בחיבורים אחרים כמו "ואנשי המעמד" במשנת תענית, "מעון/מעין הברכות" בתפילה, ו"מתי/ניתאי הארבלי").'
      }
    ]
  }
];


// ====================
// File: src/utils/audioSynth.js
// ====================
// סינתסייזר אודיו לטעמי המקרא באמצעות Web Audio API + ניגון הקלטות טעמים ופסוקים

function normalizeTaamName(name = '') {
  return String(name)
    .replace(/[\u0591-\u05C7]/g, '')
    .trim()
    .toLowerCase();
}

// הקלטות מנגינות טעמים בודדים (נתיב יחסי תואם הן ל-index.html והן לשרת Vite)
// שים לב: יש למקם שמות ספציפיים לפני כלליים (למשל "קרני פרה / פזר גדול" לפני "פזר", "מרכא כפולה" לפני "מרכא", ו"מונח לגרמה" לפני "מונח")
const TAAM_RECORDINGS = [
  {
    id: 'sof_pasuk',
    patterns: ['סוף פסוק', 'סלוק', 'סילוק', 'sof pasuk', 'siluk'],
    src: 'audio/teamim/סוף פסוק.m4a',
  },
  {
    id: 'etnachta',
    patterns: ['אתנחתא', 'אתנח', 'etnachta'],
    src: 'audio/teamim/אתנחתא.m4a',
  },
  {
    id: 'segol',
    patterns: ['סגולתא', 'סגול', 'segolta', 'segol'],
    src: 'audio/teamim/סגול.m4a',
  },
  {
    id: 'shalshelet',
    patterns: ['שלשלת', 'shalshelet'],
    src: 'audio/teamim/שלשלת.m4a',
  },
  {
    id: 'zakef_katan',
    patterns: ['זקף קטון', 'זקף קטן', 'zakef katan'],
    src: 'audio/teamim/זקף קטון.m4a',
  },
  {
    id: 'zakef_gadol',
    patterns: ['זקף גדול', 'zakef gadol'],
    src: 'audio/teamim/זקף גדול.m4a',
  },
  {
    id: 'tipecha',
    patterns: ['טפחא', 'טרחא', 'tipecha'],
    src: 'audio/teamim/טפחא.m4a',
  },
  {
    id: 'revia',
    patterns: ['רביע', 'revia'],
    src: 'audio/teamim/רביע.m4a',
  },
  {
    id: 'zarka',
    patterns: ['זרקא', 'zarka'],
    src: 'audio/teamim/זרקא.m4a',
  },
  {
    id: 'pashta',
    patterns: ['פשטא', 'pashta'],
    src: 'audio/teamim/פשטא.m4a',
  },
  {
    id: 'yetiv',
    patterns: ['יתיב', 'yetiv'],
    src: 'audio/teamim/יתיב.m4a',
  },
  {
    id: 'tevir',
    patterns: ['תביר', 'tevir'],
    src: 'audio/teamim/תביר.m4a',
  },
  {
    id: 'karney_parah',
    patterns: ['קרני פרה', 'פזר גדול', 'פזר קטן', 'karney parah'],
    src: null,
  },
  {
    id: 'pazer',
    patterns: ['פזר', 'pazer'],
    src: 'audio/teamim/פזר.m4a',
  },
  {
    id: 'telisha_gedolah',
    patterns: ['תלישא גדולה', 'telisha gedolah'],
    src: 'audio/teamim/תלישא גדולה.m4a',
  },
  {
    id: 'gershayim',
    patterns: ['גרשים', 'גרשיים', 'gershayim'],
    src: 'audio/teamim/גרשיים.m4a',
  },
  {
    id: 'geresh',
    patterns: ['גרש', 'geresh'],
    src: 'audio/teamim/גרש.m4a',
  },
  {
    id: 'munach_legarmeh',
    patterns: ['מונח לגרמה', 'מונח לגרמיה', 'לגרמיה', 'לגרמה', 'munach legarmeh'],
    src: 'audio/teamim/מונח לגרמיה.m4a',
  },
  {
    id: 'munach',
    patterns: ['מונח', 'munach'],
    src: 'audio/teamim/מונח לפני אתנחתא.m4a',
    variants: [
      {
        id: 'munach_etnachta',
        label: 'לפני אתנחתא',
        nextTaamPatterns: ['אתנחתא', 'אתנח', 'etnachta'],
        src: 'audio/teamim/מונח לפני אתנחתא.m4a',
      },
      {
        id: 'munach_zakef_katan',
        label: 'לפני זקף קטון',
        nextTaamPatterns: ['זקף קטון', 'זקף קטן', 'זקף', 'zakef'],
        src: 'audio/teamim/מונח לפני זקף קטון.m4a',
      },
      {
        id: 'munach_revia',
        label: 'לפני רביע',
        nextTaamPatterns: ['רביע', 'revia'],
        src: 'audio/teamim/מונח לפני רביע.m4a',
      },
      {
        id: 'munach_zarka',
        label: 'לפני זרקא',
        nextTaamPatterns: ['זרקא', 'zarka'],
        src: 'audio/teamim/מונח לפני זרקא.m4a',
      },
    ],
  },
  {
    id: 'merekha_kefulah',
    patterns: ['מרכא כפולה', 'מירכא כפולה', 'merekha kefulah'],
    src: null,
  },
  {
    id: 'merekha',
    patterns: ['מרכא', 'מירכא', 'merekha'],
    src: 'audio/teamim/מירכא.m4a',
  },
  {
    id: 'mahpakh',
    patterns: ['מהפך', 'mahpakh'],
    src: 'audio/teamim/מהפך.m4a',
  },
  {
    id: 'darga',
    patterns: ['דרגא', 'darga'],
    src: 'audio/teamim/דרגא.m4a',
  },
  {
    id: 'kadma',
    patterns: ['קדמא', 'kadma'],
    src: 'audio/teamim/קדמא.m4a',
  },
  {
    id: 'telisha_ketanah',
    patterns: ['תלישא קטנה', 'telisha ketanah'],
    src: 'audio/teamim/תלישא קטנה.m4a',
  },
];

class TeamimAudioSynthesizer {
  constructor() {
    this.ctx = null;
    this.audioElement = null;
    this.taamAudioElement = null;
    this.taamSynthTimer = null;
    this.onTaamEnd = null;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  _findTaamEntry(taamName) {
    const normalized = normalizeTaamName(taamName);
    if (!normalized) return null;
    return TAAM_RECORDINGS.find((entry) =>
      entry.patterns.some((pattern) => normalized.includes(pattern))
    ) || null;
  }

  getTaamVariants(taamName) {
    const entry = this._findTaamEntry(taamName);
    return entry?.variants || [];
  }

  getTaamRecordingInfo(taamName, options = {}) {
    if (options.src) {
      return { src: options.src, label: options.label || null };
    }
    const entry = this._findTaamEntry(taamName);
    if (!entry) return { src: null, label: null };

    if (entry.variants?.length && options.nextTaamName) {
      const normalizedNext = normalizeTaamName(options.nextTaamName);
      const matchedVariant = entry.variants.find((variant) =>
        variant.nextTaamPatterns.some((pattern) => normalizedNext.includes(pattern))
      );
      if (matchedVariant) {
        return { src: matchedVariant.src, label: matchedVariant.label };
      }
    }

    return {
      src: entry.src || null,
      label: entry.variants?.[0]?.label || null,
    };
  }

  getTaamRecordingSrc(taamName, options = {}) {
    return this.getTaamRecordingInfo(taamName, options).src;
  }

  hasTaamRecording(taamName) {
    return Boolean(this.getTaamRecordingSrc(taamName));
  }

  stopTaamMelody() {
    if (this.taamSynthTimer) {
      clearTimeout(this.taamSynthTimer);
      this.taamSynthTimer = null;
    }
    if (this.taamAudioElement) {
      this.taamAudioElement.onended = null;
      this.taamAudioElement.onerror = null;
      this.taamAudioElement.pause();
      this.taamAudioElement.currentTime = 0;
      this.taamAudioElement = null;
    }
    if (this.onTaamEnd) {
      const cb = this.onTaamEnd;
      this.onTaamEnd = null;
      cb();
    }
  }

  // ניגון מנגינת טעם: מעדיף הקלטה אמיתית אם קיימת (כולל בחירת וריאציה לפי הטעם הבא), ואחרת נופל לסינתזה
  playTaamMelody(taamName, onEndOrOptions) {
    const options = typeof onEndOrOptions === 'function'
      ? { onEnd: onEndOrOptions }
      : (onEndOrOptions || {});

    this.stopTaamMelody();
    this.stopVerseAudio();
    this.onTaamEnd = options.onEnd || null;

    const recordingSrc = this.getTaamRecordingSrc(taamName, options);
    if (recordingSrc && typeof Audio !== 'undefined') {
      const audio = new Audio(encodeURI(recordingSrc));
      this.taamAudioElement = audio;

      const handleFinish = () => {
        if (this.taamAudioElement === audio) {
          this.taamAudioElement = null;
          const cb = this.onTaamEnd;
          this.onTaamEnd = null;
          if (cb) cb();
        }
      };

      const handleFallback = () => {
        if (this.taamAudioElement !== audio) return;
        this.taamAudioElement = null;
        this.playTaamSynth(taamName, this.onTaamEnd);
      };

      audio.onended = handleFinish;
      audio.onerror = handleFallback;

      audio.play().catch(handleFallback);
      return;
    }

    this.playTaamSynth(taamName, this.onTaamEnd);
  }

  // ניגון מוטיב מלודי מסונתז לפי טעם (גיבוי כשאין הקלטה)
  playTaamSynth(taamName, onEnd) {
    this.init();
    if (!this.ctx) {
      if (this.onTaamEnd === onEnd) this.onTaamEnd = null;
      if (onEnd) onEnd();
      return;
    }

    // מפות תדרים של נגינות טעמים קלאסיות (סולם מודלי מקראי בבסיס C/D)
    const baseFreq = 261.63; // C4
    const notes = {
      C: baseFreq,
      D: baseFreq * 9/8,
      E: baseFreq * 5/4,
      F: baseFreq * 4/3,
      G: baseFreq * 3/2,
      A: baseFreq * 5/3,
      B: baseFreq * 15/8,
      C5: baseFreq * 2
    };

    let sequence = [notes.G, notes.F, notes.E]; // ברירת מחדל
    let duration = 0.25;

    if (taamName.includes('סוֹף') || taamName.includes('סִלּוּק')) {
      sequence = [notes.E, notes.D, notes.C];
      duration = 0.35;
    } else if (taamName.includes('אֶתְנַחְתָּא') || taamName.includes('אֶתְנָח')) {
      sequence = [notes.F, notes.G, notes.A, notes.F];
      duration = 0.3;
    } else if (taamName.includes('טִפְחָא')) {
      sequence = [notes.G, notes.A, notes.G];
      duration = 0.25;
    } else if (taamName.includes('זָקֵף')) {
      sequence = [notes.D, notes.F, notes.A, notes.G];
      duration = 0.22;
    } else if (taamName.includes('סֶגּוֹלְתָּא')) {
      sequence = [notes.G, notes.C5, notes.B, notes.G];
      duration = 0.25;
    } else if (taamName.includes('רְבִיעַ')) {
      sequence = [notes.F, notes.G, notes.F, notes.E];
      duration = 0.28;
    } else if (taamName.includes('תְּבִיר')) {
      sequence = [notes.G, notes.E, notes.F, notes.D];
      duration = 0.25;
    } else if (taamName.includes('פַּשְׁטָא')) {
      sequence = [notes.F, notes.G, notes.A];
      duration = 0.2;
    } else if (taamName.includes('מֵרְכָא')) {
      sequence = [notes.E, notes.F];
      duration = 0.18;
    } else if (taamName.includes('מוּנַח')) {
      sequence = [notes.D, notes.G];
      duration = 0.18;
    } else if (taamName.includes('דַּרְגָּא')) {
      sequence = [notes.C, notes.D, notes.E, notes.F];
      duration = 0.16;
    } else if (taamName.includes('קַדְמָא')) {
      sequence = [notes.E, notes.F, notes.G];
      duration = 0.18;
    }

    let startTime = this.ctx.currentTime + 0.02;

    sequence.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime + idx * duration);

      // עטיפת צליל עדינה (Envelope)
      gain.gain.setValueAtTime(0.001, startTime + idx * duration);
      gain.gain.exponentialRampToValueAtTime(0.3, startTime + idx * duration + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + (idx + 1) * duration - 0.02);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime + idx * duration);
      osc.stop(startTime + (idx + 1) * duration);
    });

    if (onEnd) {
      const totalMs = Math.ceil((sequence.length * duration + 0.05) * 1000);
      this.taamSynthTimer = setTimeout(() => {
        this.taamSynthTimer = null;
        if (this.onTaamEnd === onEnd) {
          this.onTaamEnd = null;
        }
        onEnd();
      }, totalMs);
    }
  }

  // ניגון הפסוק כולו
  playVerseAudio(sefer, perek, pasuk, onEnd) {
    this.stopTaamMelody();
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement = null;
    }

    const padPasuk = String(pasuk).padStart(2, '0');
    const url = `https://media.alhatorah.org/Audio/Ashkenaz/${sefer}/${perek}/${padPasuk}.mp3`;

    const audio = new Audio(url);
    this.audioElement = audio;

    audio.onended = () => {
      this.audioElement = null;
      if (onEnd) onEnd();
    };

    audio.onerror = () => {
      // אם אין קובץ שמע מקוון, ננגן רצף צלילי סינתזה קצרים
      this.playSyntheticVerse();
      if (onEnd) setTimeout(onEnd, 1500);
    };

    audio.play().catch(() => {
      this.playSyntheticVerse();
      if (onEnd) setTimeout(onEnd, 1500);
    });
  }

  stopVerseAudio() {
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement = null;
    }
  }

  playSyntheticVerse() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [261.63, 293.66, 329.63, 349.23, 392.00, 329.63, 261.63];
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.frequency.setValueAtTime(freq, now + i * 0.2);
      gain.gain.setValueAtTime(0.15, now + i * 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (i + 1) * 0.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + i * 0.2);
      osc.stop(now + (i + 1) * 0.2);
    });
  }
}

const audioSynth = new TeamimAudioSynthesizer();


// ====================
// File: src/utils/teamimParser.js
// ====================
// מנוע חישוב ופירוק טעמי המקרא - היררכיה, אימות סוגריים, וסינתזת טעמים ("צור טעמים")

// רג'קס לכל טעמי המקרא ביוניקוד
const TEAMIM_REGEX = /[\u0591-\u05AF\u05BD]/gu;

// סימני פיסוק מקראיים נוספים
const PASEK_CHAR = '\u05C0'; // ׀
const SOF_PASUK_CHAR = '\u05C3'; // ׃
const MAQAF_CHAR = '\u05BE'; // ־

// מילון שיוך טעמים לרמות
const CHAR_LEVEL_MAP = {
  '\u0591': { name: 'Etnachta', nameHe: 'אֶתְנַחְתָּא', level: 0 },
  '\u05C3': { name: 'Sof Pasuk', nameHe: 'סוֹף פָּסוּק', level: 0 },
  '\u0592': { name: 'Segol', nameHe: 'סֶגּוֹלְתָּא', level: 1 },
  '\u0593': { name: 'Shalshelet', nameHe: 'שַׁלְשֶׁלֶת', level: 1 },
  '\u0594': { name: 'Zakef Katan', nameHe: 'זָקֵף קָטָן', level: 1 },
  '\u0595': { name: 'Zakef Gadol', nameHe: 'זָקֵף גָּדוֹל', level: 1 },
  '\u0596': { name: 'Tipecha', nameHe: 'טִפְחָא', level: 1 },
  '\u0597': { name: 'Revia', nameHe: 'רְבִיעַ', level: 1 }, // Note: in some systems Revia acts as King / Duke
  '\u05AE': { name: 'Zarka', nameHe: 'זַרְקָא', level: 2 },
  '\u0599': { name: 'Pashta', nameHe: 'פַּשְׁטָא', level: 2 },
  '\u059A': { name: 'Yetiv', nameHe: 'יְתִיב', level: 2 },
  '\u059B': { name: 'Tevir', nameHe: 'תְּבִיר', level: 2 },
  '\u059C': { name: 'Geresh', nameHe: 'גֵּרֵשׁ', level: 3 },
  '\u059E': { name: 'Gershayim', nameHe: 'גֵּרְשַׁיִם', level: 3 },
  '\u059F': { name: 'Karney Parah', nameHe: 'קַרְנֵי פָרָה', level: 3 },
  '\u05A0': { name: 'Telisha Gedolah', nameHe: 'תְּלִישָׁא גְדוֹלָה', level: 3 },
  '\u05A1': { name: 'Pazer', nameHe: 'פָּזֵר', level: 3 },
  '_MUNACH_LEG': { name: 'Munach Legarmeh', nameHe: 'מוּנַח לְגַרְמֵהּ', level: 3 },
  // משרתים (רמה 4)
  '\u05A3': { name: 'Munach', nameHe: 'מוּנַח', level: 4 },
  '\u05A4': { name: 'Mahpakh', nameHe: 'מַהְפַּךְ', level: 4 },
  '\u05A5': { name: 'Merekha', nameHe: 'מֵרְכָא', level: 4 },
  '\u05A6': { name: 'Merekha Kefulah', nameHe: 'מֵרְכָא כְּפוּלָה', level: 4 },
  '\u05A7': { name: 'Darga', nameHe: 'דַּרְגָּא', level: 4 },
  '\u05A8': { name: 'Kadma', nameHe: 'קַדְמָא', level: 4 },
  '\u05A9': { name: 'Telisha Ketanah', nameHe: 'תְּלִישָׁא קְטַנָּה', level: 4 },
  '\u05AA': { name: 'Yerach Ben Yomo', nameHe: 'יֶרַח בֶּן יוֹמוֹ', level: 4 }
};

// הסרת טעמים מהטקסט (שמירה על ניקוד בלבד)
function stripTeamim(text) {
  if (!text) return '';
  return text.normalize('NFC')
    .replace(/( ׀|&#x05AA;|&#x05A2;)/g, '')
    .replace(/[\u0591-\u05AF\u05BD\u05C0]/gu, '');
}

// זיהוי הטעם הדומיננטי במילה
function getWordDominantTaam(word) {
  if (!word) return null;
  const normalized = word.normalize('NFC');
  
  // בדיקת מונח לגרמיה (מונח מלווה בפסק)
  if (normalized.includes('\u05A3') && (normalized.includes(PASEK_CHAR) || normalized.endsWith('׀'))) {
    return CHAR_LEVEL_MAP['_MUNACH_LEGARMEH'];
  }
  
  // איתור כל הטעמים במילה
  const matches = Array.from(normalized.matchAll(/[\u0591-\u05AF\u05BD\u05C3]/gu));
  if (!matches.length) return null;
  
  // הטעם המפסיק האחרון במילה הוא הקובע
  for (let i = matches.length - 1; i >= 0; i--) {
    const char = matches[i][0];
    if (CHAR_LEVEL_MAP[char]) {
      return CHAR_LEVEL_MAP[char];
    }
  }
  
  return null;
}

// בניית סוגריים היררכיים מתוך מפת חלוקות (בדיוק לפי אלגוריתם הדיכוטומיה של על-התורה וברויאר)
function buildBracketsFromBoundaries(wordsCount, boundaries) {
  if (!wordsCount || wordsCount <= 0) return [];
  const boundariesMap = boundaries instanceof Map
    ? boundaries
    : new Map(Object.entries(boundaries || {}).map(([k, v]) => [Number(k), Number(v)]));

  const brackets = [];

  // קיסרים: המילה האחרונה של הפסוק חותמת תמיד קיסר (סילוק)
  const lvl0Gaps = [];
  for (const [gap, lvl] of boundariesMap.entries()) {
    if (lvl === TAAM_LEVELS.EMPEROR && gap < wordsCount - 1) {
      lvl0Gaps.push(gap);
    }
  }
  lvl0Gaps.push(wordsCount - 1);
  lvl0Gaps.sort((a, b) => a - b);

  let curStart = 0;
  for (const g of lvl0Gaps) {
    brackets.push({
      level: TAAM_LEVELS.EMPEROR,
      first: curStart,
      last: g
    });
    curStart = g + 1;
  }

  // רקורסיה למלכים, משנים ושלישים בתוך כל תחום הורה
  function processLevel(curLevel, parentBrackets) {
    if (curLevel > TAAM_LEVELS.COUNT) return;
    const nextBrackets = [];

    for (const pb of parentBrackets) {
      const pStart = pb.first;
      const pEnd = pb.last;

      const gaps = [];
      for (const [gap, lvl] of boundariesMap.entries()) {
        if (lvl === curLevel && gap >= pStart && gap < pEnd) {
          gaps.push(gap);
        }
      }
      gaps.sort((a, b) => a - b);

      let cStart = pStart;
      for (const g of gaps) {
        const b = {
          level: curLevel,
          first: cStart,
          last: g
        };
        brackets.push(b);
        nextBrackets.push(b);
        cStart = g + 1;
      }
    }

    processLevel(curLevel + 1, nextBrackets);
  }

  processLevel(TAAM_LEVELS.KING, brackets.filter(b => b.level === TAAM_LEVELS.EMPEROR));
  return brackets;
}

// בניית עץ הסוגריים האמיתי מהפסוק (אלגוריתם הפירוק של ברויאר / על התורה)
function buildHierarchyFromText(pasukText) {
  if (!pasukText) return [];
  const words = pasukText.trim().split(/\s+/);
  return recursiveBuildHierarchy(words, TAAM_LEVELS.EMPEROR);
}

function isDashed(words, level, first, last) {
  if (level === TAAM_LEVELS.EMPEROR || first !== last || last + 1 >= words.length) {
    return false;
  }
  const nextTaam = getWordDominantTaam(words[last + 1]);
  return nextTaam?.level === level - 1;
}

function recursiveBuildHierarchy(words, level) {
  const brackets = [];
  let lastIndex = -1;
  let depth = 0;

  // סריקה מימין לשמאל (מסוף הפסוק לתחילתו)
  for (let i = words.length - 1; i >= 0; i--) {
    const word = words[i];
    const taam = getWordDominantTaam(word);
    if (!taam) continue;

    if (taam.level === level) {
      if (lastIndex !== -1) {
        const first = i + 1;
        const last = lastIndex;
        brackets.push({
          level,
          depth,
          first,
          last,
          dashed: isDashed(words, level, first, last)
        });
        if (level === TAAM_LEVELS.KING || level === TAAM_LEVELS.DUKE) {
          depth += 1;
        }
      }
      lastIndex = i;
    }
  }

  if (lastIndex !== -1) {
    brackets.push({
      level,
      depth,
      first: 0,
      last: lastIndex,
      dashed: isDashed(words, level, 0, lastIndex)
    });
  }

  if (level === TAAM_LEVELS.COUNT) {
    return brackets;
  }

  // רקורסיה לתוך כל מקטע ברמה הבאה
  let maxSubDepth = 0;
  const subBrackets = [];

  for (const b of brackets) {
    const subWords = words.slice(b.first, b.last + 1);
    const offset = b.first;
    const inner = recursiveBuildHierarchy(subWords, level + 1).map(item => ({
      level: item.level,
      depth: item.depth,
      first: item.first + offset,
      last: item.last + offset,
      dashed: item.dashed
    }));

    for (const item of inner) {
      maxSubDepth = Math.max(maxSubDepth, item.depth - b.depth + 1);
    }
    subBrackets.push(...inner);
  }

  if (subBrackets.length > 0) {
    for (const b of brackets) {
      b.depth += maxSubDepth;
    }
  }

  return [...subBrackets, ...brackets];
}

// אימות חלוקת משתמש (בדיקת חוקיות לפי כללי כ"א ספרים)
function validateBoundary(words, boundaries, gapIndex, targetLevel) {
  // boundaries: Map<gapIndex, level>

  // כלל 1: לכל פסוק יכול להיות לכל היותר קיסר אחד (אתנחתא)
  if (targetLevel === TAAM_LEVELS.EMPEROR) {
    for (const [gap, lvl] of boundaries.entries()) {
      if (lvl === TAAM_LEVELS.EMPEROR && gap !== gapIndex) {
        return {
          ok: false,
          issue: 'TooManyEmperors',
          message: 'לפסוק יכול להיות רק אתנחתא אחת בלבד! הסר את הקיסר הקיים תחילה.'
        };
      }
    }
    return { ok: true };
  }

  // בדיקת דילוג רמות (LevelSkip) - מלך צריך לשבת בתוך קיסר, משנה בתוך מלך, וכו'
  const simBoundaries = new Map(boundaries);
  simBoundaries.set(gapIndex, targetLevel);

  // מציאת ההורה: החלוקה החזקה הקרובה ביותר מימין
  const higherBoundaries = Array.from(boundaries.entries())
    .filter(([g, lvl]) => lvl < targetLevel)
    .sort((a, b) => a[0] - b[0]);

  // אם מוסיפים משנה (רמה 2) אבל אין עדיין שום מלך (רמה 1) באותו קטע
  if (targetLevel > TAAM_LEVELS.KING) {
    const hasParentKing = Array.from(boundaries.values()).some(lvl => lvl === targetLevel - 1);
    if (!hasParentKing && boundaries.size > 0) {
      return {
        ok: false,
        issue: 'LevelSkip',
        neededLevel: targetLevel - 1,
        message: `הוסף תחילה חלוקת ${targetLevel === 2 ? 'מלך' : 'משנה'} כאן - חלוקת ${targetLevel === 2 ? 'משנה' : 'שליש'} לא יכולה לשבת ישירות בקטע זה.`
      };
    }
  }

  return { ok: true };
}

// סינתזת טעמים ("צור טעמים"): הצבת טעמי המקרא על המילים על פי עץ החלוקה!
function synthesizeTeamim(wordsClean, boundaries) {
  if (!wordsClean || wordsClean.length === 0) return '';
  const lastWordIdx = wordsClean.length - 1;

  // מפת הצבת טעמים: wordIndex -> taamChar
  const assigned = new Map();

  // 1. קיסרים: המילה האחרונה מקבלת סוף פסוק
  assigned.set(lastWordIdx, SOF_PASUK_CHAR);

  // חלוקת אתנחתא (אם המשתמש סימן קיסר)
  let etnachtaIdx = -1;
  for (const [gap, lvl] of boundaries.entries()) {
    if (lvl === TAAM_LEVELS.EMPEROR && gap < lastWordIdx) {
      etnachtaIdx = gap;
      assigned.set(gap, '\u0591'); // Etnachta
      break;
    }
  }

  // 2. מלכים (רמה 1):
  // טיפחא מגיעה תמיד במילה שלפני קיסר (לפני סילוק או לפני אתנחתא)
  const kings = Array.from(boundaries.entries())
    .filter(([, lvl]) => lvl === TAAM_LEVELS.KING)
    .map(([gap]) => gap)
    .sort((a, b) => a - b);

  // אם יש חלוקת מלך לפני סילוק
  if (kings.length > 0) {
    // המלך הקרוב ביותר לכל קיסר מקבל טיפחא
    for (const kingIdx of kings) {
      const isBeforeSiluk = kingIdx < lastWordIdx && (!etnachtaIdx || kingIdx > etnachtaIdx);
      const isBeforeEtnachta = etnachtaIdx !== -1 && kingIdx < etnachtaIdx;

      // בדיקה אם זה המלך האחרון לפני הקיסר
      const nextEmperor = (etnachtaIdx !== -1 && kingIdx < etnachtaIdx) ? etnachtaIdx : lastWordIdx;
      const isLastBeforeEmperor = !kings.some(k => k > kingIdx && k < nextEmperor);

      if (isLastBeforeEmperor) {
        assigned.set(kingIdx, '\u0596'); // טיפחא
      } else {
        // מלך קודם בצלע: זקף קטן (או סגולתא בצלע א' אם יש מרחק)
        if (etnachtaIdx !== -1 && kingIdx < etnachtaIdx - 3) {
          assigned.set(kingIdx, '\u0592'); // סגולתא
        } else {
          assigned.set(kingIdx, '\u0594'); // זקף קטן
        }
      }
    }
  }

  // 3. משנים (רמה 2):
  for (const [gap, lvl] of boundaries.entries()) {
    if (lvl === TAAM_LEVELS.DUKE) {
      // אם בא לפני טיפחא -> תביר; אם לפני סגולתא -> זרקא; אם לפני זקף -> פשטא
      const nextKing = kings.find(k => k > gap);
      const kingTaam = nextKing !== undefined ? assigned.get(nextKing) : null;

      if (kingTaam === '\u0596') {
        assigned.set(gap, '\u059B'); // תביר
      } else if (kingTaam === '\u0592') {
        assigned.set(gap, '\u05AE'); // זרקא
      } else {
        assigned.set(gap, '\u0599'); // פשטא
      }
    }
  }

  // 4. שלישים (רמה 3):
  for (const [gap, lvl] of boundaries.entries()) {
    if (lvl === TAAM_LEVELS.COUNT) {
      assigned.set(gap, '\u059C'); // גרש
    }
  }

  // 5. משרתים: כל מילה שלא קיבלה מפסיק מקבלת משרת המתאים למפסיק הבא
  for (let i = 0; i < wordsClean.length; i++) {
    if (assigned.has(i)) continue;

    // מציאת המפסיק הבא
    let nextDisjunctiveIdx = -1;
    for (let j = i + 1; j < wordsClean.length; j++) {
      if (assigned.has(j)) {
        nextDisjunctiveIdx = j;
        break;
      }
    }

    if (nextDisjunctiveIdx !== -1) {
      const nextTaam = assigned.get(nextDisjunctiveIdx);
      if (nextTaam === '\u0596' || nextTaam === SOF_PASUK_CHAR || nextTaam === '\u0591') {
        assigned.set(i, '\u05A5'); // מרכא לפני טיפחא/סילוק/אתנחתא
      } else if (nextTaam === '\u0594' || nextTaam === '\u0597' || nextTaam === '\u0592') {
        assigned.set(i, '\u05A3'); // מונח לפני זקף/רביע/סגולתא
      } else if (nextTaam === '\u0599') {
        assigned.set(i, '\u05A4'); // מהפך לפני פשטא
      } else if (nextTaam === '\u059B') {
        assigned.set(i, '\u05A7'); // דרגא לפני תביר
      } else if (nextTaam === '\u059C') {
        assigned.set(i, '\u05A8'); // קדמא לפני גרש
      } else {
        assigned.set(i, '\u05A5'); // מרכא כברירת מחדל
      }
    }
  }

  // הרכבת המילים המוטעמות
  return wordsClean.map((word, idx) => {
    const mark = assigned.get(idx);
    if (!mark) return word;
    return attachTaamToWord(word, mark);
  }).join(' ');
}

// הצמדת הטעם להברה הנכונה במילה (בדרך כלל האות האחרונה או המוטעמת)
function attachTaamToWord(word, taamChar) {
  if (taamChar === SOF_PASUK_CHAR) {
    return word + SOF_PASUK_CHAR;
  }
  // מחפשים את האות העברית האחרונה במילה
  const letters = Array.from(word);
  let insertIdx = letters.length - 1;
  while (insertIdx >= 0 && !/[\u05D0-\u05EA]/.test(letters[insertIdx])) {
    insertIdx--;
  }
  if (insertIdx < 0) return word + taamChar;

  // אם יש ניקוד על האות האחרונה, נכניס אחרי הניקוד
  let afterVowels = insertIdx + 1;
  while (afterVowels < letters.length && /[\u05B0-\u05C2\u05C4-\u05C7]/.test(letters[afterVowels])) {
    afterVowels++;
  }

  letters.splice(afterVowels, 0, taamChar);
  return letters.join('');
}

// קידוד חלוקות לפורמט URL (כגון e3_k1)
function serializeDivisions(boundaries) {
  const parts = { e: [], k: [], d: [], c: [] };
  for (const [gap, level] of boundaries.entries()) {
    switch (level) {
      case TAAM_LEVELS.EMPEROR: parts.e.push(gap); break;
      case TAAM_LEVELS.KING: parts.k.push(gap); break;
      case TAAM_LEVELS.DUKE: parts.d.push(gap); break;
      case TAAM_LEVELS.COUNT: parts.c.push(gap); break;
    }
  }
  return Object.entries(parts)
    .filter(([, list]) => list.length > 0)
    .map(([key, list]) => key + list.sort((a, b) => a - b).join('.'))
    .join('_');
}

// פענוח חלוקות מפורמט URL (כגון e3_k1)
function deserializeDivisions(str) {
  const boundaries = new Map();
  if (!str) return boundaries;
  const mapKey = { e: 0, k: 1, d: 2, c: 3 };

  for (const chunk of str.split('_')) {
    if (!chunk) continue;
    const prefix = chunk[0].toLowerCase();
    const level = mapKey[prefix];
    if (level !== undefined) {
      const numbers = chunk.slice(1).split('.');
      for (const num of numbers) {
        const parsed = parseInt(num, 10);
        if (!isNaN(parsed)) {
          boundaries.set(parsed, level);
        }
      }
    }
  }
  return boundaries;
}


// ====================
// File: src/utils/firebaseService.js
// ====================
// חיבור ל-Firebase Firestore + Auth לשמירת הגשות החידון ומעקב מרצה
// כדי להפעיל את Firebase: הדבק את פרטי הפרויקט שלך מתוך Firebase Console -> Project Settings -> Web App

const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyA1IgHHZldwUWtc0iRStpTnjpR-MTa4C-M',
  authDomain: 'project-7556774815385486013.firebaseapp.com',
  databaseURL: 'https://project-7556774815385486013-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'project-7556774815385486013',
  storageBucket: 'project-7556774815385486013.firebasestorage.app',
  messagingSenderId: '199333752857',
  appId: '1:199333752857:web:05f5d9eae039f80f5f3a88',
  measurementId: 'G-Y5S3YNCR00'
};

const LOCAL_SUBMISSIONS_KEY = 'teamim_quiz_submissions';

let cachedFirebaseApp = null;

function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG &&
    FIREBASE_CONFIG.apiKey &&
    FIREBASE_CONFIG.projectId &&
    typeof window !== 'undefined' &&
    window.firebase &&
    window.firebase.firestore
  );
}

function getFirebaseInstance() {
  if (!isFirebaseConfigured()) return null;
  if (!cachedFirebaseApp) {
    cachedFirebaseApp = window.firebase.apps && window.firebase.apps.length > 0
      ? window.firebase.app()
      : window.firebase.initializeApp(FIREBASE_CONFIG);
  }
  return {
    db: window.firebase.firestore(cachedFirebaseApp),
    auth: window.firebase.auth ? window.firebase.auth(cachedFirebaseApp) : null
  };
}

function getLocalSubmissions() {
  try {
    const raw = localStorage.getItem(LOCAL_SUBMISSIONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalSubmission(entry) {
  try {
    const list = getLocalSubmissions();
    list.unshift(entry);
    localStorage.setItem(LOCAL_SUBMISSIONS_KEY, JSON.stringify(list));
  } catch (e) {
    console.warn('Could not save local submission backup:', e);
  }
}

async function saveQuizSubmission(submission) {
  const cleanEntry = {
    quizId: String(submission.quizId || ''),
    quizTitle: String(submission.quizTitle || ''),
    studentName: String(submission.studentName || '').trim(),
    studentId: String(submission.studentId || '').trim(),
    score: Number(submission.score || 0),
    total: Number(submission.total || 0),
    answers: submission.answers || {},
    submittedAtIso: new Date().toISOString()
  };

  // תמיד שומרים גם גיבוי מקומי בדפדפן של התלמיד
  const localId = `local-${Date.now()}`;
  const fb = getFirebaseInstance();

  if (!fb) {
    saveLocalSubmission({ ...cleanEntry, id: localId, source: 'local' });
    return { ok: true, mode: 'local', id: localId };
  }

  try {
    const docRef = await fb.db.collection('quiz_submissions').add({
      ...cleanEntry,
      submittedAt: window.firebase.firestore.FieldValue.serverTimestamp()
    });
    saveLocalSubmission({ ...cleanEntry, id: docRef.id, source: 'firebase' });
    return { ok: true, mode: 'firebase', id: docRef.id };
  } catch (err) {
    console.error('Firebase save failed:', err);
    saveLocalSubmission({ ...cleanEntry, id: localId, source: 'local' });
    return {
      ok: false,
      mode: 'local',
      id: localId,
      error: err && err.message ? err.message : 'שגיאה בשליחה ל-Firebase'
    };
  }
}

function getCurrentTeacher() {
  const fb = getFirebaseInstance();
  if (!fb || !fb.auth) return null;
  return fb.auth.currentUser;
}

async function signInTeacher(email, password) {
  const fb = getFirebaseInstance();
  if (!fb || !fb.auth) {
    throw new Error('Firebase Auth אינו זמין או אינו מוגדר.');
  }
  const cred = await fb.auth.signInWithEmailAndPassword(email.trim(), password);
  return cred.user;
}

async function signOutTeacher() {
  const fb = getFirebaseInstance();
  if (fb && fb.auth) {
    await fb.auth.signOut();
  }
}

async function fetchQuizSubmissions(quizId = '') {
  const fb = getFirebaseInstance();
  if (!fb) {
    const localList = getLocalSubmissions();
    return {
      mode: 'local',
      submissions: quizId ? localList.filter(s => s.quizId === quizId) : localList
    };
  }

  // שולפים לפי תאריך ומסננים לפי חידון בצד הלקוח כדי להימנע מהצורך ב-Composite Index ב-Firestore
  const snapshot = await fb.db
    .collection('quiz_submissions')
    .orderBy('submittedAtIso', 'desc')
    .get();
  const allSubmissions = snapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      source: 'firebase'
    };
  });
  const submissions = quizId ? allSubmissions.filter(s => s.quizId === quizId) : allSubmissions;
  return { mode: 'firebase', submissions };
}

function exportSubmissionsToCSV(submissions = []) {
  const header = ['שם התלמיד', 'מזהה / מייל', 'חידון', 'ציון', 'מתוך', 'אחוז', 'תאריך ושעה', 'מקור'];
  const rows = submissions.map(s => {
    const pct = s.total > 0 ? Math.round((s.score / s.total) * 100) : 0;
    const formattedDate = s.submittedAtIso
      ? new Date(s.submittedAtIso).toLocaleString('he-IL')
      : '';
    return [
      s.studentName || '',
      s.studentId || '',
      s.quizTitle || s.quizId || '',
      s.score ?? '',
      s.total ?? '',
      `${pct}%`,
      formattedDate,
      s.source === 'firebase' ? 'Firebase' : 'מקומי'
    ].map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',');
  });

  const csvContent = '\uFEFF' + [header.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `teamim_quiz_submissions_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}


// ====================
// File: src/components/BracketSvg.jsx
// ====================

function BracketSvg({
  containerRef,
  wordRefs,
  brackets = [],
  visibleLevels = [0, 1, 2, 3]
}) {
  const [paths, setPaths] = useState([]);

  const updatePaths = useCallback(() => {
    if (!containerRef.current || !wordRefs.current || wordRefs.current.length === 0) {
      return;
    }

    const containerRect = containerRef.current.getBoundingClientRect();
    const rects = wordRefs.current.map(el => el ? el.getBoundingClientRect() : null);
    const validRects = rects.filter(Boolean);
    if (validRects.length === 0) return;

    // Minimum top of words in container coordinates
    const minWordTop = Math.min(...validRects.map(r => r.top)) - containerRect.top;

    // Baseline where all vertical ticks terminate (right above the letters/vowels)
    const tickBottom = Math.max(14, minWordTop - 6);

    // Height offset of the horizontal bar above tickBottom for each rank
    // Level 0 (קיסר - Blue): highest bar (28px above tickBottom)
    // Level 1 (מלך - Red): 20px above tickBottom
    // Level 2 (משנה - Orange): 14px above tickBottom
    // Level 3 (שליש - Green): 8px above tickBottom
    const levelBarOffsets = {
      0: 28, // קיסר
      1: 20, // מלך
      2: 14, // משנה
      3: 8   // שליש
    };

    // Color palette matching AlHaTorah exact aesthetic
    const levelColors = {
      0: '#0038ff', // קיסר: כחול מבריק
      1: '#dc2626', // מלך: אדום עמוק
      2: '#ea580c', // משנה: כתום
      3: '#16a34a'  // שליש: ירוק
    };

    const newPaths = [];

    brackets
      .filter(b => visibleLevels.includes(b.level))
      .forEach(b => {
        const subRects = [];
        for (let i = b.first; i <= b.last; i++) {
          if (rects[i]) subRects.push(rects[i]);
        }
        if (subRects.length === 0) return;

        // In RTL Hebrew:
        // Left-most pixel of the clause (with 2px margin)
        const left = Math.min(...subRects.map(r => r.left)) - containerRect.left - 2;
        // Right-most pixel of the clause (with 2px margin)
        const right = Math.max(...subRects.map(r => r.right)) - containerRect.left + 2;

        const offset = levelBarOffsets[b.level] !== undefined ? levelBarOffsets[b.level] : 28;
        const barY = Math.max(4, tickBottom - offset);

        // Path:
        // Left vertical tick from tickBottom up to barY
        // Horizontal bar from left to right
        // Right vertical tick from barY down to tickBottom
        const d = `M ${left} ${tickBottom} V ${barY} H ${right} V ${tickBottom}`;

        newPaths.push({
          d,
          color: levelColors[b.level] || '#0038ff',
          level: b.level
        });
      });

    setPaths(newPaths);
  }, [containerRef, wordRefs, brackets, visibleLevels]);

  useEffect(() => {
    updatePaths();

    const resizeObserver = new ResizeObserver(() => {
      updatePaths();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    window.addEventListener('resize', updatePaths);

    // Call after fonts and layout settle
    const timer1 = setTimeout(updatePaths, 60);
    const timer2 = setTimeout(updatePaths, 250);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updatePaths);
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [updatePaths, brackets, containerRef]);

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
      style={{ zIndex: 10 }}
    >
      {paths.map((p, idx) => (
        <path
          key={idx}
          d={p.d}
          stroke={p.color}
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
          fill="none"
          className="transition-all duration-150"
        />
      ))}
    </svg>
  );
}


// ====================
// File: src/components/WordTooltip.jsx
// ====================




function WordTooltip({ word, nextWord, cleanWord, children, isCleanMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const taam = getWordDominantTaam(word);
  const nextTaam = nextWord ? getWordDominantTaam(nextWord) : null;

  if (!taam || isCleanMode) {
    return <span className="inline-block relative">{children}</span>;
  }

  const levelInfo = LEVEL_INFO[taam.level] || LEVEL_INFO[0];
  const recordingInfo = audioSynth.getTaamRecordingInfo(taam.nameHe, {
    nextTaamName: nextTaam?.nameHe,
  });
  const hasRecording = Boolean(recordingInfo.src);

  const handlePlayTaam = (e) => {
    e.stopPropagation();
    if (isPlaying) {
      audioSynth.stopTaamMelody();
      setIsPlaying(false);
      return;
    }
    setIsPlaying(true);
    audioSynth.playTaamMelody(taam.nameHe, {
      nextTaamName: nextTaam?.nameHe,
      onEnd: () => setIsPlaying(false),
    });
  };

  return (
    <span
      className="inline-block relative group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <span className="cursor-pointer hover:bg-amber-100/70 rounded transition-colors px-0.5">
        {children}
      </span>

      {isOpen && (
        <div
          className="absolute z-50 bottom-full mb-3 right-1/2 transform translate-x-1/2 min-w-[200px] p-3 bg-white border border-slate-200 rounded-xl shadow-xl text-center pointer-events-auto transition-all animate-fadeIn"
          dir="rtl"
        >
          {/* חץ פופאבר */}
          <div className="absolute top-full right-1/2 transform translate-x-1/2 border-4 border-transparent border-t-white"></div>

          <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
            <div className="text-right">
              <span className="font-bold text-slate-800 text-lg tanakh-text block leading-tight">{taam.nameHe}</span>
              {recordingInfo.label && (
                <span className="text-[10px] font-semibold text-emerald-700">{recordingInfo.label}</span>
              )}
            </div>
            <button
              onClick={handlePlayTaam}
              title={
                isPlaying
                  ? 'עצור השמעה'
                  : hasRecording
                  ? `האזן להקלטת הטעם${recordingInfo.label ? ` (${recordingInfo.label})` : ''}`
                  : 'השמע מנגינת טעם'
              }
              className={`p-1 rounded-full transition-colors ${
                isPlaying
                  ? 'bg-amber-500 text-white animate-pulse'
                  : hasRecording
                  ? 'text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50'
                  : 'text-amber-600 hover:text-amber-700 hover:bg-amber-50'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 mb-1.5">
            <span
              className="inline-block w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: levelInfo.color }}
            />
            <span className="text-xs font-semibold text-slate-700">
              דרגה: {levelInfo.nameHe}
            </span>
          </div>

          <p className="text-[11px] text-slate-500 leading-tight">
            {levelInfo.description}
          </p>
        </div>
      )}
    </span>
  );
}


// ====================
// File: src/components/FontSettingsModal.jsx
// ====================

const FONTS_LIST = [
  {
    id: 'Taamey Frank CLM',
    name: 'Taamey Frank CLM (טעמי פרנק - מומלץ)',
    desc: 'גופן ייעודי ומדויק שפותח במיוחד למסורה ולטעמי המקרא על ידי פרויקט קולמוס.',
    isLocal: true
  },
  {
    id: 'Keter YG',
    name: 'Keter YG (כתר ארם צובא)',
    desc: 'גופן מופת המבוסס על כתב היד של כתר ארם צובא עם מיקום מדויק של סימני הטעמים.',
    isLocal: true
  },
  {
    id: 'Ezra SIL',
    name: 'Ezra SIL (עזרא)',
    desc: 'גופן מקראי שפותח על ידי מכון SIL עבור חוקרי מקרא ברחבי העולם.',
    isLocal: true
  },
  {
    id: 'Taamey David CLM',
    name: 'Taamey David CLM (טעמי דוד)',
    desc: 'אות דוד קלאסית עם טבלאות OpenType מורחבות לטעמי המקרא.',
    isLocal: true
  },
  {
    id: 'Noto Serif Hebrew',
    name: 'Noto Serif Hebrew (גוגל)',
    desc: 'גופן סריפי עברי אלגנטי מבית Google Fonts עם תמיכה מלאה בניקוד וטעמים.',
    isLocal: false
  },
  {
    id: 'Frank Ruhl Libre',
    name: 'Frank Ruhl Libre',
    desc: 'הגופן המסורתי של ספרי הדפוס העבריים.',
    isLocal: false
  }
];

function FontSettingsModal({
  isOpen,
  onClose,
  currentFont,
  onSelectFont,
  fontSize,
  onFontSizeChange,
  wordSpacing,
  onWordSpacingChange
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fadeIn" dir="rtl">
      <div className="bg-white border border-slate-200 rounded-3xl shadow-2xl max-w-xl w-full p-6 sm:p-8 overflow-hidden flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-amber-100 text-amber-800 rounded-xl">🔤</span>
            <div>
              <h2 className="text-xl font-bold text-slate-800">הגדרות גופן ותצוגת טעמים</h2>
              <p className="text-xs text-slate-500">בחר גופן אופטימלי להצגה מושלמת של הניקוד והטעמים</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center font-bold"
          >
            ✕
          </button>
        </div>

        {/* תצוגה מקדימה חיה */}
        <div className="bg-amber-50/40 border border-amber-200/80 rounded-2xl p-5 text-center">
          <div className="text-xs font-semibold text-slate-500 mb-2">תצוגה מקדימה חיה:</div>
          <div
            className="tanakh-text text-slate-900 leading-relaxed"
            style={{
              fontFamily: `"${currentFont}", serif`,
              fontSize: `${fontSize}px`,
              wordSpacing: `${wordSpacing}px`
            }}
          >
            וַיֹּ֥אמֶר אֱלֹהִ֖ים יְהִ֣י א֑וֹר וַֽיְהִי־אֽוֹר׃
          </div>
          <div className="text-[11px] text-amber-800/80 mt-2 font-sans font-medium">
            הגופן הפעיל כעת: {currentFont}
          </div>
        </div>

        {/* בחירת גופן */}
        <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-1">
          <label className="text-xs font-bold text-slate-700">בחר גופן מקראי:</label>
          <div className="grid grid-cols-1 gap-2">
            {FONTS_LIST.map((f) => {
              const isSelected = currentFont === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => onSelectFont(f.id)}
                  className={`text-right p-3 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'border-amber-500 bg-amber-50 text-amber-950 ring-1 ring-amber-500'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div>
                    <div className="font-bold text-sm flex items-center gap-2">
                      <span style={{ fontFamily: `"${f.id}", serif` }}>{f.name}</span>
                      {f.isLocal && (
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-sans font-semibold">
                          מותקן מקומית
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{f.desc}</div>
                  </div>
                  {isSelected && <span className="text-amber-600 font-bold">✓</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* בקרות גודל וריווח */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100 pt-4">
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>גודל גופן המקרא:</span>
              <span>{fontSize}px</span>
            </div>
            <input
              type="range"
              min="24"
              max="54"
              value={fontSize}
              onChange={(e) => onFontSizeChange(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>ריווח בין מילים:</span>
              <span>{wordSpacing}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="24"
              value={wordSpacing}
              onChange={(e) => onWordSpacingChange(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-all shadow-sm btn-3d"
        >
          סגור והחל הגדרות
        </button>
      </div>
    </div>
  );
}


// ====================
// File: src/components/Navbar.jsx
// ====================

function Navbar({ activeTab, onSelectTab, onOpenFontModal, currentFont, completedLessonsCount, completedVersesCount }) {
  const tabs = [
    { id: 'etnachta', label: 'איפה החציה?', icon: '🎯', badge: '75 פסוקים' },
    { id: 'quiz', label: 'חידוני שיעור', icon: '🎬', badge: 'שיעור 1' },
    { id: 'lab', label: 'מעבדת חלוקה', icon: '🔬' },
    { id: 'course', label: 'קורס מודרך', icon: '🎓', badge: completedLessonsCount > 0 ? `${completedLessonsCount}/7` : null },
    { id: 'exercises', label: 'תרגילים ומשימות', icon: '📝', badge: completedVersesCount > 0 ? `${completedVersesCount}` : null },
    { id: 'table', label: 'לוח הטעמים השלם', icon: '📖' },
    { id: 'teacher', label: 'מרכז המורה', icon: '👨‍🏫' },
    { id: 'dashboard', label: 'התקדמות תלמיד', icon: '🏆' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-xs" dir="rtl">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* לוגו וכותרת */}
        <div
          className="flex items-center gap-2.5 cursor-pointer select-none"
          onClick={() => onSelectTab('lab')}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 text-white flex items-center justify-center text-xl shadow-md font-bold">
            ט
          </div>
          <div>
            <div className="font-extrabold text-slate-900 text-lg sm:text-xl tracking-tight flex items-center gap-1.5">
              <span>מעבדת טעמי המקרא</span>
            </div>
            <div className="text-[11px] text-slate-500 font-medium -mt-0.5">
              לימוד, תרגול והטעמה אינטראקטיבית
            </div>
          </div>
        </div>

        {/* טאבים לניווט */}
        <nav className="flex items-center gap-1 overflow-x-auto py-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive ? 'bg-white text-amber-700' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* כפתור הגדרות גופן */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenFontModal}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold transition-all flex items-center gap-1.5 btn-3d"
            title="שינוי גופן והגדרות תצוגת טעמים"
          >
            <span>🔤</span>
            <span className="hidden sm:inline">גופן:</span>
            <span className="text-amber-800 font-medium truncate max-w-[100px]">{currentFont}</span>
          </button>
        </div>
      </div>
    </header>
  );
}


// ====================
// File: src/components/TeamimLab.jsx
// ====================







function TeamimLab({ onNavigateToCourse, currentFont, fontSize, onVerseCompleted, initialVerseId }) {
  // קביעת הפסוק הנוכחי
  const [selectedVerseIndex, setSelectedVerseIndex] = useState(() => {
    if (initialVerseId) {
      const idx = VERSES_DATABASE.findIndex(v => v.id === initialVerseId);
      if (idx !== -1) return idx;
    }
    return 0;
  });

  useEffect(() => {
    if (initialVerseId) {
      const idx = VERSES_DATABASE.findIndex(v => v.id === initialVerseId);
      if (idx !== -1) {
        setSelectedVerseIndex(idx);
      }
    }
  }, [initialVerseId]);

  const currentVerse = VERSES_DATABASE[selectedVerseIndex] || VERSES_DATABASE[0];

  // רמה פעילה לבחירה (0=קיסר, 1=מלך, 2=משנה, 3=שליש)
  const [activeLevel, setActiveLevel] = useState(TAAM_LEVELS.KING);

  // חלוקות שיצר המשתמש: Map<gapIndex, level>
  const [boundaries, setBoundaries] = useState(new Map());

  // מצבי תצוגה
  const [isCleanMode, setIsCleanMode] = useState(false); // מצב ללא טעמים
  const [showAnswer, setShowAnswer] = useState(true);    // הצגת החלוקה האמיתית כברירת מחדל
  const [generatedText, setGeneratedText] = useState(null); // טקסט שנוצר ב"צור טעמים"
  const [alertMessage, setAlertMessage] = useState(null);   // הודעת שגיאה / הנחיה
  const [linkCopied, setLinkCopied] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false); // הסבר מתקפל

  // מזהי רפרנס לחישוב מיקום הסוגריים
  const containerRef = useRef(null);
  const answerContainerRef = useRef(null);
  const wordRefs = useRef([]);
  const answerWordRefs = useRef([]);

  // מילים נקיות מטעמים
  const cleanVerseText = React.useMemo(() => stripTeamim(currentVerse.text), [currentVerse.text]);
  const cleanWords = React.useMemo(() => cleanVerseText.trim().split(/\s+/), [cleanVerseText]);
  const originalWords = React.useMemo(() => currentVerse.text.trim().split(/\s+/), [currentVerse.text]);

  // הטקסט המוצג בפועל בתיבת התרגול
  const displayWords = React.useMemo(() => {
    if (generatedText) {
      return generatedText.trim().split(/\s+/);
    }
    if (isCleanMode) {
      return cleanWords;
    }
    return originalWords;
  }, [generatedText, isCleanMode, cleanWords, originalWords]);

  // התאמת גודל גופן אוטומטית לפי אורך הפסוק כדי שיישב תמיד בשורה אחת אלגנטית
  const autoFontSize = React.useMemo(() => {
    const wordCount = displayWords.length;
    if (wordCount <= 5) return Math.min(fontSize || 36, 36);
    if (wordCount <= 8) return Math.min(fontSize || 36, 31);
    if (wordCount <= 12) return Math.min(fontSize || 36, 26);
    if (wordCount <= 16) return Math.min(fontSize || 36, 22);
    return Math.min(fontSize || 36, 19);
  }, [displayWords.length, fontSize]);

  // סוגריים מחושבים עבור תיבת המשתמש
  const userBrackets = React.useMemo(() => {
    return buildBracketsFromBoundaries(cleanWords.length, boundaries);
  }, [cleanWords.length, boundaries]);

  // סוגריים של החלוקה האמיתית לפי המסורה
  const trueBrackets = React.useMemo(() => {
    if (currentVerse.trueDivisions && currentVerse.trueDivisions.length > 0) {
      const divMap = new Map();
      currentVerse.trueDivisions.forEach(d => divMap.set(d.gap, d.level));
      return buildBracketsFromBoundaries(cleanWords.length, divMap);
    }
    return buildHierarchyFromText(currentVerse.text);
  }, [currentVerse, cleanWords.length]);

  // בדיקת קישור URL בהטענה
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const divParam = urlParams.get('div');
    const seferParam = urlParams.get('sefer');
    const perekParam = urlParams.get('perek');
    const pasukParam = urlParams.get('pasuk');

    if (seferParam) {
      const foundIdx = VERSES_DATABASE.findIndex(v =>
        v.sefer.toLowerCase() === seferParam.toLowerCase() &&
        Number(v.perek) === Number(perekParam || 1) &&
        Number(v.pasuk) === Number(pasukParam || 1)
      );
      if (foundIdx !== -1) {
        setSelectedVerseIndex(foundIdx);
      }
    }

    if (divParam) {
      const parsed = deserializeDivisions(divParam);
      setBoundaries(parsed);
    } else {
      // חלוקת ברירת מחדל לפסוק בראשית א:ג (בדיוק כמו בצילום המסך של המשתמש: div=e3_k1)
      if (currentVerse.id === 'bereshit-1-3') {
        const defaultMap = new Map();
        defaultMap.set(3, TAAM_LEVELS.EMPEROR);
        defaultMap.set(1, TAAM_LEVELS.KING);
        setBoundaries(defaultMap);
      } else {
        setBoundaries(new Map());
      }
    }
  }, [selectedVerseIndex]);

  // לחיצה על מילה לקביעת חלוקה אחריה
  const handleToggleBoundary = (wordIdx) => {
    if (wordIdx >= cleanWords.length - 1) return;

    setGeneratedText(null);
    setAlertMessage(null);

    // אם כבר קיימת חלוקה באותו מקום ובאותה רמה -> מסירים אותה
    if (boundaries.get(wordIdx) === activeLevel) {
      const nextMap = new Map(boundaries);
      nextMap.delete(wordIdx);
      setBoundaries(nextMap);
      return;
    }

    // אימות חוקיות
    const validation = validateBoundary(cleanWords, boundaries, wordIdx, activeLevel);
    if (!validation.ok) {
      setAlertMessage(validation.message);
      return;
    }

    // הוספה או עדכון
    const nextMap = new Map(boundaries);
    nextMap.set(wordIdx, activeLevel);
    setBoundaries(nextMap);

    // בדיקת התאמה לפתרון
    checkCompletion(nextMap);
  };

  const checkCompletion = (userMap) => {
    if (!currentVerse.trueDivisions) return;
    const isMatch = currentVerse.trueDivisions.every(d => userMap.get(d.gap) === d.level) &&
      userMap.size === currentVerse.trueDivisions.length;

    if (isMatch && onVerseCompleted) {
      onVerseCompleted(currentVerse.id);
    }
  };

  // צור טעמים - סינתזה אוטומטית לפי הסוגריים
  const handleGenerateTeamim = () => {
    if (boundaries.size === 0) {
      setAlertMessage('הצב תחילה חלוקות (קיסר, מלך) על הפסוק לפני לחיצה על "צור טעמים".');
      return;
    }
    const result = synthesizeTeamim(cleanWords, boundaries);
    setGeneratedText(result);
    setAlertMessage(null);
  };

  // נקה חלוקות
  const handleClearDivisions = () => {
    setBoundaries(new Map());
    setGeneratedText(null);
    setAlertMessage(null);
  };

  // נקה טעמים / החזר טעמים
  const handleToggleCleanMarks = () => {
    setIsCleanMode(!isCleanMode);
    setGeneratedText(null);
  };

  // העתקת קישור
  const handleCopyLink = () => {
    const url = new URL(window.location.origin + window.location.pathname);
    url.searchParams.set('sefer', currentVerse.sefer);
    url.searchParams.set('perek', currentVerse.perek);
    url.searchParams.set('pasuk', currentVerse.pasuk);
    url.searchParams.set('div', serializeDivisions(boundaries));

    navigator.clipboard.writeText(url.toString());
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2500);
  };

  // השמעת קריאת הפסוק
  const handlePlayAudio = () => {
    if (isPlayingAudio) {
      audioSynth.stopVerseAudio();
      setIsPlayingAudio(false);
    } else {
      setIsPlayingAudio(true);
      audioSynth.playVerseAudio(currentVerse.sefer, currentVerse.perek, currentVerse.pasuk, () => {
        setIsPlayingAudio(false);
      });
    }
  };

  // רשימת הדרגות עבור הכפתורים העגולים העליונים (מימין לשמאל: קיסר, מלך, משנה, שליש)
  const rankButtons = [
    { level: TAAM_LEVELS.EMPEROR, name: 'קיסר', color: '#0038ff' },
    { level: TAAM_LEVELS.KING, name: 'מלך', color: '#dc2626' },
    { level: TAAM_LEVELS.DUKE, name: 'משנה', color: '#ea580c' },
    { level: TAAM_LEVELS.COUNT, name: 'שליש', color: '#16a34a' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-5" dir="rtl">
      {/* כרטיס המודאל המרכזי הראשי - מעוצב בדיוק 1:1 לפי צילום המסך של מעבדת טעמי המקרא */}
      <div className="bg-white border border-slate-300 rounded-3xl shadow-xl p-5 sm:p-7 flex flex-col gap-4 sm:gap-5">

        {/* שורת כותרת עליונה */}
        <div className="flex items-center justify-between pb-0.5">
          {/* כפתורי שמאל: שפה, השמעה */}
          <div className="flex items-center gap-3">
            <span className="text-slate-400 hover:text-slate-600 font-bold text-sm cursor-pointer select-none">
              En
            </span>
            <button
              onClick={handlePlayAudio}
              title={isPlayingAudio ? "עצור השמעה" : "האזן לנגינת הפסוק"}
              className={`p-1.5 rounded-lg border text-sm transition-all ${
                isPlayingAudio
                  ? 'bg-amber-500 text-white border-amber-600 animate-pulse'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isPlayingAudio ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                )}
              </svg>
            </button>
          </div>

          {/* כותרת הפסוק ובחירת פסוק מהירה */}
          <div className="flex items-center gap-3">
            <select
              value={selectedVerseIndex}
              onChange={(e) => setSelectedVerseIndex(Number(e.target.value))}
              className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-slate-400"
            >
              {VERSES_DATABASE.map((v, idx) => (
                <option key={v.id} value={idx}>
                  {v.seferHe} {v.perekHe}:{v.pasukHe} ({v.difficulty})
                </option>
              ))}
            </select>
            <span className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {currentVerse.seferHe} {currentVerse.perekHe}:{currentVerse.pasukHe}
            </span>
          </div>
        </div>

        {/* 4 כפתורי דרגות עגולים (קיסר, מלך, משנה, שליש) בדיוק כמו בעיצוב המקורי */}
        <div className="flex items-center justify-center gap-3 select-none">
          {rankButtons.map(item => {
            const isSelected = activeLevel === item.level;
            return (
              <button
                key={item.level}
                onClick={() => setActiveLevel(item.level)}
                className="h-[34px] min-w-[72px] px-5 rounded-full border-2 text-sm font-bold transition-all cursor-pointer flex items-center justify-center active:scale-95"
                style={{
                  borderColor: item.color,
                  backgroundColor: isSelected ? item.color : '#ffffff',
                  color: isSelected ? '#ffffff' : '#334155',
                  boxShadow: isSelected
                    ? `0 3px 8px ${item.color}55`
                    : '0 2px 4px rgba(0,0,0,0.06)'
                }}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {/* הודעת התראה במידת הצורך */}
        {alertMessage && (
          <div className="bg-amber-50 border border-amber-300 text-amber-900 rounded-xl px-4 py-2 text-xs font-semibold flex items-center justify-between gap-2 animate-fadeIn">
            <span>⚠️ {alertMessage}</span>
            <button onClick={() => setAlertMessage(null)} className="text-amber-600 hover:text-amber-800">✕</button>
          </div>
        )}

        {/* ========================================================= */}
        {/* מסגרת 1: תיבת התרגול והחלוקה של התלמיד (The Top Frame) */}
        {/* ========================================================= */}
        <div
          className="bg-white rounded-2xl shadow-xs overflow-x-auto overflow-y-hidden"
          style={{
            border: '1.5px solid #1e293b'
          }}
        >
          <div
            ref={containerRef}
            className="relative min-w-full w-max mx-auto min-h-[135px] pt-11 pb-5 px-6 sm:px-10 flex items-center justify-center"
          >
            {/* סוגריים וקטוריים של התלמיד */}
            <BracketSvg
              containerRef={containerRef}
              wordRefs={wordRefs}
              brackets={userBrackets}
              visibleLevels={[0, 1, 2, 3]}
            />

            {/* שורת המילים הרציפה והנקייה (שורה אחת רציפה ללא שבירה, ללא שום נקודות מפריעות) */}
            <div
              className="relative z-20 flex items-center justify-center whitespace-nowrap tanakh-text select-none leading-none gap-x-2 sm:gap-x-3"
              style={{ fontSize: `${autoFontSize}px` }}
            >
              {displayWords.map((word, wordIdx) => {
                return (
                  <span
                    key={wordIdx}
                    ref={el => wordRefs.current[wordIdx] = el}
                    onClick={() => handleToggleBoundary(wordIdx)}
                    className="inline-block cursor-pointer px-1.5 py-0.5 rounded-lg hover:bg-slate-100 transition-colors"
                    title={`לחץ לקביעת או ביטול חלוקת ${LEVEL_INFO[activeLevel].nameHe} אחרי מילה זו`}
                  >
                    <WordTooltip
                      word={word}
                      nextWord={displayWords[wordIdx + 1]}
                      cleanWord={cleanWords[wordIdx]}
                      isCleanMode={isCleanMode}
                    >
                      {word}
                    </WordTooltip>
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* כותרת הפרדה אלגנטית במרכז: החלוקה האמיתית */}
        {/* ========================================================= */}
        {showAnswer && (
          <div className="text-center -my-2.5">
            <span className="text-xs font-medium text-slate-400 tracking-wider">
              החלוקה האמיתית
            </span>
          </div>
        )}

        {/* ========================================================= */}
        {/* מסגרת 2: תיבת החלוקה האמיתית (The Bottom Frame) */}
        {/* ========================================================= */}
        {showAnswer && (
          <div
            className="bg-white rounded-2xl shadow-xs overflow-x-auto overflow-y-hidden animate-fadeIn"
            style={{
              border: '1.5px solid #1e293b'
            }}
          >
            <div
              ref={answerContainerRef}
              className="relative min-w-full w-max mx-auto min-h-[135px] pt-11 pb-5 px-6 sm:px-10 flex items-center justify-center"
            >
              {/* סוגריים וקטוריים של החלוקה האמיתית לפי המסורה */}
              <BracketSvg
                containerRef={answerContainerRef}
                wordRefs={answerWordRefs}
                brackets={trueBrackets}
                visibleLevels={[0, 1, 2, 3]}
              />

              {/* שורת המילים האותנטית */}
              <div
                className="relative z-20 flex items-center justify-center whitespace-nowrap tanakh-text select-none leading-none gap-x-2 sm:gap-x-3 text-slate-900"
                style={{ fontSize: `${autoFontSize}px` }}
              >
                {originalWords.map((word, wIdx) => (
                  <span
                    key={wIdx}
                    ref={el => answerWordRefs.current[wIdx] = el}
                    className="inline-block px-1.5 py-0.5"
                  >
                    <WordTooltip word={word} nextWord={originalWords[wIdx + 1]} cleanWord={cleanWords[wIdx]}>
                      {word}
                    </WordTooltip>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* שורת כפתורי פעולה תחתונה בעיצוב 1:1 לפי צילום המסך של על התורה */}
        {/* ========================================================= */}
        <div className="flex flex-nowrap items-center justify-center gap-2 sm:gap-3 pt-1 select-none overflow-x-auto">
          {/* צור טעמים */}
          <button
            onClick={handleGenerateTeamim}
            className="h-9 px-3.5 sm:px-4 rounded-xl border border-slate-900 bg-gradient-to-b from-white to-slate-100 hover:from-slate-50 hover:to-slate-200 active:scale-[0.98] text-slate-900 text-xs sm:text-sm font-semibold shadow-xs flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer"
          >
            <span>🪄</span>
            <span>צור טעמים</span>
          </button>

          {/* נקה חלוקות */}
          <button
            onClick={handleClearDivisions}
            className="h-9 px-3.5 sm:px-4 rounded-xl border border-slate-900 bg-gradient-to-b from-white to-slate-100 hover:from-slate-50 hover:to-slate-200 active:scale-[0.98] text-slate-900 text-xs sm:text-sm font-semibold shadow-xs flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer"
          >
            <span>🗑️</span>
            <span>נקה חלוקות</span>
          </button>

          {/* נקה טעמים */}
          <button
            onClick={handleToggleCleanMarks}
            className="h-9 px-3.5 sm:px-4 rounded-xl border border-slate-900 bg-gradient-to-b from-white to-slate-100 hover:from-slate-50 hover:to-slate-200 active:scale-[0.98] text-slate-900 text-xs sm:text-sm font-semibold shadow-xs flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer"
          >
            <span>✕</span>
            <span>{isCleanMode ? 'החזר טעמים' : 'נקה טעמים'}</span>
          </button>

          {/* הסתר/גלה תשובה */}
          <button
            onClick={() => setShowAnswer(!showAnswer)}
            className="h-9 px-3.5 sm:px-4 rounded-xl border border-slate-900 bg-gradient-to-b from-white to-slate-100 hover:from-slate-50 hover:to-slate-200 active:scale-[0.98] text-slate-900 text-xs sm:text-sm font-semibold shadow-xs flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer"
          >
            <span>{showAnswer ? '🙈' : '👁️'}</span>
            <span>{showAnswer ? 'הסתר תשובה' : 'גלה תשובה'}</span>
          </button>

          {/* העתק קישור */}
          <button
            onClick={handleCopyLink}
            className={`h-9 px-3.5 sm:px-4 rounded-xl border border-slate-900 text-xs sm:text-sm font-semibold shadow-xs flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
              linkCopied
                ? 'bg-emerald-100 text-emerald-900 border-emerald-600'
                : 'bg-gradient-to-b from-white to-slate-100 hover:from-slate-50 hover:to-slate-200 active:scale-[0.98] text-slate-900'
            }`}
          >
            <span>🔗</span>
            <span>{linkCopied ? 'הועתק!' : 'העתק קישור'}</span>
          </button>
        </div>

        {/* הסבר פרשני על הפסוק (מתקפל / עדין) */}
        {showAnswer && currentVerse.explanation && (
          <div className="mt-1">
            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="text-xs text-slate-500 hover:text-slate-800 font-semibold flex items-center gap-1 mx-auto transition-colors"
            >
              <span>💡</span>
              <span>{showExplanation ? 'הסתר הסבר לחלוקה' : 'הצג הסבר לחלוקת הפסוק לפי המסורה'}</span>
              <span>{showExplanation ? '▲' : '▼'}</span>
            </button>
            {showExplanation && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-700 leading-relaxed mt-2 animate-fadeIn">
                <p>{currentVerse.explanation}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}


// ====================
// File: src/components/EtnachtaTrainer.jsx
// ====================




function EtnachtaTrainer({ currentFont, onOpenInLab }) {
  // סינונים
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterDifficulty, setFilterDifficulty] = useState('all');

  // רשימת הפסוקים המסוננת
  const filteredVerses = useMemo(() => {
    return ETNACHTA_VERSES.filter(v => {
      if (filterCategory !== 'all' && v.category !== filterCategory) return false;
      if (filterDifficulty !== 'all' && v.difficulty !== filterDifficulty) return false;
      return true;
    });
  }, [filterCategory, filterDifficulty]);

  // אינדקס הפסוק הנוכחי ברשימה המסוננת
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentVerse = filteredVerses[currentIndex] || filteredVerses[0] || ETNACHTA_VERSES[0];

  // מצב אינטראקציה של התלמיד עבור הפסוק הנוכחי
  const [selectedWordIndex, setSelectedWordIndex] = useState(null); // האינדקס שלחץ התלמיד
  const [isAnswered, setIsAnswered] = useState(false);              // האם כבר ניחש
  const [isCorrect, setIsCorrect] = useState(false);                // האם צדק
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // סטטיסטיקות וניקוד
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [totalAttempted, setTotalAttempted] = useState(0);

  // איפוס בחירה בעת מעבר פסוק או שינוי סינון
  useEffect(() => {
    setSelectedWordIndex(null);
    setIsAnswered(false);
    setIsCorrect(false);
    if (isPlayingAudio) {
      audioSynth.stopVerseAudio();
      setIsPlayingAudio(false);
    }
  }, [currentIndex, currentVerse?.id]);

  // לחיצה על מילה
  const handleWordClick = (wordIdx) => {
    if (isAnswered) return; // לאחר שכבר נחשף הפסוק, אין שינוי בלחיצה נוספת

    setSelectedWordIndex(wordIdx);
    setIsAnswered(true);
    setTotalAttempted(prev => prev + 1);

    const isMatch = wordIdx === currentVerse.etnachtaIndex;
    setIsCorrect(isMatch);

    if (isMatch) {
      setStreak(prev => prev + 1);
      setScore(prev => prev + 1);
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.65 }
        });
      } catch (e) {}
    } else {
      setStreak(0);
    }
  };

  // הצהרה שאין אתנחתא בפסוק (עבור פסוקים קצרצרים)
  const handleNoEtnachtaClick = () => {
    if (isAnswered) return;
    setSelectedWordIndex(-1);
    setIsAnswered(true);
    setTotalAttempted(prev => prev + 1);

    const isMatch = currentVerse.etnachtaIndex === -1;
    setIsCorrect(isMatch);

    if (isMatch) {
      setStreak(prev => prev + 1);
      setScore(prev => prev + 1);
      try {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.65 } });
      } catch (e) {}
    } else {
      setStreak(0);
    }
  };

  // מעבר לפסוק הבא
  const handleNextVerse = () => {
    if (currentIndex < filteredVerses.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setCurrentIndex(0); // חזרה להתחלה
    }
  };

  // מעבר לפסוק הקודם
  const handlePrevVerse = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    } else {
      setCurrentIndex(filteredVerses.length - 1);
    }
  };

  // ערבוב אקראי
  const handleShuffle = () => {
    const randomIdx = Math.floor(Math.random() * filteredVerses.length);
    setCurrentIndex(randomIdx);
  };

  // השמעת קריאת הפסוק
  const handlePlayAudio = () => {
    if (isPlayingAudio) {
      audioSynth.stopVerseAudio();
      setIsPlayingAudio(false);
    } else {
      setIsPlayingAudio(true);
      audioSynth.playVerseAudio(currentVerse.sefer, currentVerse.perek, currentVerse.pasuk, () => {
        setIsPlayingAudio(false);
      });
    }
  };

  // חישוב גודל גופן מותאם
  const autoFontSize = useMemo(() => {
    const len = currentVerse.cleanWords.length;
    if (len <= 5) return 'text-3xl sm:text-4xl';
    if (len <= 9) return 'text-2xl sm:text-3xl';
    if (len <= 14) return 'text-xl sm:text-2xl';
    return 'text-lg sm:text-xl';
  }, [currentVerse.cleanWords.length]);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-7" dir="rtl">
      {/* כרטיס ראשי מהודר */}
      <div className="bg-white border border-slate-200 rounded-3xl shadow-xl p-6 sm:p-9 flex flex-col gap-6">

        {/* שורת כותרת עליונה ובקרים */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                איפה החציה הראשית?
              </h1>
              <span className="bg-amber-100 text-amber-900 text-xs font-bold px-2.5 py-0.5 rounded-full">
                אימון מהיר
              </span>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
              זהה את נקודת החלוקה המרכזית (האתנחתא) שמפצלת את הפסוק לשני חלקיו התחביריים.
            </p>
          </div>

          {/* לוח ניקוד ורצף הצלחות */}
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 select-none">
            <div className="flex items-center gap-1.5" title="רצף הצלחות נוכחי">
              <span className="text-lg">🔥</span>
              <span className="font-extrabold text-amber-600 text-sm">{streak}</span>
              <span className="text-[11px] text-slate-400 font-medium">רצף</span>
            </div>
            <div className="h-4 w-px bg-slate-200" />
            <div className="flex items-center gap-1.5" title="סה״כ הצלחות מתוך ניסיונות">
              <span className="text-lg">🏆</span>
              <span className="font-extrabold text-emerald-600 text-sm">{score}/{totalAttempted}</span>
              <span className="text-[11px] text-slate-400 font-medium">הצלחות</span>
            </div>
          </div>
        </div>

        {/* סינון קטגוריות ורמות קושי */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-bold select-none">
          {/* קטגוריה: תורה / נביאים / מגילות */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
            {[
              { id: 'all', label: 'כל התנ״ך' },
              { id: 'תורה', label: 'תורה' },
              { id: 'נביאים', label: 'נביאים' },
              { id: 'מגילות', label: 'מגילות' },
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => { setFilterCategory(cat.id); setCurrentIndex(0); }}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  filterCategory === cat.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* רמת קושי */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
            {[
              { id: 'all', label: 'כל הרמות' },
              { id: 'קל', label: 'קל' },
              { id: 'בינוני', label: 'בינוני' },
              { id: 'מתקדם', label: 'מתקדם' },
            ].map(diff => (
              <button
                key={diff.id}
                onClick={() => { setFilterDifficulty(diff.id); setCurrentIndex(0); }}
                className={`px-2.5 py-1.5 rounded-lg transition-all ${
                  filterDifficulty === diff.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {diff.label}
              </button>
            ))}
          </div>

          {/* ערבוב ומד התקדמות */}
          <div className="flex items-center gap-2 text-slate-500">
            <span>פסוק {currentIndex + 1} מתוך {filteredVerses.length}</span>
            <button
              onClick={handleShuffle}
              title="ערבב ובחר פסוק אקראי"
              className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-all"
            >
              🔀
            </button>
          </div>
        </div>

        {/* באנר ההנחיה לפסוק */}
        <div className="flex items-center justify-between bg-amber-50/70 border border-amber-200/80 rounded-2xl px-4 py-2.5">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-950">
            <span>💡</span>
            <span>
              {!isAnswered
                ? 'איפה מסתיים החצי הראשון? לחץ על המילה שלדעתך נושאת את האתנחתא:'
                : isCorrect
                ? '🎉 נכון מאוד! הנה חלוקת הפסוק המלאה והטעמים:'
                : '💡 הנה החלוקה המסורתית המדויקת והטעמים:'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-700">
              {currentVerse.seferHe} {currentVerse.perekHe}:{currentVerse.pasukHe}
            </span>
            <button
              onClick={handlePlayAudio}
              title={isPlayingAudio ? "עצור השמעה" : "האזן לפסוק"}
              className={`p-1 rounded-lg border text-xs transition-all ${
                isPlayingAudio ? 'bg-amber-500 text-white' : 'bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {isPlayingAudio ? '⏹️' : '🔊'}
            </button>
          </div>
        </div>

        {/* ========================================================= */}
        {/* המסגרת המרכזית: הצגת הפסוק (אינטראקטיבי) */}
        {/* ========================================================= */}
        <div
          className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm flex flex-col justify-center items-center select-none transition-all relative overflow-hidden"
          style={{
            border: '2px solid #1e293b',
            minHeight: '170px'
          }}
        >
          {/* מצב 1: לפני שהתלמיד בחר - טקסט מנוקד בלבד ללא טעמים עם מילים לחיצות */}
          {!isAnswered && (
            <div className={`w-full flex flex-wrap items-center justify-center text-center gap-x-2.5 sm:gap-x-3.5 gap-y-3 tanakh-text ${autoFontSize}`}>
              {currentVerse.cleanWords.map((word, wordIdx) => (
                <button
                  key={wordIdx}
                  onClick={() => handleWordClick(wordIdx)}
                  className="px-2.5 py-1 rounded-xl transition-all border border-transparent hover:border-amber-400 hover:bg-amber-50 hover:text-amber-950 active:scale-95 cursor-pointer leading-tight font-medium"
                  title="לחץ כאן אם לדעתך כאן מסתיים החצי הראשון"
                >
                  {word}
                </button>
              ))}
            </div>
          )}

          {/* מצב 2: לאחר הבחירה - חשיפת הטעמים המלאים וחלוקה לשני חצאים מובחנים */}
          {isAnswered && (
            <div className="w-full flex flex-col gap-5 items-center animate-fadeIn">
              {/* שני חצאי הפסוק המוצגים בהטעמתם המלאה */}
              <div className={`w-full flex flex-wrap items-center justify-center text-center gap-4 tanakh-text ${autoFontSize} leading-relaxed`}>
                {/* חצי א': עד האתנחתא */}
                {currentVerse.etnachtaIndex !== -1 ? (
                  <>
                    <div className="inline-flex flex-col items-center justify-center rounded-2xl bg-blue-50/80 border-2 border-blue-400 text-blue-950 shadow-xs p-3.5 pt-2.5">
                      <div className="text-[11px] font-black text-blue-800 bg-blue-100/90 border border-blue-300 px-2.5 py-0.5 rounded-full mb-2.5 self-start select-none flex items-center gap-1">
                        <span>👑</span>
                        <span>חצי ראשון (עד האתנחתא)</span>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
                        {currentVerse.wordsWithTeamim.slice(0, currentVerse.etnachtaIndex + 1).map((w, i) => {
                          const isThisEtnachta = i === currentVerse.etnachtaIndex;
                          return (
                            <span
                              key={i}
                              className={`px-1.5 py-0.5 rounded-lg ${
                                isThisEtnachta
                                  ? 'bg-amber-200/90 font-black text-amber-950 ring-2 ring-amber-400'
                                  : ''
                              }`}
                            >
                              {w}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    <span className="text-2xl font-bold text-slate-300 select-none hidden sm:inline">|</span>

                    {/* חצי ב': מהאתנחתא ועד סוף הפסוק */}
                    <div className="inline-flex flex-col items-center justify-center rounded-2xl bg-purple-50/70 border-2 border-purple-300 text-purple-950 shadow-xs p-3.5 pt-2.5">
                      <div className="text-[11px] font-black text-purple-800 bg-purple-100/90 border border-purple-300 px-2.5 py-0.5 rounded-full mb-2.5 self-start select-none flex items-center gap-1">
                        <span>👑</span>
                        <span>חצי שני (סילוק)</span>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
                        {currentVerse.wordsWithTeamim.slice(currentVerse.etnachtaIndex + 1).map((w, i) => (
                          <span key={i} className="px-1.5 py-0.5">
                            {w}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  // מקרה מיוחד של פסוק ללא אתנחתא
                  <div className="inline-flex flex-col items-center justify-center rounded-2xl bg-amber-50 border-2 border-amber-400 text-amber-950 shadow-xs p-3.5 pt-2.5">
                    <div className="text-[11px] font-black text-amber-800 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded-full mb-2.5 self-start select-none flex items-center gap-1">
                      <span>פסוק קצרצר (ללא אתנחתא)</span>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
                      {currentVerse.wordsWithTeamim.map((w, i) => (
                        <span key={i} className="px-1.5 py-0.5">{w}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* משוב על בחירת התלמיד */}
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold pt-1">
                {isCorrect ? (
                  <div className="bg-emerald-100 text-emerald-900 border border-emerald-300 px-4 py-1.5 rounded-xl flex items-center gap-1.5 shadow-xs">
                    <span>✓</span>
                    <span>
                      {currentVerse.etnachtaIndex !== -1
                        ? `מדויק! האתנחתא יושבת על המילה "${currentVerse.etnachtaWord}".`
                        : 'מדויק! בפסוק זה אכן אין אתנחתא כלל.'}
                    </span>
                  </div>
                ) : (
                  <div className="bg-rose-50 text-rose-900 border border-rose-300 px-4 py-1.5 rounded-xl flex items-center gap-2 shadow-xs">
                    <span>✕</span>
                    <span>
                      {selectedWordIndex !== -1 && selectedWordIndex !== null
                        ? `בחרת במילה "${currentVerse.cleanWords[selectedWordIndex]}", אך החציה הנכונה היא ב-"${currentVerse.etnachtaWord}".`
                        : `החציה הנכונה היא במילה "${currentVerse.etnachtaWord}".`}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* אפשרות לבחור "אין אתנחתא בפסוק זה" אם מדובר בפסוק קצר */}
        {!isAnswered && currentVerse.cleanWords.length <= 6 && (
          <div className="text-center -mt-2">
            <button
              onClick={handleNoEtnachtaClick}
              className="text-xs text-slate-500 hover:text-slate-800 font-semibold underline decoration-dashed transition-colors"
            >
              חושב שבפסוק קצר זה אין אתנחתא כלל? לחץ כאן
            </button>
          </div>
        )}

        {/* כרטיס הסבר פרשני-תחבירי לאחר הבחירה */}
        {isAnswered && currentVerse.explanation && (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs sm:text-sm text-slate-700 leading-relaxed animate-fadeIn">
            <div className="font-bold text-slate-900 mb-1 flex items-center gap-1.5">
              <span>📖</span>
              <span>מדוע הפסוק נחצה דווקא כאן? (המשמעות התחבירית):</span>
            </div>
            <p>{currentVerse.explanation}</p>
          </div>
        )}

        {/* שורת כפתורי ניווט ובקרה תחתונה */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevVerse}
              className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs"
            >
              → הפסוק הקודם
            </button>
            <button
              onClick={handleShuffle}
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs"
            >
              פסוק אקראי 🔀
            </button>
          </div>

          <div className="flex items-center gap-2">
            {isAnswered && onOpenInLab && (
              <button
                onClick={() => onOpenInLab(currentVerse.id)}
                className="px-3.5 py-2 rounded-xl border border-blue-300 bg-blue-50 hover:bg-blue-100 text-blue-900 text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs"
              >
                פתח לניתוח מלא במעבדה 🔬
              </button>
            )}

            <button
              onClick={handleNextVerse}
              className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-md flex items-center gap-1.5 active:scale-95"
            >
              <span>{isAnswered ? 'הפסוק הבא' : 'דלג לפסוק הבא'}</span>
              <span>←</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}


// ====================
// File: src/components/CourseView.jsx
// ====================



function CourseView({ onSelectPracticeVerse, onLessonComplete, completedLessons = [] }) {
  const [selectedUnitIndex, setSelectedUnitIndex] = useState(0);
  const currentUnit = CURRICULUM[selectedUnitIndex] || CURRICULUM[0];

  // מעקב תשובות בחידון היחידה
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);

  const handleOptionSelect = (qIdx, optIdx) => {
    if (submittedQuiz) return;
    setSelectedAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleQuizSubmit = () => {
    setSubmittedQuiz(true);
    // בדיקה אם הכל נכון
    const allCorrect = currentUnit.quiz.every((q, idx) => selectedAnswers[idx] === q.correctAnswer);
    if (allCorrect && onLessonComplete) {
      onLessonComplete(currentUnit.id);
    }
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setSubmittedQuiz(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8" dir="rtl">
      {/* כותרת הקורס */}
      <div className="text-center mb-8">
        <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full uppercase tracking-wider">
          קורס שלם ומובנה
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-2">
          תורת טעמי המקרא והפיסוק התחבירי
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto mt-2 text-sm sm:text-base">
          שבע יחידות לימוד מודרכות: מהבסיס של עקרון הדיכוטומיה ועד להטעמה מלאה של פסוקי התורה.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* תפריט יחידות בצד ימין */}
        <div className="md:col-span-1 flex flex-col gap-2">
          <h3 className="font-bold text-slate-700 text-sm mb-1 px-2">תוכנית השיעורים:</h3>
          {CURRICULUM.map((unit, idx) => {
            const isSelected = selectedUnitIndex === idx;
            const isCompleted = completedLessons.includes(unit.id);
            return (
              <button
                key={unit.id}
                onClick={() => {
                  setSelectedUnitIndex(idx);
                  setSelectedAnswers({});
                  setSubmittedQuiz(false);
                }}
                className={`w-full text-right p-3 rounded-xl border text-sm font-medium transition-all flex items-start gap-3 ${
                  isSelected
                    ? 'bg-amber-500 text-white border-amber-600 shadow-md font-semibold'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 font-bold ${
                    isSelected
                      ? 'bg-white text-amber-600'
                      : isCompleted
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isCompleted ? '✓' : unit.number}
                </span>
                <div className="grow">
                  <div className="leading-snug">{unit.title}</div>
                  <div className={`text-[11px] mt-0.5 ${isSelected ? 'text-amber-100' : 'text-slate-400'}`}>
                    {unit.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* תוכן היחידה הנבחרת במרכז */}
        <div className="md:col-span-3 flex flex-col gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
              <div>
                <span className="text-xs font-bold text-amber-600">שיעור {currentUnit.number} מתוך {CURRICULUM.length}</span>
                <h2 className="text-2xl font-bold text-slate-800 mt-1">{currentUnit.title}</h2>
                <p className="text-sm text-slate-500 mt-0.5">{currentUnit.subtitle}</p>
              </div>
              {completedLessons.includes(currentUnit.id) && (
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full flex items-center gap-1">
                  <span>✓</span>
                  <span>הושלם</span>
                </span>
              )}
            </div>

            {/* פסקאות תוכן השיעור */}
            <div className="flex flex-col gap-6 text-slate-700 leading-relaxed text-sm sm:text-base">
              {currentUnit.sections.map((sec, secIdx) => (
                <div key={secIdx} className="bg-slate-50/70 border border-slate-100 rounded-xl p-5">
                  <h3 className="font-bold text-slate-900 text-base sm:text-lg mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    {sec.heading}
                  </h3>
                  <div className="whitespace-pre-line text-slate-600">
                    {sec.content.trim()}
                  </div>
                </div>
              ))}
            </div>

            {/* חידון בדיקת הבנה אינטראקטיבי */}
            {currentUnit.quiz && currentUnit.quiz.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                    <span>📝</span>
                    <span>שאלות הבנה ותרגול אינטראקטיבי</span>
                  </h3>
                  {submittedQuiz && (
                    <button
                      onClick={handleResetQuiz}
                      className="text-xs text-amber-600 hover:text-amber-800 font-semibold"
                    >
                      נסה שוב
                    </button>
                  )}
                </div>

                <div className="flex flex-col gap-6">
                  {currentUnit.quiz.map((q, qIdx) => {
                    const isAnswered = selectedAnswers[qIdx] !== undefined;
                    const isCorrect = selectedAnswers[qIdx] === q.correctAnswer;

                    return (
                      <div
                        key={qIdx}
                        className={`p-5 rounded-xl border transition-all ${
                          submittedQuiz
                            ? isCorrect
                              ? 'bg-emerald-50/50 border-emerald-300'
                              : 'bg-rose-50/50 border-rose-300'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <p className="font-semibold text-slate-800 mb-3 text-sm sm:text-base">
                          {qIdx + 1}. {q.question}
                        </p>

                        <div className="flex flex-col gap-2">
                          {q.options.map((opt, optIdx) => {
                            const isChosen = selectedAnswers[qIdx] === optIdx;
                            const isRightOption = optIdx === q.correctAnswer;

                            let optClasses = 'border-slate-200 bg-white hover:bg-slate-100/80 text-slate-700';

                            if (submittedQuiz) {
                              if (isRightOption) {
                                optClasses = 'border-emerald-500 bg-emerald-100/80 text-emerald-900 font-semibold';
                              } else if (isChosen && !isRightOption) {
                                optClasses = 'border-rose-400 bg-rose-100/80 text-rose-900';
                              }
                            } else if (isChosen) {
                              optClasses = 'border-amber-500 bg-amber-50 text-amber-900 font-semibold ring-1 ring-amber-500';
                            }

                            return (
                              <button
                                key={optIdx}
                                onClick={() => handleOptionSelect(qIdx, optIdx)}
                                className={`text-right p-3 rounded-lg border text-sm transition-all flex items-center gap-2.5 ${optClasses}`}
                              >
                                <span className="w-5 h-5 rounded-full border flex items-center justify-center text-xs shrink-0 font-medium">
                                  {isChosen ? '●' : '○'}
                                </span>
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* הסבר לאחר בדיקה */}
                        {submittedQuiz && (
                          <div className={`mt-3 p-3 rounded-lg text-xs leading-relaxed ${
                            isCorrect ? 'bg-emerald-100/60 text-emerald-900' : 'bg-rose-100/60 text-rose-900'
                          }`}>
                            <strong>{isCorrect ? 'נכון מאוד! ' : 'לא מדויק. '}</strong>
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {!submittedQuiz ? (
                    <button
                      onClick={handleQuizSubmit}
                      disabled={Object.keys(selectedAnswers).length < currentUnit.quiz.length}
                      className="w-full py-3 bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-white font-bold rounded-xl transition-all shadow-sm btn-3d"
                    >
                      בדוק תשובות וקבל משוב
                    </button>
                  ) : (
                    <div className="flex items-center justify-between p-4 bg-slate-100 rounded-xl">
                      <span className="text-sm font-semibold text-slate-700">
                        ציון בחידון: {
                          Object.entries(selectedAnswers).filter(([idx, ans]) => ans === currentUnit.quiz[Number(idx)].correctAnswer).length
                        } / {currentUnit.quiz.length}
                      </span>
                      {currentUnit.practiceVerseId && (
                        <button
                          onClick={() => onSelectPracticeVerse(currentUnit.practiceVerseId)}
                          className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold rounded-lg btn-3d flex items-center gap-2"
                        >
                          <span>תרגל במעבדה עכשיו</span>
                          <span>←</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


// ====================
// File: src/components/VideoQuizView.jsx
// ====================




function VideoQuizView({ studentName, setStudentName, onLessonQuizComplete }) {
  const [selectedQuizIdx, setSelectedQuizIdx] = useState(0);
  const currentQuiz = LESSON_QUIZZES[selectedQuizIdx] || LESSON_QUIZZES[0];

  const [fullName, setFullName] = useState(
    studentName && studentName !== 'תלמיד הקורס' ? studentName : ''
  );
  const [studentId, setStudentId] = useState(() => {
    try {
      return localStorage.getItem('teamim_student_id') || '';
    } catch {
      return '';
    }
  });

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [validationError, setValidationError] = useState('');

  const totalQuestions = currentQuiz.questions.length;
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round((answeredCount / totalQuestions) * 100);

  const score = currentQuiz.questions.reduce(
    (acc, q, idx) => acc + (answers[idx] === q.correctAnswer ? 1 : 0),
    0
  );

  const firebaseReady = isFirebaseConfigured();

  const handleSelectOption = (qIdx, optIdx) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
    if (validationError) setValidationError('');
  };

  const handleSubmitQuiz = async (e) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    if (!trimmedName) {
      setValidationError('נא להזין שם מלא לפני שליחת החידון.');
      return;
    }
    if (answeredCount < totalQuestions) {
      setValidationError(`נא לענות על כל ${totalQuestions} השאלות (ענית על ${answeredCount}).`);
      return;
    }

    setValidationError('');
    setIsSubmitting(true);

    if (setStudentName) {
      setStudentName(trimmedName);
    }
    try {
      localStorage.setItem('teamim_student_id', studentId.trim());
    } catch {}

    const answersSummary = {};
    currentQuiz.questions.forEach((q, idx) => {
      answersSummary[q.id] = {
        chosenIndex: answers[idx],
        isCorrect: answers[idx] === q.correctAnswer
      };
    });

    const result = await saveQuizSubmission({
      quizId: currentQuiz.id,
      quizTitle: currentQuiz.title,
      studentName: trimmedName,
      studentId: studentId.trim(),
      score,
      total: totalQuestions,
      answers: answersSummary
    });

    setSubmitResult(result);
    setSubmitted(true);
    setIsSubmitting(false);

    if (onLessonQuizComplete) {
      onLessonQuizComplete(currentQuiz.id, score, totalQuestions);
    }

    if (score >= 4) {
      try {
        confetti({ particleCount: 85, spread: 70, origin: { y: 0.6 } });
      } catch {}
    }
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
    setSubmitResult(null);
    setCopiedSummary(false);
    setValidationError('');
  };

  const handleCopySummary = () => {
    const letters = ['א', 'ב', 'ג', 'ד'];
    const details = currentQuiz.questions
      .map((q, idx) => `${idx + 1}: ${letters[answers[idx]] || '-'}${answers[idx] === q.correctAnswer ? ' ✓' : ' ✗'}`)
      .join(' | ');
    const text = [
      `הגשת חידון: ${currentQuiz.title}`,
      `שם התלמיד: ${fullName.trim()}`,
      studentId.trim() ? `מזהה / מייל: ${studentId.trim()}` : null,
      `ציון: ${score} / ${totalQuestions}`,
      `תשובות: ${details}`,
      `תאריך: ${new Date().toLocaleString('he-IL')}`
    ]
      .filter(Boolean)
      .join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedSummary(true);
        setTimeout(() => setCopiedSummary(false), 3000);
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8" dir="rtl">
      {/* כותרת החידון */}
      <div className="text-center mb-8">
        <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full inline-flex items-center gap-1.5">
          <span>🎬</span>
          <span>{currentQuiz.unitLabel}</span>
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-3">
          {currentQuiz.title}
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto mt-2 text-sm sm:text-base">
          {currentQuiz.subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
          {currentQuiz.videoUrl && (
            <a
              href={currentQuiz.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white border border-slate-200 hover:border-amber-400 hover:bg-amber-50 text-slate-700 text-xs sm:text-sm font-semibold rounded-xl transition-all flex items-center gap-2 shadow-xs"
            >
              <span>▶️</span>
              <span>פתח את הקלטת השיעור במודל ({currentQuiz.duration})</span>
            </a>
          )}
          <span
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 ${
              firebaseReady
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-slate-100 border-slate-200 text-slate-600'
            }`}
          >
            <span>{firebaseReady ? '☁️' : '💾'}</span>
            <span>{firebaseReady ? 'מחובר למעקב קורס (Firebase)' : 'מצב מקומי (ממתין לחיבור Firebase)'}</span>
          </span>
        </div>
      </div>

      {/* בורר חידון (לעתיד, כשיתווספו עוד שיעורים) */}
      {LESSON_QUIZZES.length > 1 && (
        <div className="flex flex-wrap gap-2 justify-center mb-6">
          {LESSON_QUIZZES.map((quiz, idx) => (
            <button
              key={quiz.id}
              onClick={() => {
                setSelectedQuizIdx(idx);
                handleResetQuiz();
              }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                idx === selectedQuizIdx
                  ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              שיעור {quiz.number}: {quiz.title}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmitQuiz} className="flex flex-col gap-6">
        {/* פרטי התלמיד */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6">
          <h2 className="font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
            <span>👤</span>
            <span>פרטי התלמיד לתיעוד ההגשה</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                שם מלא <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (validationError) setValidationError('');
                }}
                disabled={submitted}
                placeholder="לדוגמה: ישראל ישראלי"
                className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-amber-500/30 disabled:opacity-70"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                מייל מכללתי / מזהה סטודנט (לא חובה)
              </label>
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                disabled={submitted}
                placeholder="לדוגמה: israel@herzog.ac.il"
                className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-amber-500/30 disabled:opacity-70"
              />
            </div>
          </div>

          {/* פס התקדמות */}
          <div className="mt-5 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-1.5">
              <span>התקדמות בחידון</span>
              <span>{answeredCount} / {totalQuestions} שאלות נענו</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  submitted ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
                style={{ width: `${progressPct}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* סיכום תוצאה לאחר הגשה */}
        {submitted && (
          <div className="bg-white border-2 border-emerald-300 rounded-2xl shadow-sm p-6 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-emerald-700 mb-1">
                  ✓ החידון הוגש עבור {fullName.trim()}
                </div>
                <div className="text-3xl font-extrabold text-slate-900">
                  ציון: <span className="text-emerald-600">{score}</span> / {totalQuestions}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {score === totalQuestions
                    ? 'מצוין! ענית נכון על כל השאלות.'
                    : score >= 4
                    ? 'כל הכבוד! שליטה יפה מאוד בחומר השיעור.'
                    : 'כדאי לעבור על ההסברים למטה ולצפות שוב בקטעים המסומנים.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
                >
                  <span>{copiedSummary ? '✓' : '📋'}</span>
                  <span>{copiedSummary ? 'הסיכום הועתק!' : 'העתק סיכום תשובות'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="px-4 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold rounded-xl transition-all"
                >
                  נסה שוב
                </button>
              </div>
            </div>

            {submitResult && (
              <div
                className={`mt-4 p-3 rounded-xl text-xs font-medium flex items-center gap-2 ${
                  submitResult.mode === 'firebase'
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                    : submitResult.error
                    ? 'bg-rose-50 text-rose-900 border border-rose-200'
                    : 'bg-amber-50 text-amber-900 border border-amber-200'
                }`}
              >
                <span>
                  {submitResult.mode === 'firebase' ? '☁️' : submitResult.error ? '⚠️' : '💾'}
                </span>
                <span>
                  {submitResult.mode === 'firebase'
                    ? 'ההגשה נשמרה בהצלחה במערכת הקורס (Firebase) ותופיע אצל המרצה.'
                    : submitResult.error
                    ? `לא ניתן היה לשלוח ל-Firebase (${submitResult.error}). נשמר גיבוי מקומי בדפדפן זה.`
                    : 'התוצאה נשמרה מקומית בדפדפן זה. לאחר חיבור פרויקט ה-Firebase ב-firebaseService.js כל ההגשות יירשמו אוטומטית אצל המרצה.'}
                </span>
              </div>
            )}
          </div>
        )}

        {/* רשימת השאלות */}
        {currentQuiz.questions.map((q, qIdx) => {
          const chosen = answers[qIdx];
          const isCorrect = chosen === q.correctAnswer;
          const letters = ['א', 'ב', 'ג', 'ד'];

          return (
            <div
              key={q.id}
              className={`bg-white border rounded-2xl shadow-sm p-5 sm:p-6 transition-all ${
                submitted
                  ? isCorrect
                    ? 'border-emerald-300 bg-emerald-50/30'
                    : 'border-rose-300 bg-rose-50/30'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold text-amber-700 bg-amber-100/80 px-2.5 py-1 rounded-full">
                  שאלה {qIdx + 1} מתוך {totalQuestions} • {q.topic}
                </span>
                <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                  ⏱️ בסרטון: {q.timestamp}
                </span>
              </div>

              <p className="font-bold text-slate-900 text-base sm:text-lg leading-snug mb-4">
                {q.question}
              </p>

              <div className="flex flex-col gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const isChosen = chosen === optIdx;
                  const isRightOption = optIdx === q.correctAnswer;

                  let optClass = 'bg-slate-50 border-slate-200 hover:bg-amber-50/50 hover:border-amber-300 text-slate-700';
                  if (submitted) {
                    if (isRightOption) {
                      optClass = 'bg-emerald-100/90 border-emerald-500 text-emerald-950 font-semibold';
                    } else if (isChosen && !isRightOption) {
                      optClass = 'bg-rose-100/90 border-rose-400 text-rose-950';
                    } else {
                      optClass = 'bg-slate-50 border-slate-200 text-slate-500 opacity-80';
                    }
                  } else if (isChosen) {
                    optClass = 'bg-amber-50 border-amber-500 text-amber-950 font-semibold ring-2 ring-amber-500/20';
                  }

                  return (
                    <button
                      type="button"
                      key={optIdx}
                      onClick={() => handleSelectOption(qIdx, optIdx)}
                      className={`text-right p-3.5 rounded-xl border text-sm sm:text-base transition-all flex items-start gap-3 ${optClass}`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                          submitted && isRightOption
                            ? 'bg-emerald-500 border-emerald-600 text-white'
                            : submitted && isChosen && !isRightOption
                            ? 'bg-rose-500 border-rose-600 text-white'
                            : isChosen
                            ? 'bg-amber-500 border-amber-600 text-white'
                            : 'bg-white border-slate-300 text-slate-600'
                        }`}
                      >
                        {submitted && isRightOption ? '✓' : submitted && isChosen && !isRightOption ? '✗' : letters[optIdx]}
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`mt-4 p-3.5 rounded-xl text-xs sm:text-sm leading-relaxed ${
                    isCorrect
                      ? 'bg-emerald-100/70 text-emerald-950 border border-emerald-200'
                      : 'bg-rose-100/70 text-rose-950 border border-rose-200'
                  }`}
                >
                  <strong>{isCorrect ? 'נכון מאוד! ' : 'לא מדויק. '}</strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}

        {/* שגיאת ולידציה */}
        {validationError && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-sm font-semibold text-center">
            {validationError}
          </div>
        )}

        {/* כפתור הגשה */}
        {!submitted && (
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-extrabold text-base sm:text-lg rounded-2xl transition-all shadow-md btn-3d flex items-center justify-center gap-2"
          >
            <span>{isSubmitting ? '⏳' : '📨'}</span>
            <span>{isSubmitting ? 'שולח את התשובות...' : 'שלח תשובות וקבל משוב'}</span>
          </button>
        )}
      </form>
    </div>
  );
}


// ====================
// File: src/components/ExercisesView.jsx
// ====================



function ExercisesView({ onSelectVerseForLab, completedVerses = [] }) {
  const [filterDifficulty, setFilterDifficulty] = useState('all');

  const filtered = VERSES_DATABASE.filter(v => {
    if (filterDifficulty === 'all') return true;
    return v.difficulty === filterDifficulty;
  });

  const handleLaunchExercise = (verseId) => {
    onSelectVerseForLab(verseId);
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch (e) {
      // safe fallback
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8" dir="rtl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800">
            תרגילים ומשימות חלוקה
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            בחר פסוק לתרגול, הצב את סוגרי החלוקה במעבדה ובדוק את דיוק ההטעמה שלך.
          </p>
        </div>

        {/* סינון רמת קושי */}
        <div className="flex items-center gap-2 bg-white border border-slate-200 p-1 rounded-xl shadow-sm">
          {['all', 'קל', 'בינוני', 'מתקדם', 'למדנים'].map((diff) => (
            <button
              key={diff}
              onClick={() => setFilterDifficulty(diff)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                filterDifficulty === diff
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {diff === 'all' ? 'הכל' : diff}
            </button>
          ))}
        </div>
      </div>

      {/* רשת כרטיסי תרגול */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((verse) => {
          const isDone = completedVerses.includes(verse.id);

          return (
            <div
              key={verse.id}
              className={`p-6 rounded-2xl border transition-all flex flex-col justify-between ${
                isDone
                  ? 'bg-emerald-50/40 border-emerald-300 shadow-xs'
                  : 'bg-white border-slate-200 hover:border-amber-300 hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-slate-800 text-lg">
                    {verse.seferHe} פרק {verse.perekHe}, פסוק {verse.pasukHe}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${
                      verse.difficulty === 'קל' ? 'bg-blue-100 text-blue-700' :
                      verse.difficulty === 'בינוני' ? 'bg-amber-100 text-amber-800' :
                      verse.difficulty === 'מתקדם' ? 'bg-purple-100 text-purple-700' :
                      'bg-rose-100 text-rose-800'
                    }`}>
                      {verse.difficulty}
                    </span>
                    {isDone && (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <span>✓</span>
                        <span>הושלם</span>
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-slate-800 text-xl tanakh-text leading-relaxed mb-4 bg-slate-50/70 p-3 rounded-xl border border-slate-100">
                  {verse.text}
                </p>

                <p className="text-xs text-slate-500 leading-normal mb-4">
                  <strong>משימה: </strong>
                  {verse.hint}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-xs text-slate-400">
                  {verse.trueDivisions ? `${verse.trueDivisions.length} חלוקות לזיהוי` : ''}
                </span>

                <button
                  onClick={() => handleLaunchExercise(verse.id)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl transition-all shadow-xs btn-3d flex items-center gap-1.5"
                >
                  <span>פתח במעבדה לפתרון</span>
                  <span>←</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


// ====================
// File: src/components/TeacherHub.jsx
// ====================



function TeacherHub({ onAddCustomVerse }) {
  const [section, setSection] = useState('submissions'); // 'submissions' | 'create'

  // יצירת משימת פסוק מותאם אישית
  const [sefer, setSefer] = useState('בראשית');
  const [perek, setPerek] = useState('א');
  const [pasuk, setPasuk] = useState('א');
  const [text, setText] = useState('');
  const [explanation, setExplanation] = useState('');
  const [hint, setHint] = useState('');
  const [difficulty, setDifficulty] = useState('בינוני');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [generatedLink, setGeneratedLink] = useState('');

  // מעקב הגשות חידון (Firebase / מקומי)
  const firebaseReady = isFirebaseConfigured();
  const [teacherUser, setTeacherUser] = useState(() => getCurrentTeacher());
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [selectedQuizFilter, setSelectedQuizFilter] = useState('all');
  const [submissions, setSubmissions] = useState([]);
  const [submissionsMode, setSubmissionsMode] = useState(firebaseReady ? 'firebase' : 'local');
  const [isLoadingSubmissions, setIsLoadingSubmissions] = useState(false);
  const [loadError, setLoadError] = useState('');

  const loadSubmissions = async (quizIdValue = selectedQuizFilter) => {
    setIsLoadingSubmissions(true);
    setLoadError('');
    try {
      const filterId = quizIdValue === 'all' ? '' : quizIdValue;
      const res = await fetchQuizSubmissions(filterId);
      setSubmissions(res.submissions || []);
      setSubmissionsMode(res.mode);
    } catch (err) {
      console.error('Error loading submissions:', err);
      setLoadError(err && err.message ? err.message : 'שגיאה בטעינת ההגשות.');
    } finally {
      setIsLoadingSubmissions(false);
    }
  };

  useEffect(() => {
    if (section === 'submissions') {
      if (!firebaseReady || teacherUser) {
        loadSubmissions(selectedQuizFilter);
      }
    }
  }, [section, selectedQuizFilter, teacherUser, firebaseReady]);

  const handleTeacherLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setIsLoggingIn(true);
    try {
      const user = await signInTeacher(loginEmail, loginPassword);
      setTeacherUser(user);
      setLoginPassword('');
    } catch (err) {
      setAuthError(err && err.message ? err.message : 'שגיאת התחברות. בדוק מייל וסיסמה.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleTeacherLogout = async () => {
    await signOutTeacher();
    setTeacherUser(null);
    setSubmissions([]);
  };

  const handleSaveVerse = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newVerse = {
      id: `custom-${Date.now()}`,
      sefer: 'Custom',
      seferHe: sefer,
      perek: 1,
      perekHe: perek,
      pasuk: 1,
      pasukHe: pasuk,
      difficulty,
      text: text.trim(),
      explanation: explanation || 'תרגיל שנוצר על ידי המורה.',
      hint: hint || 'חלק את הפסוק לפי הכללים שנלמדו בכיתה.',
      trueDivisions: []
    };

    if (onAddCustomVerse) {
      onAddCustomVerse(newVerse);
    }

    setSavedSuccess(true);
    setGeneratedLink(window.location.origin + window.location.pathname + `?sefer=Custom&text=${encodeURIComponent(text)}`);

    setTimeout(() => {
      setSavedSuccess(false);
    }, 4000);
  };

  const uniqueStudentsCount = new Set(
    submissions.map(s => (s.studentId || s.studentName || '').trim().toLowerCase()).filter(Boolean)
  ).size;

  const avgPct = submissions.length > 0
    ? Math.round(
        submissions.reduce((acc, s) => acc + (s.total > 0 ? (s.score / s.total) * 100 : 0), 0) /
          submissions.length
      )
    : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8" dir="rtl">
      <div className="text-center mb-8">
        <span className="px-3 py-1 bg-purple-100 text-purple-800 text-xs font-bold rounded-full uppercase tracking-wider">
          מרכז הדרכה והוראה
        </span>
        <h1 className="text-3xl font-extrabold text-slate-800 mt-2">
          מרכז המורה - מעקב הגשות וניהול תרגילים
        </h1>
        <p className="text-slate-600 text-sm mt-1 max-w-xl mx-auto">
          צפייה בתלמידים שהשלימו את חידוני השיעור (עם ייצוא לאקסל) ויצירת משימות פסוק מותאמות אישית.
        </p>

        {/* מעבר בין תתי-לשוניות */}
        <div className="inline-flex bg-white border border-slate-200 rounded-2xl p-1 mt-5 shadow-xs">
          <button
            onClick={() => setSection('submissions')}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
              section === 'submissions'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>📊</span>
            <span>מעקב הגשות חידון</span>
          </button>
          <button
            onClick={() => setSection('create')}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
              section === 'create'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>✍️</span>
            <span>יצירת משימת פסוק</span>
          </button>
        </div>
      </div>

      {section === 'submissions' && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8 flex flex-col gap-6">
          {/* סטטוס חיבור */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">{firebaseReady ? '☁️' : '💾'}</span>
              <div>
                <h2 className="text-lg font-bold text-slate-800">הגשות חידוני שיעור</h2>
                <p className="text-xs text-slate-500">
                  {firebaseReady
                    ? 'מחובר ל-Firebase Firestore — מוצגות הגשות מכל המכשירים.'
                    : 'טרם חובר פרויקט Firebase — מוצגות כרגע רק הגשות מקומיות מדפדפן זה (לבדיקה).'}
                </p>
              </div>
            </div>

            {firebaseReady && teacherUser && (
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg font-semibold">
                  מחובר: {teacherUser.email}
                </span>
                <button
                  onClick={handleTeacherLogout}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold"
                >
                  התנתק
                </button>
              </div>
            )}
          </div>

          {/* טופס כניסת מרצה כשמחובר ל-Firebase */}
          {firebaseReady && !teacherUser ? (
            <form onSubmit={handleTeacherLogin} className="max-w-md mx-auto w-full bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col gap-4">
              <div className="text-center">
                <h3 className="font-bold text-slate-800 text-base">התחברות מרצה (Firebase Auth)</h3>
                <p className="text-xs text-slate-500 mt-1">
                  כדי לשמור על פרטיות התלמידים, צפייה ברשימת ההגשות דורשת התחברות בחשבון המרצה.
                </p>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">אימייל:</label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full text-sm bg-white border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500/30"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">סיסמה:</label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full text-sm bg-white border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500/30"
                  required
                />
              </div>
              {authError && (
                <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-2.5">
                  {authError}
                </div>
              )}
              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-bold text-sm rounded-xl transition-all"
              >
                {isLoggingIn ? 'מתחבר...' : 'התחבר וצפה בהגשות'}
              </button>
            </form>
          ) : (
            <>
              {/* סטטיסטיקה מהירה */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center">
                  <div className="text-2xl font-extrabold text-purple-700">{submissions.length}</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">סה"כ הגשות</div>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center">
                  <div className="text-2xl font-extrabold text-blue-700">{uniqueStudentsCount}</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">תלמידים ייחודיים</div>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center">
                  <div className="text-2xl font-extrabold text-emerald-700">{avgPct}%</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">ממוצע ציונים</div>
                </div>
              </div>

              {/* כלי סינון וייצוא */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold text-slate-600">סינון לפי חידון:</label>
                  <select
                    value={selectedQuizFilter}
                    onChange={(e) => setSelectedQuizFilter(e.target.value)}
                    className="text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 font-medium"
                  >
                    <option value="all">כל החידונים</option>
                    {LESSON_QUIZZES.map(q => (
                      <option key={q.id} value={q.id}>
                        שיעור {q.number}: {q.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => loadSubmissions(selectedQuizFilter)}
                    disabled={isLoadingSubmissions}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-all"
                  >
                    {isLoadingSubmissions ? 'טוען...' : '🔄 רענן'}
                  </button>
                  <button
                    type="button"
                    onClick={() => exportSubmissionsToCSV(submissions)}
                    disabled={submissions.length === 0}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-bold rounded-lg transition-all"
                  >
                    📥 ייצוא לאקסל (CSV)
                  </button>
                </div>
              </div>

              {loadError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-medium">
                  {loadError}
                </div>
              )}

              {/* טבלת הגשות */}
              {submissions.length === 0 ? (
                <div className="text-center py-10 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-slate-500 text-sm">
                  {isLoadingSubmissions
                    ? 'טוען הגשות...'
                    : 'עדיין לא נרשמו הגשות בחידון זה.'}
                </div>
              ) : (
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-right text-xs sm:text-sm">
                    <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                      <tr>
                        <th className="p-3 font-bold">שם התלמיד</th>
                        <th className="p-3 font-bold">מזהה / מייל</th>
                        <th className="p-3 font-bold">שיעור</th>
                        <th className="p-3 font-bold">ציון</th>
                        <th className="p-3 font-bold">תאריך ושעה</th>
                        <th className="p-3 font-bold">מקור</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {submissions.map((sub) => {
                        const pct = sub.total > 0 ? Math.round((sub.score / sub.total) * 100) : 0;
                        return (
                          <tr key={sub.id} className="hover:bg-slate-50/70">
                            <td className="p-3 font-bold text-slate-800">{sub.studentName}</td>
                            <td className="p-3 text-slate-600">{sub.studentId || '—'}</td>
                            <td className="p-3 text-slate-600">{sub.quizTitle || sub.quizId}</td>
                            <td className="p-3">
                              <span
                                className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                                  pct >= 80
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : pct >= 60
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-rose-100 text-rose-800'
                                }`}
                              >
                                {sub.score}/{sub.total} ({pct}%)
                              </span>
                            </td>
                            <td className="p-3 text-slate-500 whitespace-nowrap">
                              {sub.submittedAtIso ? new Date(sub.submittedAtIso).toLocaleString('he-IL') : '—'}
                            </td>
                            <td className="p-3">
                              <span className="text-[11px] font-semibold text-slate-500">
                                {sub.source === 'firebase' ? '☁️ Firebase' : '💾 מקומי'}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {!firebaseReady && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 leading-relaxed">
                  <strong>רוצה לראות הגשות של כל התלמידים מכל מחשב?</strong>{' '}
                  הדבק את פרטי פרויקט ה-Firebase שלך בקובץ <code className="bg-amber-100 px-1 rounded">src/utils/firebaseService.js</code>{' '}
                  ופעל לפי המדריך הקצר ב-<code className="bg-amber-100 px-1 rounded">FIREBASE_GITHUB_SETUP.md</code>.
                </div>
              )}
            </>
          )}
        </div>
      )}

      {section === 'create' && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span>✍️</span>
            <span>יצירת משימת פסוק חדשה לתלמידים</span>
          </h2>

          <form onSubmit={handleSaveVerse} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">ספר:</label>
                <input
                  type="text"
                  value={sefer}
                  onChange={(e) => setSefer(e.target.value)}
                  className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                  placeholder="לדוגמה: שמות"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">פרק:</label>
                <input
                  type="text"
                  value={perek}
                  onChange={(e) => setPerek(e.target.value)}
                  className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                  placeholder="לדוגמה: כ"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">פסוק:</label>
                <input
                  type="text"
                  value={pasuk}
                  onChange={(e) => setPasuk(e.target.value)}
                  className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                  placeholder="לדוגמה: ב"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">רמת קושי:</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500/30 font-medium"
                >
                  <option value="קל">קל</option>
                  <option value="בינוני">בינוני</option>
                  <option value="מתקדם">מתקדם</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                טקסט הפסוק (עם ניקוד וטעמים):
              </label>
              <textarea
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full text-xl tanakh-text bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-amber-500/30 leading-relaxed"
                placeholder="הדבק או הקלד כאן את הפסוק המלא עם ניקוד וטעמים..."
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  הנחיה או רמז לתלמיד:
                </label>
                <input
                  type="text"
                  value={hint}
                  onChange={(e) => setHint(e.target.value)}
                  className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                  placeholder="לדוגמה: שים לב היכן מתחלק הפסוק לשתיים"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  הסבר פתרון / חלוקה (יוצג בתשובה):
                </label>
                <input
                  type="text"
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  className="w-full text-sm bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                  placeholder="הסבר על האתנחתא והטיפחא בפסוק זה"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl transition-all shadow-sm btn-3d mt-2 flex items-center justify-center gap-2"
            >
              <span>➕</span>
              <span>הוסף למאגר התרגילים של הקורס</span>
            </button>
          </form>

          {savedSuccess && (
            <div className="mt-5 p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-sm flex flex-col gap-2 animate-fadeIn">
              <div className="font-bold flex items-center gap-1.5">
                <span>✓</span>
                <span>התרגיל נוסף בהצלחה למאגר!</span>
              </div>
              <p className="text-xs text-emerald-800">
                התרגיל זמין כעת בלשונית "תרגילים ומשימות" ובמעבדה.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}


// ====================
// File: src/components/StudentDashboard.jsx
// ====================



function StudentDashboard({ studentName, setStudentName, completedLessons = [], completedVerses = [], onResetProgress }) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(studentName);

  const totalLessons = CURRICULUM.length;
  const totalVerses = VERSES_DATABASE.length;

  const lessonPct = Math.round((completedLessons.length / totalLessons) * 100) || 0;
  const versePct = Math.round((completedVerses.length / totalVerses) * 100) || 0;
  const overallScore = Math.round((lessonPct + versePct) / 2);

  const handleSaveName = () => {
    setStudentName(tempName.trim() || 'תלמיד');
    setIsEditingName(false);
  };

  // תגים והישגים
  const badges = [
    {
      id: 'emperor-badge',
      title: 'אלוף הקיסרים',
      desc: 'שליטה מלאה בחלוקת סילוק ואתנחתא',
      icon: '👑',
      unlocked: completedLessons.includes('unit-2') || completedVerses.length >= 1
    },
    {
      id: 'king-badge',
      title: 'מומחה המלכים',
      desc: 'זיהוי מדויק של טיפחא, זקף וסגולתא',
      icon: '🛡️',
      unlocked: completedLessons.includes('unit-3') || completedVerses.length >= 3
    },
    {
      id: 'duke-badge',
      title: 'שליט המשנים והשלישים',
      desc: 'פיצוח פשטא, תביר, גרש ופזר',
      icon: '⚔️',
      unlocked: completedLessons.includes('unit-5')
    },
    {
      id: 'master-badge',
      title: 'בעל קורא מוסמך',
      desc: 'סיום כל 7 יחידות הלימוד בקורס',
      icon: '📜',
      unlocked: completedLessons.length === totalLessons
    }
  ];

  // ייצוא נתונים כקובץ JSON
  const handleExportData = () => {
    const data = {
      studentName,
      completedLessons,
      completedVerses,
      overallScore,
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `progress_${studentName}_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8" dir="rtl">
      {/* כרטיס פרופיל ראשי */}
      <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6 sm:p-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-600 text-white flex items-center justify-center text-2xl font-bold shadow-md">
              {studentName ? studentName[0] : 'ת'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                {isEditingName ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      className="text-lg font-bold border border-amber-300 rounded-lg px-2 py-0.5 focus:outline-none"
                    />
                    <button
                      onClick={handleSaveName}
                      className="px-2 py-1 bg-amber-500 text-white text-xs font-bold rounded"
                    >
                      שמור
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-extrabold text-slate-800">{studentName}</h2>
                    <button
                      onClick={() => setIsEditingName(true)}
                      className="text-slate-400 hover:text-slate-600 text-xs"
                      title="ערוך שם תלמיד"
                    >
                      ✏️
                    </button>
                  </>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                תלמיד בקורס טעמי המקרא | מעקב התקדמות אישי
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportData}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
            >
              <span>💾</span>
              <span>ייצוא דוח התקדמות למורה</span>
            </button>
          </div>
        </div>

        {/* סטטיסטיקות כלליות */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-center">
            <div className="text-3xl font-extrabold text-amber-600">{overallScore}%</div>
            <div className="text-xs font-medium text-slate-500 mt-1">ציון התקדמות כולל</div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-amber-500 h-full rounded-full transition-all" style={{ width: `${overallScore}%` }}></div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-center">
            <div className="text-3xl font-extrabold text-blue-600">
              {completedLessons.length} / {totalLessons}
            </div>
            <div className="text-xs font-medium text-slate-500 mt-1">שיעורי קורס שהושלמו</div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-blue-500 h-full rounded-full transition-all" style={{ width: `${lessonPct}%` }}></div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-center">
            <div className="text-3xl font-extrabold text-emerald-600">
              {completedVerses.length} / {totalVerses}
            </div>
            <div className="text-xs font-medium text-slate-500 mt-1">פסוקי תרגול שנפתרו</div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full transition-all" style={{ width: `${versePct}%` }}></div>
            </div>
          </div>
        </div>

        {/* הישגים ותגים */}
        <div className="border-t border-slate-100 pt-6">
          <h3 className="font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
            <span>🏆</span>
            <span>תגי הישג והסמכות:</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {badges.map((b) => (
              <div
                key={b.id}
                className={`p-4 rounded-2xl border transition-all flex items-center gap-4 ${
                  b.unlocked
                    ? 'bg-amber-50/50 border-amber-300 shadow-xs'
                    : 'bg-slate-50/50 border-slate-200 opacity-50 grayscale'
                }`}
              >
                <div className="text-3xl">{b.icon}</div>
                <div>
                  <div className="font-bold text-slate-800 text-sm flex items-center gap-2">
                    <span>{b.title}</span>
                    {b.unlocked && <span className="text-[10px] bg-amber-500 text-white font-bold px-1.5 py-0.5 rounded">הושג!</span>}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{b.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* איפוס נתונים */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
          <button
            onClick={() => {
              if (window.confirm('האם אתה בטוח שברצונך לאפס את נתוני ההתקדמות?')) {
                onResetProgress();
              }
            }}
            className="text-xs text-rose-500 hover:text-rose-700 font-medium"
          >
            איפוס נתוני התקדמות
          </button>
        </div>
      </div>
    </div>
  );
}


// ====================
// File: src/components/TeamimTable.jsx
// ====================



function TeamimTable() {
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [playingTaam, setPlayingTaam] = useState(null);

  useEffect(() => {
    return () => audioSynth.stopTaamMelody();
  }, []);

  const filtered = TEAMIM_LIST.filter(t => {
    if (selectedLevel !== 'all' && t.level !== Number(selectedLevel)) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchHe = t.nameHe.includes(searchQuery);
      const matchEn = t.nameEn.toLowerCase().includes(q);
      const matchDesc = t.desc.includes(searchQuery);
      return matchHe || matchEn || matchDesc;
    }
    return true;
  });

  const handlePlay = (taamName, variant = null) => {
    const activeKey = variant ? variant.id : taamName;
    if (playingTaam === activeKey) {
      audioSynth.stopTaamMelody();
      setPlayingTaam(null);
      return;
    }
    setPlayingTaam(activeKey);
    audioSynth.playTaamMelody(taamName, {
      src: variant?.src,
      onEnd: () => {
        setPlayingTaam(prev => (prev === activeKey ? null : prev));
      }
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8" dir="rtl">
      <div className="text-center mb-8">
        <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full uppercase tracking-wider">
          אנציקלופדיית הטעמים
        </span>
        <h1 className="text-3xl font-extrabold text-slate-800 mt-2">
          לוח טעמי המקרא השלם
        </h1>
        <p className="text-slate-600 text-sm mt-1 max-w-xl mx-auto">
          טבלה מפורטת ומדויקת של כל טעמי כ"א ספרים: סימנים, דרגות, שיוך תחבירי, משרתים ומנגינות.
        </p>
      </div>

      {/* שורת סינון וחיפוש */}
      <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
        {/* כפתורי סינון דרגה */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedLevel('all')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              selectedLevel === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            כל הדרגות ({TEAMIM_LIST.length})
          </button>
          {[
            TAAM_LEVELS.EMPEROR,
            TAAM_LEVELS.KING,
            TAAM_LEVELS.DUKE,
            TAAM_LEVELS.COUNT,
            TAAM_LEVELS.SERVANT
          ].map(lvl => {
            const info = LEVEL_INFO[lvl];
            const isSel = selectedLevel === String(lvl);
            return (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(String(lvl))}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all ${
                  isSel ? 'text-white' : 'bg-white text-slate-700 hover:bg-slate-50'
                }`}
                style={{
                  borderColor: info.color,
                  backgroundColor: isSel ? info.color : undefined
                }}
              >
                {info.nameHe}
              </button>
            );
          })}
        </div>

        {/* שדה חיפוש */}
        <div className="relative min-w-[220px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="חיפוש טעם לפי שם או הסבר..."
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 pl-8 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
          />
          <span className="absolute left-2.5 top-2 text-slate-400 text-xs">🔍</span>
        </div>
      </div>

      {/* טבלה מפורטת */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs font-bold">
                <th className="p-4">סימן הטעם</th>
                <th className="p-4">שם הטעם</th>
                <th className="p-4">דרגה</th>
                <th className="p-4">מיקום</th>
                <th className="p-4">תפקיד וכלל</th>
                <th className="p-4 text-center">האזנה</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((t, idx) => {
                const info = LEVEL_INFO[t.level];
                const displayChar = t.charDisplay || (t.char === '\u05C3' ? 'בָּאָֽרֶץ׃' : `בָּ${t.char}א`);

                return (
                  <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4">
                      <span className="text-3xl font-normal tanakh-text text-slate-900 bg-slate-100/70 px-3 py-1 rounded-lg border border-slate-200/50 inline-block">
                        {displayChar}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-slate-800 text-base tanakh-text">{t.nameHe}</div>
                      <div className="text-xs text-slate-400 font-mono">{t.nameEn}</div>
                    </td>
                    <td className="p-4">
                      <span
                        className="px-2.5 py-1 text-xs font-bold rounded-full text-white inline-block shadow-xs"
                        style={{ backgroundColor: info.color }}
                      >
                        {info.nameHe}
                      </span>
                    </td>
                    <td className="p-4 text-xs text-slate-600">
                      {t.position}
                    </td>
                    <td className="p-4 text-xs text-slate-600 leading-relaxed max-w-md">
                      <p>{t.desc}</p>
                      {t.servants && t.servants.length > 0 && (
                        <p className="mt-1 text-slate-500 font-medium">
                          <strong>משרתים נפוצים: </strong>
                          {t.servants.join(', ')}
                        </p>
                      )}
                      {t.serves && (
                        <p className="mt-1 text-amber-700 font-medium">
                          <strong>משרת את: </strong>
                          {t.serves}
                        </p>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {(() => {
                        const variants = audioSynth.getTaamVariants(t.nameHe);
                        if (variants.length > 0) {
                          return (
                            <div className="inline-flex flex-col items-stretch gap-1 min-w-[140px]">
                              {variants.map((v) => {
                                const isPlaying = playingTaam === v.id;
                                return (
                                  <button
                                    key={v.id}
                                    onClick={() => handlePlay(t.nameHe, v)}
                                    className={`px-2 py-1 text-[11px] font-bold border rounded-lg transition-all flex items-center justify-between gap-1.5 ${
                                      isPlaying
                                        ? 'bg-amber-500 text-white border-amber-600 animate-pulse'
                                        : 'text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-500 hover:text-white'
                                    }`}
                                    title={isPlaying ? 'עצור השמעה' : `האזן: מונח ${v.label}`}
                                  >
                                    <span>{v.label}</span>
                                    <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      {isPlaying ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                                      ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                                      )}
                                    </svg>
                                  </button>
                                );
                              })}
                            </div>
                          );
                        }

                        const hasRec = audioSynth.hasTaamRecording(t.nameHe);
                        const isPlaying = playingTaam === t.nameHe;
                        return (
                          <div className="inline-flex flex-col items-center gap-1">
                            <button
                              onClick={() => handlePlay(t.nameHe)}
                              className={`p-2 border rounded-xl transition-all shadow-xs ${
                                isPlaying
                                  ? 'bg-amber-500 text-white border-amber-600 animate-pulse'
                                  : hasRec
                                  ? 'text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-500 hover:text-white'
                                  : 'text-amber-600 hover:text-white hover:bg-amber-500 border-amber-200'
                              }`}
                              title={
                                isPlaying
                                  ? 'עצור השמעה'
                                  : hasRec
                                  ? 'האזן להקלטת הטעם'
                                  : 'השמע נגינת טעם זה (צליל סינתזה)'
                              }
                            >
                              {isPlaying ? (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                                </svg>
                              ) : (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                                </svg>
                              )}
                            </button>
                            {hasRec && (
                              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full">
                                הקלטה
                              </span>
                            )}
                          </div>
                        );
                      })()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


// ====================
// File: src/App.jsx
// ====================













function App() {
  const [activeTab, setActiveTab] = useState('etnachta');
  const [currentFont, setCurrentFont] = useState('Taamey Frank CLM');
  const [fontSize, setFontSize] = useState(36);
  const [wordSpacing, setWordSpacing] = useState(6);
  const [isFontModalOpen, setIsFontModalOpen] = useState(false);

  // נתוני תלמיד ב-localStorage
  const [studentName, setStudentName] = useState(() => {
    return localStorage.getItem('teamim_student_name') || 'תלמיד הקורס';
  });

  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('teamim_completed_lessons') || '[]');
    } catch {
      return [];
    }
  });

  const [completedVerses, setCompletedVerses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('teamim_completed_verses') || '[]');
    } catch {
      return [];
    }
  });

  // שמירה ל-localStorage
  useEffect(() => {
    localStorage.setItem('teamim_student_name', studentName);
  }, [studentName]);

  useEffect(() => {
    localStorage.setItem('teamim_completed_lessons', JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem('teamim_completed_verses', JSON.stringify(completedVerses));
  }, [completedVerses]);

  // עדכון גופן ב-CSS root
  useEffect(() => {
    document.documentElement.style.setProperty('--font-taamey', `"${currentFont}", serif`);
  }, [currentFont]);

  // סיום שיעור
  const handleLessonComplete = (unitId) => {
    if (!completedLessons.includes(unitId)) {
      setCompletedLessons([...completedLessons, unitId]);
      try {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}
    }
  };

  // סיום פסוק בהצלחה
  const handleVerseCompleted = (verseId) => {
    if (!completedVerses.includes(verseId)) {
      setCompletedVerses([...completedVerses, verseId]);
      try {
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
      } catch (e) {}
    }
  };

  const [selectedVerseId, setSelectedVerseId] = useState('bereshit-1-3');

  // מעבר מהקורס או מהתרגילים ישירות למעבדה עם פסוק נבחר
  const handleSelectPracticeVerse = (verseId) => {
    setSelectedVerseId(verseId);
    setActiveTab('lab');
  };

  // הוספת פסוק מותאם אישית מהמורה
  const handleAddCustomVerse = (newVerse) => {
    VERSES_DATABASE.unshift(newVerse);
    setActiveTab('exercises');
  };

  // איפוס נתוני התקדמות
  const handleResetProgress = () => {
    setCompletedLessons([]);
    setCompletedVerses([]);
    localStorage.removeItem('teamim_completed_lessons');
    localStorage.removeItem('teamim_completed_verses');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans" dir="rtl">
      {/* תפריט ניווט עליון */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenFontModal={() => setIsFontModalOpen(true)}
        currentFont={currentFont}
        completedLessonsCount={completedLessons.length}
        completedVersesCount={completedVerses.length}
      />

      {/* אזור תוכן מרכזי */}
      <main className="grow">
        {activeTab === 'etnachta' && (
          <EtnachtaTrainer
            currentFont={currentFont}
            onOpenInLab={(verseId) => {
              handleSelectPracticeVerse(verseId);
            }}
          />
        )}

        {activeTab === 'quiz' && (
          <VideoQuizView
            studentName={studentName}
            setStudentName={setStudentName}
          />
        )}

        {activeTab === 'lab' && (
          <TeamimLab
            currentFont={currentFont}
            fontSize={fontSize}
            initialVerseId={selectedVerseId}
            onNavigateToCourse={() => setActiveTab('course')}
            onVerseCompleted={handleVerseCompleted}
          />
        )}

        {activeTab === 'course' && (
          <CourseView
            onSelectPracticeVerse={handleSelectPracticeVerse}
            onLessonComplete={handleLessonComplete}
            completedLessons={completedLessons}
          />
        )}

        {activeTab === 'exercises' && (
          <ExercisesView
            onSelectVerseForLab={(verseId) => {
              handleSelectPracticeVerse(verseId);
            }}
            completedVerses={completedVerses}
          />
        )}

        {activeTab === 'table' && (
          <TeamimTable />
        )}

        {activeTab === 'teacher' && (
          <TeacherHub
            onAddCustomVerse={handleAddCustomVerse}
          />
        )}

        {activeTab === 'dashboard' && (
          <StudentDashboard
            studentName={studentName}
            setStudentName={setStudentName}
            completedLessons={completedLessons}
            completedVerses={completedVerses}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* מודאל הגדרות גופן */}
      <FontSettingsModal
        isOpen={isFontModalOpen}
        onClose={() => setIsFontModalOpen(false)}
        currentFont={currentFont}
        onSelectFont={setCurrentFont}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
        wordSpacing={wordSpacing}
        onWordSpacingChange={setWordSpacing}
      />

      {/* כותרת תחתונה */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>מעבדת טעמי המקרא - כלי מתקדם להוראה, לימוד ותרגול חלוקה תחבירית</span>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsFontModalOpen(true)}
              className="hover:text-amber-700 underline"
            >
              הגדרות גופן
            </button>
            <span>•</span>
            <button
              onClick={() => setActiveTab('course')}
              className="hover:text-amber-700 underline"
            >
              סילבוס הקורס
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}





// ====================
// Mount to DOM
// ====================
const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(<App />);
}
