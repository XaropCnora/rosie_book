import { useEffect, useRef } from 'react';
import { recording, cues, clips, recipes, rhyme } from './data/limpets-dulse.js';
import { useNarrator } from './audio/narrator.js';
import { useShared } from './book/shared.js';
import { Book } from './book/Book.jsx';
import { ArchiveImage, Glossed, LightboxProvider } from './components/common.jsx';
import {
  IrelandMap, PlaceCard, MiddenTimeline, ShoreFigure, TideControl, CreatureCard,
  SeasonWheel, SeasonCard, LentCalendar,
} from './components/viz.jsx';

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const cueAt = (t) => (t == null ? -1 : cues.findLastIndex((c) => c.t <= t));
const recipe = (id) => recipes.find((r) => r.id === id);
// Label for a play button: its own text when idle, Pause/Resume while its clip is on.
const playLabel = ({ clip, paused }, id, idle) => (clip !== id ? idle : paused ? '▶ Resume' : '❚❚ Pause');

// ── Chapters: which spread each one starts on (spread 0 is the cover) ──
const CHAPTERS = [
  { id: 'recording', n: 'I', title: 'The Recording', spread: 2 },
  { id: 'coast', n: 'II', title: 'Coastal & Island Food', spread: 3 },
  { id: 'gathering', n: 'III', title: 'Shoreline Gathering', spread: 5 },
  { id: 'techniques', n: 'IV', title: 'Techniques & Skills', spread: 6 },
  { id: 'seasons', n: 'V', title: 'Seasonal Considerations', spread: 7 },
  { id: 'lent', n: 'VI', title: 'Shellfish & Religious Observance', spread: 8 },
  { id: 'recipes', n: 'VII', title: 'The Recipes', spread: 9 },
];

// ── The book, spread by spread. Each spread is laid out across both
//    pages; `.L` and `.R` place blocks on the left and right page,
//    `.X` runs a block across the spine. ──
const SPREADS = [
  { id: 'cover', cover: true, render: () => <Cover /> },
  { id: 'contents', plain: true, end: true, render: (ctx) => <ContentsSpread ctx={ctx} /> },
  { id: 'recording', render: () => <RecordingSpread /> },
  { id: 'coast', render: () => <CoastSpread /> },
  { id: 'middens', layout: 'with-figure', render: () => <MiddenSpread /> },
  { id: 'gathering', render: () => <GatheringSpread /> },
  { id: 'techniques', layout: 'with-figure', render: () => <TechniquesSpread /> },
  { id: 'seasons', render: () => <SeasonsSpread /> },
  { id: 'lent', render: () => <LentSpread /> },
  { id: 'recipes-1', render: () => <><RecipesOpener /><div className="R"><RecipePage r={recipe('dulse')} /></div></> },
  { id: 'recipes-2', render: () => <><div className="L"><RecipePage r={recipe('willicks')} /></div><div className="R"><RecipePage r={recipe('soup')} /></div></> },
  { id: 'recipes-3', render: () => <><div className="L"><RecipePage r={recipe('fried')} /></div><div className="R"><RecipePage r={recipe('roast')} /></div></> },
  { id: 'end', render: () => <><div className="L"><RecipePage r={recipe('maorach')} /></div><div className="R"><Colophon /></div></> },
];

export default function App() {
  const { play } = useNarrator();
  return (
    <LightboxProvider>
      <Book spreads={SPREADS} chapters={CHAPTERS} onOpen={() => play('opening')} />
      <Dock />
    </LightboxProvider>
  );
}

// ── Cover ──
function Cover() {
  return (
    <div className="cover">
      <div className="cover-frame">
        <p className="cover-kicker">Recipe story no. 1</p>
        <h1>Rosie’s<br />Food World</h1>
        <p className="cover-sub">Limpets, Periwinkles <span>&amp;</span> Dulse</p>
        <p className="cover-place">Cushendall · County Antrim</p>
      </div>
      <p className="cover-hint">Turn the corner to open ↘</p>
    </div>
  );
}

