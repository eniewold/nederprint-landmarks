// Kerkstraat 411 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178091",
  origin: [121807.88,486261.56],
  groundHeight: 44.494,
  groundSamplePoints: [[2.58,-8.378],[3.465,-8.098],[1.695,-8.657],[2.897,-9.379]],
  groundNapM: 1.504,
  parts: [
  {
    vertices: [
      [0.404,-7.65,-0.55],
      [-4.024,7.141,-0.55],
      [-1.688,7.846,-0.55],
      [-1.115,6.046,-0.55],
      [0.079,6.402,-0.55],
      [3.945,-6.531,-0.55],
      [0.567,4.769,-0.55],
      [-3.136,4.175,-0.55],
      [-1.115,6.046,13.608],
      [-1.688,7.846,13.673],
      [0.079,6.402,13.622],
      [-4.024,7.141,13.646],
      [-3.136,4.175,13.538],
      [0.567,4.769,16.678],
      [0.567,4.769,13.562],
      [-1.776,3.556,13.517],
      [-1.776,3.556,16.457],
      [3.945,-6.531,16.479],
      [0.404,-7.65,16.173],
      [-3.136,4.175,16.381],
    ],
    faces: [
      [6,5,0],
      [3,1,2],
      [3,4,6],
      [6,0,7],
      [1,3,7],
      [3,6,7],
      [2,9,8],
      [8,3,2],
      [3,8,4],
      [10,4,8],
      [12,1,7],
      [1,12,11],
      [1,11,2],
      [9,2,11],
      [15,16,14],
      [13,14,16],
      [14,13,17],
      [5,6,14],
      [14,17,5],
      [18,0,5],
      [5,17,18],
      [12,19,15],
      [16,15,19],
      [4,10,14],
      [14,6,4],
      [12,7,0],
      [12,18,19],
      [18,12,0],
      [12,15,8],
      [9,11,8],
      [14,10,8],
      [12,8,11],
      [14,8,15],
      [17,13,16],
      [19,18,16],
      [17,16,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.403,-7.65],[3.944,-6.531]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.54,0.72],[4.62,6.68,0.58],[7.58,9.65,0.58],[10.55,12.61,0.58],[13.51,15.57,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 16.21,
    sill: true,
    ledge: 4.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-411-amsterdam",
  name: "Kerkstraat 411 (Amsterdam)",
  description: "Kerkstraat 411 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01315/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
