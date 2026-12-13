// Grote Bickersstraat 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175713",
  origin: [121077.73,488615.66],
  groundHeight: 44.588,
  groundSamplePoints: [[5.629,-0.477],[5.726,0.563],[5.531,-1.517],[6.674,-0.574]],
  groundNapM: 1.598,
  parts: [
  {
    vertices: [
      [-4.071,2.483,-0.55],
      [4.479,1.733,-0.55],
      [4.091,-2.428,-0.55],
      [-4.44,-1.778,-0.55],
      [-4.226,0.706,-0.55],
      [4.322,0.053,-0.55],
      [-4.071,2.483,9.859],
      [-4.226,0.706,12.92],
      [4.479,1.733,10.002],
      [4.322,0.053,12.897],
      [-4.44,-1.778,9.185],
      [4.091,-2.428,9.166],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [0,6,1],
      [8,1,6],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [11,3,2],
      [3,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,9],
      [9,8,6],
      [11,9,7],
      [7,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.09,-2.431],[4.479,1.729]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.29,0.72],[4.48,6.66,0.65],[7.67,9.86,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.5,
    sill: false,
    ledge: 3.81,
    top: {"center":2.09,"width":3.1,"peak":12.89,"eave":10.35,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.071,2.479],[-4.441,-1.782]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.29,0.72],[4.48,6.67,0.65],[7.68,9.87,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "grote-bickersstraat-21-amsterdam",
  name: "Grote Bickersstraat 21 (Amsterdam)",
  description: "Grote Bickersstraat 21 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003764?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
