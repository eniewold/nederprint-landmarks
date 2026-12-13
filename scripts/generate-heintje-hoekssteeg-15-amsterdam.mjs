// Heintje Hoekssteeg 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171502",
  origin: [121753.98,487606.59],
  groundHeight: 44.363,
  groundSamplePoints: [[3.305,6.273],[4.339,5.771],[2.271,6.774],[3.763,7.217]],
  groundNapM: 1.373,
  parts: [
  {
    vertices: [
      [-0.78,-6.198,-0.55],
      [-4.75,-3.947,-0.55],
      [0.649,6.064,-0.55],
      [0.772,5.997,-0.55],
      [0.824,6.094,-0.55],
      [4.784,4.059,-0.55],
      [3.277,1.222,-0.55],
      [2.931,5.011,-0.55],
      [-2.618,-5.156,-0.55],
      [-2.618,-5.156,10.824],
      [-0.78,-6.198,7.699],
      [3.277,1.222,7.748],
      [0.824,6.094,7.387],
      [0.772,5.997,7.386],
      [2.931,5.011,10.907],
      [-4.75,-3.947,7.181],
      [4.784,4.059,7.824],
      [0.649,6.064,7.177],
    ],
    faces: [
      [3,4,7],
      [7,5,6],
      [6,0,8],
      [6,1,2],
      [3,7,6],
      [1,6,8],
      [2,3,6],
      [10,8,0],
      [8,10,9],
      [6,11,10],
      [10,0,6],
      [13,4,3],
      [4,13,12],
      [4,12,7],
      [14,7,12],
      [15,1,8],
      [8,9,15],
      [5,16,11],
      [11,6,5],
      [7,14,16],
      [16,5,7],
      [2,17,3],
      [13,3,17],
      [17,2,1],
      [1,15,17],
      [13,14,12],
      [13,17,15],
      [15,14,13],
      [14,15,9],
      [11,16,14],
      [9,10,11],
      [11,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.751,-3.95],[-0.746,-6.206]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.48,0.72],[5.56,7.73,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.37,
    sill: true,
    ledge: 5.0,
    top: {"center":2.3,"width":3.52,"peak":10.76,"eave":8.22,"form":"tuit","depth":0.17},
  },
  {
    line: [[4.784,4.055],[0.648,6.061]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.56,0.72],[5.64,7.88,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "heintje-hoekssteeg-15-amsterdam",
  name: "Heintje Hoekssteeg 15 (Amsterdam)",
  description: "Heintje Hoekssteeg 15 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003362?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
