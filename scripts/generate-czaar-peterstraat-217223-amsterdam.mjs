// Czaar Peterstraat 217–223 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180824",
  origin: [123965.8,487172.06],
  groundHeight: 43.952,
  groundSamplePoints: [[3.944,-4.062],[4.698,-3.306],[3.191,-4.819],[4.688,-4.803]],
  groundNapM: 0.962,
  parts: [
  {
    vertices: [
      [4.495,-1.596,-0.55],
      [1.482,-4.621,-0.55],
      [-4.182,1.102,-0.55],
      [-2.79,2.499,-0.55],
      [-3.494,3.21,-0.55],
      [-1.872,4.838,-0.55],
      [-0.87,3.826,-0.55],
      [-3.995,0.914,-0.55],
      [1.755,1.173,-0.55],
      [-1.253,-1.857,-0.55],
      [-3.494,3.21,12.982],
      [-2.79,2.499,13.035],
      [-1.872,4.838,13.022],
      [-4.182,1.102,13.001],
      [1.482,-4.621,15.639],
      [4.495,-1.596,15.632],
      [-1.253,-1.857,17.292],
      [-3.995,0.914,15.267],
      [-3.995,0.914,13.015],
      [-0.87,3.826,13.098],
      [1.755,1.173,17.289],
      [-0.87,3.826,15.349],
    ],
    faces: [
      [3,4,5],
      [3,6,8],
      [9,0,1],
      [7,2,3],
      [6,3,5],
      [0,9,8],
      [9,7,3],
      [3,8,9],
      [10,4,3],
      [3,11,10],
      [10,5,4],
      [5,10,12],
      [13,3,2],
      [3,13,11],
      [0,15,1],
      [14,1,15],
      [14,9,1],
      [9,14,16],
      [18,7,9],
      [18,16,17],
      [16,18,9],
      [13,2,7],
      [7,18,13],
      [5,12,6],
      [19,6,12],
      [19,21,20],
      [8,6,19],
      [19,20,8],
      [8,20,15],
      [15,0,8],
      [18,17,19],
      [21,19,17],
      [11,13,18],
      [12,10,11],
      [11,18,19],
      [19,12,11],
      [21,17,16],
      [16,20,21],
      [14,15,16],
      [20,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.481,-4.622],[4.495,-1.597]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.44,0.72],[4.52,6.51,0.58],[7.41,9.4,0.58],[10.3,12.29,0.58],[13.19,15.18,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.82,
    sill: true,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-217223-amsterdam",
  name: "Czaar Peterstraat 217–223 (Amsterdam)",
  description: "Czaar Peterstraat 217–223 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250130_0915_Track26_Sphere_00112/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
