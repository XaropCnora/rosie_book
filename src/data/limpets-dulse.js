// ─────────────────────────────────────────────────────────────
// Recipe story no. 1 — Limpets, Periwinkles and Dulse
// All content comes from Regina's treatment and transcript.
// Recipes 2–6 should follow this same shape, so the components
// can be reused unchanged.
// ─────────────────────────────────────────────────────────────

export const recording = {
  title: 'Dulse and Shellfish – Recipes',
  ref: 'NFC Audio Collection, T0264.2',
  archive: 'National Folklore Collection, University College Dublin',
  // When the audio arrives, put the file here and the narrator will use it.
  src: null, // e.g. 'audio/T0264_2.mp3'
  duration: 252, // seconds covered by this transcript (to ~00:04:12)
};

// ── Images (archival; low-res copies from the treatment) ──
export const images = {
  johnny: { src: 'assets/johnny-emerson.jpg', caption: 'Johnny Emerson, Cushendall, County Antrim', credit: 'NFC Photographic Collection, M004.24.00020' },
  littleShells: { src: 'assets/little-shells.jpg', caption: 'Sliogáin bheaga (little shells), c. 1939. Location unknown.', credit: 'NFC F012.33.00001' },
  mayoList: { src: 'assets/mayo-shells-list.jpg', caption: 'Sligeáin na mara (shells of the sea), Bangor, Co. Mayo, 1930s', credit: 'National Folklore Schools’ Collection, NFSC 133: 263' },
  remover: { src: 'assets/limpet-remover.jpg', caption: 'Limpet remover (sligheán) of horn, textile and metal, Inis Oírr, Co. Galway', credit: 'National Museum of Ireland, F:1958.2' },
  limpetShells: { src: 'assets/limpet-shells.jpg', caption: 'Limpet shells', credit: 'National Museum of Ireland, Irish Folklife collection' },
  corkMs: { src: 'assets/cork-good-friday.jpg', caption: 'Bairneachs for Good Friday, Co. Cork', credit: 'NFSC 288: 74' },
  independent: { src: 'assets/irish-independent-1951.jpg', caption: '“A Speciality of Kerry” — limpet soup', credit: 'Irish Independent, Thursday 15 March 1951, p. 5' },
  tongs: { src: 'assets/dulse-tongs.jpg', caption: 'Tongs, used to heat dulse over the hearth embers', credit: 'National Museum of Ireland, NL OMAFP.TMP4176' },
  lammas: { src: 'assets/lammas-fair.jpg', caption: 'A dulse stall at the Old Lammas Fair, Ballycastle', credit: 'HOYFM.NITB.3332' },
  janet: { src: 'assets/janet-dulse-seller.jpg', caption: 'Janet, a dulse seller, and her seaweed-thatched cabin, Antrim Coast Road', credit: 'National Museums NI, BELUM.Y.W.01.28.14' },
  roast: { src: 'assets/roast-of-limpets.jpg', caption: '“A Roast of Limpets”, Co. Galway, 1932', credit: 'NFC Main Manuscript Collection, NFC 303: 426' },
};

// ── Glossary: dialect words that become tappable in the captions ──
// `confirm: true` = meaning still to be checked with Regina.
export const glossary = {
  willicks: { term: 'willicks', meaning: 'Periwinkles. “We say willicks as opposed to the educated person would say winkles.”' },
  grabble: { term: 'grabble / graval', meaning: 'As much as you could grab and hold: “a couple of fistfuls”. Rosie’s own definition.' },
  dulse: { term: 'dulse', meaning: 'An edible red seaweed (Palmaria palmata) gathered from the rocks with the shellfish.' },
  brander: { term: 'brander', meaning: 'A gridiron for cooking over the fire. Rosie uses the tongs across the coals in the same way.' },
  horns: { term: 'horns', meaning: 'The two small tentacles at the front of the limpet’s foot, under the shell, nipped off “the same as your top and tail gooseberries”.' },
  laden: { term: 'laden', meaning: 'A small amount (“a wee laden of oatmeal”), queried in the transcript.', confirm: true },
  'meal-a-crushie': { term: 'meal-a-crushie', meaning: 'Oatmeal fried in dripping, an Ulster dish. Rosie fries limpets “just the same”.', confirm: true },
  dripping: { term: 'dripping', meaning: 'Fat saved from roasting meat, used for frying.' },
  Shraf: { term: 'Shraf Tuesday', meaning: 'Shrove Tuesday, the day before Ash Wednesday and the start of Lent.' },
};

