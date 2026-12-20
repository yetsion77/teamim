import React, { useEffect, useState, useCallback } from 'react';

export function BracketSvg({
  containerRef,
  wordRefs,
  brackets = [],
  visibleLevels = [0, 1, 2, 3]
}) {
  const [paths, setPaths] = useState([]);

  const updatePaths = useCallback(() => {
    if (!containerRef.current || !wordRefs.current || wordRefs.current.length === 0) {
      return;
    }

    const containerRect = containerRef.current.getBoundingClientRect();
    const rects = wordRefs.current.map(el => el ? el.getBoundingClientRect() : null);
    const validRects = rects.filter(Boolean);
    if (validRects.length === 0) return;

    // Minimum top of words in container coordinates
    const minWordTop = Math.min(...validRects.map(r => r.top)) - containerRect.top;

    // Baseline where all vertical ticks terminate (right above the letters/vowels)
    const tickBottom = Math.max(14, minWordTop - 6);

    // Height offset of the horizontal bar above tickBottom for each rank
    // Level 0 (קיסר - Blue): highest bar (28px above tickBottom)
    // Level 1 (מלך - Red): 20px above tickBottom
    // Level 2 (משנה - Orange): 14px above tickBottom
    // Level 3 (שליש - Green): 8px above tickBottom
    const levelBarOffsets = {
      0: 28, // קיסר
      1: 20, // מלך
      2: 14, // משנה
      3: 8   // שליש
    };

    // Color palette matching AlHaTorah exact aesthetic
    const levelColors = {
      0: '#0038ff', // קיסר: כחול מבריק
      1: '#dc2626', // מלך: אדום עמוק
      2: '#ea580c', // משנה: כתום
      3: '#16a34a'  // שליש: ירוק
    };

    const newPaths = [];

    brackets
      .filter(b => visibleLevels.includes(b.level))
      .forEach(b => {
        const subRects = [];
        for (let i = b.first; i <= b.last; i++) {
          if (rects[i]) subRects.push(rects[i]);
        }
        if (subRects.length === 0) return;

        // In RTL Hebrew:
        // Left-most pixel of the clause (with 2px margin)
        const left = Math.min(...subRects.map(r => r.left)) - containerRect.left - 2;
        // Right-most pixel of the clause (with 2px margin)
        const right = Math.max(...subRects.map(r => r.right)) - containerRect.left + 2;

        const offset = levelBarOffsets[b.level] !== undefined ? levelBarOffsets[b.level] : 28;
        const barY = Math.max(4, tickBottom - offset);

        // Path:
        // Left vertical tick from tickBottom up to barY
        // Horizontal bar from left to right
        // Right vertical tick from barY down to tickBottom
        const d = `M ${left} ${tickBottom} V ${barY} H ${right} V ${tickBottom}`;

        newPaths.push({
          d,
          color: levelColors[b.level] || '#0038ff',
          level: b.level
        });
      });

    setPaths(newPaths);
  }, [containerRef, wordRefs, brackets, visibleLevels]);

  useEffect(() => {
    updatePaths();

    const resizeObserver = new ResizeObserver(() => {
      updatePaths();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    window.addEventListener('resize', updatePaths);

    // Call after fonts and layout settle
    const timer1 = setTimeout(updatePaths, 60);
    const timer2 = setTimeout(updatePaths, 250);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updatePaths);
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [updatePaths, brackets, containerRef]);

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
      style={{ zIndex: 10 }}
    >
      {paths.map((p, idx) => (
        <path
          key={idx}
          d={p.d}
          stroke={p.color}
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
          fill="none"
          className="transition-all duration-150"
        />
      ))}
    </svg>
  );
}
