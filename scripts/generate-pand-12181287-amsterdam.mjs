// Pand 12181287 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181287",
  origin: [122433.24,487180.04],
  groundHeight: 44.8,
  groundSamplePoints: [[1.425,2.629],[0.07,3.362],[2.78,1.896],[1.925,3.553]],
  groundNapM: 1.81,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [1.873,-2.9045,3.3056],
      [3.4491,-0.0098,1.6724],
      [-1.9794,2.922,1.7785],
      [-1.9794,2.922,-0.55],
      [3.4491,-0.0098,-0.55],
      [1.873,-2.9045,-0.55],
      [-3.5343,0.0272,3.4221],
      [-3.5343,0.0272,-0.55],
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
    line: [[-3.492,0.015],[1.925,-2.916]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.51,0.644]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181287-amsterdam",
  name: "Pand 12181287 (Amsterdam)",
  description: "Pand 12181287 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: [],
});