// ── Transcript cues (seconds). `approx` = timing estimated by me
// inside one of Regina's long blocks; replace with her time marks. ──
export const cues = [
  { t: 6, sp: 'LC', text: 'We’re in Gortaclea. We were talking about limpets there. They made limpet soup here one time.' },
  { t: 11, sp: 'RE', text: 'Well, they did. They got a can of limpets and then they got a can of willicks. Well, indeed that man. After a good tide, he’d go to the shore.' },
  { t: 17, sp: 'LC', text: 'That’s Johnny. Yeah. The good man, the man of the house. Yes.' },
  { t: 21, sp: 'RE', text: 'He took a can of limpets, and maybe you got a can of willicks.' },
  { t: 24, sp: 'LC', text: 'And what’s the difference now between limpets and willicks?' },
  { t: 27, sp: 'RE', text: 'We say willicks as opposed to the educated person would say winkles. I don’t know. We call them willicks and you’d have home a grabble of dulse with you.' },
  { t: 36, sp: 'LC', text: 'A grabble now, what does that mean?' },
  { t: 42, sp: 'RE', text: 'Well, it would mean a couple of fistfuls, what you could grab just. You’d have your limpets with you and you’d have your willicks and your lovely fresh dulse and you’d take what you could grab and hold.' },
  { t: 55, sp: 'RE', approx: true, text: 'And of course the children… it’s no wonder they are beginning to go back a bit, and to see why some of the diseases are so prevalent now…' },
  { t: 64, sp: 'RE', approx: true, id: 'dulse', text: 'But if you have a brander, you’d put the tongs across the coals and you’d roast that dulse and put it between your bread and butter, if you had butter, and you could eat a good hearty tea to it.' },
  { t: 78, sp: 'RE', approx: true, id: 'willicks', text: 'You could take and boil your willicks and pin them out of the shell, and every one had their own way nearly of cooking them. Some people would put them in the tin with a wee taste of butter; some would just take them out warm, with the salt and pepper, and put the butter on.' },
  { t: 98, sp: 'RE', approx: true, text: 'But the limpets, they were a dish for a king. You really get them for nothing, but they were bothersome in a way, because you parboil them and you took them out of the shell.' },
  { t: 110, sp: 'RE', approx: true, id: 'horns', text: 'Some people didn’t bother about the horns, but if you were particular, you’d have to nip these two horns that’s at the front of the foot, under the shell.' },
  { t: 126, sp: 'LC', text: 'What way would you nip them?' },
  { t: 128, sp: 'RE', id: 'soup', text: 'Just with your finger and thumb, the same as your top and tail gooseberries nearly. Well, the older people were very keen on the limpet soup, and in the springtime it was a must because it cleansed your whole body. It just gave you new life.' },
  { t: 145, sp: 'RE', approx: true, text: 'Then the soup would be put on. They would be well washed, and put on with pepper and salt and a wee laden of oatmeal. In the old days a wee laden of oatmeal was put on, and…' },
  { t: 160, sp: 'LC', text: 'A laden?' },
  { t: 169, sp: 'RE', text: 'And a bit of an onion, or a bit of whatever you had, and that soup went on, and I’m telling you anybody could take it, and it was lovely.' },
  { t: 182, sp: 'RE', approx: true, id: 'fried', text: 'And sometimes they would just parboil the limpets, shell them, wash them well and give them a wee run of boiling, and put on a pan with a wee bit of dripping, and fry your limpets with the pepper and salt and a handful of oaten meal through it, just the same as you would make meal-a-crushie. You could eat a good dinner to them.' },
  { t: 212, sp: 'LC', text: 'Do they still eat limpets?' },
  { t: 216, sp: 'RE', text: 'Oh, they still eat limpets.' },
  { t: 217, sp: 'LC', id: 'lent', text: 'Long ago now, during Lent, I think the people from way up Glenravel used to come to the shore. Was it done on Shraf Tuesday?' },
  { t: 228, sp: 'RE', text: 'Aye, for limpets. Of course now, them people would turn in their grave if they saw how Lent’s kept.' },
  { t: 236, sp: 'RE', text: 'Here, even in the days of the Famine, they didn’t ever know hunger, for they were along the shore…' },
];

