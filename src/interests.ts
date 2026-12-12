// Die IDs müssen exakt zu validInterests() in firestore.rules passen.
export const TRAVEL_INTERESTS = [
  { id: "mehrtagesreisen", label: "Mehrtagesreisen" },
  { id: "radreisen", label: "Radreisen" },
  { id: "erlebnisreisen", label: "Erlebnisreisen" },
  { id: "shopping-maerkte", label: "Shopping und Märkte" },
  {
    id: "weihnachten",
    label: "Weihnachtsfahrten und Christkindlmärkte",
  },
  { id: "toerggelen", label: "Törggelen und Genuss" },
  {
    id: "kurzfristig",
    label: "Kurzfristig freie Plätze",
    hint: "Wir informieren Sie, wenn wir kurzfristig noch Plätze bei einer Reise frei haben.",
  },
] as const;

export type InterestId = (typeof TRAVEL_INTERESTS)[number]["id"];

export const interestLabel = (id: string): string =>
  TRAVEL_INTERESTS.find((i) => i.id === id)?.label ?? id;
