// Bloemstraat 83 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170082",
  origin: [120466.38,487439.1],
  groundHeight: 43.628,
  groundSamplePoints: [[-3.373,-1.276],[-4.278,1.033],[-2.467,-3.586],[-4.35,-1.66]],
  groundNapM: 0.638,
  parts: [
  {
    vertices: [
      [0.401,5.445,-0.55],
      [2.44,-0.055,-0.55],
      [4.032,-3.837,-0.55],
      [-0.301,-5.412,-0.55],
      [-1.908,-1.546,-0.55],
      [-3.924,3.825,-0.55],
      [-1.822,-1.754,-0.55],
      [2.417,0.006,-0.55],
      [-1.822,-1.754,11.125],
      [-1.822,-1.754,8.572],
      [2.417,0.006,8.481],
      [2.417,0.006,11.111],
      [-1.908,-1.546,11.127],
      [0.401,5.445,11.158],
      [-3.924,3.825,11.173],
      [2.44,-0.055,8.481],
      [4.032,-3.837,8.505],
      [-0.301,-5.412,8.595],
    ],
    faces: [
      [7,4,0],
      [4,5,0],
      [1,2,3],
      [4,7,6],
      [6,1,3],
      [1,6,7],
      [11,9,10],
      [9,11,8],
      [9,4,6],
      [9,8,12],
      [4,9,12],
      [5,14,13],
      [13,0,5],
      [12,5,4],
      [5,12,14],
      [7,10,15],
      [15,1,7],
      [1,15,2],
      [16,2,15],
      [16,3,2],
      [3,16,17],
      [9,6,3],
      [3,17,9],
      [0,13,10],
      [10,7,0],
      [11,10,13],
      [15,10,9],
      [17,16,15],
      [15,9,17],
      [12,8,11],
      [13,14,12],
      [12,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.927,3.835],[-0.305,-5.402]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.57,0.584],[5.65,7.91,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.55,
    sill: true,
    ledge: 5.09,
    top: {"center":4.96,"width":8.84,"peak":11.17,"eave":8.4,"form":"tuit","depth":0.17},
  },
  {
    line: [[0.397,5.454],[-3.927,3.835]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.06,0.72],[5.14,7.36,0.58],[8.26,10.48,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-83-amsterdam",
  name: "Bloemstraat 83 (Amsterdam)",
  description: "Bloemstraat 83 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
