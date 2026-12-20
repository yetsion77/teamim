// סינתסייזר אודיו לטעמי המקרא באמצעות Web Audio API + ניגון הקלטות טעמים ופסוקים

function normalizeTaamName(name = '') {
  return String(name)
    .replace(/[\u0591-\u05C7]/g, '')
    .trim()
    .toLowerCase();
}

// הקלטות מנגינות טעמים בודדים (נתיב יחסי תואם הן ל-index.html והן לשרת Vite)
// שים לב: יש למקם שמות ספציפיים לפני כלליים (למשל "קרני פרה / פזר גדול" לפני "פזר", "מרכא כפולה" לפני "מרכא", ו"מונח לגרמה" לפני "מונח")
const TAAM_RECORDINGS = [
  {
    id: 'sof_pasuk',
    patterns: ['סוף פסוק', 'סלוק', 'סילוק', 'sof pasuk', 'siluk'],
    src: 'audio/teamim/סוף פסוק.m4a',
  },
  {
    id: 'etnachta',
    patterns: ['אתנחתא', 'אתנח', 'etnachta'],
    src: 'audio/teamim/אתנחתא.m4a',
  },
  {
    id: 'segol',
    patterns: ['סגולתא', 'סגול', 'segolta', 'segol'],
    src: 'audio/teamim/סגול.m4a',
  },
  {
    id: 'shalshelet',
    patterns: ['שלשלת', 'shalshelet'],
    src: 'audio/teamim/שלשלת.m4a',
  },
  {
    id: 'zakef_katan',
    patterns: ['זקף קטון', 'זקף קטן', 'zakef katan'],
    src: 'audio/teamim/זקף קטון.m4a',
  },
  {
    id: 'zakef_gadol',
    patterns: ['זקף גדול', 'zakef gadol'],
    src: 'audio/teamim/זקף גדול.m4a',
  },
  {
    id: 'tipecha',
    patterns: ['טפחא', 'טרחא', 'tipecha'],
    src: 'audio/teamim/טפחא.m4a',
  },
  {
    id: 'revia',
    patterns: ['רביע', 'revia'],
    src: 'audio/teamim/רביע.m4a',
  },
  {
    id: 'zarka',
    patterns: ['זרקא', 'zarka'],
    src: 'audio/teamim/זרקא.m4a',
  },
  {
    id: 'pashta',
    patterns: ['פשטא', 'pashta'],
    src: 'audio/teamim/פשטא.m4a',
  },
  {
    id: 'yetiv',
    patterns: ['יתיב', 'yetiv'],
    src: 'audio/teamim/יתיב.m4a',
  },
  {
    id: 'tevir',
    patterns: ['תביר', 'tevir'],
    src: 'audio/teamim/תביר.m4a',
  },
  {
    id: 'karney_parah',
    patterns: ['קרני פרה', 'פזר גדול', 'פזר קטן', 'karney parah'],
    src: null,
  },
  {
    id: 'pazer',
    patterns: ['פזר', 'pazer'],
    src: 'audio/teamim/פזר.m4a',
  },
  {
    id: 'telisha_gedolah',
    patterns: ['תלישא גדולה', 'telisha gedolah'],
    src: 'audio/teamim/תלישא גדולה.m4a',
  },
  {
    id: 'gershayim',
    patterns: ['גרשים', 'גרשיים', 'gershayim'],
    src: 'audio/teamim/גרשיים.m4a',
  },
  {
    id: 'geresh',
    patterns: ['גרש', 'geresh'],
    src: 'audio/teamim/גרש.m4a',
  },
  {
    id: 'munach_legarmeh',
    patterns: ['מונח לגרמה', 'מונח לגרמיה', 'לגרמיה', 'לגרמה', 'munach legarmeh'],
    src: 'audio/teamim/מונח לגרמיה.m4a',
  },
  {
    id: 'munach',
    patterns: ['מונח', 'munach'],
    src: 'audio/teamim/מונח לפני אתנחתא.m4a',
    variants: [
      {
        id: 'munach_etnachta',
        label: 'לפני אתנחתא',
        nextTaamPatterns: ['אתנחתא', 'אתנח', 'etnachta'],
        src: 'audio/teamim/מונח לפני אתנחתא.m4a',
      },
      {
        id: 'munach_zakef_katan',
        label: 'לפני זקף קטון',
        nextTaamPatterns: ['זקף קטון', 'זקף קטן', 'זקף', 'zakef'],
        src: 'audio/teamim/מונח לפני זקף קטון.m4a',
      },
      {
        id: 'munach_revia',
        label: 'לפני רביע',
        nextTaamPatterns: ['רביע', 'revia'],
        src: 'audio/teamim/מונח לפני רביע.m4a',
      },
      {
        id: 'munach_zarka',
        label: 'לפני זרקא',
        nextTaamPatterns: ['זרקא', 'zarka'],
        src: 'audio/teamim/מונח לפני זרקא.m4a',
      },
    ],
  },
  {
    id: 'merekha_kefulah',
    patterns: ['מרכא כפולה', 'מירכא כפולה', 'merekha kefulah'],
    src: null,
  },
  {
    id: 'merekha',
    patterns: ['מרכא', 'מירכא', 'merekha'],
    src: 'audio/teamim/מירכא.m4a',
  },
  {
    id: 'mahpakh',
    patterns: ['מהפך', 'mahpakh'],
    src: 'audio/teamim/מהפך.m4a',
  },
  {
    id: 'darga',
    patterns: ['דרגא', 'darga'],
    src: 'audio/teamim/דרגא.m4a',
  },
  {
    id: 'kadma',
    patterns: ['קדמא', 'kadma'],
    src: 'audio/teamim/קדמא.m4a',
  },
  {
    id: 'telisha_ketanah',
    patterns: ['תלישא קטנה', 'telisha ketanah'],
    src: 'audio/teamim/תלישא קטנה.m4a',
  },
];

