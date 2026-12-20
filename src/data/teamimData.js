// מילון נתוני טעמי המקרא - שמות, תווים, דרגות וכללים
export const TAAM_LEVELS = {
  EMPEROR: 0, // קיסר
  KING: 1,    // מלך
  DUKE: 2,    // משנה
  COUNT: 3,   // שליש
  SERVANT: 4  // משרת
};

export const LEVEL_INFO = {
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
export const TEAMIM_LIST = [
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
export const CHAR_TO_TAAM = {};
TEAMIM_LIST.forEach(t => {
  if (t.char !== '_MUNACH_LEGARMEH') {
    CHAR_TO_TAAM[t.char] = t;
  }
});
