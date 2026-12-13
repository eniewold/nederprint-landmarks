// Pand 12179208 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179208",
  origin: [121391.05,486229.92],
  groundHeight: 44.058,
  groundSamplePoints: [[0.737,3.245],[2.226,2.908],[-0.753,3.582],[0.968,4.269]],
  groundNapM: 1.068,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-3.456,-1.2508,2.2957],
      [2.5023,-2.5985,2.6111],
      [3.3786,1.263,2.6876],
      [3.3786,1.263,-0.55],
      [2.5023,-2.5985,-0.55],
      [-3.456,-1.2508,-0.55],
      [-2.5846,2.6107,2.3723],
      [-2.5846,2.6107,-0.55],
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
    line: [[3.418,1.254],[-2.541,2.603]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.75,0.641]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179208-amsterdam",
  name: "Pand 12179208 (Amsterdam)",
  description: "Pand 12179208 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: [],
});
