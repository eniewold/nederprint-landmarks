// Pand 12176520 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176520",
  origin: [120896.47,486669.26],
  groundHeight: 43.564,
  groundSamplePoints: [[-2.3,-2.55],[-1.386,-3.389],[-3.215,-1.711],[-3.01,-3.323]],
  groundNapM: 0.574,
  parts: [
  {
    vertices: [
      [-3.217,0.108,-0.55],
      [-0.42,3.205,-0.55],
      [3.217,-0.142,-0.55],
      [0.441,-3.248,-0.55],
      [-0.42,3.205,3.308],
      [-3.217,0.108,3.199],
      [3.217,-0.142,3.289],
      [0.441,-3.248,3.181],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.216,0.123],[0.441,-3.233]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.52,0.54]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.217,-0.126],[-0.42,3.22]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.61,0.537]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176520-amsterdam",
  name: "Pand 12176520 (Amsterdam)",
  description: "Pand 12176520 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
