// Pand 12172837 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172837",
  origin: [120832.92,488591.61],
  groundHeight: 45.383,
  groundSamplePoints: [[2.202,2.347],[2.811,1.776],[1.593,2.918],[2.92,3.113]],
  groundNapM: 2.393,
  parts: [
  {
    vertices: [
      [2.497,0.224,-0.55],
      [-0.067,-2.51,-0.55],
      [-2.503,-0.225,-0.55],
      [0.062,2.508,-0.55],
      [-0.067,-2.51,2.759],
      [2.497,0.224,2.752],
      [0.062,2.508,2.75],
      [-2.503,-0.225,2.757],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.496,0.22],[0.06,2.505]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.07,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.06,2.505],[-2.504,-0.228]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.07,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.504,-0.228],[-0.068,-2.513]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.08,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172837-amsterdam",
  name: "Pand 12172837 (Amsterdam)",
  description: "Pand 12172837 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
