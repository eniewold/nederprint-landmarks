// Pand 100091730 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100091730",
  origin: [121343.31,487809.78],
  groundHeight: 43.535,
  groundSamplePoints: [[2.971,0.685],[2.55,2.475],[3.391,-1.106],[3.993,0.925]],
  groundNapM: 0.545,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-2.9213,2.6712,7.8904],
      [2.4542,-3.1924,7.8906],
      [0.7692,3.9702,7.8872],
      [0.7692,3.9702,-0.55],
      [2.4542,-3.1924,-0.55],
      [-2.9213,2.6712,-0.55],
      [-0.2395,-4.1423,7.8915],
      [-0.2395,-4.1423,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,1,0],
      [5,4,7],
      [3,5,2],
      [2,5,0],
      [4,3,1],
      [1,3,2],
      [5,7,0],
      [0,7,6],
      [7,4,6],
      [6,4,1],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.498,-3.205],[0.815,3.957]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.65,0.71],[4.84,7.21,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100091730-amsterdam",
  name: "Pand 100091730 (Amsterdam)",
  description: "Pand 100091730 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: [],
});
