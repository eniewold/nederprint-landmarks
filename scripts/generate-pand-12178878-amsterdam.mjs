// Pand 12178878 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178878",
  origin: [121742.02,486416.68],
  groundHeight: 43.756,
  groundSamplePoints: [[0.944,-3.177],[-0.229,-3.508],[2.117,-2.846],[1.229,-4.187]],
  groundNapM: 0.766,
  parts: [
  {
    vertices: [
      [2.925,-1.227,-0.55],
      [-1.767,-2.55,-0.55],
      [-2.933,1.187,-0.55],
      [1.75,2.546,-0.55],
      [-1.767,-2.55,2.602],
      [2.925,-1.227,2.728],
      [1.75,2.546,2.243],
      [-2.933,1.187,2.122],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.768,-2.539],[2.924,-1.216]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.92,0.529]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.924,-1.216],[1.75,2.558]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178878-amsterdam",
  name: "Pand 12178878 (Amsterdam)",
  description: "Pand 12178878 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
