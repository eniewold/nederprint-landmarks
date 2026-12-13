// Pand 12172410 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172410",
  origin: [120824.15,486942.46],
  groundHeight: 43.566,
  groundSamplePoints: [[-0.122,-1.887],[0.751,-1.943],[-0.995,-1.83],[-0.19,-2.934]],
  groundNapM: 0.576,
  parts: [
  {
    vertices: [
      [-1.707,0.679,-0.55],
      [1.784,0.45,-0.55],
      [1.714,-0.638,-0.55],
      [-1.779,-0.411,-0.55],
      [1.784,0.45,2.892],
      [-1.707,0.679,2.754],
      [1.714,-0.638,2.84],
      [-1.779,-0.411,2.702],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.78,-0.426],[1.712,-0.653]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.08,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.783,0.435],[-1.709,0.663]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.09,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172410-amsterdam",
  name: "Pand 12172410 (Amsterdam)",
  description: "Pand 12172410 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
