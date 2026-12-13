// Sint Jorisstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168396",
  origin: [121159.87,486647.47],
  groundHeight: 43.508,
  groundSamplePoints: [[4.946,-1.451],[5.25,-0.417],[4.641,-2.486],[5.953,-1.748]],
  groundNapM: 0.518,
  parts: [
  {
    vertices: [
      [-2.969,3.134,-0.55],
      [4.262,1.004,-0.55],
      [3.043,-3.135,-0.55],
      [-4.313,-0.98,-0.55],
      [-1.132,-1.912,-0.55],
      [0.685,2.058,-0.55],
      [3.7,-0.902,-0.55],
      [4.262,1.004,7.701],
      [0.685,2.058,7.666],
      [0.685,2.058,7.717],
      [0.178,0.194,7.712],
      [0.178,0.194,9.985],
      [-2.969,3.134,7.698],
      [-4.313,-0.98,7.803],
      [3.043,-3.135,7.21],
      [3.7,-0.902,10.033],
      [-1.132,-1.912,7.066],
      [-1.132,-1.912,7.774],
      [-0.821,-1.411,7.76],
    ],
    faces: [
      [4,3,0],
      [6,5,1],
      [6,2,4],
      [5,4,0],
      [5,6,4],
      [8,9,7],
      [1,5,8],
      [8,7,1],
      [9,8,10],
      [10,11,9],
      [12,0,3],
      [3,13,12],
      [6,15,14],
      [14,2,6],
      [1,7,6],
      [15,6,7],
      [0,12,8],
      [8,5,0],
      [16,4,2],
      [2,14,16],
      [16,3,4],
      [16,17,13],
      [3,16,13],
      [16,18,17],
      [11,10,18],
      [7,9,15],
      [11,15,9],
      [12,13,10],
      [10,8,12],
      [17,18,13],
      [18,10,13],
      [14,18,16],
      [11,14,15],
      [14,11,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.041,-3.139],[4.26,0.999]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.43,0.72],[5.51,7.63,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.27,
    sill: true,
    ledge: 4.95,
  },
  {
    line: [[-2.97,3.129],[-4.315,-0.984]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.13,0.72],[5.21,7.04,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-jorisstraat-6-amsterdam",
  name: "Sint Jorisstraat 6 (Amsterdam)",
  description: "Sint Jorisstraat 6 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005015?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
