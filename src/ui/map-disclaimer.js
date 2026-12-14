// UNGIS map wording is distinct from the dataset notice in region-csv.js.
const MAP_DISCLAIMER = [
  "The boundaries and names shown and the designations used on this map do not imply official endorsement or acceptance by the United Nations.",
  "Dotted line represents approximately the Line of Control in Jammu and Kashmir agreed upon by India and Pakistan.",
  "The final status of Jammu and Kashmir has not yet been agreed upon by the parties.",
  "Final boundary between the Republic of Sudan and the Republic of South Sudan has not yet been determined.",
  "A dispute exists between the Governments of Argentina and the United Kingdom of Great Britain and Northern Ireland concerning sovereignty over the Falkland Islands (Malvinas)",
];

export function createMapDisclaimer(doc) {
  const notice = doc.createElement("aside");
  notice.className = "map-disclaimer";
  notice.setAttribute("aria-label", "Map disclaimer");
  for (const sentence of MAP_DISCLAIMER) {
    const line = doc.createElement("p");
    line.textContent = sentence;
    notice.append(line);
  }
  return notice;
}
