// Pand 12181101 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181101",
  origin: [122522.73,486172.91],
  groundHeight: 43.538,
  groundSamplePoints: [[1.85,-4.571],[-0.455,-5.321],[4.155,-3.821],[2.175,-5.57]],
  groundNapM: 0.548,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-5.5701,2.4518,3.3642],
      [-3.2259,-4.7798,3.3566],
      [5.9942,-1.7808,3.4179],
      [5.9942,-1.7808,-0.55],
      [-3.2259,-4.7798,-0.55],
      [-5.5701,2.4518,-0.55],
      [2.182,2.221,3.4174],
      [2.182,2.221,-0.55],
      [4.4484,2.9579,3.4329],
      [4.4484,2.9579,-0.55],
      [1.363,4.7036,3.4204],
      [1.363,4.7036,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [2,8,6],
      [7,9,3],
      [6,10,0],
      [5,11,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,9,2],
      [2,9,8],
      [9,7,8],
      [8,7,6],
      [7,11,6],
      [6,11,10],
      [11,5,10],
      [10,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.177,-4.787],[6.042,-1.788]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.69,0.573]],
    depth: 0.41,
    arch: 0.35,
    crown: 3.33,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181101-amsterdam",
  name: "Pand 12181101 (Amsterdam)",
  description: "Pand 12181101 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: [],
});
