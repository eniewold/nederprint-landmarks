// Pand 12176550 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176550",
  origin: [120913.09,487831.16],
  groundHeight: 43.794,
  groundSamplePoints: [[2.891,-1.645],[3.584,-0.458],[2.199,-2.833],[3.798,-2.174]],
  groundNapM: 0.804,
  parts: [
  {
    vertices: [
      [-0.299,3.367,-0.55],
      [3.11,1.418,-0.55],
      [0.341,-3.332,-0.55],
      [-3.129,-1.392,-0.55],
      [3.11,1.418,3.401],
      [-0.299,3.367,3.379],
      [0.341,-3.332,3.388],
      [-3.129,-1.392,3.366],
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
    line: [[0.34,-3.34],[3.11,1.41]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.71,0.593]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.3,3.36],[-3.13,-1.4]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.69,0.596]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176550-amsterdam",
  name: "Pand 12176550 (Amsterdam)",
  description: "Pand 12176550 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
