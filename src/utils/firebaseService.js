// חיבור ל-Firebase Firestore + Auth לשמירת הגשות החידון ומעקב מרצה
// כדי להפעיל את Firebase: הדבק את פרטי הפרויקט שלך מתוך Firebase Console -> Project Settings -> Web App

export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyA1IgHHZldwUWtc0iRStpTnjpR-MTa4C-M',
  authDomain: 'project-7556774815385486013.firebaseapp.com',
  databaseURL: 'https://project-7556774815385486013-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'project-7556774815385486013',
  storageBucket: 'project-7556774815385486013.firebasestorage.app',
  messagingSenderId: '199333752857',
  appId: '1:199333752857:web:05f5d9eae039f80f5f3a88',
  measurementId: 'G-Y5S3YNCR00'
};

export const LOCAL_SUBMISSIONS_KEY = 'teamim_quiz_submissions';

let cachedFirebaseApp = null;

export function isFirebaseConfigured() {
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

export function getLocalSubmissions() {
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

export async function saveQuizSubmission(submission) {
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

export function getCurrentTeacher() {
  const fb = getFirebaseInstance();
  if (!fb || !fb.auth) return null;
  return fb.auth.currentUser;
}

export async function signInTeacher(email, password) {
  const fb = getFirebaseInstance();
  if (!fb || !fb.auth) {
    throw new Error('Firebase Auth אינו זמין או אינו מוגדר.');
  }
  const cred = await fb.auth.signInWithEmailAndPassword(email.trim(), password);
  return cred.user;
}

export async function signOutTeacher() {
  const fb = getFirebaseInstance();
  if (fb && fb.auth) {
    await fb.auth.signOut();
  }
}

export async function fetchQuizSubmissions(quizId = '') {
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

export function exportSubmissionsToCSV(submissions = []) {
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