// Clips: [startSeconds, endSeconds]. These become Howler sprites.
export const clips = {
  opening: { range: [6, 24], label: '“A can of limpets…”' },
  grabble: { range: [24, 55], label: 'Willicks and a grabble of dulse' },
  dulse: { range: [64, 78], label: 'Dulse roasted on the tongs', approx: true },
  willicks: { range: [78, 98], label: 'Boiled willicks, pinned from the shell', approx: true },
  horns: { range: [98, 145], label: 'Nipping the horns', approx: true },
  soup: { range: [128, 182], label: 'Limpet soup' },
  fried: { range: [182, 212], label: 'Fried limpets in oatmeal', approx: true },
  lent: { range: [212, 236], label: 'Lent and Shrove Tuesday' },
};

// ── Places: every source in the chapter, on the map ──
export const places = [
  { id: 'cushendall', name: 'Cushendall / Gortaclea', county: 'Co. Antrim', lon: -6.06, lat: 55.08, kind: 'rosie', note: 'Rosie’s home. The recording was made here, with Leo Corduff and Michael Murphy.', img: 'johnny' },
  { id: 'glenravel', name: 'Glenravel', county: 'Co. Antrim', lon: -6.21, lat: 54.99, kind: 'rosie', note: 'People came down “from way up Glenravel” to the shore during Lent.', clip: 'lent' },
  { id: 'ballycastle', name: 'Ballycastle', county: 'Co. Antrim', lon: -6.24, lat: 55.2, kind: 'source', note: 'Dulse and yellowman, sold at the stalls of the Old Lammas Fair.', img: 'lammas' },
  { id: 'coastroad', name: 'Antrim Coast Road', county: 'Larne–Glenarm', lon: -5.92, lat: 54.94, kind: 'source', note: 'Janet, a dulse seller, in her seaweed-thatched cabin.', img: 'janet' },
  { id: 'bangor', name: 'Bangor Erris', county: 'Co. Mayo', lon: -9.75, lat: 54.14, kind: 'source', note: 'Sligeáin na mara: a 1930s schools’ list of shellfish, with the seasons for picking them.', img: 'mayoList' },
  { id: 'inisoirr', name: 'Inis Oírr', county: 'Co. Galway', lon: -9.52, lat: 53.06, kind: 'source', note: 'A homemade limpet remover of horn, textile and metal.', img: 'remover' },
  { id: 'galway', name: 'Co. Galway', county: '1932', lon: -9.05, lat: 53.38, kind: 'source', note: '“A Roast of Limpets”: limpets roasted in the turf embers in their own juices.', img: 'roast' },
  { id: 'kerry', name: 'Co. Kerry', county: 'c. 1936–39', lon: -9.75, lat: 52.05, kind: 'source', note: 'Good Friday was a noted day for going to the strand. Limpets were fit to eat after “a drink of the March water”.' },
  { id: 'kerrysoup', name: 'Kerry speciality', county: 'Irish Independent, 1951', lon: -10.1, lat: 51.85, kind: 'source', note: 'Báirneach, or limpet soup: “a cheap and delicious Friday soup for those living near the sea”.', img: 'independent' },
  { id: 'cork', name: 'Co. Cork', county: 'NFSC 288: 74', lon: -8.75, lat: 51.68, kind: 'source', note: 'Children were kept home on Good Friday to pick bairneachs and periwinkles. Neighbours shared with houses that had no one to send.', img: 'corkMs' },
];

