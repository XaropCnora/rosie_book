import { createContext, useContext, useState, Fragment } from 'react';
import { images, glossary } from '../data/limpets-dulse.js';

// ── Lightbox for archival images ──
const LightboxCtx = createContext(() => {});
export function LightboxProvider({ children }) {
  const [open, setOpen] = useState(null);
  const img = open && images[open];
  return (
    <LightboxCtx.Provider value={setOpen}>
      {children}
      {img && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={img.caption} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={img.src} alt={img.caption} />
            <figcaption><span>{img.caption}</span><span className="credit">{img.credit}</span></figcaption>
            <button className="close" onClick={() => setOpen(null)} aria-label="Close">×</button>
          </figure>
        </div>
      )}
    </LightboxCtx.Provider>
  );
}

export function ArchiveImage({ id, small, tape, className = '', tilt = 0, noCaption }) {
  const open = useContext(LightboxCtx);
  const img = images[id];
  return (
    <figure className={`archive ${small ? 'small' : ''} ${tape ? 'taped' : ''} ${className}`} style={{ '--tilt': `${tilt}deg` }}>
      <button className="archive-btn" onClick={() => open(id)} aria-label={`Enlarge: ${img.caption}`}>
        <img src={img.src} alt={img.caption} loading="lazy" />
      </button>
      {!noCaption && (
        <figcaption>
          {!small && <span>{img.caption}</span>}
          <span className="credit">{img.credit}</span>
        </figcaption>
      )}
    </figure>
  );
}

// ── Dialect glossary: wraps known words in tappable terms ──
const aliases = { graval: 'grabble', grabble: 'grabble', shraf: 'Shraf' };
const keys = [...Object.keys(glossary), 'graval'];
const re = new RegExp(`\\b(${keys.map((k) => k.replace(/[-]/g, '\\-')).join('|')})\\b`, 'gi');

export function Glossed({ text }) {
  const parts = text.split(re);
  return parts.map((p, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{p}</Fragment>;
    const k = aliases[p.toLowerCase()] || Object.keys(glossary).find((g) => g.toLowerCase() === p.toLowerCase());
    return <Term key={i} word={p} entry={glossary[k]} />;
  });
}

function Term({ word, entry }) {
  const [open, setOpen] = useState(false);
  if (!entry) return word;
  return (
    <span className="term-wrap">
      <button className={`term ${entry.confirm ? 'confirm' : ''}`} onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}
              aria-expanded={open}>{word}</button>
      {open && (
        <span className="term-pop" role="tooltip" onClick={() => setOpen(false)}>
          <strong>{entry.term}</strong> {entry.meaning}
          {entry.confirm && <em className="confirm-note"> To check with Regina.</em>}
        </span>
      )}
    </span>
  );
}
