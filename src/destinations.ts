// Vorschläge für das Feld "Ziel Ort". Freitext bleibt weiterhin erlaubt.
const ITALIEN = [
  "Südtirol", "Bozen", "Meran", "Brixen", "Bruneck", "Pustertal", "Dolomiten",
  "Lago Maggiore", "Cannobio", "Luino", "Intra", "Isola Bella",
  "Gardasee", "Malcesine", "Ledrosee", "Iseosee",
  "Venedig", "Jesolo", "Verona", "Mantua", "Piemont",
  "Toskana", "Lucca", "Pisa", "San Gimignano",
  "Blumenriviera", "Sanremo", "Imperia", "Ligurien",
  "Rom", "Florenz", "Mailand", "Rimini", "Sizilien", "Sardinien", "Amalfiküste",
];

const DEUTSCHLAND = [
  "Schwarzwald", "Kaiserstuhl", "Freiburg", "Heidelberg", "Speyer",
  "Stuttgart", "Ulm", "Konstanz", "Ravensburg", "Tettnang", "Biberach",
  "Kempten", "Augsburg", "Füssen", "Neuschwanstein", "Nürnberg", "Dinkelsbühl",
  "Regensburg", "Rothenburg ob der Tauber", "Bamberg", "Dresden",
  "Mainz", "Rüdesheim", "Wiesbaden", "Bingen", "Rust", "Europa-Park",
  "Sinsheim", "Hockenheim", "Bayerischer Wald", "Passau", "Pullman City",
  "Allgäu", "Bodensee", "Esslingen", "Neustadt an der Weinstraße",
  "München", "Berlin", "Hamburg", "Köln", "Rügen", "Sylt",
];

const FRANKREICH = [
  "Elsass", "Straßburg", "Colmar", "Loire-Tal", "Korsika", "Paris", "Côte d'Azur",
];

const SCHWEIZ = [
  "Einsiedeln", "Rheinschlucht", "Caumasee", "Zürich", "Luzern", "Interlaken",
];

const OESTERREICH = [
  "Wachau", "Krems", "Steiermark", "Graz", "Vilsalpsee", "Tirol", "Achensee",
  "Wien", "Salzburg", "Innsbruck", "Kärnten", "Vorarlberg", "Bregenz",
];

const WEITERE_EUROPA = [
  "Prag", "Pilsen", "Böhmerwald", "Dänemark", "Kopenhagen",
  "Budapest", "Krakau", "Amsterdam", "London", "Barcelona", "Madrid",
  "Mallorca", "Spanien", "Portugal", "Lissabon", "Kroatien", "Dubrovnik",
  "Griechenland", "Santorin", "Kreta", "Malta", "Norwegen", "Island",
];

const FERNZIELE = [
  "Türkei", "Istanbul", "Antalya", "Izmir", "Bodrum", "Kappadokien", "Kayseri",
  "Ägypten", "Dubai", "Marokko", "Tunesien", "Thailand", "Malediven",
  "USA", "New York", "Kanada", "Mexiko", "Japan",
];

export const DESTINATIONS: string[] = Array.from(
  new Set([
    ...ITALIEN,
    ...DEUTSCHLAND,
    ...FRANKREICH,
    ...SCHWEIZ,
    ...OESTERREICH,
    ...WEITERE_EUROPA,
    ...FERNZIELE,
  ]),
).sort((a, b) => a.localeCompare(b, "de"));