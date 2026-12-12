// De Rijpgracht 41 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012062141",
  origin: [119130.58,487806.98],
  groundHeight: 43.502,
  groundSamplePoints: [[-1.42,6.442],[0.096,6.775],[-2.937,6.108],[-1.646,7.467]],
  groundNapM: 0.512,
  parts: [
  {
    vertices: [
      [4.14,-4.476,-0.55],
      [-1.886,-5.802,-0.55],
      [-4.165,4.448,-0.55],
      [1.902,5.783,-0.55],
      [-3.619,1.997,-0.55],
      [2.436,3.335,-0.55],
      [2.736,1.964,-0.55],
      [3.205,-0.186,-0.55],
      [-2.782,-1.767,-0.55],
      [-3.307,0.592,-0.55],
      [-4.165,4.448,12.661],
      [-3.619,1.997,16.981],
      [-3.307,0.592,14.612],
      [-2.782,-1.767,12.486],
      [-2.782,-1.767,14.544],
      [3.205,-0.186,12.651],
      [3.205,-0.186,14.597],
      [1.902,5.783,12.659],
      [-1.886,-5.802,12.462],
      [4.14,-4.476,12.626],
      [2.736,1.964,14.659],
      [2.436,3.335,16.969],
    ],
    faces: [
      [5,2,3],
      [0,8,7],
      [8,0,1],
      [6,4,5],
      [2,5,4],
      [9,7,8],
      [4,6,9],
      [7,9,6],
      [10,2,4],
      [4,11,10],
      [13,9,8],
      [13,14,12],
      [9,13,12],
      [14,13,15],
      [15,16,14],
      [2,10,17],
      [17,3,2],
      [18,1,0],
      [0,19,18],
      [18,8,1],
      [8,18,13],
      [12,4,9],
      [4,12,11],
      [7,15,19],
      [19,0,7],
      [6,20,15],
      [15,7,6],
      [16,15,20],
      [3,17,5],
      [21,5,17],
      [5,21,20],
      [20,6,5],
      [13,18,19],
      [19,15,13],
      [12,14,16],
      [16,20,12],
      [10,11,17],
      [21,17,11],
      [12,21,11],
      [21,12,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.903,5.79],[-4.164,4.456]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,2.92,0.72],[4.11,6.26,0.65],[7.27,9.43,0.65],[10.44,12.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.52,
    sill: false,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-41-amsterdam",
  name: "De Rijpgracht 41",
  description: "De gevel aan de waterzijde is circa 6,21 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00735/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
