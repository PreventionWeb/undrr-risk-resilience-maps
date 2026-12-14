// UNGIS map wording is distinct from the dataset notice in region-csv.js.
const MAP_DISCLAIMER = [
  "The boundaries and names shown and the designations used on this map do not imply official endorsement or acceptance by the United Nations.",
  "Dotted line represents approximately the Line of Control in Jammu and Kashmir agreed upon by India and Pakistan.",
  "The final status of Jammu and Kashmir has not yet been agreed upon by the parties.",
  "Final boundary between the Republic of Sudan and the Republic of South Sudan has not yet been determined.",
  "A dispute exists between the Governments of Argentina and the United Kingdom of Great Britain and Northern Ireland concerning sovereignty over the Falkland Islands (Malvinas)",
].join(" ");

export function createMapDisclaimer(doc) {
  const box = doc.createElement("details");
  box.className = "map-disclaimer";
  box.open = true;
  const heading = doc.createElement("summary");
  heading.textContent = "Disclaimer";
  const text = doc.createElement("p");
  text.textContent = MAP_DISCLAIMER;
  box.append(heading, text);
  return box;
}
