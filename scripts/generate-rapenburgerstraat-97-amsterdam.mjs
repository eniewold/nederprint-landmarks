// Rapenburgerstraat 97 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170560",
  origin: [122355.91,486870.97],
  groundHeight: 45.279,
  groundSamplePoints: [[-2.556,3.98],[-5.819,1.887],[0.708,6.072],[-3.122,4.863]],
  groundNapM: 2.289,
  parts: [
  {
    vertices: [
      [4.7,7.041,-0.55],
      [8.353,1.346,-0.55],
      [-4.703,-7.022,-0.55],
      [-8.354,-1.328,-0.55],
      [5.291,6.121,-0.55],
      [-7.687,-2.368,-0.55],
      [5.291,6.121,5.704],
      [4.7,7.041,4.398],
      [8.353,1.346,2.141],
      [-8.354,-1.328,4.215],
      [-7.687,-2.368,5.691],
      [-4.703,-7.022,2.218],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [5,3,4],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [8,2,1],
      [2,8,11],
      [3,9,0],
      [7,0,9],
      [11,5,2],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.7,7.028],[-8.354,-1.342]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,4.21,0.679]],
    depth: 0.41,
    arch: 0,
    crown: 4.85,
    sill: false,
    ledge: null,
  },
  {
    line: [[8.352,1.333],[4.7,7.028]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.18,0.681]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rapenburgerstraat-97-amsterdam",
  name: "Rapenburgerstraat 97 (Amsterdam)",
  description: "Rapenburgerstraat 97 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004617?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
