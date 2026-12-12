// Wethouder De Vriesplantsoen 51 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012063703",
  origin: [128127.97,478546.11],
  groundHeight: 42.113,
  groundSamplePoints: [[1.363,8.367],[0.861,8.366],[1.865,8.368],[1.361,9.417]],
  groundNapM: -0.877,
  parts: [
  {
    vertices: [
      [-0.346,4.105,-0.55],
      [0.364,4.815,-0.55],
      [0.361,7.003,-0.55],
      [2.37,7.008,-0.55],
      [2.399,-5.497,-0.55],
      [-2.703,-5.497,-0.55],
      [-2.707,4.103,-0.55],
      [0.077,4.528,-0.55],
      [2.376,4.563,-0.55],
      [2.391,-2.017,-0.55],
      [-2.704,-2.033,-0.55],
      [2.37,7.008,2.403],
      [0.361,7.003,2.422],
      [-0.346,4.105,2.854],
      [-2.707,4.103,2.842],
      [0.077,4.528,2.435],
      [-2.704,-2.033,8.941],
      [-2.703,-5.497,5.481],
      [2.399,-5.497,5.479],
      [0.364,4.815,2.432],
      [2.391,-2.017,8.954],
      [2.376,4.563,2.414],
    ],
    faces: [
      [1,3,8],
      [10,4,5],
      [10,6,0],
      [3,1,2],
      [4,10,9],
      [9,10,0],
      [7,1,8],
      [9,0,8],
      [0,7,8],
      [2,12,11],
      [11,3,2],
      [6,14,0],
      [13,0,14],
      [15,7,0],
      [0,13,15],
      [14,6,10],
      [10,16,14],
      [17,10,5],
      [10,17,16],
      [18,5,4],
      [5,18,17],
      [19,1,7],
      [7,15,19],
      [9,20,18],
      [18,4,9],
      [12,2,1],
      [1,19,12],
      [3,11,8],
      [21,8,11],
      [8,21,9],
      [20,9,21],
      [16,17,18],
      [18,20,16],
      [19,15,21],
      [11,12,19],
      [19,21,11],
      [14,16,13],
      [21,15,13],
      [20,13,16],
      [20,21,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.37,7.019],[0.361,7.015]],
    margin: 0.16,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.73,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-de-vriesplantsoen-51-amsterdam",
  name: "Wethouder De Vriesplantsoen 51",
  description: "De gevel aan de waterzijde is circa 2,01 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_12-30-50_00330/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
