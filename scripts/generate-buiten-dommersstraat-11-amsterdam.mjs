// Buiten Dommersstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176644",
  origin: [120906.36,488520.24],
  groundHeight: 44.974,
  groundSamplePoints: [[-4.887,4.794],[-4.304,5.441],[-5.469,4.146],[-5.667,5.496]],
  groundNapM: 1.984,
  parts: [
  {
    vertices: [
      [-5.049,2.6,-0.55],
      [-2.717,5.188,-0.55],
      [3.459,-0.564,-0.55],
      [2.288,-1.887,-0.55],
      [5.298,-4.718,-0.55],
      [4.029,-6.02,-0.55],
      [-2.717,5.188,9.276],
      [-5.049,2.6,9.349],
      [4.029,-6.02,9.402],
      [5.298,-4.718,9.365],
      [2.288,-1.887,9.347],
      [3.459,-0.564,9.31],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,1,0],
      [0,7,6],
      [4,9,5],
      [8,5,9],
      [3,10,4],
      [9,4,10],
      [2,11,3],
      [10,3,11],
      [1,6,2],
      [11,2,6],
      [7,0,5],
      [5,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.718,5.185],[-5.048,2.596]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.87,0.72],[4.06,5.83,0.65],[6.84,8.62,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.26,
    sill: false,
    ledge: 3.39,
  },
  {
    line: [[5.299,-4.721],[2.289,-1.891]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.89,0.72],[4.08,5.88,0.65],[6.89,8.68,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-dommersstraat-11-amsterdam",
  name: "Buiten Dommersstraat 11 (Amsterdam)",
  description: "Buiten Dommersstraat 11 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track07_Sphere_00034/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003035?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
