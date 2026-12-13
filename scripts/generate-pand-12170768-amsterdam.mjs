// Pand 12170768 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170768",
  origin: [122257.06,485951.28],
  groundHeight: 44.322,
  groundSamplePoints: [[-1.055,3.128],[-2.697,2.559],[0.588,3.698],[-1.399,4.121]],
  groundNapM: 1.332,
  parts: [
  {
    vertices: [
      [-3.9,0.717,-0.55],
      [2.67,2.995,-0.55],
      [3.899,-0.715,-0.55],
      [-2.678,-2.971,-0.55],
      [2.67,2.995,3.221],
      [-3.9,0.717,3.257],
      [3.899,-0.715,2.393],
      [-2.678,-2.971,2.434],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.673,2.992],[-3.898,0.714]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.49,0.691]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.676,-2.974],[3.902,-0.718]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.83,0.69]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.898,0.714],[-2.676,-2.974]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170768-amsterdam",
  name: "Pand 12170768 (Amsterdam)",
  description: "Pand 12170768 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
