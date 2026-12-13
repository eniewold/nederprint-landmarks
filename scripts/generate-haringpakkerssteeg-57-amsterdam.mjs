// Haringpakkerssteeg 5–7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178326",
  origin: [121625.95,487780.77],
  groundHeight: 44.437,
  groundSamplePoints: [[2.883,6.057],[1.985,7.063],[3.783,5.051],[3.666,6.757]],
  groundNapM: 1.447,
  parts: [
  {
    vertices: [
      [0.211,-6.369,-0.55],
      [-3.314,-5.055,-0.55],
      [-2.508,-2.945,-0.55],
      [-3.542,-2.548,-0.55],
      [-3.141,-1.499,-0.55],
      [-1.77,1.863,-0.55],
      [0.08,7.171,-0.55],
      [3.676,3.148,-0.55],
      [1.807,5.239,-0.55],
      [0.08,7.171,10.597],
      [-1.77,1.863,11.939],
      [1.807,5.239,13.962],
      [-3.141,-1.499,12.548],
      [-3.542,-2.548,12.77],
      [-2.508,-2.945,14.276],
      [-2.508,-2.945,14.457],
      [-2.458,-2.997,14.37],
      [-3.314,-5.055,14.225],
      [0.211,-6.369,9.365],
      [3.676,3.148,10.609],
    ],
    faces: [
      [2,7,0],
      [0,1,2],
      [2,3,4],
      [5,6,8],
      [5,7,2],
      [2,4,5],
      [7,5,8],
      [9,6,5],
      [5,10,9],
      [6,9,8],
      [11,8,9],
      [12,4,3],
      [3,13,12],
      [13,3,2],
      [2,14,13],
      [10,5,4],
      [4,12,10],
      [15,16,14],
      [17,2,1],
      [14,17,15],
      [2,17,14],
      [7,19,18],
      [18,0,7],
      [18,1,0],
      [1,18,17],
      [8,11,19],
      [19,7,8],
      [10,11,9],
      [14,12,13],
      [10,16,11],
      [12,14,10],
      [16,10,14],
      [18,19,16],
      [15,17,16],
      [11,16,19],
      [18,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.675,3.146],[0.079,7.169]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.68,0.584],[3.87,5.51,0.584],[6.52,8.16,0.584],[9.17,10.81,0.584]],
    depth: 0.26,
    arch: 0,
    crown: 11.45,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "haringpakkerssteeg-57-amsterdam",
  name: "Haringpakkerssteeg 5–7 (Amsterdam)",
  description: "Haringpakkerssteeg 5–7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003338?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
