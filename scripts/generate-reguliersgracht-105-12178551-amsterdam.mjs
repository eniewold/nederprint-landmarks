// Reguliersgracht 105 · pand 178551 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178551",
  origin: [121570.75,485961.55],
  groundHeight: 43.497,
  groundSamplePoints: [[-4.136,-0.613],[-4.069,-2.605],[-4.204,1.379],[-5.186,-0.648]],
  groundNapM: 0.507,
  parts: [
  {
    vertices: [
      [-2.923,3.43,-0.55],
      [2.614,4.226,-0.55],
      [3.138,-2.894,-0.55],
      [-2.652,-4.538,-0.55],
      [-0.017,-3.79,-0.55],
      [-0.441,3.787,-0.55],
      [1.197,-3.445,-0.55],
      [-0.441,3.787,14.115],
      [-0.441,3.787,13.814],
      [-0.43,3.583,13.816],
      [-0.43,3.583,14.172],
      [3.138,-2.894,10.053],
      [2.614,4.226,8.322],
      [-2.923,3.43,9.185],
      [-2.652,-4.538,8.915],
      [-0.017,-3.79,13.868],
      [1.197,-3.445,13.838],
      [-0.237,3.594,13.811],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,6],
      [5,4,0],
      [4,5,6],
      [7,8,9],
      [9,10,7],
      [1,12,2],
      [11,2,12],
      [14,0,3],
      [0,14,13],
      [0,13,5],
      [8,5,13],
      [14,3,4],
      [4,15,14],
      [11,6,2],
      [6,11,16],
      [16,4,6],
      [4,16,15],
      [8,7,12],
      [1,5,12],
      [8,12,5],
      [10,9,17],
      [13,15,9],
      [9,8,13],
      [15,13,14],
      [15,16,9],
      [17,9,16],
      [12,7,17],
      [16,11,17],
      [10,17,7],
      [12,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.922,3.417],[-2.652,-4.551]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.84,0.72],[4.92,6.78,0.58],[7.63,9.49,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 9.91,
    sill: true,
    ledge: 4.08,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-105-12178551-amsterdam",
  name: "Reguliersgracht 105 · pand 178551",
  description: "De gevel aan de waterzijde is circa 7,97 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00711/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
