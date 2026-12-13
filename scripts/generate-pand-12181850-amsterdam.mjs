// Pand 12181850 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181850",
  origin: [122247.66,486538.32],
  groundHeight: 43.496,
  groundSamplePoints: [[1.665,0.501],[1.436,1.259],[1.895,-0.257],[2.67,0.806]],
  groundNapM: 0.506,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-0.8764,1.4063,12.9702],
      [0.0378,-1.6251,13.08],
      [0.7826,-1.3933,12.8556],
      [0.7826,-1.3933,-0.55],
      [0.0378,-1.6251,-0.55],
      [-0.8764,1.4063,-0.55],
      [-0.1316,1.6381,12.7459],
      [-0.1316,1.6381,-0.55],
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
    line: [[0.832,-1.406],[-0.086,1.626]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.49,0.72],[4.57,6.52,0.58],[7.42,9.38,0.58],[10.28,12.23,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181850-amsterdam",
  name: "Pand 12181850 (Amsterdam)",
  description: "Pand 12181850 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: [],
});
