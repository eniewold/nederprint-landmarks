// Pand 12172170 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172170",
  origin: [120843.66,486981.18],
  groundHeight: 43.955,
  groundSamplePoints: [[-2.908,0.187],[-2.977,-0.88],[-2.838,1.254],[-3.955,0.255]],
  groundNapM: 0.965,
  parts: [
  {
    vertices: [
      [1.422,-2.223,-0.55],
      [-1.698,-2.02,-0.55],
      [-1.42,2.249,-0.55],
      [1.699,2.048,-0.55],
      [-1.698,-2.02,2.925],
      [1.422,-2.223,3.109],
      [1.699,2.048,2.786],
      [-1.42,2.249,2.602],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.422,2.234],[-1.699,-2.035]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.02,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.698,2.032],[-1.422,2.234]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.01,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.699,-2.035],[1.421,-2.238]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.27,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172170-amsterdam",
  name: "Pand 12172170 (Amsterdam)",
  description: "Pand 12172170 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
