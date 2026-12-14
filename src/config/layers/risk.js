import { ECO_DRR, UNDRR } from "./projects.js";

const AWAITING = "disabled-awaiting-data";
const SOURCE_TBC = "Source to be confirmed.";
const CITATION_TBC = "Source to be confirmed.";
const LICENSE_TBC = "TBD";
const NOTE_PENDING = "Awaiting data — MapX view not yet available.";

const CDRI_SOURCE = "Coalition for Disaster Resilient Infrastructure (CDRI)";
const CDRI_CITATION =
  "Coalition for Disaster Resilient Infrastructure. (2026). Global Infrastructure Resilience: Capturing the resilience dividend. New Delhi: CDRI.";
const CDRI_LICENSE =
  "CC BY 3.0 IGO. Source data derived from the Global Infrastructure Risk Model and Resilience Index (GIRI), commissioned by CDRI. Processed by UNDRR for the Risk to Resilience Metrics initiative.";
const RECOVERY_SOURCE =
  "World Bank Unbreakable / Global Socio-Economic Resilience to Natural Disasters data. Indicator calculated and processed by UNDRR for the Risk to Resilience Metrics initiative.";
const RECOVERY_CITATION =
  "Middelanis, R.; Jafino, B. A.; Hill, R.; Nguyen, M. C.; Hallegatte, S. 2025. Reproducibility package for Global Socio-Economic Resilience To Natural Disasters. World Bank Reproducible Research Repository.";
const RECOVERY_LICENSE =
  "Modified BSD 3-Clause. Source data derived from the World Bank Reproducibility Package for Global Socio-Economic Resilience To Natural Disasters. Indicator calculated and processed by UNDRR.";

const STEP_LINK = "LINK TO YOUR ECONOMIC AND SOCIAL EXPOSURE";
const STEP_PRIORITIZE = "PRIORITIZE CURRENT AND FUTURE INVESTMENT";

