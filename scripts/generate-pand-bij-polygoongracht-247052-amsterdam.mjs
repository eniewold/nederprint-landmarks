// Pand bij Polygoongracht (247052) in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247052",
  origin: [128578.84,485579.12],
  groundHeight: 44.341,
  groundSamplePoints: [[-1.561,-1.786],[-0.811,-2.442],[-2.311,-1.13],[-2.252,-2.577]],
  groundNapM: 1.351,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=128573,485574,128585,485585&WIDTH=24&HEIGHT=22&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Berging met een horizontaal dakvlak van 2,37 tot 2,38 m volgens de AHN6-metingen. Laag bijgebouw met een vereenvoudigde toegang.",
  heightCheck: {"delta":[0.0,0.01,0.01],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":11,"roofZones":[]},
  courts: 0,
  parts: [
  {
    vertices: [
      [0.8277,-2.0817,2.375],
      [2.174,-0.5451,2.375],
      [-0.8261,2.0794,2.375],
      [-0.8261,2.0794,-0.55],
      [2.174,-0.5451,-0.55],
      [0.8277,-2.0817,-0.55],
      [-2.173,0.542,2.375],
      [-2.173,0.542,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.173,0.542],[0.828,-2.082]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.46407798096853836]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-polygoongracht-247052-amsterdam",
  name: "Pand bij Polygoongracht (247052)",
  description: "De gevel aan de waterzijde is circa 3,99 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00710/equirectangular/panorama_4000.jpg"],
});
