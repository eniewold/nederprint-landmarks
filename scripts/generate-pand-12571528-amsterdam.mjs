// Pand 12571528 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571528",
  origin: [121431.56,486776.88],
  groundHeight: 44.376,
  groundSamplePoints: [[2.483,-3.705],[3.605,-3.003],[1.362,-4.408],[3.041,-4.595]],
  groundNapM: 1.386,
  parts: [
  {
    vertices: [
      [4.009,-1.152,-0.55],
      [-0.476,-3.962,-0.55],
      [-4.097,0.856,-0.55],
      [0.606,4.102,-0.55],
      [3.494,-1.474,-0.55],
      [1.894,-2.477,-0.55],
      [0.283,-3.486,-0.55],
      [-3.198,1.476,-0.55],
      [-1.603,2.577,-0.55],
      [-0.051,3.648,-0.55],
      [1.894,-2.477,15.648],
      [3.494,-1.474,12.522],
      [-4.097,0.856,12.417],
      [-0.476,-3.962,12.507],
      [4.009,-1.152,12.579],
      [0.606,4.102,12.593],
      [-0.051,3.648,12.519],
      [-1.603,2.577,15.642],
      [0.283,-3.486,12.596],
      [-3.198,1.476,12.526],
    ],
    faces: [
      [1,7,6],
      [7,1,2],
      [3,4,9],
      [4,3,0],
      [8,6,7],
      [5,9,4],
      [6,8,5],
      [9,5,8],
      [11,5,4],
      [5,11,10],
      [12,2,1],
      [1,13,12],
      [3,15,14],
      [14,0,3],
      [9,16,3],
      [15,3,16],
      [11,4,0],
      [0,14,11],
      [8,17,16],
      [16,9,8],
      [13,1,6],
      [6,18,13],
      [2,12,7],
      [19,7,12],
      [7,19,8],
      [17,8,19],
      [18,6,5],
      [5,10,18],
      [15,16,11],
      [11,14,15],
      [13,18,19],
      [19,12,13],
      [10,17,19],
      [19,18,10],
      [11,16,17],
      [17,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.476,-3.966],[4.009,-1.156]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.81,2.62,0.574],[3.81,5.14,0.574],[6.15,7.48,0.574],[8.49,9.82,0.574],[10.83,12.16,0.574]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12571528-amsterdam",
  name: "Pand 12571528 (Amsterdam)",
  description: "Pand 12571528 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03303/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
