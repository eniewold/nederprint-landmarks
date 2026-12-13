// Sint Geertruidensteeg 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240393",
  origin: [121342.14,487587.6],
  groundHeight: 43.871,
  groundSamplePoints: [[0.709,-3.549],[2.436,-3.198],[-1.018,-3.899],[0.918,-4.578]],
  groundNapM: 0.881,
  parts: [
  {
    vertices: [
      [-3.913,1.494,-0.55],
      [3.035,2.904,-0.55],
      [3.897,-1.538,-0.55],
      [-3.012,-2.941,-0.55],
      [-0.904,2.105,-0.55],
      [0.193,-2.291,-0.55],
      [-0.904,2.105,6.506],
      [-3.913,1.494,6.436],
      [3.035,2.904,7.463],
      [-0.904,2.105,6.897],
      [-3.012,-2.941,6.471],
      [0.193,-2.291,6.545],
      [0.193,-2.291,6.964],
      [3.897,-1.538,7.495],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [5,3,4],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [6,9,8],
      [1,4,6],
      [6,8,1],
      [10,3,5],
      [5,11,10],
      [9,6,11],
      [11,12,9],
      [1,8,2],
      [13,2,8],
      [7,0,3],
      [3,10,7],
      [11,5,2],
      [11,13,12],
      [13,11,2],
      [11,6,10],
      [7,10,6],
      [8,9,12],
      [12,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.033,2.918],[-3.914,1.508]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.94,0.697],[4.13,5.79,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 6.43,
    sill: false,
    ledge: 3.46,
  },
  {
    line: [[-3.013,-2.927],[3.895,-1.525]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.95,0.695],[4.14,5.81,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-geertruidensteeg-10-amsterdam",
  name: "Sint Geertruidensteeg 10 (Amsterdam)",
  description: "Sint Geertruidensteeg 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005011?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
