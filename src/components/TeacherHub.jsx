import React, { useState, useEffect } from 'react';
import { LESSON_QUIZZES } from '../data/lessonQuizzesData.js';
import {
  isFirebaseConfigured,
  getCurrentTeacher,
  signInTeacher,
  signOutTeacher,
  fetchQuizSubmissions,
  exportSubmissionsToCSV
} from '../utils/firebaseService.js';

export function TeacherHub({ onAddCustomVerse }) {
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
