// Blankenstraat 119 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180855",
  origin: [123863.82,487008.41],
  groundHeight: 43.919,
  groundSamplePoints: [[3.959,-3.887],[4.755,-3.096],[3.163,-4.678],[4.699,-4.632]],
  groundNapM: 0.929,
  parts: [
  {
    vertices: [
      [1.415,-4.51,-0.55],
      [-4.809,1.709,-0.55],
      [-3.263,3.247,-0.55],
      [-2.696,2.682,-0.55],
      [-1.059,4.311,-0.55],
      [4.599,-1.346,-0.55],
      [-2.627,2.752,-0.55],
      [3.018,-2.917,-0.55],
      [-4.314,1.215,-0.55],
      [-1.059,4.311,12.596],
      [-2.627,2.752,11.695],
      [-2.627,2.752,15.813],
      [-2.696,2.682,11.696],
      [-3.263,3.247,11.639],
      [-4.809,1.709,11.658],
      [-4.314,1.215,11.708],
      [-2.491,2.616,11.708],
      [-2.491,2.616,15.814],
      [-4.314,1.215,12.446],
      [1.415,-4.51,12.513],
      [4.599,-1.346,12.603],
      [3.018,-2.917,15.848],
    ],
    faces: [
      [7,6,4],
      [4,5,7],
      [3,0,8],
      [8,1,2],
      [6,7,3],
      [8,2,3],
      [0,3,7],
      [10,11,9],
      [4,6,10],
      [10,9,4],
      [2,13,3],
      [12,3,13],
      [1,14,13],
      [13,2,1],
      [14,1,8],
      [8,15,14],
      [10,6,3],
      [3,12,10],
      [11,10,16],
      [16,17,11],
      [15,18,16],
      [17,16,18],
      [15,8,0],
      [15,19,18],
      [19,15,0],
      [4,9,5],
      [20,5,9],
      [19,0,7],
      [7,21,19],
      [20,7,5],
      [7,20,21],
      [13,14,15],
      [16,10,12],
      [12,13,15],
      [15,16,12],
      [21,17,18],
      [18,19,21],
      [11,17,9],
      [20,9,21],
      [17,21,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.415,-4.512],[4.599,-1.347]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.91,0.72],[4.43,6.49,0.58],[7.39,9.44,0.58],[10.34,12.4,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.32,
    sill: true,
    ledge: 4.15,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-119-amsterdam",
  name: "Blankenstraat 119 (Amsterdam)",
  description: "Blankenstraat 119 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00047/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
