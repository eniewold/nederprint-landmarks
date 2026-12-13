// Pand 12172896 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172896",
  origin: [120577.18,487771.41],
  groundHeight: 43.293,
  groundSamplePoints: [[1.213,-3.559],[0.165,-3.926],[2.26,-3.191],[1.56,-4.55]],
  groundNapM: 0.303,
  parts: [
  {
    vertices: [
      [-2.896,1.546,-0.55],
      [1.433,2.964,-0.55],
      [2.864,-1.56,-0.55],
      [-1.325,-3.031,-0.55],
      [1.433,2.964,3.641],
      [-2.896,1.546,3.612],
      [2.864,-1.56,3.63],
      [-1.325,-3.031,3.601],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.329,-3.02],[2.86,-1.55]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.93,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.899,1.557],[-1.329,-3.02]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.93,0.525]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172896-amsterdam",
  name: "Pand 12172896 (Amsterdam)",
  description: "Pand 12172896 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
