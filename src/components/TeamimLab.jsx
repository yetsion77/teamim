import React, { useState, useEffect, useRef } from 'react';
import { TAAM_LEVELS, LEVEL_INFO } from '../data/teamimData.js';
import { VERSES_DATABASE } from '../data/versesData.js';
import {
  stripTeamim,
  buildHierarchyFromText,
  buildBracketsFromBoundaries,
  validateBoundary,
  synthesizeTeamim,
  serializeDivisions,
  deserializeDivisions
} from '../utils/teamimParser.js';
import { BracketSvg } from './BracketSvg.jsx';
import { WordTooltip } from './WordTooltip.jsx';
import { audioSynth } from '../utils/audioSynth.js';

export function TeamimLab({ onNavigateToCourse, currentFont, fontSize, onVerseCompleted, initialVerseId }) {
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
