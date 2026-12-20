import React, { useState } from 'react';
import { getWordDominantTaam } from '../utils/teamimParser.js';
import { LEVEL_INFO } from '../data/teamimData.js';
import { audioSynth } from '../utils/audioSynth.js';

export function WordTooltip({ word, nextWord, cleanWord, children, isCleanMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const taam = getWordDominantTaam(word);
  const nextTaam = nextWord ? getWordDominantTaam(nextWord) : null;

  if (!taam || isCleanMode) {
    return <span className="inline-block relative">{children}</span>;
  }

  const levelInfo = LEVEL_INFO[taam.level] || LEVEL_INFO[0];
  const recordingInfo = audioSynth.getTaamRecordingInfo(taam.nameHe, {
    nextTaamName: nextTaam?.nameHe,
  });
  const hasRecording = Boolean(recordingInfo.src);

  const handlePlayTaam = (e) => {
    e.stopPropagation();
    if (isPlaying) {
      audioSynth.stopTaamMelody();
      setIsPlaying(false);
      return;
    }
    setIsPlaying(true);
    audioSynth.playTaamMelody(taam.nameHe, {
      nextTaamName: nextTaam?.nameHe,
      onEnd: () => setIsPlaying(false),
    });
  };

  return (
    <span
      className="inline-block relative group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <span className="cursor-pointer hover:bg-amber-100/70 rounded transition-colors px-0.5">
        {children}
      </span>

      {isOpen && (
        <div
          className="absolute z-50 bottom-full mb-3 right-1/2 transform translate-x-1/2 min-w-[200px] p-3 bg-white border border-slate-200 rounded-xl shadow-xl text-center pointer-events-auto transition-all animate-fadeIn"
          dir="rtl"
        >
          {/* חץ פופאבר */}
          <div className="absolute top-full right-1/2 transform translate-x-1/2 border-4 border-transparent border-t-white"></div>

          <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
            <div className="text-right">
              <span className="font-bold text-slate-800 text-lg tanakh-text block leading-tight">{taam.nameHe}</span>
              {recordingInfo.label && (
                <span className="text-[10px] font-semibold text-emerald-700">{recordingInfo.label}</span>
              )}
            </div>
            <button
              onClick={handlePlayTaam}
              title={
                isPlaying
                  ? 'עצור השמעה'
                  : hasRecording
                  ? `האזן להקלטת הטעם${recordingInfo.label ? ` (${recordingInfo.label})` : ''}`
                  : 'השמע מנגינת טעם'
              }
              className={`p-1 rounded-full transition-colors ${
                isPlaying
                  ? 'bg-amber-500 text-white animate-pulse'
                  : hasRecording
                  ? 'text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50'
                  : 'text-amber-600 hover:text-amber-700 hover:bg-amber-50'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 mb-1.5">
            <span
              className="inline-block w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: levelInfo.color }}
            />
            <span className="text-xs font-semibold text-slate-700">
              דרגה: {levelInfo.nameHe}
            </span>
          </div>

          <p className="text-[11px] text-slate-500 leading-tight">
            {levelInfo.description}
          </p>
        </div>
      )}
    </span>
  );
}
