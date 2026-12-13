// Sint Jorisstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175563",
  origin: [121171.72,486639.7],
  groundHeight: 43.588,
  groundSamplePoints: [[-3.648,1.097],[-3.319,2.208],[-3.977,-0.014],[-4.655,1.396]],
  groundNapM: 0.598,
  parts: [
  {
    vertices: [
      [-1.694,2.939,-0.55],
      [3.024,1.512,-0.55],
      [1.68,-2.924,-0.55],
      [-3.01,-1.503,-0.55],
      [-1.689,2.863,-0.55],
      [-2.897,-1.128,-0.55],
      [-2.324,0.767,-0.55],
      [2.422,-0.476,-0.55],
      [-3.01,-1.503,10.247],
      [1.68,-2.924,10.176],
      [-2.222,0.741,13.455],
      [-2.222,0.741,2.896],
      [-2.897,-1.128,2.834],
      [-2.897,-1.128,10.777],
      [-2.324,0.767,13.452],
      [-2.324,0.767,2.857],
      [-1.689,2.863,10.713],
      [3.024,1.512,11.034],
      [-1.694,2.939,10.621],
      [2.422,-0.476,13.631],
    ],
    faces: [
      [5,2,3],
      [7,5,6],
      [4,0,1],
      [5,7,2],
      [7,6,4],
      [7,4,1],
      [9,3,2],
      [3,9,8],
      [13,11,12],
      [11,13,10],
      [14,15,11],
      [11,10,14],
      [15,4,6],
      [15,14,16],
      [4,15,16],
      [0,18,1],
      [17,1,18],
      [18,0,4],
      [4,16,18],
      [12,5,3],
      [12,8,13],
      [8,12,3],
      [12,6,5],
      [6,12,15],
      [7,19,9],
      [9,2,7],
      [1,17,7],
      [19,7,17],
      [12,11,15],
      [9,19,10],
      [9,13,8],
      [13,9,10],
      [16,14,10],
      [17,18,16],
      [10,19,16],
      [17,16,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.695,2.935],[-3.012,-1.508]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.11,0.72],[5.19,7.46,0.58],[8.36,10.63,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.27,
    sill: true,
    ledge: 4.63,
    top: {"center":2.32,"width":3.55,"peak":13.66,"eave":11.12,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-jorisstraat-7-amsterdam",
  name: "Sint Jorisstraat 7 (Amsterdam)",
  description: "Sint Jorisstraat 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005015?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