// ── Endpaper + contents ──
function ContentsSpread({ ctx }) {
  return (
    <>
      <div className="L exlibris">
        <div className="bookplate">
          <p className="kicker">Ex libris</p>
          <p className="plate-name">Rose Emerson</p>
          <p className="plate-place">Gortaclea, Cushendall<br />County Antrim</p>
          <hr />
          <p className="plate-note">Her recipes, as she told them to Leo Corduff and Michael Murphy of the Irish Folklore Commission in the 1960s.</p>
        </div>
        <p className="best-with-sound">Best with sound. The recording is still to come, so for now the captions run on simulated timing.</p>
      </div>
      <div className="R contents">
        <h2 className="contents-title">Contents</h2>
        <ol>
          <li className="muted"><span>Introducing Rosie</span><span className="dots" /><span>to come</span></li>
          <li className="group">Recipe story no. 1 · Limpets, Periwinkles &amp; Dulse</li>
          {CHAPTERS.map((c) => (
            <li key={c.id}>
              <button onClick={() => ctx.go(c.spread)}>
                <span className="cn">{c.n}</span><span>{c.title}</span><span className="dots" /><span>{2 * c.spread - 1}</span>
              </button>
            </li>
          ))}
          <li className="muted"><span>Recipe stories 2–6</span><span className="dots" /><span>to come</span></li>
          <li className="muted"><span>Heritage &amp; today</span><span className="dots" /><span>to come</span></li>
        </ol>
      </div>
    </>
  );
}

function Opener({ n, title }) {
  return (
    <header className="opener">
      <span className="opener-n">{n}</span>
      <h2>{title}</h2>
    </header>
  );
}

// ── I. The recording ──
function RecordingSpread() {
  const n = useNarrator();
  const { toggle } = n;
  return (
    <>
      <div className="L">
        <Opener n="I" title="The Recording" />
        <p className="lede">In conversation with the folklore collectors Leo Corduff and Michael Murphy, Rosie Emerson describes going to the shore after a good tide for <em>a can of limpets</em>, <em>a can of willicks</em> and a fistful of dulse.</p>
        <p>She explains how each was cooked: dulse roasted on the tongs, willicks pinned from the shell, limpet soup in the spring, and limpets fried in oatmeal.</p>
        <dl className="catalogue">
          <dt>Recording</dt><dd>{recording.title}</dd>
          <dt>Reference</dt><dd>{recording.ref}</dd>
          <dt>Archive</dt><dd>{recording.archive}</dd>
          <dt>Transcription</dt><dd>Regina</dd>
        </dl>
        <div className="btn-row">
          <button className="listen" onClick={() => toggle('all')}>{playLabel(n, 'all', '▶ Play the conversation')}</button>
          <button className="listen ghost" onClick={() => toggle('grabble')}>{playLabel(n, 'grabble', '▶ “A grabble of dulse”')}</button>
        </div>
      </div>
      <div className="R">
        <p className="margin-note">Tap a <span className="term demo">dotted word</span> to see what Rosie means.</p>
        <Transcript />
      </div>
    </>
  );
}

function Transcript() {
  const { t } = useNarrator();
  const active = cueAt(t);
  const box = useRef(null);
  useEffect(() => {
    const el = box.current?.querySelector('.cue.active');
    if (el) box.current.scrollTo({ top: el.offsetTop - 40, behavior: 'smooth' });
  }, [active]);
  return (
    <div className="transcript" ref={box}>
      {cues.map((c, i) => (
        <p key={i} className={`cue ${c.sp} ${i === active ? 'active' : ''} ${i < active ? 'past' : ''}`}>
          <span className="ts">{fmt(c.t)}{c.approx && <abbr title="Timing estimated; to be replaced with Regina’s time marks">~</abbr>}</span>
          <span className="sp">{c.sp === 'RE' ? 'Rosie' : 'Leo'}</span>
          <span className="tx"><Glossed text={c.text} /></span>
        </p>
      ))}
    </div>
  );
}

