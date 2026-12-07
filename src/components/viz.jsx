// ─────────────────────────────────────────────────────────────
// PROTOTYPE VERSION: the D3 visuals are replaced by labelled
// placeholders. Each keeps the same name, position and rough size
// as the real component in rosie_book, so the book's structure is
// unchanged. Swap a placeholder back for the real component when
// it is designed.
// ─────────────────────────────────────────────────────────────

// Placeholders are switched off: every graph renders nothing.
// Set SHOW_PLACEHOLDERS to true to see the labelled boxes again.
const SHOW_PLACEHOLDERS = false;

function Placeholder({ label, note, shape = 'wide', small }) {
  if (!SHOW_PLACEHOLDERS) return null;
  return (
    <div className={`placeholder ${shape} ${small ? 'small' : ''}`}>
      <span className="ph-label">{label}</span>
      {note && <span className="ph-note">{note}</span>}
    </div>
  );
}

// II. Coastal & Island Food
export const IrelandMap = () => (
  <Placeholder shape="tall" label="Map of Ireland"
    note="The places of every source in the chapter: Rosie’s Glens of Antrim, Mayo, Galway, Kerry, Cork. Choosing a place shows its card." />
);
export const PlaceCard = () => (
  <Placeholder small label="Place card" note="Name, county, source note, archival image" />
);
export const MiddenTimeline = () => (
  <Placeholder shape="strip" label="Shell midden timeline, 8000 BC to the 1960s"
    note="Limpets, periwinkles and whelks across all periods; oysters rising in the Early Modern period" />
);

// IV. Techniques & Skills
export const ShoreFigure = () => (
  <Placeholder shape="strip" label="Shore cross-section"
    note="Rock and sand zones with limpets, periwinkles, dulse, mussels, cockles and razor fish; the water level follows the tide control" />
);
export const TideControl = () => (
  <Placeholder small label="Tide control" note="Slider: high water → spring low tide" />
);
export const CreatureCard = () => (
  <Placeholder small label="Shellfish card" note="Irish and Latin names, how it was gathered, image, Rosie clip" />
);

// V. Seasonal Considerations
export const SeasonWheel = () => (
  <Placeholder shape="square" label="Seasonal wheel"
    note="The year at the shore: limpet season, March water, April saltwater, cockles, Lent, Lammas Fair" />
);
export const SeasonCard = () => (
  <Placeholder small label="Season card" note="The selected season, with its source" />
);

// VI. Religious Observance
export const LentCalendar = () => (
  <Placeholder shape="cal" label="Lent calendar"
    note="Shrove Tuesday to Easter Sunday: Black Fast days, Fridays, the shore on Shrove Tuesday, eggs at Easter" />
);
