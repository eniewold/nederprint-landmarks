// Pand 12173104 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173104",
  origin: [120803.43,488972.14],
  groundHeight: 44.546,
  groundSamplePoints: [[1.662,-0.678],[1.341,-1.465],[1.983,0.109],[2.634,-1.074]],
  groundNapM: 1.556,
  parts: [
  {
    vertices: [
      [-1.045,-1.408,-0.55],
      [0.239,1.742,-0.55],
      [1.054,1.41,-0.55],
      [-0.229,-1.74,-0.55],
      [1.054,1.41,2.413],
      [0.239,1.742,2.455],
      [-0.229,-1.74,2.453],
      [-1.045,-1.408,2.495],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,4],
      [4,2,1],
      [2,4,3],
      [6,3,4],
      [6,0,3],
      [0,6,7],
      [5,1,0],
      [0,7,5],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.23,-1.743],[1.053,1.406]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.77,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.238,1.738],[-1.045,-1.411]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.77,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173104-amsterdam",
  name: "Pand 12173104 (Amsterdam)",
  description: "Pand 12173104 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
