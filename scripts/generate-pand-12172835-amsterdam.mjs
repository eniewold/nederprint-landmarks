// Pand 12172835 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172835",
  origin: [120758.3,488571.59],
  groundHeight: 44.708,
  groundSamplePoints: [[2.204,2.221],[1.66,2.746],[2.748,1.696],[2.933,2.977]],
  groundNapM: 1.718,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [0.0095,-2.4418,12.1682],
      [2.3135,0.2145,4.1364],
      [-0.0151,2.4477,3.5871],
      [-0.0151,2.4477,-0.55],
      [2.3135,0.2145,-0.55],
      [0.0095,-2.4418,-0.55],
      [-2.442,-0.1327,11.6671],
      [-2.442,-0.1327,-0.55],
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
    line: [[2.355,0.2],[0.179,2.299]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.23,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172835-amsterdam",
  name: "Pand 12172835 (Amsterdam)",
  description: "Pand 12172835 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
