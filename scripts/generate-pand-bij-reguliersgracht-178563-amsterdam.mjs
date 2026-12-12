// Pand bij Reguliersgracht (178563) in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178563",
  origin: [121570.34,486146.9],
  groundHeight: 44.385,
  groundSamplePoints: [[-3.906,-1.19],[-4.015,-0.838],[-3.798,-1.542],[-4.91,-1.499]],
  groundNapM: 1.395,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121564,486142,121577,486152&WIDTH=26&HEIGHT=20&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Smalle lage aanbouw. AHN6 meet 2,32 tot 2,46 m op het dak, het 3DBAG-model ligt iets lager. Laag bijgebouw met een vereenvoudigde toegang.",
  heightCheck: {"delta":[0.1,0.1,0.1],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":4,"roofZones":[]},
  courts: 0,
  parts: [
  {
    vertices: [
      [2.3369,1.5137,2.4012],
      [-2.834,-0.087,2.32],
      [-2.3989,-1.4953,2.32],
      [-2.3989,-1.4953,-0.55],
      [-2.834,-0.087,-0.55],
      [2.3369,1.5137,-0.55],
      [2.7877,0.0275,2.4011],
      [2.7877,0.0275,-0.55],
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
    line: [[-2.834,-0.087],[-2.399,-1.495]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.76]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-reguliersgracht-178563-amsterdam",
  name: "Pand bij Reguliersgracht (178563)",
  description: "De gevel aan de waterzijde is circa 1,47 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02009/equirectangular/panorama_4000.jpg"],
});
