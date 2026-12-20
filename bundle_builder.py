import re, os

order = [
    'src/data/teamimData.js',
    'src/data/versesData.js',
    'src/data/etnachtaVersesData.js',
    'src/data/curriculumData.js',
    'src/data/lessonQuizzesData.js',
    'src/utils/audioSynth.js',
    'src/utils/teamimParser.js',
    'src/utils/firebaseService.js',
    'src/components/BracketSvg.jsx',
    'src/components/WordTooltip.jsx',
    'src/components/FontSettingsModal.jsx',
    'src/components/Navbar.jsx',
    'src/components/TeamimLab.jsx',
    'src/components/EtnachtaTrainer.jsx',
    'src/components/CourseView.jsx',
    'src/components/VideoQuizView.jsx',
    'src/components/ExercisesView.jsx',
    'src/components/TeacherHub.jsx',
    'src/components/StudentDashboard.jsx',
    'src/components/TeamimTable.jsx',
    'src/App.jsx'
]

combined = []
for filepath in order:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Strip import statements
    content = re.sub(r'^\s*import\s+[^;]+;?\s*$', '', content, flags=re.MULTILINE)
    
    # Strip export default
    content = re.sub(r'export\s+default\s+\w+;?', '', content)
    
    # Strip named export keyword (including async function)
    content = re.sub(r'export\s+(async\s+function|const|let|var|function|class)', r'\1', content)
    
    combined.append(f"// ====================\n// File: {filepath}\n// ====================\n" + content)

# Add mount call at the end
mount_code = """
// ====================
// Mount to DOM
// ====================
const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(<App />);
}
"""
combined.append(mount_code)

final_script = "\n\n".join(combined)

with open('app.bundle.jsx', 'w', encoding='utf-8') as f:
    f.write(final_script)

print(f"Generated app.bundle.jsx successfully! Length: {len(final_script)} chars")
