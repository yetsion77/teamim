import React, { useState, useEffect } from 'react';
import { TEAMIM_LIST, LEVEL_INFO, TAAM_LEVELS } from '../data/teamimData.js';
import { audioSynth } from '../utils/audioSynth.js';

export function TeamimTable() {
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
