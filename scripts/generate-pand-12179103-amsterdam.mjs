// Pand 12179103 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179103",
  origin: [121521.95,485798.19],
  groundHeight: 43.893,
  groundSamplePoints: [[-0.328,-3.284],[1.431,-3.46],[-2.087,-3.107],[-0.433,-4.329]],
  groundNapM: 0.903,
  parts: [
  {
    vertices: [
      [-3.32,2.303,-0.55],
      [3.716,1.594,-0.55],
      [3.326,-2.292,-0.55],
      [-3.711,-1.585,-0.55],
      [3.716,1.594,3.043],
      [-3.32,2.303,3.183],
      [3.326,-2.292,2.485],
      [-3.711,-1.585,2.624],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.711,-1.587],[3.325,-2.294]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,1.9,0.545]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.716,1.592],[-3.32,2.3]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.35,0.545]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.325,-2.294],[3.716,1.592]],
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
  slug: "pand-12179103-amsterdam",
  name: "Pand 12179103 (Amsterdam)",
  description: "Pand 12179103 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
