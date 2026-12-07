// ─────────────────────────────────────────────────────────────
// Book engine: two-page spreads with a 3D page turn.
//
// Each spread is ONE component laid out across both pages (a two-column
// grid with the spine in the middle). The left page shows its left half
// and the right page its right half, so figures can run across the spine.
//
// Turning forward from spread i to j:
//   left page  = i (left half)      right page = j (right half)
//   leaf       = over the right page, hinged at the spine,
//                front = i (right half), back = j (left half), rotates 0 → -180°
// Turning back mirrors this.
// ─────────────────────────────────────────────────────────────
import { useCallback, useEffect, useRef, useState } from 'react';

const TURN_MS = 950;

export function Book({ spreads, chapters, onOpen, startAt = 0 }) {
  const [idx, setIdx] = useState(startAt);
  const [turn, setTurn] = useState(null); // { from, to, dir }
  const [single, setSingle] = useState(() => window.matchMedia('(max-width: 820px)').matches);
  const opened = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 820px)');
    const f = () => setSingle(mq.matches);
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);

  const go = useCallback((to) => {
    if (turn || to === idx || to < 0 || to >= spreads.length) return;
    if (!opened.current && idx === 0) { opened.current = true; onOpen?.(); }
    if (single) { setIdx(to); return; }
    setTurn({ from: idx, to, dir: to > idx ? 1 : -1 });
    setTimeout(() => { setIdx(to); setTurn(null); }, TURN_MS);
  }, [turn, idx, spreads.length, single, onOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest('input, textarea')) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(idx + 1); }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(idx - 1); }
      if (e.key === 'Home') go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, idx]);

  // swipe on touch screens
  const touch = useRef(null);
  const onTouchStart = (e) => { touch.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touch.current == null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 60) go(idx + (dx < 0 ? 1 : -1));
    touch.current = null;
  };

  const ctx = { go, idx, spreads, chapters };
  const closed = !turn && idx === 0;
  const leftSpread = turn ? (turn.dir > 0 ? turn.from : turn.to) : idx;
  const rightSpread = turn ? (turn.dir > 0 ? turn.to : turn.from) : idx;
  // Book slides to centre when only the cover is showing.
  const shiftClosed = turn ? (turn.to === 0) : idx === 0;
  const curChapter = chapterOf(chapters, turn ? turn.to : idx);

  if (single) {
    return (
      <div className="desk single" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className="book single">
          <div key={idx} className={`page solo ${spreads[idx].cover ? 'is-cover' : ''}`}>
            <Half s={idx} side="solo" ctx={ctx} />
          </div>
        </div>
        <Nav ctx={ctx} />
      </div>
    );
  }

  return (
    <div className="desk">
      <div className={`book ${shiftClosed ? 'closed' : ''}`}>
        <Ribbons chapters={chapters} active={curChapter} go={go} hidden={idx === 0 || (turn && turn.to === 0)} />
        <div className="page left">{!closed && <Half s={leftSpread} side="left" ctx={ctx} />}</div>
        <div className="page right"><Half s={rightSpread} side="right" ctx={ctx} /></div>
        {!closed && <div className="spine" />}
        {turn && (
          <div className={`leaf ${turn.dir > 0 ? 'fwd' : 'back'}`} style={{ animationDuration: `${TURN_MS}ms` }}>
            <div className="face front">
              <Half s={turn.from} side={turn.dir > 0 ? 'right' : 'left'} ctx={ctx} />
              <div className="shade" style={{ animationDuration: `${TURN_MS}ms` }} />
            </div>
            <div className="face back">
              <Half s={turn.to} side={turn.dir > 0 ? 'left' : 'right'} ctx={ctx} />
              <div className="shade" style={{ animationDuration: `${TURN_MS}ms` }} />
            </div>
          </div>
        )}
        {!closed && idx > 1 && <button className="corner prev" onClick={() => go(idx - 1)} aria-label="Previous page" />}
        {idx < spreads.length - 1 && <button className={`corner next ${idx === 0 ? 'on-cover' : ''}`} onClick={() => go(idx + 1)} aria-label="Next page" />}
      </div>
      <Nav ctx={ctx} />
    </div>
  );
}

function chapterOf(chapters, i) {
  let cur = null;
  chapters.forEach((c) => { if (i >= c.spread) cur = c.id; });
  return cur;
}

// One half (or, on phones, the whole) of a spread, with running heads and page numbers.
function Half({ s, side, ctx }) {
  const spread = ctx.spreads[s];
  if (!spread) return null;
  if (spread.cover) {
    if (side === 'left') return null;
    return <div className="cover-face" onClick={() => ctx.idx === 0 && ctx.go(1)} role="button" aria-label="Open the book">{spread.render(ctx)}</div>;
  }
  const leftNo = 2 * s - 1, rightNo = 2 * s;
  const ch = ctx.chapters.find((c) => c.id === chapterOf(ctx.chapters, s));
  return (
    <div className={`half ${side} ${spread.end ? 'endpaper' : ''}`}>
      <div className="spread-inner">
        {!spread.plain && (
          <>
            <div className="runhead l">Rosie’s Recipes</div>
            <div className="runhead r">{ch ? ch.title : 'Limpets, Periwinkles & Dulse'}</div>
            <div className="folio l">{leftNo}</div>
            <div className="folio r">{rightNo}</div>
          </>
        )}
        <div className={`spread ${spread.layout || ''}`}>{spread.render(ctx)}</div>
      </div>
    </div>
  );
}

function Ribbons({ chapters, active, go, hidden }) {
  return (
    <div className={`ribbons ${hidden ? 'hidden' : ''}`} role="navigation" aria-label="Chapters">
      {chapters.map((c, i) => (
        <button key={c.id} className={`ribbon r${i % 4} ${active === c.id ? 'active' : ''}`} onClick={() => go(c.spread)} title={c.title}>
          {c.n}
        </button>
      ))}
    </div>
  );
}

function Nav({ ctx }) {
  const { idx, spreads, go } = ctx;
  return (
    <div className="book-nav">
      <button onClick={() => go(idx - 1)} disabled={idx === 0} aria-label="Previous">‹</button>
      <span className="where">{idx === 0 ? 'Cover' : `${2 * idx - 1}–${2 * idx} of ${2 * (spreads.length - 1)}`}</span>
      <button onClick={() => go(idx + 1)} disabled={idx === spreads.length - 1} aria-label="Next">›</button>
      {idx > 1 && <button className="to-contents" onClick={() => go(1)}>Contents</button>}
    </div>
  );
}
