import React, { useState, useEffect, useMemo } from 'react';
import { ETNACHTA_VERSES } from '../data/etnachtaVersesData.js';
import { audioSynth } from '../utils/audioSynth.js';
import confetti from 'canvas-confetti';

export function EtnachtaTrainer({ currentFont, onOpenInLab }) {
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
