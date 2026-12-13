// Pand 12172162 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172162",
  origin: [120843.73,486923.74],
  groundHeight: 44.175,
  groundSamplePoints: [[-3.568,0.229],[-3.645,-0.963],[-3.49,1.422],[-4.615,0.297]],
  groundNapM: 1.185,
  parts: [
  {
    vertices: [
      [-2.065,2.543,-0.55],
      [2.37,2.255,-0.55],
      [2.06,-2.514,-0.55],
      [-2.373,-2.227,-0.55],
      [2.37,2.255,3.595],
      [-2.065,2.543,3.53],
      [2.06,-2.514,3.491],
      [-2.373,-2.227,3.426],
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
    line: [[-2.066,2.527],[-2.375,-2.243]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.77,0.518]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.06,-2.53],[2.369,2.24]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.83,0.518]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.369,2.24],[-2.066,2.527]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.86,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.375,-2.243],[2.06,-2.53]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.77,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172162-amsterdam",
  name: "Pand 12172162 (Amsterdam)",
  description: "Pand 12172162 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
