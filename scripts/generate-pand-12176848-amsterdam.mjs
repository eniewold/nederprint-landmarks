// Pand 12176848 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176848",
  origin: [120854.47,487157.65],
  groundHeight: 44.095,
  groundSamplePoints: [[-3.456,0.225],[-3.575,-1.577],[-3.337,2.027],[-4.504,0.294]],
  groundNapM: 1.105,
  parts: [
  {
    vertices: [
      [1.872,-3.733,-0.55],
      [-2.347,-3.453,-0.55],
      [-1.871,3.754,-0.55],
      [2.349,3.476,-0.55],
      [-2.347,-3.453,3.042],
      [1.872,-3.733,3.039],
      [2.349,3.476,2.999],
      [-1.871,3.754,3.002],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-1.871,3.74],[-2.347,-3.468]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.33,0.555]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.872,-3.747],[2.349,3.461]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.33,0.555]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.349,3.461],[-1.871,3.74]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.32,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.347,-3.468],[1.872,-3.747]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.36,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176848-amsterdam",
  name: "Pand 12176848 (Amsterdam)",
  description: "Pand 12176848 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
