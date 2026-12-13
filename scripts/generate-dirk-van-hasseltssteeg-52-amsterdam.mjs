// Dirk van Hasseltssteeg 52 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179324",
  origin: [121393.81,487663.91],
  groundHeight: 43.856,
  groundSamplePoints: [[-0.61,4.905],[-1.733,4.765],[0.514,5.045],[-0.74,5.947]],
  groundNapM: 0.866,
  parts: [
  {
    vertices: [
      [-2.69,3.27,-0.55],
      [1.804,3.83,-0.55],
      [2.649,-3.34,-0.55],
      [-1.427,-3.787,-0.55],
      [-1.425,-3.84,-0.55],
      [-1.798,-3.879,-0.55],
      [0.706,-3.553,-0.55],
      [-0.115,3.591,-0.55],
      [-1.798,-3.879,11.5],
      [-1.425,-3.84,12.027],
      [-2.69,3.27,11.37],
      [1.804,3.83,12.36],
      [-0.115,3.591,15.022],
      [2.649,-3.34,12.365],
      [0.706,-3.553,15.055],
      [-1.427,-3.787,12.034],
    ],
    faces: [
      [3,4,5],
      [3,0,7],
      [7,1,2],
      [0,3,5],
      [7,2,6],
      [6,3,7],
      [8,5,4],
      [4,9,8],
      [10,0,5],
      [5,8,10],
      [7,12,11],
      [11,1,7],
      [1,11,2],
      [13,2,11],
      [13,6,2],
      [6,13,14],
      [0,10,7],
      [12,7,10],
      [15,3,6],
      [6,14,15],
      [3,15,9],
      [9,4,3],
      [11,12,13],
      [14,13,12],
      [10,14,12],
      [15,10,8],
      [8,9,15],
      [14,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.799,-3.864],[2.693,-3.336]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.46,0.72],[4.54,6.48,0.58],[7.38,9.32,0.58],[10.22,12.16,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.8,
    sill: true,
    ledge: 3.98,
    top: {"center":2.26,"width":3.44,"peak":15.19,"eave":12.65,"form":"tuit","depth":0.17},
  },
  {
    line: [[1.804,3.845],[-2.69,3.285]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.43,0.72],[4.51,6.42,0.58],[7.32,9.23,0.58],[10.13,12.04,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "dirk-van-hasseltssteeg-52-amsterdam",
  name: "Dirk van Hasseltssteeg 52 (Amsterdam)",
  description: "Dirk van Hasseltssteeg 52 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003271?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
