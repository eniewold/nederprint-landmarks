// Pand 12179156 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179156",
  origin: [121432.19,486053.73],
  groundHeight: 43.781,
  groundSamplePoints: [[0.541,2.488],[-0.47,2.72],[1.55,2.255],[0.776,3.511]],
  groundNapM: 0.791,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-2.2469,-0.7204,3.1331],
      [1.6754,-1.6257,1.6239],
      [2.2163,0.7182,1.6315],
      [2.2163,0.7182,-0.55],
      [1.6754,-1.6257,-0.55],
      [-2.2469,-0.7204,-0.55],
      [-1.825,1.6484,3.181],
      [-1.825,1.6484,-0.55],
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
    line: [[-1.783,1.638],[-2.207,-0.733]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.36,0.72]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179156-amsterdam",
  name: "Pand 12179156 (Amsterdam)",
  description: "Pand 12179156 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
