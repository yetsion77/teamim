# חיבור Firebase והעלאת אתר הטעמים ל-GitHub Pages

## 1. חיבור ל-Firebase (כ-5 דקות)

1. היכנס ל־[Firebase Console](https://console.firebase.google.com) ובחר את הפרויקט שלך (או צור פרויקט חדש).
2. **Firestore Database:**
   - בתפריט הצד לחץ על **Build → Firestore Database → Create database**.
   - בחר **Production mode** ואזור קרוב (למשל `europe-west1`).
   - בלשונית **Rules**, הדבק את התוכן של הקובץ `firestore.rules` שבתיקייה זו ולחץ **Publish**.
     > מומלץ להחליף בשורת `allow read, delete` את התנאי למייל המדויק שלך (כדי שאף משתמש אחר לא יוכל לקרוא הגשות).
3. **Authentication (לחשבון המרצה בלבד):**
   - לחץ על **Build → Authentication → Get started**.
   - הפעל **Email/Password**.
   - בלשונית **Users → Add user**, צור את המשתמש של המרצה (מייל וסיסמה שאיתם תתחבר בטאב **מרכז המורה** באתר).
4. **העתקת הגדרות ה-Web App:**
   - לחץ על גלגל השיניים **Project settings** → גלול ל־**Your apps** → לחץ על אייקון **`</>` (Web)**.
   - העתק את האובייקט `firebaseConfig` והדבק את הערכים בתוך `FIREBASE_CONFIG` בקובץ:
     `src/utils/firebaseService.js`
   - לאחר העריכה, הרץ מחדש:
     ```powershell
     py bundle_builder.py
     py generate_index_html.py
     ```
     (או שלח לי כאן את הפרטים ואעדכן ואבנה עבורך אוטומטית.)

> **הערה:** `apiKey` של Firebase בצד-לקוח הוא מזהה ציבורי של האפליקציה (לא סיסמה), והאבטחה האמיתית היא חוקי `firestore.rules` שלמעלה (תלמידים יכולים רק **לשלוח** הגשה, ורק המרצה המחובר יכול **לקרוא** את ההגשות).

---

## 2. העלאה ל-GitHub Pages (חינם)

1. צור מאגר (Repository) חדש ב־GitHub (למשל `teamim-course`).
2. מתוך התיקייה `C:\Users\User\Documents\TEAMIM` הרץ:
   ```powershell
   git init
   git add .
   git commit -m "Add Lesson 1 interactive quiz and Firebase tracking"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/teamim-course.git
   git push -u origin main
   ```
3. ב־GitHub היכנס ל־**Settings → Pages**:
   - תחת **Build and deployment**, בחר **Deploy from a branch**.
   - בחר `main` ו־`/ (root)` ולחץ **Save**.
4. תוך דקה-שתיים האתר יהיה זמין בכתובת:
   `https://<USERNAME>.github.io/teamim-course/`

את הקישור הזה תוכל לשים ישירות ביחידה הראשונה במודל של מכללת הרצוג!
(כדאי גם להוסיף את הדומיין `<USERNAME>.github.io` ב־Firebase Console → **Authentication → Settings → Authorized domains**.)
