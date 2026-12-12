// Leidsegracht 34 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174681",
  origin: [120738.78,486671.88],
  groundHeight: 44.197,
  groundSamplePoints: [[2.248,-3.955],[4.046,-2.93],[0.45,-4.98],[2.768,-4.867]],
  groundNapM: 1.207,
  parts: [
  {
    vertices: [
      [-5.153,0.729,-0.55],
      [1.992,4.8,-0.55],
      [5.177,-0.747,-0.55],
      [-2.016,-4.847,-0.55],
      [-0.337,3.473,-0.55],
      [3.308,2.508,-0.55],
      [3.62,1.965,-0.55],
      [-3.905,-1.488,-0.55],
      [1.992,4.8,5.451],
      [-0.337,3.473,5.492],
      [0.255,1.708,12.334],
      [0.255,1.708,5.496],
      [-0.337,3.473,9.458],
      [-2.016,-4.847,10.886],
      [5.177,-0.747,11.07],
      [-5.153,0.729,9.763],
      [3.308,2.508,5.447],
      [-3.905,-1.488,13.741],
      [-3.905,-1.488,15.014],
      [-1.627,-0.824,14.475],
      [3.62,1.965,14.42],
      [3.308,2.508,13.441],
    ],
    faces: [
      [6,2,3],
      [7,0,4],
      [4,1,5],
      [7,6,3],
      [6,7,4],
      [6,4,5],
      [4,9,8],
      [8,1,4],
      [9,12,11],
      [10,11,12],
      [13,3,2],
      [2,14,13],
      [0,15,9],
      [9,4,0],
      [12,9,15],
      [1,8,16],
      [16,5,1],
      [18,19,17],
      [15,0,7],
      [7,17,15],
      [13,7,3],
      [17,13,18],
      [7,13,17],
      [16,21,20],
      [6,5,16],
      [16,20,6],
      [11,10,16],
      [21,16,10],
      [6,20,14],
      [14,2,6],
      [8,9,11],
      [11,16,8],
      [15,17,12],
      [10,12,17],
      [20,21,10],
      [19,10,17],
      [20,10,19],
      [13,14,19],
      [19,18,13],
      [20,19,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.017,-4.832],[5.176,-0.732]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.18,0.72],[5.26,7.59,0.58],[8.49,10.82,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.46,
    sill: true,
    ledge: 4.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsegracht-34-amsterdam",
  name: "Leidsegracht 34",
  description: "De gevel aan de waterzijde is circa 8,28 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02124/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
