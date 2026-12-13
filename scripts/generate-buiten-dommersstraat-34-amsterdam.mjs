// Buiten Dommersstraat 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176653",
  origin: [120887.41,488522.29],
  groundHeight: 45.036,
  groundSamplePoints: [[-3.199,3.001],[-3.882,2.287],[-2.515,3.715],[-3.957,3.727]],
  groundNapM: 2.046,
  parts: [
  {
    vertices: [
      [-3.591,0.642,-0.55],
      [-0.856,3.499,-0.55],
      [3.573,-0.588,-0.55],
      [1.629,-2.693,-0.55],
      [1.6,-2.724,-0.55],
      [0.858,-3.527,-0.55],
      [-2.163,2.135,-0.55],
      [2.204,-2.07,-0.55],
      [-0.856,3.499,7.205],
      [-2.163,2.135,10.068],
      [3.573,-0.588,7.074],
      [-3.591,0.642,6.568],
      [0.858,-3.527,6.77],
      [2.204,-2.07,10.131],
      [1.629,-2.693,8.695],
      [1.6,-2.724,8.622],
    ],
    faces: [
      [4,5,0],
      [2,6,1],
      [6,2,7],
      [6,3,4],
      [6,4,0],
      [6,7,3],
      [8,1,6],
      [6,9,8],
      [1,8,10],
      [10,2,1],
      [11,0,5],
      [5,12,11],
      [11,6,0],
      [6,11,9],
      [2,10,7],
      [13,7,10],
      [7,13,14],
      [14,3,7],
      [4,15,12],
      [12,5,4],
      [3,14,15],
      [15,4,3],
      [10,8,13],
      [9,13,8],
      [14,13,9],
      [9,11,12],
      [9,15,14],
      [15,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.859,-3.531],[3.573,-0.591]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.21,0.72],[5.29,7.19,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.83,
    sill: true,
    ledge: 4.73,
    top: {"center":2.0,"width":2.92,"peak":10.22,"eave":7.68,"form":"tuit","depth":0.17},
  },
  {
    line: [[-0.856,3.496],[-3.591,0.639]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.27,0.72],[5.35,7.31,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-dommersstraat-34-amsterdam",
  name: "Buiten Dommersstraat 34 (Amsterdam)",
  description: "Buiten Dommersstraat 34 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track07_Sphere_00032/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003035?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
