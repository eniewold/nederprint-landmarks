// Lauriergracht 170 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174296",
  origin: [120274.64,487099.57],
  groundHeight: 44.18,
  groundSamplePoints: [[2.185,-5.435],[3.29,-4.99],[1.081,-5.881],[2.578,-6.409]],
  groundNapM: 1.19,
  parts: [
  {
    vertices: [
      [0.418,5.111,-0.55],
      [3.892,-3.303,-0.55],
      [0.272,-4.764,-0.55],
      [0.227,-4.655,-0.55],
      [-0.579,-4.965,-0.55],
      [-1.912,-1.859,-0.55],
      [-1.748,-1.786,-0.55],
      [-3.856,3.342,-0.55],
      [-3.159,3.63,-0.55],
      [-1.748,-1.786,13.513],
      [-1.912,-1.859,12.969],
      [-3.856,3.342,13.533],
      [-0.579,-4.965,13.113],
      [3.892,-3.303,15.787],
      [0.418,5.111,15.875],
      [-3.159,3.63,15.829],
      [0.227,-4.655,15.742],
      [0.272,-4.764,15.741],
    ],
    faces: [
      [6,4,5],
      [6,7,8],
      [6,0,1],
      [1,2,3],
      [4,6,3],
      [0,6,8],
      [1,3,6],
      [5,10,6],
      [9,6,10],
      [9,7,6],
      [7,9,11],
      [10,5,4],
      [4,12,10],
      [0,14,13],
      [13,1,0],
      [8,15,0],
      [14,0,15],
      [17,3,2],
      [3,17,16],
      [17,2,1],
      [1,13,17],
      [7,11,8],
      [15,8,11],
      [12,4,3],
      [3,16,12],
      [9,15,11],
      [9,10,12],
      [15,9,16],
      [9,12,16],
      [13,14,16],
      [16,17,13],
      [15,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.529,-5.074],[3.89,-3.292]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.41,0.72],[4.49,6.46,0.58],[7.36,9.32,0.58],[10.22,12.19,0.58],[13.09,15.06,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.7,
    sill: true,
    ledge: 3.93,
  },
  {
    line: [[-3.858,3.353],[-0.529,-5.074]],
    margin: 0.71,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,4.08,0.58],[5.16,7.55,0.58],[8.45,10.84,0.58],[11.74,14.13,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-170-amsterdam",
  name: "Lauriergracht 170",
  description: "De gevel aan de waterzijde is circa 4,76 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track28_Sphere_00005/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
