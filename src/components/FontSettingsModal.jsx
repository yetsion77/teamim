import React from 'react';

export const FONTS_LIST = [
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

export function FontSettingsModal({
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
