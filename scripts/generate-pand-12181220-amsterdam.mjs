// Pand 12181220 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181220",
  origin: [122405.3,487200.07],
  groundHeight: 44.653,
  groundSamplePoints: [[1.226,3.574],[-1.312,4.934],[3.764,2.213],[1.722,4.499]],
  groundNapM: 1.663,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-4.5312,5.1112,8.1559],
      [-6.1904,2.0279,7.2656],
      [3.3821,-5.6639,7.4499],
      [3.3821,-5.6639,-0.55],
      [-6.1904,2.0279,-0.55],
      [-4.5312,5.1112,-0.55],
      [5.6151,-0.3241,8.8838],
      [5.6151,-0.3241,-0.55],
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
    line: [[5.664,-0.337],[-4.488,5.105]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,4.39,0.558],[5.47,7.54,0.558]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.431,-5.67],[5.664,-0.337]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.13,0.616],[5.21,7.03,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.488,5.105],[-6.144,2.015]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.03,0.72],[5.11,6.83,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181220-amsterdam",
  name: "Pand 12181220 (Amsterdam)",
  description: "Pand 12181220 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: [],
});
