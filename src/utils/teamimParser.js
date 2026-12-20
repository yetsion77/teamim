// מנוע חישוב ופירוק טעמי המקרא - היררכיה, אימות סוגריים, וסינתזת טעמים ("צור טעמים")

import { TAAM_LEVELS, TEAMIM_LIST, CHAR_TO_TAAM } from '../data/teamimData.js';

// רג'קס לכל טעמי המקרא ביוניקוד
export const TEAMIM_REGEX = /[\u0591-\u05AF\u05BD]/gu;

// סימני פיסוק מקראיים נוספים
export const PASEK_CHAR = '\u05C0'; // ׀
export const SOF_PASUK_CHAR = '\u05C3'; // ׃
export const MAQAF_CHAR = '\u05BE'; // ־

// מילון שיוך טעמים לרמות
export const CHAR_LEVEL_MAP = {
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
export function stripTeamim(text) {
  if (!text) return '';
  return text.normalize('NFC')
    .replace(/( ׀|&#x05AA;|&#x05A2;)/g, '')
    .replace(/[\u0591-\u05AF\u05BD\u05C0]/gu, '');
}

// זיהוי הטעם הדומיננטי במילה
export function getWordDominantTaam(word) {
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
export function buildBracketsFromBoundaries(wordsCount, boundaries) {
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
export function buildHierarchyFromText(pasukText) {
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
export function validateBoundary(words, boundaries, gapIndex, targetLevel) {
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
export function synthesizeTeamim(wordsClean, boundaries) {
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
export function serializeDivisions(boundaries) {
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
export function deserializeDivisions(str) {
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
