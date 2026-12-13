// Pand 12176235 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176235",
  origin: [121160.82,486223.63],
  groundHeight: 43.886,
  groundSamplePoints: [[1.833,-0.395],[2.101,0.811],[1.564,-1.602],[2.858,-0.623]],
  groundNapM: 0.896,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-0.0605,-2.5018,3.0376],
      [1.0079,2.3226,6.9318],
      [-0.0006,2.5487,7.0966],
      [-0.0006,2.5487,-0.55],
      [1.0079,2.3226,-0.55],
      [-0.0605,-2.5018,-0.55],
      [-1.089,-2.2757,3.1974],
      [-1.089,-2.2757,-0.55],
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
    line: [[-0.022,-2.515],[1.052,2.311]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.22,0.537]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176235-amsterdam",
  name: "Pand 12176235 (Amsterdam)",
  description: "Pand 12176235 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: [],
});