export const RISK_LAYERS = [
  {
    id: null,
    key: "multiple-hazards",
    label: "Multiple Hazards",
    explainerUrl:
      "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-impact-of-multiple-hazards",
    type: "vt",
    geometry: "point",
    desc: "Estimates how multiple hazards or shocks could jointly affect people, assets, services or welfare, highlighting risks that may be underestimated when shocks are assessed separately",
    source: SOURCE_TBC,
    citation: CITATION_TBC,
    license: LICENSE_TBC,
    project: ECO_DRR,
    initiative: "Impact of multiple hazards",
    r2rCategory: "Societies",
    rrStep: STEP_LINK,
    status: AWAITING,
    note: "Proposed assessment of the combined effects of multiple hazards on people, assets, services or household well-being.",
  },
  {
    id: null,
    key: "years-lost",
    label: "Life year lost",
    explainerUrl:
      "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-life-years-lost-due-to-disasters",
    type: "vt",
    geometry: "point",
    desc: "Estimates the potential loss of human life and remaining life expectancy associated with disaster impacts, helping show how risk affects people across generations",
    source: SOURCE_TBC,
    citation: CITATION_TBC,
    license: LICENSE_TBC,
    project: ECO_DRR,
    initiative: "Life years lost due to disasters",
    r2rCategory: "Societies",
    rrStep: STEP_LINK,
    status: AWAITING,
    note: "Proposed estimate of the remaining years of life lost to premature disaster-related deaths. UNDRR and WHO are developing the methodology.",
  },
  {
    id: null,
    key: "recovery-speed",
    label: "Recovery Speed after an extreme disaster event (household level)",
    type: "vt",
    geometry: "point",
    desc: "Recovery speed of consumption levels after a 1:100 event, by income group and hazard type.",
    source: RECOVERY_SOURCE,
    citation: RECOVERY_CITATION,
    license: RECOVERY_LICENSE,
    project: ECO_DRR,
    initiative: "Recovery speed of top/bottom income groups from a 1-in-100 year event",
    r2rCategory: "Societies",
    rrStep: STEP_LINK,
    sources: [
      {
        id: "MX-VCP83-3E2TG-PJWFJ",
        label: "Lowest income: Earthquake",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-recovery-speed-of-top-bottom-income-groups-from-a-1-in-100-year-event",
        note: "Shows modelled consumption recovery after a 1-in-100-year earthquake for households in the lowest income quintile within each country.",
        csvDownload: "yes",
        desc: "Poorest households - 1:100 earthquake event.",
      },
      {
        id: "MX-YBWIB-YLHIV-WKG2H",
        label: "Lowest income: Flood",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-recovery-speed-of-top-bottom-income-groups-from-a-1-in-100-year-event",
        note: "Shows modelled consumption recovery after a 1-in-100-year flood for households in the lowest income quintile within each country.",
        csvDownload: "yes",
        desc: "Poorest households - 1:100 flood event.",
      },
      {
        id: "MX-RTJQZ-WHX2B-SI4HB",
        label: "Lowest income: Storm",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-recovery-speed-of-top-bottom-income-groups-from-a-1-in-100-year-event",
        note: "Shows modelled consumption recovery after a 1-in-100-year storm for households in the lowest income quintile within each country.",
        csvDownload: "yes",
        desc: "Poorest households - 1:100 storm event.",
      },
      {
        id: "MX-DMKUU-PAPIT-W4EMP",
        label: "Lowest income: Tsunami",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-recovery-speed-of-top-bottom-income-groups-from-a-1-in-100-year-event",
        note: "Shows modelled consumption recovery after a 1-in-100-year tsunami for households in the lowest income quintile within each country.",
        csvDownload: "yes",
        desc: "Poorest households - 1:100 tsunami event.",
      },
      {
        id: "MX-HHA9G-4VUF9-CREXQ",
        label: "Highest income: Earthquake",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-recovery-speed-of-top-bottom-income-groups-from-a-1-in-100-year-event",
        note: "Shows modelled consumption recovery after a 1-in-100-year earthquake for households in the highest income quintile within each country.",
        csvDownload: "yes",
        desc: "Richest households - 1:100 earthquake event.",
      },
      {
        id: "MX-MDFMH-34XOD-EU9HN",
        label: "Highest income: Flood",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-recovery-speed-of-top-bottom-income-groups-from-a-1-in-100-year-event",
        note: "Shows modelled consumption recovery after a 1-in-100-year flood for households in the highest income quintile within each country.",
        csvDownload: "yes",
        desc: "Richest households -  1:100 flood event.",
      },
      {
        id: "MX-PZYN0-UQZTF-J6I8N",
        label: "Highest income: Storm",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-recovery-speed-of-top-bottom-income-groups-from-a-1-in-100-year-event",
        note: "Shows modelled consumption recovery after a 1-in-100-year storm for households in the highest income quintile within each country.",
        csvDownload: "yes",
        desc: "Richest households -  1:100 storm event.",
      },
      {
        id: "MX-O4I9O-FHOJD-EHNNA",
        label: "Highest income: Tsunami",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-recovery-speed-of-top-bottom-income-groups-from-a-1-in-100-year-event",
        note: "Shows modelled consumption recovery after a 1-in-100-year tsunami for households in the highest income quintile within each country.",
        csvDownload: "yes",
        desc: "Richest households -  1:100 tsunami event.",
      },
    ],
    widget: { type: "sub-tabs", label: "Hazard" },
  },
  {
    id: null,
    key: "aal-public",
    label: "Average Annual Damage to Public Assets",
    type: "vt",
    geometry: "point",
    desc: "Average annual loss for public assets under current and future climate scenarios.",
    source: CDRI_SOURCE,
    citation: CDRI_CITATION,
    license: CDRI_LICENSE,
    project: ECO_DRR,
    initiative: "AAL to public infrastructure",
    r2rCategory: "Societies",
    rrStep: STEP_LINK,
    sources: [
      {
        id: "MX-443WM-S89FY-2ANCD",
        label: "Current climate",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-losses-to-public-infrastructure",
        note: "Shows the expected annual direct disaster losses to public infrastructure covered by the model under current climate conditions, calculated as the sum of losses from five hazards: earthquakes, floods, landslides, tropical cyclones, and tsunamis.",
        csvDownload: "yes",
        desc: "AAL for public assets under current climate.",
      },
      {
        id: "MX-6HW4M-X4PAM-WH46T",
        label: "RCP 2.6",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-losses-to-public-infrastructure",
        note: "Shows the expected direct disaster loss per year to public infrastructure covered by the model under the RCP 2.6 climate scenario.",
        csvDownload: "yes",
        desc: "AAL for public assets under RCP 2.6.",
      },
      {
        id: "MX-QLZI0-AXK6X-8OAN7",
        label: "RCP 8.5",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-losses-to-public-infrastructure",
        note: "Shows the expected direct disaster loss per year to public infrastructure covered by the model under the RCP 8.5 climate scenario.",
        csvDownload: "yes",
        desc: "AAL for public assets under RCP 8.5.",
      },
    ],
    widget: { type: "stepped-slider", label: "Climate scenario" },
  },
  {
    id: null,
    key: "pml-public",
    label: "Probable Maximum Losses to Public Assets",
    type: "vt",
    geometry: "point",
    desc: "Direct probable maximum losses to public infrastructure, by hazard.",
    source: CDRI_SOURCE,
    citation: CDRI_CITATION,
    license: CDRI_LICENSE,
    project: ECO_DRR,
    initiative: "Direct Probable Maximum Losses to public infrastructure",
    r2rCategory: "Societies",
    rrStep: STEP_LINK,
    status: AWAITING,
    note: "In development — MapX views are present but not yet approved for publication.",
    sources: [
      {
        id: "MX-2V1JX-EV4WL-AQKZV",
        label: "Earthquake - 1 in 100 year event",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-losses-to-public-infrastructure",
        note: "Modelled direct earthquake losses to public infrastructure at a 1-in-100 year event.",
        csvDownload: "yes",
        desc: "PML to public infrastructure - Earthquake",
      },
      {
        id: "MX-241F9-QO6FA-T9BU6",
        label: "Flood - 1 in 100 year event",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-losses-to-public-infrastructure",
        note: "Modelled direct flood losses to public infrastructure at a 1-in-100 year event.",
        csvDownload: "yes",
        desc: "PML to public infrastructure - Flood",
      },
      {
        id: "MX-T29Z1-M34D1-JUOCG",
        label: "Storm - 1 in 100 year event",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-losses-to-public-infrastructure",
        note: "Modelled direct storm losses to public infrastructure at a 1-in-100 year event.",
        csvDownload: "yes",
        desc: "PML to public infrastructure - Storm",
      },
      {
        id: "MX-IW2XA-WEITA-ROOG4",
        label: "Tsunami - 1 in 100 year event",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-losses-to-public-infrastructure",
        note: "Modelled direct tsunami losses to public infrastructure at a 1-in-100 year event.",
        csvDownload: "yes",
        desc: "PML to public infrastructure - Tsunami",
      },
    ],
    widget: { type: "sub-tabs", label: "Hazard" },
  },
  {
    id: null,
    key: "edra-crop-yield-reduction",
    label: "Drought impact on crop yields (EDRA)",
    explainerUrl: "https://drought.emergency.copernicus.eu/tumbo/edra/explore",
    type: "vt",
    geometry: "polygon",
    desc: "Experimental external source. Average annual crop yield reduction due to drought at NUTS-2 (Nomenclature of Territorial Units for Statistics) level. Compare barley, maize, and wheat across historical, current, and global-warming scenarios.",
    source: "Copernicus Emergency Management Service — European Drought Risk Atlas",
    sourceUrl: "https://drought.emergency.copernicus.eu/tumbo/edra/explore",
    citation:
      "Rossi, L. et al. (2023), European Drought Risk Atlas, Publications Office of the European Union, EUR 31682 EN, doi:10.2760/608737. Contains modified Copernicus Emergency Management Service information 2026.",
    license: "Copernicus CEMS terms and conditions",
    licenseUrl: "https://drought.emergency.copernicus.eu/terms%26conditions/",
    initiative: "EDRA drought-related crop yield reduction",
    r2rCategory: "Environment",
    rrStep: STEP_LINK,
    external: {
      provider: "edra-agriculture",
      defaults: { crop: "WHEAT", scenario: "20" },
    },
    note: "Shows the European Drought Risk Atlas (EDRA) estimate of average annual yield reduction due to drought, expressed as a percentage of expected yield. Select barley, maize or wheat and a climate scenario for European NUTS 2 (Nomenclature of Territorial Units for Statistics) regions.",
  },
  {
    id: null,
    key: "gar26-aal-crops",
    label: "Average annual crop losses (%) from drought",
    type: "vt",
    geometry: "polygon",
    desc: "Average annual loss for crops.",
    source: "CIMA/JRC/UNDRR",
    citation: "Data: CIMA/JRC/UNDRR. Cartography: UNEP GRID.",
    license:
      "CC BY 3.0 IGO. Source data derived from the Global Infrastructure Risk Model and Resilience Index (GIRI), commissioned by CDRI. Processed by UNDRR for the Risk to Resilience Metrics initiative.",
    project: UNDRR,
    initiative: "GAR",
    r2rCategory: "Environment",
    rrStep: STEP_LINK,
    requestData: true,
    sources: [
      {
        id: "MX-UN9Z8-4M5QH-PMDNX",
        label: "Wheat AAL (%) - Current climate",
        csvDownload: "yes",
        desc: "Average annual loss for crops.",
        note: "Shows average annual drought-related wheat production losses under current climate, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-CIIIB-BJ7B4-G1YG6",
        label: "Wheat AAL (%) - Warming level +2°C",
        csvDownload: "yes",
        desc: "Average annual loss for crops.",
        note: "Shows average annual drought-related wheat production losses under +2°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-U104U-QMDX2-5UL94",
        label: "Wheat AAL (%) - Warming level +3°C",
        csvDownload: "yes",
        desc: "Average annual loss for crops.",
        note: "Shows average annual drought-related wheat production losses under +3°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-JOTIK-6CSTJ-OA8DB",
        label: "Maize AAL (%) - Current climate",
        csvDownload: "yes",
        desc: "Average annual loss for crops.",
        note: "Shows average annual drought-related maize production losses under current climate, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-4MLSN-D6Y13-FAOJR",
        label: "Maize AAL (%) - Warming level +2°C",
        csvDownload: "yes",
        desc: "Average annual loss for crops.",
        note: "Shows average annual drought-related maize production losses under +2°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-48ERS-5K1ZS-GMICQ",
        label: "Maize AAL (%) - Warming level +3°C",
        csvDownload: "yes",
        desc: "Average annual loss for crops.",
        note: "Shows average annual drought-related maize production losses under +3°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-WYZ5O-SZGIE-T597Q",
        label: "Rice AAL (%) - Current climate",
        csvDownload: "yes",
        desc: "Average annual loss for crops.",
        note: "Shows average annual drought-related rice production losses under current climate, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-KU5ID-GHTH8-C2WG3",
        label: "Rice AAL (%) - Warming level +2°C",
        csvDownload: "yes",
        desc: "Average annual loss for crops.",
        note: "Shows average annual drought-related rice production losses under +2°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-FKKGD-7CMDG-ZV1PP",
        label: "Rice AAL (%) - Warming level +3°C",
        csvDownload: "yes",
        desc: "Average annual loss for crops.",
        note: "Shows average annual drought-related rice production losses under +3°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-JPPQA-C71PA-J3C58",
        label: "Soybean AAL (%) - Current climate",
        csvDownload: "yes",
        desc: "Average annual loss for crops.",
        note: "Shows average annual drought-related soybean production losses under current climate, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-WR2BR-2GJ3U-3G8GZ",
        label: "Soybean AAL (%) - Warming level +2°C",
        csvDownload: "yes",
        desc: "Average annual loss for crops.",
        note: "Shows average annual drought-related soybean production losses under +2°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-6LQTF-XFQ99-B07H1",
        label: "Soybean AAL (%) - Warming level +3°C",
        csvDownload: "yes",
        desc: "Average annual loss for crops.",
        note: "Shows average annual drought-related soybean production losses under +3°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
      },
    ],
    widget: { type: "sub-tabs", label: "Crop and climate scenario" },
  },
  {
    id: null,
    key: "gar26-pml-crops",
    label: "Probable maximum crop losses (%) from drought",
    type: "vt",
    geometry: "polygon",
    desc: "Probable maximum loss for crops.",
    source: "CIMA/JRC/UNDRR",
    citation: "Data: CIMA/JRC/UNDRR. Cartography: UNEP GRID.",
    license:
      "CC BY 3.0 IGO. Source data derived from the Global Infrastructure Risk Model and Resilience Index (GIRI), commissioned by CDRI. Processed by UNDRR for the Risk to Resilience Metrics initiative.",
    project: UNDRR,
    initiative: "GAR",
    r2rCategory: "Environment",
    rrStep: STEP_LINK,
    requestData: true,
    sources: [
      {
        id: "MX-78U0U-BEVOJ-FLK1Z",
        label: "Wheat PML - 1 in 50 Years - Current climate",
        csvDownload: "yes",
        desc: "Probable maximum loss for crops.",
        note: "Shows drought-related wheat production losses from a 1-in-50-year event under current climate, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-JRK39-37KVL-IJJ94",
        label: "Wheat PML - 1 in 50 Years - Warming level +2°C",
        csvDownload: "yes",
        desc: "Probable maximum loss for crops.",
        note: "Shows drought-related wheat production losses from a 1-in-50-year event under +2°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-0IBHG-7TSG0-WZQDP",
        label: "Wheat PML - 1 in 50 Years - Warming level +3°C",
        csvDownload: "yes",
        desc: "Probable maximum loss for crops.",
        note: "Shows drought-related wheat production losses from a 1-in-50-year event under +3°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-FZYQQ-DENKB-BFA8X",
        label: "Maize PML - 1 in 50 Years - Current climate",
        csvDownload: "yes",
        desc: "Probable maximum loss for crops.",
        note: "Shows drought-related maize production losses from a 1-in-50-year event under current climate, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-114YI-7PVSK-QYDA4",
        label: "Maize PML - 1 in 50 Years - Warming level +2°C",
        csvDownload: "yes",
        desc: "Probable maximum loss for crops.",
        note: "Shows drought-related maize production losses from a 1-in-50-year event under +2°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-K3JC8-BS9WN-VF5QL",
        label: "Maize PML - 1 in 50 Years - Warming level +3°C",
        csvDownload: "yes",
        desc: "Probable maximum loss for crops.",
        note: "Shows drought-related maize production losses from a 1-in-50-year event under +3°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-1U3CC-72NY1-1H41D",
        label: "Rice PML - 1 in 50 Years - Current climate",
        csvDownload: "yes",
        desc: "Probable maximum loss for crops.",
        note: "Shows drought-related rice production losses from a 1-in-50-year event under current climate, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-58VRP-DC61S-U5NT7",
        label: "Rice PML - 1 in 50 Years - Warming level +2°C",
        csvDownload: "yes",
        desc: "Probable maximum loss for crops.",
        note: "Shows drought-related rice production losses from a 1-in-50-year event under +2°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-D1BQT-8E7R1-X6QXH",
        label: "Rice PML - 1 in 50 Years - Warming level +3°C",
        csvDownload: "yes",
        desc: "Probable maximum loss for crops.",
        note: "Shows drought-related rice production losses from a 1-in-50-year event under +3°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-Q0JWA-V69UI-YRDXZ",
        label: "Soybean PML - 1 in 50 Years - Current climate",
        csvDownload: "yes",
        desc: "Probable maximum loss for crops.",
        note: "Shows drought-related soybean production losses from a 1-in-50-year event under current climate, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-KV1RC-IJ1LI-5UDUZ",
        label: "Soybean PML - 1 in 50 Years - Warming level +2°C",
        csvDownload: "yes",
        desc: "Probable maximum loss for crops.",
        note: "Shows drought-related soybean production losses from a 1-in-50-year event under +2°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
      },
      {
        id: "MX-3SDJP-VGY08-QND0V",
        label: "Soybean PML - 1 in 50 Years - Warming level +3°C",
        csvDownload: "yes",
        desc: "Probable maximum loss for crops.",
        note: "Shows drought-related soybean production losses from a 1-in-50-year event under +3°C warming, as a percentage of current national average production.",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
      },
    ],
    widget: { type: "sub-tabs", label: "Crop and climate scenario" },
  },
  {
    id: null,
    key: "aal-crops",
    label: "Average Annual Crop Losses from Droughts",
    type: "vt",
    geometry: "point",
    desc: "Average annual loss for crops.",
    source: "CIMA/JRC/UNDRR",
    citation: "Data: CIMA/JRC/UNDRR. Cartography: UNEP GRID.",
    license: LICENSE_TBC,
    project: ECO_DRR,
    initiative: "AAL crops",
    r2rCategory: "Environment",
    rrStep: STEP_LINK,
    status: AWAITING,
    note: NOTE_PENDING,
    sources: [
      {
        id: null,
        label: "Wheat",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
        note: "Shows average annual drought-related wheat production losses.",
        desc: "Average annual loss for crops.",
      },
      {
        id: null,
        label: "Maize",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
        note: "Shows average annual drought-related maize production losses.",
        desc: "Average annual loss for crops.",
      },
      {
        id: null,
        label: "Rice",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
        note: "Shows average annual drought-related rice production losses.",
        desc: "Average annual loss for crops.",
      },
      {
        id: null,
        label: "Soybean",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-average-annual-crop-losses-from-drought-4-key-crops",
        note: "Shows average annual drought-related soybean production losses.",
        desc: "Average annual loss for crops.",
      },
    ],
    widget: { type: "sub-tabs", label: "Crop" },
  },
  {
    id: null,
    key: "pml-crops",
    label: "Probable Maximum Crop Losses from Droughts",
    type: "vt",
    geometry: "point",
    desc: "Probable maximum loss for crops.",
    source: "CIMA/JRC/UNDRR",
    citation: "Data: CIMA/JRC/UNDRR. Cartography: UNEP GRID.",
    license: LICENSE_TBC,
    project: ECO_DRR,
    initiative: "PML crops",
    r2rCategory: "Environment",
    rrStep: STEP_LINK,
    status: AWAITING,
    note: NOTE_PENDING,
    sources: [
      {
        id: null,
        label: "Wheat - 1 in 100 year drought event",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
        note: "Shows modelled drought-related wheat production losses at a specified return period.",
        desc: "Probable maximum loss for crops.",
      },
      {
        id: null,
        label: "Maize - 1 in 100 year drought event",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
        note: "Shows modelled drought-related maize production losses at a specified return period.",
        desc: "Probable maximum loss for crops.",
      },
      {
        id: null,
        label: "Rice - 1 in 100 year drought event",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
        note: "Shows modelled drought-related rice production losses at a specified return period.",
        desc: "Probable maximum loss for crops.",
      },
      {
        id: null,
        label: "Soybean - 1 in 100 year drought event",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-direct-probable-maximum-crop-losses-from-drought-4-key-crops",
        note: "Shows modelled drought-related soybean production losses at a specified return period.",
        desc: "Probable maximum loss for crops.",
      },
    ],
    widget: { type: "sub-tabs", label: "Crop" },
  },
  {
    id: null,
    key: "aal-pml-housing",
    label: "Disaster Losses to housing",
    type: "vt",
    geometry: "point",
    desc: "Average annual loss and probable maximum loss for housing stock under current and future climate scenarios.",
    source: CDRI_SOURCE,
    citation: CDRI_CITATION,
    license: CDRI_LICENSE,
    project: ECO_DRR,
    initiative: "AAL/PML housing",
    r2rCategory: "Societies",
    rrStep: STEP_LINK,
    sources: [
      {
        id: "MX-YP5S0-VBMJK-R7IMX",
        label: "AAL Current",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-reduction-in-housing-losses-aal-pml",
        note: "Shows the expected direct disaster loss per year to modelled housing stock under current climate conditions.",
        csvDownload: "yes",
        desc: "AAL for housing under current climate.",
      },
      {
        id: "MX-MKE3F-AONM0-27UM0",
        label: "AAL RCP 2.6",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-reduction-in-housing-losses-aal-pml",
        note: "Shows the expected direct disaster loss per year to modelled housing stock under the RCP 2.6 climate scenario.",
        csvDownload: "yes",
        desc: "AAL for housing under RCP 2.6.",
      },
      {
        id: "MX-O1L8F-IKWHZ-VZTO7",
        label: "AAL RCP 8.5",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-reduction-in-housing-losses-aal-pml",
        note: "Shows the expected direct disaster loss per year to modelled housing stock under the RCP 8.5 climate scenario.",
        csvDownload: "yes",
        desc: "AAL for housing under RCP 8.5.",
      },
      {
        id: "MX-ZA12C-TU5AH-L9K7P",
        label: "PML - 1 in 100 year event - Current climate",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-reduction-in-housing-losses-aal-pml",
        note: "Shows the modelled level of direct disaster loss to housing at a 1-in-100 year event under current climate conditions, associated with a selected annual exceedance probability.",
        csvDownload: "yes",
        desc: "PML for housing under current climate.",
      },
      {
        id: "MX-XY8R2-9T29I-7235T",
        label: "PML - 1 in 100 year event - RCP 2.6",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-reduction-in-housing-losses-aal-pml",
        note: "Shows the modelled level of direct disaster loss to housing at a 1-in-100 year event under the RCP 2.6 climate scenario, associated with a selected annual exceedance probability.",
        csvDownload: "yes",
        desc: "PML for housing under RCP 2.6.",
      },
      {
        id: "MX-VWYGB-7A6CV-QC1UG",
        label: "PML - 1 in 100 year event - RCP 8.5",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-reduction-in-housing-losses-aal-pml",
        note: "Shows the modelled level of direct disaster loss to housing at a 1-in-100 year event under the RCP 8.5 climate scenario, associated with a selected annual exceedance probability.",
        csvDownload: "yes",
        desc: "PML for housing under RCP 8.5.",
      },
    ],
    widget: { type: "sub-tabs", label: "Metric / Scenario" },
  },
  {
    id: "MX-FCU2W-1CCYO-NFZB9",
    key: "ecosystem-loss",
    label: "Losses to ecosystem",
    csvDownload: "yes",
    type: "vt",
    geometry: "point",
    desc: "Ecosystem loss resulting from disaster events.",
    source: SOURCE_TBC,
    citation: CITATION_TBC,
    license: LICENSE_TBC,
    project: ECO_DRR,
    initiative: "Economic loss to ecosystem failure under current conditions",
    r2rCategory: "Environment",
    rrStep: STEP_LINK,
    status: AWAITING,
    note: "Proposed measure of disaster-related ecosystem loss. The viewer leaves the loss indicator and unit unspecified.",

    explainerUrl: "",
  },
  {
    id: null,
    key: "aal-to-gdp-2025",
    label: "Average Annual Losses to GDP from Disasters (2025)",
    type: "vt",
    geometry: "point",
    desc: "Average annual loss as a share of GDP (2025 baseline), by hazard.",
    source: CDRI_SOURCE,
    citation: CDRI_CITATION,
    license: CDRI_LICENSE,
    project: ECO_DRR,
    initiative: "Average Annual Losses of real GDP now and 2050",
    r2rCategory: "Economy",
    rrStep: STEP_LINK,
    sources: [
      {
        id: "MX-9NADN-CB8JT-WC1OD",
        label: "Earthquake",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-average-annual-losses-of-real-gdp-now-and-2050",
        note: "Shows modelled average annual losses from earthquakes as a share of gross domestic product (GDP) in the 2025 baseline.",
        csvDownload: "yes",
        desc: "AAL to GDP 2025 — earthquake.",
      },
      {
        id: "MX-Y0QE0-24K69-FKLY4",
        label: "Landslides",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-average-annual-losses-of-real-gdp-now-and-2050",
        note: "Shows modelled average annual losses from landslides as a share of gross domestic product (GDP) in the 2025 baseline.",
        csvDownload: "yes",
        desc: "AAL to GDP 2025 — landslides.",
      },
      {
        id: "MX-1IW5U-0WB6E-23TWY",
        label: "Tropical Cyclones",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-average-annual-losses-of-real-gdp-now-and-2050",
        note: "Shows modelled average annual losses from tropical cyclones as a share of gross domestic product (GDP) in the 2025 baseline.",
        csvDownload: "yes",
        desc: "AAL to GDP 2025 — tropical cyclones.",
      },
      {
        id: "MX-YYCOH-BJR17-AI5DC",
        label: "Floods",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-average-annual-losses-of-real-gdp-now-and-2050",
        note: "Shows modelled average annual losses from floods as a share of gross domestic product (GDP) in the 2025 baseline.",
        csvDownload: "yes",
        desc: "AAL to GDP 2025 — floods.",
      },
      {
        id: "MX-GWI29-SUI19-JI9NK",
        label: "Tsunamis",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-average-annual-losses-of-real-gdp-now-and-2050",
        note: "Shows modelled average annual losses from tsunamis as a share of gross domestic product (GDP) in the 2025 baseline.",
        csvDownload: "yes",
        desc: "AAL to GDP 2025 — tsunamis.",
      },
    ],
    widget: { type: "sub-tabs", label: "Hazard" },
  },
  {
    id: null,
    key: "pml-to-gdp-2025",
    label: "Probable Maximum Losses to GDP from Disasters (2025)",
    type: "vt",
    geometry: "point",
    desc: "Probable maximum loss as a share of GDP (2025 baseline), by hazard.",
    source: CDRI_SOURCE,
    citation: CDRI_CITATION,
    license: CDRI_LICENSE,
    project: ECO_DRR,
    initiative: "Probable Maximum Losses of real GDP",
    r2rCategory: "Economy",
    rrStep: STEP_LINK,
    sources: [
      {
        id: "MX-D7PMU-PL88W-UYF2D",
        label: "Earthquake - 1 in 100 year event",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-probable-maximum-losses-of-real-gdp-now-and-2050",
        note: "Shows modelled losses from earthquakes at a 1-in-100 year event, expressed as a share of gross domestic product (GDP) in the 2025 baseline.",
        csvDownload: "yes",
        desc: "PML to GDP 2025 — earthquake.",
      },
      {
        id: "MX-AXEIH-GM2KV-TGOII",
        label: "Landslides - 1 in 100 year event",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-probable-maximum-losses-of-real-gdp-now-and-2050",
        note: "Shows modelled losses from landslides at a 1-in-100 year event, expressed as a share of gross domestic product (GDP) in the 2025 baseline.",
        csvDownload: "yes",
        desc: "PML to GDP 2025 — landslides.",
      },
      {
        id: "MX-V0I12-3KA70-ZVMX9",
        label: "Tropical Cyclones - 1 in 100 year event",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-probable-maximum-losses-of-real-gdp-now-and-2050",
        note: "Shows modelled losses from tropical cyclones at a 1-in-100 year event, expressed as a share of gross domestic product (GDP) in the 2025 baseline.",
        csvDownload: "yes",
        desc: "PML to GDP 2025 — tropical cyclones.",
      },
      {
        id: "MX-2C1U4-W0QF9-OQ7EO",
        label: "Floods - 1 in 100 year event",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-probable-maximum-losses-of-real-gdp-now-and-2050",
        note: "Shows modelled losses from floods at a 1-in-100 year event, expressed as a share of gross domestic product (GDP) in the 2025 baseline.",
        csvDownload: "yes",
        desc: "PML to GDP 2025 — floods.",
      },
      {
        id: "MX-C7MNL-TEXT7-TN001",
        label: "Tsunamis - 1 in 100 year event",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-probable-maximum-losses-of-real-gdp-now-and-2050",
        note: "Shows modelled losses from tsunamis at a 1-in-100 year event, expressed as a share of gross domestic product (GDP) in the 2025 baseline.",
        csvDownload: "yes",
        desc: "PML to GDP 2025 — tsunamis.",
      },
    ],
    widget: { type: "sub-tabs", label: "Hazard" },
  },
  {
    id: null,
    key: "current-fiscal-gap",
    label: "Fiscal Gap Return Period by Hazard",
    type: "vt",
    geometry: "polygon",
    desc: "Return period at which disaster financing needs exceed public resources by hazard.",
    source: "IIASA",
    citation:
      "Mechler, R., Mochizuki, J., & Hochrainer-Stigler, S. (2016). Disaster risk management and fiscal policy: Narratives, tools, and evidence associated with assessing fiscal risk and building resilience (Policy Research Working Paper No. 7635). World Bank.",
    license: "Creative Commons Attribution 3.0 IGO (CC BY 3.0 IGO)",
    project: UNDRR,
    initiative: "Chance of a disaster exceeding public financing capacity (Fiscal gap)",
    r2rCategory: "Economy",
    rrStep: STEP_LINK,
    sources: [
      {
        id: "MX-X144T-FVH4D-CNILH",
        label: "Floods",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-chance-of-a-disaster-exceeding-public-financing-capacity-fiscal-gap",
        note: "Shows how often losses from floods could exceed available public financing. A shorter return period indicates a more frequent potential shortfall.",
        csvDownload: "yes",
        desc: "Fiscal gap return period — floods.",
      },
      {
        id: "MX-6R1HD-1QCSB-CDRCP",
        label: "Landslides",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-chance-of-a-disaster-exceeding-public-financing-capacity-fiscal-gap",
        note: "Shows how often losses from landslides could exceed available public financing. A shorter return period indicates a more frequent potential shortfall.",
        csvDownload: "yes",
        desc: "Fiscal gap return period — landslides.",
      },
      {
        id: "MX-VPWOT-F3J3E-N5CPW",
        label: "Tropical Cyclones",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-chance-of-a-disaster-exceeding-public-financing-capacity-fiscal-gap",
        note: "Shows how often losses from tropical cyclones could exceed available public financing. A shorter return period indicates a more frequent potential shortfall.",
        csvDownload: "yes",
        desc: "Fiscal gap return period — tropical cyclones.",
      },
      {
        id: "MX-HH3SN-J2JQY-ZKSZV",
        label: "Earthquake",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-chance-of-a-disaster-exceeding-public-financing-capacity-fiscal-gap",
        note: "Shows how often losses from earthquakes could exceed available public financing. A shorter return period indicates a more frequent potential shortfall.",
        csvDownload: "yes",
        desc: "Fiscal gap return period — earthquake.",
      },
      {
        id: "MX-I91L8-9WESU-ZXA05",
        label: "Tsunamis",
        explainerUrl:
          "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-chance-of-a-disaster-exceeding-public-financing-capacity-fiscal-gap",
        note: "Shows how often losses from tsunamis could exceed available public financing. A shorter return period indicates a more frequent potential shortfall.",
        csvDownload: "yes",
        desc: "Fiscal gap return period — tsunamis.",
      },
    ],
    widget: { type: "sub-tabs", label: "Hazard" },
  },
  {
    id: null,
    key: "cost-supply-chain-disruption",
    label: "Supply Chain Disruption",
    explainerUrl:
      "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-average-annual-direct-economic-cost-of-supply-chain-disruption",
    type: "vt",
    geometry: "point",
    desc: "Economic cost of disaster-induced supply chain disruption.",
    source: SOURCE_TBC,
    citation: CITATION_TBC,
    license: LICENSE_TBC,
    project: ECO_DRR,
    initiative: "Cost of supply chain disruption",
    r2rCategory: "Economy",
    rrStep: STEP_LINK,
    status: AWAITING,
    note: "Proposed estimate of the economic cost of disaster-related supply chain disruption, including impacts beyond the directly affected area or sector.",
  },
  {
    id: null,
    key: "bank-solvency-capital-adequacy",
    label: "Bank Solvency / Capital Adequacy",
    explainerUrl:
      "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-improvement-to-bank-solvency-in-case-of-an-extreme-event",
    type: "vt",
    geometry: "point",
    desc: "Bank solvency in an AAL year and capital adequacy indicators.",
    source: SOURCE_TBC,
    citation: CITATION_TBC,
    license: LICENSE_TBC,
    project: ECO_DRR,
    initiative: "Bank solvency in an AAL year / capital adequacy",
    r2rCategory: "Economy",
    rrStep: STEP_LINK,
    status: AWAITING,
    note: "Assessment of banks’ ability to absorb losses and maintain adequate capital in a scenario at the average annual loss (AAL) level.",
  },
  {
    id: null,
    key: "sovereign-debt-stress-test",
    label: "Sovereign Debt Stress Test",
    explainerUrl:
      "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-avoided-sovereign-debt-increase-in-case-of-an-extreme-event",
    type: "vt",
    geometry: "point",
    desc: "Sovereign debt due to an AAL event (stress test).",
    source: SOURCE_TBC,
    citation: CITATION_TBC,
    license: LICENSE_TBC,
    project: ECO_DRR,
    initiative: "Sovereign debt due to AAL event (Stress test)",
    r2rCategory: "Economy",
    rrStep: STEP_LINK,
    status: AWAITING,
    note: "Stress test of government debt under a disaster scenario at the average annual loss (AAL) level.",
  },
  {
    explainerUrl: "",
    id: null,
    key: "drr-financing-per-gdp",
    label: "DRR / Resilience Financing (% of GDP)",
    type: "vt",
    geometry: "point",
    desc: "Percentage of DRR and resilience financing as a share of GDP.",
    source: SOURCE_TBC,
    citation: CITATION_TBC,
    license: LICENSE_TBC,
    project: ECO_DRR,
    initiative: "Percentage of DRR/ resilience financing per GDP",
    r2rCategory: "Economy",
    rrStep: STEP_PRIORITIZE,
    status: AWAITING,
    note: "Spending on disaster risk reduction and resilience as a share of GDP.",
  },
  {
    id: null,
    key: "humanitarian-vs-prevention-expenditure",
    label: "Humanitarian vs. Prevention Expenditure",
    explainerUrl:
      "https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology#metric-average-expenditure-on-humanitarian-relief",
    type: "vt",
    geometry: "point",
    desc: "Average expenditure on humanitarian relief compared to anticipatory action and prevention.",
    source: SOURCE_TBC,
    citation: CITATION_TBC,
    license: LICENSE_TBC,
    project: ECO_DRR,
    initiative: "Average expenditure on humanitarian relief as compared to AA/ prevention",
    r2rCategory: "Economy",
    rrStep: STEP_PRIORITIZE,
    status: AWAITING,
    note: "Comparison of average spending on humanitarian relief, anticipatory action and prevention.",
  },
];