class TeamimAudioSynthesizer {
  constructor() {
    this.ctx = null;
    this.audioElement = null;
    this.taamAudioElement = null;
    this.taamSynthTimer = null;
    this.onTaamEnd = null;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  _findTaamEntry(taamName) {
    const normalized = normalizeTaamName(taamName);
    if (!normalized) return null;
    return TAAM_RECORDINGS.find((entry) =>
      entry.patterns.some((pattern) => normalized.includes(pattern))
    ) || null;
  }

  getTaamVariants(taamName) {
    const entry = this._findTaamEntry(taamName);
    return entry?.variants || [];
  }

  getTaamRecordingInfo(taamName, options = {}) {
    if (options.src) {
      return { src: options.src, label: options.label || null };
    }
    const entry = this._findTaamEntry(taamName);
    if (!entry) return { src: null, label: null };

    if (entry.variants?.length && options.nextTaamName) {
      const normalizedNext = normalizeTaamName(options.nextTaamName);
      const matchedVariant = entry.variants.find((variant) =>
        variant.nextTaamPatterns.some((pattern) => normalizedNext.includes(pattern))
      );
      if (matchedVariant) {
        return { src: matchedVariant.src, label: matchedVariant.label };
      }
    }

    return {
      src: entry.src || null,
      label: entry.variants?.[0]?.label || null,
    };
  }

  getTaamRecordingSrc(taamName, options = {}) {
    return this.getTaamRecordingInfo(taamName, options).src;
  }

  hasTaamRecording(taamName) {
    return Boolean(this.getTaamRecordingSrc(taamName));
  }

  stopTaamMelody() {
    if (this.taamSynthTimer) {
      clearTimeout(this.taamSynthTimer);
      this.taamSynthTimer = null;
    }
    if (this.taamAudioElement) {
      this.taamAudioElement.onended = null;
      this.taamAudioElement.onerror = null;
      this.taamAudioElement.pause();
      this.taamAudioElement.currentTime = 0;
      this.taamAudioElement = null;
    }
    if (this.onTaamEnd) {
      const cb = this.onTaamEnd;
      this.onTaamEnd = null;
      cb();
    }
  }

  // ניגון מנגינת טעם: מעדיף הקלטה אמיתית אם קיימת (כולל בחירת וריאציה לפי הטעם הבא), ואחרת נופל לסינתזה
  playTaamMelody(taamName, onEndOrOptions) {
    const options = typeof onEndOrOptions === 'function'
      ? { onEnd: onEndOrOptions }
      : (onEndOrOptions || {});

    this.stopTaamMelody();
    this.stopVerseAudio();
    this.onTaamEnd = options.onEnd || null;

    const recordingSrc = this.getTaamRecordingSrc(taamName, options);
    if (recordingSrc && typeof Audio !== 'undefined') {
      const audio = new Audio(encodeURI(recordingSrc));
      this.taamAudioElement = audio;

      const handleFinish = () => {
        if (this.taamAudioElement === audio) {
          this.taamAudioElement = null;
          const cb = this.onTaamEnd;
          this.onTaamEnd = null;
          if (cb) cb();
        }
      };

      const handleFallback = () => {
        if (this.taamAudioElement !== audio) return;
        this.taamAudioElement = null;
        this.playTaamSynth(taamName, this.onTaamEnd);
      };

      audio.onended = handleFinish;
      audio.onerror = handleFallback;

      audio.play().catch(handleFallback);
      return;
    }

    this.playTaamSynth(taamName, this.onTaamEnd);
  }

  // ניגון מוטיב מלודי מסונתז לפי טעם (גיבוי כשאין הקלטה)
  playTaamSynth(taamName, onEnd) {
    this.init();
    if (!this.ctx) {
      if (this.onTaamEnd === onEnd) this.onTaamEnd = null;
      if (onEnd) onEnd();
      return;
    }

    // מפות תדרים של נגינות טעמים קלאסיות (סולם מודלי מקראי בבסיס C/D)
    const baseFreq = 261.63; // C4
    const notes = {
      C: baseFreq,
      D: baseFreq * 9/8,
      E: baseFreq * 5/4,
      F: baseFreq * 4/3,
      G: baseFreq * 3/2,
      A: baseFreq * 5/3,
      B: baseFreq * 15/8,
      C5: baseFreq * 2
    };

    let sequence = [notes.G, notes.F, notes.E]; // ברירת מחדל
    let duration = 0.25;

    if (taamName.includes('סוֹף') || taamName.includes('סִלּוּק')) {
      sequence = [notes.E, notes.D, notes.C];
      duration = 0.35;
    } else if (taamName.includes('אֶתְנַחְתָּא') || taamName.includes('אֶתְנָח')) {
      sequence = [notes.F, notes.G, notes.A, notes.F];
      duration = 0.3;
    } else if (taamName.includes('טִפְחָא')) {
      sequence = [notes.G, notes.A, notes.G];
      duration = 0.25;
    } else if (taamName.includes('זָקֵף')) {
      sequence = [notes.D, notes.F, notes.A, notes.G];
      duration = 0.22;
    } else if (taamName.includes('סֶגּוֹלְתָּא')) {
      sequence = [notes.G, notes.C5, notes.B, notes.G];
      duration = 0.25;
    } else if (taamName.includes('רְבִיעַ')) {
      sequence = [notes.F, notes.G, notes.F, notes.E];
      duration = 0.28;
    } else if (taamName.includes('תְּבִיר')) {
      sequence = [notes.G, notes.E, notes.F, notes.D];
      duration = 0.25;
    } else if (taamName.includes('פַּשְׁטָא')) {
      sequence = [notes.F, notes.G, notes.A];
      duration = 0.2;
    } else if (taamName.includes('מֵרְכָא')) {
      sequence = [notes.E, notes.F];
      duration = 0.18;
    } else if (taamName.includes('מוּנַח')) {
      sequence = [notes.D, notes.G];
      duration = 0.18;
    } else if (taamName.includes('דַּרְגָּא')) {
      sequence = [notes.C, notes.D, notes.E, notes.F];
      duration = 0.16;
    } else if (taamName.includes('קַדְמָא')) {
      sequence = [notes.E, notes.F, notes.G];
      duration = 0.18;
    }

    let startTime = this.ctx.currentTime + 0.02;

    sequence.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime + idx * duration);

      // עטיפת צליל עדינה (Envelope)
      gain.gain.setValueAtTime(0.001, startTime + idx * duration);
      gain.gain.exponentialRampToValueAtTime(0.3, startTime + idx * duration + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + (idx + 1) * duration - 0.02);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime + idx * duration);
      osc.stop(startTime + (idx + 1) * duration);
    });

    if (onEnd) {
      const totalMs = Math.ceil((sequence.length * duration + 0.05) * 1000);
      this.taamSynthTimer = setTimeout(() => {
        this.taamSynthTimer = null;
        if (this.onTaamEnd === onEnd) {
          this.onTaamEnd = null;
        }
        onEnd();
      }, totalMs);
    }
  }

  // ניגון הפסוק כולו
  playVerseAudio(sefer, perek, pasuk, onEnd) {
    this.stopTaamMelody();
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement = null;
    }

    const padPasuk = String(pasuk).padStart(2, '0');
    const url = `https://media.alhatorah.org/Audio/Ashkenaz/${sefer}/${perek}/${padPasuk}.mp3`;

    const audio = new Audio(url);
    this.audioElement = audio;

    audio.onended = () => {
      this.audioElement = null;
      if (onEnd) onEnd();
    };

    audio.onerror = () => {
      // אם אין קובץ שמע מקוון, ננגן רצף צלילי סינתזה קצרים
      this.playSyntheticVerse();
      if (onEnd) setTimeout(onEnd, 1500);
    };

    audio.play().catch(() => {
      this.playSyntheticVerse();
      if (onEnd) setTimeout(onEnd, 1500);
    });
  }

  stopVerseAudio() {
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement = null;
    }
  }

  playSyntheticVerse() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [261.63, 293.66, 329.63, 349.23, 392.00, 329.63, 261.63];
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.frequency.setValueAtTime(freq, now + i * 0.2);
      gain.gain.setValueAtTime(0.15, now + i * 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (i + 1) * 0.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + i * 0.2);
      osc.stop(now + (i + 1) * 0.2);
    });
  }
}

export const audioSynth = new TeamimAudioSynthesizer();
