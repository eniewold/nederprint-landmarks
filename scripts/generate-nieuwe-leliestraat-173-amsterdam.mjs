// Nieuwe Leliestraat 173 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174744",
  origin: [120326.12,487535.37],
  groundHeight: 43.393,
  groundSamplePoints: [[-1.544,4.443],[-0.657,4.726],[-2.431,4.159],[-1.864,5.443]],
  groundNapM: 0.403,
  parts: [
  {
    vertices: [
      [2.895,-2.53,-0.55],
      [-0.594,-3.792,-0.55],
      [-2.902,2.58,-0.55],
      [0.645,3.714,-0.55],
      [2.627,-1.786,-0.55],
      [-0.854,-3.075,-0.55],
      [-1.929,2.892,-0.55],
      [-0.854,-3.075,7.377],
      [-0.854,-3.075,7.775],
      [-0.69,-3.015,7.868],
      [0.149,-2.704,8.343],
      [0.149,-2.704,10.383],
      [-2.902,2.58,7.505],
      [-1.929,2.892,10.374],
      [-0.594,-3.792,7.88],
      [2.895,-2.53,9.854],
      [0.645,3.714,10.352],
      [2.627,-1.786,9.746],
      [2.627,-1.786,10.361],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [5,2,6],
      [4,6,3],
      [4,5,6],
      [8,9,7],
      [10,11,9],
      [7,2,5],
      [2,7,12],
      [2,12,6],
      [13,6,12],
      [7,5,1],
      [7,14,8],
      [14,7,1],
      [14,1,0],
      [0,15,14],
      [6,13,16],
      [16,3,6],
      [11,10,17],
      [17,18,11],
      [3,16,17],
      [17,4,3],
      [18,17,16],
      [4,17,0],
      [15,0,17],
      [9,12,7],
      [12,9,11],
      [12,11,13],
      [13,11,16],
      [18,16,11],
      [8,14,9],
      [17,10,15],
      [9,14,10],
      [15,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.641,3.724],[-2.907,2.59]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.06,0.72],[4.25,6.21,0.65],[7.22,9.18,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.82,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-173-amsterdam",
  name: "Nieuwe Leliestraat 173 (Amsterdam)",
  description: "Nieuwe Leliestraat 173 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00118/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
