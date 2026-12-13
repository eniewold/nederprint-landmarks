// Willemsstraat 151 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172688",
  origin: [120610.55,488216.62],
  groundHeight: 43.431,
  groundSamplePoints: [[-3.951,-0.939],[-4.255,0.343],[-3.647,-2.221],[-4.972,-1.182]],
  groundNapM: 0.441,
  parts: [
  {
    vertices: [
      [-3.201,1.763,-0.55],
      [-3.103,1.784,-0.55],
      [-3.146,1.97,-0.55],
      [2.042,3.202,-0.55],
      [3.01,-0.878,-0.55],
      [3.226,-1.934,-0.55],
      [-2.029,-3.182,-0.55],
      [0.648,-2.546,-0.55],
      [-0.584,2.579,-0.55],
      [0.648,-2.546,11.678],
      [3.226,-1.934,8.009],
      [3.01,-0.878,7.957],
      [2.042,3.202,7.93],
      [-0.584,2.579,11.667],
      [-2.029,-3.182,7.73],
      [-3.146,1.97,7.887],
      [-3.103,1.784,7.885],
      [-3.201,1.763,7.742],
    ],
    faces: [
      [4,5,7],
      [1,6,0],
      [1,2,8],
      [8,3,4],
      [6,1,7],
      [7,8,4],
      [8,7,1],
      [10,7,5],
      [7,10,9],
      [3,12,4],
      [11,4,12],
      [8,13,12],
      [12,3,8],
      [4,11,5],
      [10,5,11],
      [14,6,7],
      [7,9,14],
      [2,15,8],
      [13,8,15],
      [16,2,1],
      [2,16,15],
      [0,17,1],
      [16,1,17],
      [14,0,6],
      [0,14,17],
      [13,9,11],
      [11,12,13],
      [10,11,9],
      [16,14,9],
      [16,13,15],
      [14,16,17],
      [13,16,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.245,1.936],[-2.029,-3.192]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.52,0.572],[5.6,7.81,0.572]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.45,
    sill: true,
    ledge: 5.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-151-12172688-amsterdam",
  name: "Willemsstraat 151 (Amsterdam)",
  description: "Willemsstraat 151 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
