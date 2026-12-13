// Willemsstraat 222 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172760",
  origin: [120589.46,488239.77],
  groundHeight: 43.189,
  groundSamplePoints: [[1.637,-7.0],[2.677,-6.758],[0.596,-7.243],[1.875,-8.023]],
  groundNapM: 0.199,
  parts: [
  {
    vertices: [
      [-3.42,5.195,-0.55],
      [0.741,6.166,-0.55],
      [3.341,-4.899,-0.55],
      [3.128,-4.959,-0.55],
      [3.195,-5.251,-0.55],
      [-0.751,-6.17,-0.55],
      [2.049,0.601,-0.55],
      [-2.112,-0.376,-0.55],
      [2.049,0.601,14.184],
      [0.741,6.166,9.674],
      [-2.112,-0.376,14.256],
      [-0.751,-6.17,9.363],
      [-3.42,5.195,9.741],
      [3.195,-5.251,9.287],
      [3.128,-4.959,9.533],
      [3.341,-4.899,9.538],
    ],
    faces: [
      [6,2,3],
      [3,4,5],
      [1,7,0],
      [7,1,6],
      [7,3,5],
      [3,7,6],
      [1,9,6],
      [8,6,9],
      [11,7,5],
      [7,11,10],
      [12,0,7],
      [7,10,12],
      [0,12,9],
      [9,1,0],
      [13,5,4],
      [5,13,11],
      [3,14,13],
      [13,4,3],
      [14,3,2],
      [2,15,14],
      [6,8,15],
      [15,2,6],
      [10,8,9],
      [9,12,10],
      [11,13,14],
      [8,10,14],
      [14,15,8],
      [11,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.751,-6.17],[3.412,-5.201]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.47,0.72],[4.55,6.35,0.58],[7.25,9.06,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.7,
    sill: true,
    ledge: 3.99,
  },
  {
    line: [[0.742,6.165],[-3.419,5.195]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.62,0.72],[4.7,6.62,0.58],[7.52,9.43,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-222-amsterdam",
  name: "Willemsstraat 222 (Amsterdam)",
  description: "Willemsstraat 222 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00205/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
