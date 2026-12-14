import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it, expect, beforeAll } from "vitest";
import { buildLayerInventoryFilename, generateLayerInventoryCSV } from "./export-layers.js";

describe("generateLayerInventoryCSV", () => {
  let csv;
  let lines; // all non-empty data lines (excluding header)
  let header;

  beforeAll(() => {
    csv = generateLayerInventoryCSV();
    const allLines = csv.split("\r\n");
    header = allLines[0];
    lines = allLines.slice(1).filter((l) => l.trim() !== "");
  });

  // --- structure ---

  it("starts with a UTF-8 BOM", () => {
    expect(csv.charCodeAt(0)).toBe(0xfeff);
  });

  it("uses CRLF line endings", () => {
    expect(csv).toContain("\r\n");
  });

  it("has the expected header columns matching the inventory spreadsheet", () => {
    const expectedColumns = [
      "Variable R-R Initiative",
      "Category",
      "R2R category",
      "R&R Step",
      "Layer key",
      "Layer name",
      "Sub-source",
      "Type",
      "Description",
      "MapX view ID",
      "Source",
      "Citation",
      "License",
      "Inventory status",
    ];
    for (const col of expectedColumns) {
      expect(header).toContain(col);
    }
  });

  it("puts Variable R-R Initiative first and Category second in the header", () => {
    const columns = header.split(",");
    expect(columns[0].replace(/^\uFEFF/, "")).toBe("Variable R-R Initiative");
    expect(columns[1]).toBe("Category");
  });

  function byView(text, fields, category) {
    const parseLine = (line) => {
      const cells = [];
      let cur = "";
      let quoted = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
          if (quoted && line[i + 1] === '"') {
            cur += '"';
            i++;
          } else quoted = !quoted;
        } else if (ch === "," && !quoted) {
          cells.push(cur);
          cur = "";
        } else cur += ch;
      }
      cells.push(cur);
      return cells;
    };
    const [head, ...rows] = text
      .replace(/^\uFEFF/, "")
      .split(/\r?\n/)
      .filter(Boolean)
      .map(parseLine);
    const col = (name) => head.indexOf(name);
    const out = new Map();
    for (const row of rows) {
      if (category && row[col("Category")] !== category) continue;
      // For rows without a MapX ID, use the sub-source to distinguish crops sharing a key.
      const id = row[col("MapX view ID")] || JSON.stringify([row[col("Layer key")], row[col("Sub-source")]]);
      expect(out.has(id), id).toBe(false);
      out.set(
        id,
        fields.map((name) => row[col(name)]),
      );
    }
    return out;
  }

  it("ends with the hosted download and CSV download columns, matching data/inventory.csv per view", () => {
    expect(header.endsWith(",Download URL,Download size (bytes),CSV download")).toBe(true);
    const fields = ["Download URL", "Download size (bytes)", "CSV download"];
    const inventory = byView(
      readFileSync(join(import.meta.dirname, "../../data/inventory.csv"), "utf8"),
      fields,
    );
    const exported = byView(csv, fields);
    expect(inventory.size).toBeGreaterThan(0);
    for (const [id, cells] of inventory) expect(exported.get(id), id).toEqual(cells);
  });

  it("matches attribution, publication status and R&R step for every inventory row", () => {
    const fields = ["Layer key", "Source", "Citation", "License", "R&R Step", "Inventory status"];
    const inventory = readFileSync(join(import.meta.dirname, "../../data/inventory.csv"), "utf8");
    expect(byView(csv, fields)).toEqual(byView(inventory, fields));
  });

  // --- content ---

  it("includes known layer keys", () => {
    expect(csv).toContain("river-flooding");
    expect(csv).toContain("population");
    expect(csv).toContain("intact-forests");
  });

  it("expands compound layers into one row per sub-source", () => {
    // earthquake-pga has 5 sources (250yr, 475yr, 975yr, 1500yr, 2475yr)
    const eqLines = lines.filter((l) => l.includes("earthquake-pga"));
    expect(eqLines.length).toBe(5);
  });

  it("includes R2R category and R&R Step values", () => {
    expect(csv).toContain("Societies");
    expect(csv).toContain("UNDERSTAND YOUR HAZARD PROFILE");
  });

  it("marks awaiting layers without MapX IDs as In development", () => {
    const recoveryLines = lines.filter((l) => l.includes("recovery-consumption"));
    expect(recoveryLines.length).toBeGreaterThan(0);
    expect(recoveryLines[0]).toContain("In development");
  });

  it("preserves In development status for available layers with MapX IDs", () => {
    const ecosystemLines = lines.filter((l) => l.includes("ecosystem-loss"));
    expect(ecosystemLines.length).toBeGreaterThan(0);
    expect(ecosystemLines[0]).toContain("In development");
  });

  it("preserves In development status for cross-project MapX views", () => {
    const landCoverLines = lines.filter((l) => l.includes("land-cover"));
    expect(landCoverLines.length).toBeGreaterThan(0);
    expect(landCoverLines[0]).toContain("In development");
  });

  it("excludes layers removed from the inventory", () => {
    expect(csv).not.toContain("coral-reefs");
    expect(csv).not.toContain("wellbeing");
    expect(csv).not.toContain("aal-to-gdp-2050");
  });

  it("includes newly uploaded recovery-speed views", () => {
    const riskLines = lines.filter((l) => l.includes(",recovery-speed,"));
    expect(riskLines.length).toBeGreaterThan(0);
    expect(riskLines).toHaveLength(8);
    expect(riskLines[0]).toContain("Uploaded");
    expect(riskLines[0]).toContain("MX-VCP83-3E2TG-PJWFJ");
  });

  it("marks published layers as Uploaded", () => {
    const populationLines = lines.filter((l) => l.includes(",population,"));
    expect(populationLines.length).toBeGreaterThan(0);
    expect(populationLines[0]).toContain("Uploaded");
  });

  it("distinguishes external runtime layers from MapX uploads", () => {
    const edraLines = lines.filter((l) => l.includes("edra-crop-yield-reduction"));
    expect(edraLines).toHaveLength(1);
    expect(edraLines[0]).toContain(",Risk,Environment,");
    expect(edraLines[0]).toContain("Vector / external runtime");
    expect(edraLines[0]).toContain("External runtime");
    expect(edraLines[0]).not.toContain("Runtime external view");
  });

  it("exports GAR category layers with their inventory MapX IDs and publication statuses", () => {
    const crops = lines.filter((line) => /,gar26-(aal|pml)-crops,/.test(line));
    expect(crops).toHaveLength(24);
    for (const line of crops) expect(line).toContain(",Risk,Environment,");
    const garLines = lines.filter((l) => l.includes(",GAR,"));
    expect(garLines).toHaveLength(40);
    expect(garLines.filter((line) => line.includes("GAR2026"))).toHaveLength(35);
    expect(csv).toContain("water-scarcity-child-nutrition");
    expect(csv).toContain("fatalities-gem");
    expect(csv).toContain("ecolosses-gem");
    expect(csv).toContain("disasters-idp");
    expect(csv).toContain("sdg-drought");
    for (const line of garLines) expect(line).toMatch(/GAR202[56]/);
    const fields = ["Inventory status"];
    const inventory = readFileSync(join(import.meta.dirname, "../../data/inventory.csv"), "utf8");
    const exported = byView(csv, fields, "GAR");
    expect(exported.size).toBe(garLines.length);
    for (const id of exported.keys()) expect(id).toMatch(/^MX-/);
    expect(exported).toEqual(byView(inventory, fields, "GAR"));
  });

  // --- CSV correctness ---

  it("correctly quotes fields that contain commas", () => {
    // Each data row should parse to exactly 14 columns when walking quotes
    for (const line of lines) {
      let inQuote = false;
      let commas = 0;
      for (const ch of line) {
        if (ch === '"') inQuote = !inQuote;
        else if (ch === "," && !inQuote) commas++;
      }
      // 14 columns → 13 unquoted commas
      expect(commas).toBeGreaterThanOrEqual(13);
    }
  });

  it("does not contain unescaped double-quotes inside quoted fields", () => {
    for (const line of lines) {
      const cells = [];
      let cur = "";
      let inQ = false;
      for (const ch of line) {
        if (ch === '"') {
          inQ = !inQ;
          cur += ch;
        } else if (ch === "," && !inQ) {
          cells.push(cur);
          cur = "";
        } else cur += ch;
      }
      cells.push(cur);
      for (const c of cells) {
        if (c.startsWith('"')) {
          expect(c.endsWith('"')).toBe(true);
        }
      }
    }
  });
});

describe("buildLayerInventoryFilename", () => {
  it("adds a YYYY-MM-DD-HH-MM-SS timestamp suffix", () => {
    const date = new Date(2026, 3, 13, 14, 46, 5);
    expect(buildLayerInventoryFilename(date)).toBe("undrr-layer-inventory-2026-04-13-14-46-05.csv");
  });
});
