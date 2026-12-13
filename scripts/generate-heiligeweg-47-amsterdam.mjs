// Heiligeweg 47 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175807",
  origin: [121169.78,486736.79],
  groundHeight: 44.335,
  groundSamplePoints: [[-3.956,6.986],[-2.793,7.646],[-5.119,6.326],[-4.474,7.899]],
  groundNapM: 1.345,
  parts: [
  {
    vertices: [
      [-5.092,4.683,-0.55],
      [-1.307,6.826,-0.55],
      [-1.358,6.914,-0.55],
      [-0.963,7.137,-0.55],
      [5.591,-4.427,-0.55],
      [0.894,-7.04,-0.55],
      [-5.613,4.497,-0.55],
      [-5.143,4.77,-0.55],
      [-1.307,6.826,13.259],
      [-5.092,4.683,13.3],
      [-1.358,6.914,13.261],
      [-0.963,7.137,13.256],
      [5.591,-4.427,13.002],
      [0.894,-7.04,13.054],
      [-5.143,4.77,13.302],
      [-5.613,4.497,13.307],
    ],
    faces: [
      [1,2,3],
      [0,4,5],
      [0,6,7],
      [4,1,3],
      [6,0,5],
      [4,0,1],
      [0,9,8],
      [8,1,0],
      [8,2,1],
      [2,8,10],
      [2,10,11],
      [11,3,2],
      [3,11,12],
      [12,4,3],
      [12,5,4],
      [5,12,13],
      [7,14,9],
      [9,0,7],
      [6,15,14],
      [14,7,6],
      [13,6,5],
      [6,13,15],
      [9,14,15],
      [11,10,8],
      [13,12,9],
      [9,15,13],
      [11,8,12],
      [8,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.964,7.132],[-5.615,4.492]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.12,0.579],[4.31,6.4,0.579],[7.41,9.49,0.579],[10.5,12.58,0.579]],
    depth: 0.41,
    arch: 0,
    crown: 13.22,
    sill: false,
    ledge: 3.64,
  },
  {
    line: [[0.892,-7.044],[5.589,-4.431]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.06,0.582],[4.25,6.28,0.582],[7.29,9.31,0.582],[10.32,12.34,0.582]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "heiligeweg-47-amsterdam",
  name: "Heiligeweg 47 (Amsterdam)",
  description: "Heiligeweg 47 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track02_Sphere_00201/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003360?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
