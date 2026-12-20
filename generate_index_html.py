import os

with open('app.bundle.jsx', 'r', encoding='utf-8') as f:
    bundle_code = f.read()

# Make sure confetti is referenced as window.confetti
bundle_code = bundle_code.replace("confetti({", "(window.confetti || function(){})({")

# Make sure React and ReactDOM hooks are available in global scope if React is global
hook_preamble = """
const { useState, useEffect, useRef, useMemo, useCallback } = React;
"""

index_html = f"""<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>מעבדת טעמי המקרא - לימוד ותרגול אינטראקטיבי</title>

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;500;600;700;800&family=Frank+Ruhl+Libre:wght@400;500;700&family=Noto+Serif+Hebrew:wght@400;600;700&display=swap" rel="stylesheet">

  <!-- Local and offline Hebrew cantillation fonts -->
  <style>
    @font-face {{
      font-family: 'Taamey Frank CLM';
      src: url('fonts/TaameyFrankCLM-Medium.woff2') format('woff2');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }}
    @font-face {{
      font-family: 'Taamey Frank CLM';
      src: url('fonts/TaameyFrankCLM-Bold.woff2') format('woff2');
      font-weight: 700;
      font-style: normal;
      font-display: swap;
    }}
    @font-face {{
      font-family: 'Keter YG';
      src: url('fonts/KeterYG-Medium.woff2') format('woff2');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }}
    @font-face {{
      font-family: 'Keter YG';
      src: url('fonts/KeterYG-Bold.woff2') format('woff2');
      font-weight: 700;
      font-style: normal;
      font-display: swap;
    }}
    @font-face {{
      font-family: 'Ezra SIL';
      src: url('fonts/EzraSIL.woff2') format('woff2');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }}
    @font-face {{
      font-family: 'Taamey David CLM';
      src: url('fonts/TaameyDavidCLM-Medium.woff2') format('woff2');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }}

    :root {{
      --font-taamey: 'Taamey Frank CLM', 'Keter YG', 'Ezra SIL', 'Noto Serif Hebrew', serif;
    }}

    body {{
      font-family: 'Assistant', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      direction: rtl;
    }}

    .tanakh-text {{
      font-family: var(--font-taamey);
      font-feature-settings: "kern" 1, "liga" 1, "mark" 1, "mkmk" 1;
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
      line-height: 2.3;
    }}

    .btn-3d {{
      transition: all 0.15s ease-in-out;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03);
    }}
    .btn-3d:hover {{
      transform: translateY(-1px);
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.06);
    }}
    .btn-3d:active {{
      transform: translateY(1px);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
    }}

    @keyframes fadeIn {{
      from {{ opacity: 0; transform: translateY(4px); }}
      to {{ opacity: 1; transform: translateY(0); }}
    }}
    .animate-fadeIn {{
      animation: fadeIn 0.2s ease-out forwards;
    }}

    ::-webkit-scrollbar {{
      width: 7px;
      height: 7px;
    }}
    ::-webkit-scrollbar-track {{
      background: #f8fafc;
    }}
    ::-webkit-scrollbar-thumb {{
      background: #cbd5e1;
      border-radius: 4px;
    }}
    ::-webkit-scrollbar-thumb:hover {{
      background: #94a3b8;
    }}
  </style>

  <!-- Offline Standalone Libraries -->
  <script src="libs/tailwindcss.js"></script>
  <script>
    tailwind.config = {{
      darkMode: 'class',
      theme: {{
        extend: {{
          fontFamily: {{
            serif: ['"Taamey Frank CLM"', '"Keter YG"', '"Ezra SIL"', '"Noto Serif Hebrew"', '"Frank Ruhl Libre"', 'serif'],
            sans: ['Assistant', 'system-ui', '-apple-system', 'sans-serif'],
            taamey: ['"Taamey Frank CLM"', '"Keter YG"', '"Ezra SIL"', '"Noto Serif Hebrew"', 'serif']
          }},
          colors: {{
            emperor: '#2563eb',
            king: '#dc2626',
            duke: '#ea580c',
            count: '#16a34a',
            servant: '#64748b'
          }}
        }}
      }}
    }};
  </script>
  <script src="libs/react.production.min.js"></script>
  <script src="libs/react-dom.production.min.js"></script>
  <script src="libs/canvas-confetti.js"></script>
  <script src="libs/babel.min.js"></script>

  <!-- Firebase Compat SDK (active only when FIREBASE_CONFIG is filled in src/utils/firebaseService.js) -->
  <script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js"></script>
  <script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js"></script>
  <script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js"></script>
</head>
<body class="bg-slate-50 text-slate-900 antialiased selection:bg-amber-100 selection:text-amber-900 min-h-screen">
  <div id="root"></div>

  <!-- Application Code compiled with Babel in browser -->
  <script type="text/babel">
{hook_preamble}
{bundle_code}
  </script>
</body>
</html>
"""

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(index_html)

print("Generated self-contained index.html successfully! Size:", len(index_html), "bytes")
