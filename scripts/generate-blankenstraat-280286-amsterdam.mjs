// Blankenstraat 280–286 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180871",
  origin: [123873.56,486989.18],
  groundHeight: 43.947,
  groundSamplePoints: [[-4.171,4.089],[-3.373,4.882],[-4.97,3.297],[-4.911,4.835]],
  groundNapM: 0.957,
  parts: [
  {
    vertices: [
      [-4.768,1.499,-0.55],
      [-4.455,1.729,-0.55],
      [-4.544,1.819,-0.55],
      [-1.622,4.717,-0.55],
      [4.111,-0.862,-0.55],
      [4.799,-1.554,-0.55],
      [1.633,-4.731,-0.55],
      [1.845,1.343,-0.55],
      [-1.397,-1.782,-0.55],
      [1.633,-4.731,12.939],
      [4.799,-1.554,13.033],
      [4.111,-0.862,13.94],
      [-1.622,4.717,13.498],
      [-4.544,1.819,13.53],
      [-1.397,-1.782,16.87],
      [1.845,1.343,16.881],
      [-4.768,1.499,13.581],
      [-4.455,1.729,13.618],
    ],
    faces: [
      [1,2,3],
      [6,4,5],
      [4,6,8],
      [8,0,1],
      [1,3,7],
      [4,8,7],
      [8,1,7],
      [5,10,9],
      [9,6,5],
      [4,11,10],
      [10,5,4],
      [2,13,12],
      [12,3,2],
      [9,8,6],
      [8,9,14],
      [7,15,11],
      [11,4,7],
      [3,12,7],
      [15,7,12],
      [16,0,8],
      [8,14,16],
      [13,2,1],
      [1,17,13],
      [0,16,1],
      [17,1,16],
      [17,16,14],
      [12,13,17],
      [14,15,17],
      [12,17,15],
      [10,11,9],
      [14,9,11],
      [15,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.623,4.716],[-4.818,1.546]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.52,3.26,0.72],[4.44,6.68,0.65],[7.43,9.67,0.65],[10.68,12.92,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.84,
    sill: false,
    ledge: 3.8,
  },
  {
    line: [[1.633,-4.732],[4.798,-1.556]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.17,0.72],[4.36,6.49,0.65],[7.5,9.63,0.65],[10.64,12.77,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-280286-amsterdam",
  name: "Blankenstraat 280–286 (Amsterdam)",
  description: "Blankenstraat 280–286 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00049/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
