// Nieuwe Spaarpotsteeg 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180267",
  origin: [121184.43,487588.98],
  groundHeight: 43.706,
  groundSamplePoints: [[-2.205,-4.353],[-1.542,-4.611],[-2.867,-4.096],[-2.585,-5.332]],
  groundNapM: 0.716,
  parts: [
  {
    vertices: [
      [0.425,3.638,-0.55],
      [3.034,2.535,-0.55],
      [-0.389,-3.623,-0.55],
      [-3.039,-2.594,-0.55],
      [-2.315,-1.294,-0.55],
      [2.639,2.702,-0.55],
      [-1.342,-3.253,-0.55],
      [0.425,3.638,6.369],
      [-2.315,-1.294,6.323],
      [-0.876,-2.449,7.41],
      [-0.876,-2.449,6.357],
      [-2.315,-1.294,7.266],
      [-0.389,-3.623,8.036],
      [3.034,2.535,8.853],
      [-3.039,-2.594,7.166],
      [2.639,2.702,6.42],
      [2.639,2.702,8.564],
      [-0.876,-2.449,7.464],
      [-1.182,-2.898,7.369],
      [-1.342,-3.253,7.346],
    ],
    faces: [
      [4,0,5],
      [5,1,2],
      [4,6,3],
      [2,4,5],
      [4,2,6],
      [8,0,4],
      [0,8,7],
      [8,11,10],
      [9,10,11],
      [1,13,12],
      [12,2,1],
      [8,4,3],
      [8,14,11],
      [14,8,3],
      [15,16,13],
      [1,5,15],
      [15,13,1],
      [17,9,18],
      [14,3,6],
      [6,19,14],
      [19,6,2],
      [2,12,19],
      [0,7,5],
      [15,5,7],
      [9,15,10],
      [15,17,16],
      [17,15,9],
      [11,14,18],
      [18,9,11],
      [19,18,14],
      [7,8,10],
      [10,15,7],
      [12,13,17],
      [18,19,12],
      [16,17,13],
      [17,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.04,-2.58],[-0.391,-3.61]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.87,0.72],[4.95,6.59,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.23,
    sill: true,
    ledge: 4.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-spaarpotsteeg-3-amsterdam",
  name: "Nieuwe Spaarpotsteeg 3 (Amsterdam)",
  description: "Nieuwe Spaarpotsteeg 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004679?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
