// Pand 12177114 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177114",
  origin: [121037.81,486144.94],
  groundHeight: 43.828,
  groundSamplePoints: [[0.592,2.619],[2.628,2.155],[-1.443,3.083],[0.825,3.643]],
  groundNapM: 0.838,
  parts: [
  {
    vertices: [
      [3.771,-2.237,-0.55],
      [-4.374,-0.381,-0.55],
      [-3.78,2.226,-0.55],
      [4.363,0.369,-0.55],
      [-4.374,-0.381,2.653],
      [3.771,-2.237,2.63],
      [4.363,0.369,2.873],
      [-3.78,2.226,2.896],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.363,0.375],[-3.779,2.231]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.18,0.623]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177114-amsterdam",
  name: "Pand 12177114 (Amsterdam)",
  description: "Pand 12177114 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
