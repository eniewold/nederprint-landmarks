// Walenpleintje 161 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178641",
  origin: [121614.68,487128.37],
  groundHeight: 43.836,
  groundSamplePoints: [[3.268,-1.454],[4.017,0.263],[2.519,-3.17],[4.23,-1.874]],
  groundNapM: 0.846,
  parts: [
  {
    vertices: [
      [0.532,-4.346,-0.55],
      [-3.568,-2.503,-0.55],
      [-0.481,4.369,-0.55],
      [3.53,2.52,-0.55],
      [1.614,3.402,-0.55],
      [-1.548,-3.411,-0.55],
      [3.53,2.52,8.128],
      [1.614,3.402,11.607],
      [-0.481,4.369,7.758],
      [-3.568,-2.503,8.004],
      [-1.548,-3.411,11.699],
      [0.532,-4.346,7.938],
    ],
    faces: [
      [5,3,0],
      [5,1,2],
      [3,5,4],
      [4,5,2],
      [4,7,6],
      [6,3,4],
      [8,2,1],
      [1,9,8],
      [9,1,5],
      [5,10,9],
      [3,6,11],
      [11,0,3],
      [11,5,0],
      [5,11,10],
      [2,8,4],
      [7,4,8],
      [6,7,10],
      [10,11,6],
      [7,8,9],
      [9,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.529,2.519],[-0.481,4.369]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.15,0.72],[4.23,5.82,0.58],[6.72,8.31,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.95,
    sill: true,
    ledge: 3.67,
    top: {"center":2.21,"width":3.34,"peak":11.46,"eave":8.8,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "walenpleintje-161-amsterdam",
  name: "Walenpleintje 161 (Amsterdam)",
  description: "Walenpleintje 161 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005537?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