// ── II. Coast ──
function CoastSpread() {
  return (
    <>
      <div className="L">
        <Opener n="II" title="Coastal & Island Food" />
        <p className="lede">Coastal and island communities were often <em>farmer-fishers</em>. They ate from the land, the shore and the sea, and gathered <em>cnuasach mara</em>, sea pickings, to add to their diet.</p>
        <p className="small">The same foods and customs appear in folk accounts all round the coast. Choose a place on the map.</p>
        <PlaceCard />
      </div>
      <div className="R center"><IrelandMap /></div>
    </>
  );
}

function MiddenSpread() {
  return (
    <>
      <div className="L">
        <h3 className="sub">Thousands of years of shells</h3>
        <p>Shell middens are heaps of discarded shells, left where people gathered and ate shellfish. They are found along the whole Irish coast, and the earliest date from around 8000 BC.</p>
        <p>The shells found most often are limpets, periwinkles and whelks, the same ones Rosie talks about. Oysters become more common only from the Early Modern period.</p>
      </div>
      <div className="R pair-r">
        <ArchiveImage id="mayoList" tilt={1.5} tape />
        <p className="small">In the 1930s, a schoolchild in Bangor Erris, Co. Mayo, listed the <em>sligeáin na mara</em> (shells of the sea) in Irish and English.</p>
      </div>
      <div className="X"><MiddenTimeline /></div>
    </>
  );
}

// ── III. Gathering ──
function GatheringSpread() {
  return (
    <>
      <div className="L">
        <Opener n="III" title="Shoreline Gathering" />
        <ArchiveImage id="johnny" tilt={-1.4} tape />
      </div>
      <div className="R">
        <p className="lede">Shoreline gathering was usually done by women and children, in pairs or small groups, keeping watch over each other in case of dangerous tides.</p>
        <p>In Rosie’s house it was her husband, Johnny, who went down after a good tide.</p>
        <blockquote className="voice"><Glossed text="“He took a can of limpets, and maybe you got a can of willicks.”" /><cite>Rosie, 00:21</cite></blockquote>
        <div className="side-by-side">
          <ArchiveImage id="littleShells" small tilt={2} tape />
          <blockquote className="archive-quote small">“Winkles have spiral shells whirled or twisted to a point at the top… They look like the land snail.”<cite>NFSC 131C: 05_043, Co. Mayo</cite></blockquote>
        </div>
      </div>
    </>
  );
}

// ── IV. Techniques ──
function TechniquesSpread() {
  return (
    <>
      <div className="L">
        <Opener n="IV" title="Techniques & Skills" />
        <p className="lede">Limpets, periwinkles and dulse share the same rocky outcrops, so Rosie’s three foods could all be gathered in one trip.</p>
        <p className="small">Cockles, razor fish and the other bivalves keep to the sand and need different methods. Lower the tide to see what each part of the shore offers.</p>
        <TideControl />
      </div>
      <div className="R"><CreatureCard /></div>
      <div className="X"><ShoreFigure /></div>
    </>
  );
}

// ── V. Seasons ──
function SeasonsSpread() {
  const [lang, setLang] = useShared('lang', 'ga');
  return (
    <>
      <div className="L">
        <Opener n="V" title="Seasonal Considerations" />
        <p className="lede">The season began on Ash Wednesday, with the spring low tides, when the shellfish were in good condition after the winter.</p>
        <div className="rhyme">
          <div className="lang-toggle" role="group" aria-label="Language">
            <button className={lang === 'ga' ? 'on' : ''} onClick={() => setLang('ga')}>Gaeilge</button>
            <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>English</button>
          </div>
          <p className="verse">{rhyme[lang].map((l, i) => <span key={lang + i}>{l}</span>)}</p>
          <cite>{rhyme.source}</cite>
        </div>
      </div>
      <div className="R">
        <SeasonWheel />
        <SeasonCard />
      </div>
    </>
  );
}

