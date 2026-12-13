// Kerkstraat 327 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178577",
  origin: [121583.5,486191.67],
  groundHeight: 44.188,
  groundSamplePoints: [[2.055,-5.543],[2.923,-5.261],[2.379,-6.542],[1.511,-6.824]],
  groundNapM: 1.198,
  parts: [
  {
    vertices: [
      [-0.1,-4.81,-0.55],
      [-3.419,4.78,-0.55],
      [-1.41,5.401,-0.55],
      [-0.452,2.63,-0.55],
      [1.038,3.059,-0.55],
      [3.374,-3.683,-0.55],
      [-2.633,2.508,-0.55],
      [-0.603,3.068,-0.55],
      [-0.603,3.068,9.771],
      [-1.41,5.401,9.724],
      [-0.603,3.068,12.007],
      [-1.594,3.086,9.771],
      [-1.594,3.086,11.998],
      [-1.474,2.633,9.781],
      [-1.474,2.633,11.999],
      [-0.1,-4.81,12.006],
      [3.374,-3.683,12.037],
      [-3.419,4.78,9.738],
      [1.038,3.059,12.021],
      [-0.452,2.63,12.008],
      [-2.633,2.508,9.784],
      [-2.633,2.508,11.989],
    ],
    faces: [
      [3,4,5],
      [3,0,6],
      [6,1,2],
      [6,7,3],
      [0,3,5],
      [7,6,2],
      [2,9,7],
      [8,7,9],
      [11,12,8],
      [10,8,12],
      [12,11,13],
      [13,14,12],
      [15,0,5],
      [5,16,15],
      [1,17,9],
      [9,2,1],
      [3,19,4],
      [18,4,19],
      [4,18,5],
      [16,5,18],
      [8,10,19],
      [3,7,8],
      [8,19,3],
      [17,1,6],
      [6,20,17],
      [20,6,0],
      [20,15,21],
      [15,20,0],
      [20,21,13],
      [14,13,21],
      [9,17,11],
      [11,8,9],
      [20,13,11],
      [20,11,17],
      [10,12,14],
      [16,18,19],
      [21,15,14],
      [19,10,14],
      [16,19,15],
      [19,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.099,-4.823],[3.375,-3.695]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,4.07,0.72],[5.15,7.65,0.58],[8.55,11.05,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.97,
    sill: true,
    ledge: 4.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-327-amsterdam",
  name: "Kerkstraat 327 (Amsterdam)",
  description: "Kerkstraat 327 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02274/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
