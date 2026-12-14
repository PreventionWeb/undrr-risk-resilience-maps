import { describe, expect, it } from "vitest";
import { dataRequestUrl, explainerUrl, layerLinksHtml } from "./layer-links.js";

describe("map metadata links", () => {
  it("preserves the exact methodology fragment and rejects non-web or missing targets", () => {
    expect(explainerUrl({ explainerUrl: "https://www.undrr.org/methodology#crop-losses" })).toBe(
      "https://www.undrr.org/methodology#crop-losses",
    );
    for (const value of ["", undefined, "javascript:alert(1)", "metric name to resolve"]) {
      expect(explainerUrl({ explainerUrl: value })).toBeNull();
    }
  });

  it("encodes a selected map and requester fields without breaking query parameters", () => {
    const href = dataRequestUrl(
      { label: "Rice +2°C & drought", id: "MX-RICE" },
      {
        recipient: "team@example.org",
        subject: "Data & access",
      },
    );
    const url = new URL(href);
    expect(decodeURIComponent(url.pathname)).toBe("team@example.org");
    expect(url.searchParams.get("subject")).toBe("Data & access");
    expect(url.searchParams.get("body")).toContain("Map title: Rice +2°C & drought");
    expect(url.searchParams.get("body")).toContain("Intended use:");
    expect(url.searchParams.get("body")).toContain("Country or region: [insert location]");
    expect(url.searchParams.get("cc")).toBeNull();
    expect(dataRequestUrl({}, { recipient: "" })).toBeNull();
  });

  it("uses the supplied recipients and wording with a public link to the exact selected scenario", () => {
    const url = new URL(
      dataRequestUrl({
        id: "MX-KU5ID-GHTH8-C2WG3",
        label: "Rice AAL (%) – Warming level +2°C",
      }),
    );
    expect(url.pathname).toBe("katsanakis@un.org");
    expect(url.searchParams.get("cc")).toBe("kenneth.hawkins@un.org,jenty.kirsch-wood@un.org");
    expect(url.searchParams.get("subject")).toBe("Request for underlying map data");
    const body = url.searchParams.get("body");
    expect(body).toContain(
      "Dear UNDRR team,\r\n\r\nI would like to request the underlying data needed to reproduce the following map from the Map Viewer:",
    );
    expect(body).toContain("Map title: Rice AAL (%) – Warming level +2°C");
    expect(body).toContain(
      "Map link: https://www.undrr.org/m/risk-and-resilience-maps/#risk-resilience?layers=gar26-aal-crops:7",
    );
    expect(body).toContain("Intended use: [briefly describe how you plan to use the data]");
    expect(body).toMatch(/Intended use: \[briefly describe how you plan to use the data\]\r\n$/);
    expect(body.replaceAll("\r\n", "")).not.toContain("\n");
    expect(body).not.toContain("PREVIEW");
    expect(url.href).not.toContain(";");
  });

  it("offers requests without placeholder labels or invented methodology URLs", () => {
    const html = layerLinksHtml({ r2rCategory: "GAR2026", label: "Rice", id: "MX-RICE" });
    expect(html).toContain(">Request data</a>");
    expect(html).not.toContain("placeholder");
    expect(html).not.toContain("Learn more");
  });

  it("keeps Request data with downloads off, and replaces it only for views that offer a download", () => {
    // A view the inventory marks "CSV download: yes".
    const vector = {
      r2rCategory: "GAR2026",
      key: "crop",
      label: "Rice",
      id: "MX-KU5ID-GHTH8-C2WG3",
      type: "vt",
      csvDownload: "yes",
    };
    const custom = { ...vector, id: "MX-LIVE", type: "cc" };
    const unlisted = { ...vector, id: "MX-NOT-REVIEWED", csvDownload: "" };
    const refused = { ...vector, id: "MX-REFUSED", csvDownload: "no: Not region-level." };
    expect(layerLinksHtml(vector)).toContain(">Request data</a>");
    expect(layerLinksHtml(vector, { downloadsEnabled: false })).toContain(">Request data</a>");
    // A CSV is offered for a published vector view: the download replaces the request.
    expect(layerLinksHtml(vector, { downloadsEnabled: true })).not.toContain("Request data");
    // Nothing to download: the request link stays as the fallback.
    expect(layerLinksHtml(custom, { downloadsEnabled: true })).toContain(">Request data</a>");
    // A vector view not reviewed, or refused, has no download either: the fallback applies.
    expect(layerLinksHtml(unlisted, { downloadsEnabled: true })).toContain(">Request data</a>");
    expect(layerLinksHtml(refused, { downloadsEnabled: true })).toContain(">Request data</a>");
  });
});