// ── VI. Lent ──
function LentSpread() {
  return (
    <>
      <div className="L">
        <Opener n="VI" title="Shellfish & Religious Observance" />
        <p className="lede">The shellfish season fell during Lent, when Catholics fasted and gave up meat, and sometimes milk, butter and eggs. Limpets and periwinkles were a food for fast days.</p>
        <div className="side-by-side">
          <ArchiveImage id="corkMs" small tilt={-1.5} tape />
          <blockquote className="archive-quote small">“The parents kept the children at home to go to the strand to pick bairneachs and perry winkles… the people that had not any messenger the neighbours shared with them.”<cite>NFSC 288: 74, Co. Cork</cite></blockquote>
        </div>
      </div>
      <div className="R">
        <LentCalendar />
        <p className="fine">Schematic Lent, Shrove Tuesday to Easter Sunday. The rules varied over time and place; Black Fast days were kept until the church reforms of the 1960s.</p>
      </div>
    </>
  );
}

// ── VII. Recipes ──
function RecipesOpener() {
  return (
    <div className="L">
      <Opener n="VII" title="The Recipes" />
      <p className="lede">The cooking was simple: boiled and eaten from the shell, roasted in the embers, made into soup, or fried in oatmeal. The cooking water was kept as a dip for potatoes.</p>
      <div className="side-by-side">
        <ArchiveImage id="lammas" small tilt={-2} tape />
        <ArchiveImage id="janet" small tilt={1.5} tape />
      </div>
      <p className="small">Roasted dulse was a speciality of the Old Lammas Fair in Ballycastle, sold from the stalls with yellowman, the local honeycomb toffee.</p>
    </div>
  );
}

function RecipePage({ r }) {
  const n = useNarrator();
  const { toggle } = n;
  return (
    <article className="recipe">
      <div className="kicker">{r.voice === 'Rosie' ? 'As Rosie tells it' : r.voice}</div>
      <h3>{r.title}</h3>
      <div className="recipe-body">
        <div>
          <h5>You will need</h5>
          <ul className="ingredients">{r.ingredients.map((x) => <li key={x}><Glossed text={x} /></li>)}</ul>
        </div>
        <ArchiveImage id={r.images[0]} small tilt={1.5} tape />
      </div>
      <h5>Method</h5>
      <ol className="method">{r.method.map((x) => <li key={x}><Glossed text={x} /></li>)}</ol>
      {r.archival && (
        <details className="archival">
          <summary>Compare: {r.archival.source}</summary>
          <p>{r.archival.text}</p>
        </details>
      )}
      {r.clip && (
        <button className="listen" onClick={() => toggle(r.clip)}>
          {playLabel(n, r.clip, '▶ Hear Rosie')}{clips[r.clip].approx && <span className="approx"> · timing approx.</span>}
        </button>
      )}
    </article>
  );
}

function Colophon() {
  return (
    <div className="colophon">
      <p className="fleuron">❦</p>
      <p className="next">Next in Rosie’s book:<br /><em>Recipe story no. 2</em></p>
      <p className="small">Recording: {recording.ref}, {recording.archive}. Treatment and transcription by Regina. All images are archival, with their credits beside them.</p>
      <p className="small">A prototype for <em>Rosie’s Food World</em>.</p>
    </div>
  );
}

// ── Narration bar: what Rosie is saying now ──
function Dock() {
  const { t, clip, paused, stop, pause, resume } = useNarrator();
  const i = cueAt(t);
  const c = clip ? clips[clip] || { range: [6, recording.duration] } : null;
  const pct = c ? ((t - c.range[0]) / (c.range[1] - c.range[0])) * 100 : 0;
  return (
    <div className={`dock ${clip ? 'on' : ''}`} aria-live="polite">
      {clip && i >= 0 && (
        <>
          <div className="dock-bar"><span style={{ width: `${pct}%` }} /></div>
          <div className="dock-body">
            <span className="dock-who">{cues[i].sp === 'RE' ? 'Rosie' : 'Leo Corduff'}</span>
            <span className="dock-text">{cues[i].text}</span>
            <span className="dock-meta">{fmt(t)}{paused ? ' · paused' : ''} · audio pending</span>
            <button onClick={paused ? resume : pause} aria-label={paused ? 'Resume' : 'Pause'}>{paused ? '▶' : '❚❚'}</button>
            <button onClick={stop} aria-label="Stop">■</button>
          </div>
        </>
      )}
    </div>
  );
}