// ── Shoreline: where each food lives (treatment §4) ──
export const shore = [
  { id: 'limpet', name: 'Limpet', irish: 'bairneach', latin: 'Patella vulgata', zone: 'rock', level: 0.55, note: 'Clings tightly to the rock. Prised off with a sharp spike or knife, without breaking the shell.', img: 'limpetShells' },
  { id: 'periwinkle', name: 'Periwinkle (willick)', irish: 'faochóg', latin: 'Littorina littorea', zone: 'rock', level: 0.35, note: '“Winkles have spiral shells whirled or twisted to a point at the top… They look like the land snail.” Boiled, then pinned out of the shell.', img: 'littleShells' },
  { id: 'dulse', name: 'Dulse', irish: 'duileasc', latin: 'Palmaria palmata', zone: 'rock', level: 0.2, note: 'A red seaweed on the same rocks. Gathered by the grabble, a fistful at a time.' },
  { id: 'cockle', name: 'Cockle', irish: 'ruacan', latin: 'Cerastoderma edule', zone: 'sand', level: 0.3, note: 'A bivalve of the sandy shore, needing different techniques. In season after “three drinks of April saltwater”.' },
  { id: 'razor', name: 'Razor fish', irish: 'scian mhara', latin: 'Ensis spp.', zone: 'sand', level: 0.12, note: 'Buried deep in the low sand. Only reachable on the lowest spring tides.' },
  { id: 'mussel', name: 'Mussel', irish: 'diúilicín', latin: 'Mytilus edulis', zone: 'sand', level: 0.42, note: 'Listed by the treatment among the bivalves of the sandy shore.' },
];

// ── The year at the shore (treatment §5–6). Months 0–11, fractional. ──
export const seasons = [
  { id: 'limpets', label: 'Limpets & periwinkles', from: 1.6, to: 7.5, ring: 0, note: 'Gathering began on Ash Wednesday, with the spring low tides, when the shellfish were in good condition after the winter.', source: 'Treatment §5; NFSC 133: 263' },
  { id: 'march', label: '“A drink of the March water”', from: 2, to: 3, ring: 1, note: 'Limpets were considered fit to eat once they had had a drink of the March water.', source: 'NFSC 468: 206, Co. Kerry' },
  { id: 'cockles', label: 'Cockles', from: 4, to: 8, ring: 2, note: 'Picked in summer. Not in season until they get “three drinks of April saltwater”.', source: 'NFSC 133: 263, Co. Mayo' },
  { id: 'april', label: '“Three drinks of April saltwater”', from: 3, to: 4, ring: 1, note: 'April’s spring tides wash over the cockle beds.', source: 'NFSC 133: 263, Co. Mayo' },
  { id: 'lent', label: 'Lent', from: 1.5, to: 3.6, ring: 3, note: 'Forty days of fasting and abstinence, from Ash Wednesday to Easter. Its dates move each year.', source: 'Treatment §6' },
  { id: 'lammas', label: 'Lammas Fair · dulse', from: 7.8, to: 8.05, ring: 2, note: 'The Old Lammas Fair, Ballycastle, at the end of August: dulse and yellowman sold from the stalls.', source: 'Treatment §7; HOYFM.NITB.3332' },
];

// ── Lent, day by day (schematic: Shrove Tuesday → Easter Sunday) ──
export const lentMarkers = {
  0: { label: 'Shrove Tuesday', note: '“Was it done on Shraf Tuesday?” “Aye, for limpets.” People came down from the glens to the shore.', kind: 'shore', clip: 'lent' },
  1: { label: 'Ash Wednesday', note: 'A Black Fast day, with very little food or drink, and the first day of the limpet season.', kind: 'black' },
  45: { label: 'Good Friday', note: 'A Black Fast day. “They had bairneachs for Good Friday”: children stayed home to pick them on the strand, and neighbours shared with houses that had no one to send.', kind: 'black' },
  47: { label: 'Easter Sunday', note: '“It was a great treat for the children to get an egg on Easter Sunday.” Eggs were forbidden during Lent.', kind: 'feast' },
};

