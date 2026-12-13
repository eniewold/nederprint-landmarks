// Pand 12167726 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167726",
  origin: [120979.31,487947.38],
  groundHeight: 43.904,
  groundSamplePoints: [[2.807,-1.569],[2.171,-2.711],[3.443,-0.427],[3.724,-2.079]],
  groundNapM: 0.914,
  parts: [
  {
    vertices: [
      [0.355,-3.185,-0.55],
      [-2.915,-1.359,-0.55],
      [-0.344,3.208,-0.55],
      [2.898,1.384,-0.55],
      [-2.915,-1.359,5.462],
      [0.355,-3.185,5.414],
      [2.898,1.384,5.264],
      [-0.344,3.208,5.312],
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
    line: [[0.356,-3.196],[2.899,1.372]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.62,0.568]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.914,-1.371],[0.356,-3.196]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.74,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12167726-amsterdam",
  name: "Pand 12167726 (Amsterdam)",
  description: "Pand 12167726 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