// ── Shell middens (treatment §2). Qualitative, not measured data. ──
export const periods = [
  { label: 'Mesolithic', from: -8000, to: -4000 },
  { label: 'Neolithic', from: -4000, to: -2500 },
  { label: 'Bronze Age', from: -2500, to: -500 },
  { label: 'Iron Age', from: -500, to: 400 },
  { label: 'Early Medieval', from: 400, to: 1100 },
  { label: 'Medieval', from: 1100, to: 1550 },
  { label: 'Early Modern', from: 1550, to: 1850 },
];
export const middenShells = [
  { name: 'Limpets', weight: (y) => (y < 1550 ? 1 : 0.7) },
  { name: 'Periwinkles', weight: (y) => (y < 1550 ? 0.9 : 0.65) },
  { name: 'Whelks', weight: (y) => (y < 1550 ? 0.75 : 0.45) },
  { name: 'Oysters', weight: (y) => (y < 1550 ? 0.2 : 1) },
];

// ── Recipes (treatment §7 + Rosie) ──
export const recipes = [
  {
    id: 'dulse', title: 'Dulse on the tongs', voice: 'Rosie', clip: 'dulse',
    ingredients: ['a grabble of fresh dulse', 'bread', 'butter, “if you had butter”'],
    method: ['Lay the tongs across the coals, like a brander.', 'Roast the dulse on them.', 'Put it between bread and butter and eat a good hearty tea to it.'],
    images: ['tongs', 'lammas'],
  },
  {
    id: 'willicks', title: 'Boiled willicks', voice: 'Rosie', clip: 'willicks',
    ingredients: ['a can of willicks', 'salt and pepper', 'a wee taste of butter'],
    method: ['Boil the willicks.', 'Pin them out of the shell.', 'Eat them warm with salt, pepper and butter. “Every one had their own way nearly of cooking them.”'],
    images: ['littleShells'],
  },
  {
    id: 'soup', title: 'Limpet soup', voice: 'Rosie', clip: 'soup',
    ingredients: ['a can of limpets, well washed', 'pepper and salt', 'a wee laden of oatmeal', 'a bit of an onion, “or whatever you had”'],
    method: ['Wash the limpets well.', 'Put them on with pepper, salt and the oatmeal.', 'Add the onion and let the soup go on. “In the springtime it was a must… it just gave you new life.”'],
    images: ['independent'],
    archival: { source: 'Irish Independent, 15 March 1951', text: 'Wash shells and fish thoroughly. Boil until the shells fall off, let the sediment settle and pour off the water. Cut off the “whiskers” with scissors, return to the water and boil. Add milk, butter, pepper, some thickening, and a little cream if at hand.' },
  },
  {
    id: 'fried', title: 'Fried limpets in oatmeal', voice: 'Rosie', clip: 'fried',
    ingredients: ['parboiled limpets, shelled', 'a wee bit of dripping', 'pepper and salt', 'a handful of oaten meal'],
    method: ['Parboil, shell and wash the limpets, then give them a wee run of boiling.', 'Fry them in dripping in a pan.', 'Toss through pepper, salt and oatmeal, “just the same as you would make meal-a-crushie”.'],
    images: ['limpetShells'],
  },
  {
    id: 'roast', title: 'A roast of limpets', voice: 'Co. Galway, 1932',
    ingredients: ['limpets in their shells', 'turf embers'],
    method: ['Set the limpets in the turf embers.', 'Let them cook in their own juices.', 'When the fish separates from the shell, they are ready.'],
    images: ['roast'],
  },
  {
    id: 'maorach', title: 'Maorach', voice: 'Bangor, Co. Mayo, 1930s',
    ingredients: ['limpets, mussels, periwinkles', 'milk', 'pepper', 'potatoes'],
    method: ['Half-boil the fish and pick them out of the shells.', 'Boil them again in fresh water, then add milk and pepper.', 'Serve on a plate as an annlann (a relish) with potatoes.'],
    images: ['mayoList'],
  },
];

export const rhyme = {
  ga: ['Biadh righ ruacan,', 'Biadh bodaigh báirneach,', 'Biadh caillighe faochóg', 'Agus í gha piocadh le snáthaid.'],
  en: ['Cockles are the food of kings,', 'Limpets are the food of boys,', 'Whelks are the food of old', 'And picked out with a needle.'],
  source: 'NFSC 133: 263, Bangor, Co. Mayo',
};
