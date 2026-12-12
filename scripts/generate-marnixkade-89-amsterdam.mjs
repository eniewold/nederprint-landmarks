// Marnixkade 89 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174111",
  origin: [120292.85,487772.78],
  groundHeight: 43.839,
  groundSamplePoints: [[-6.438,2.503],[-7.01,1.049],[-5.865,3.957],[-7.414,2.888]],
  groundNapM: 0.849,
  parts: [
  {
    vertices: [
      [-4.031,4.905,-0.55],
      [6.335,0.892,-0.55],
      [4.044,-4.923,-0.55],
      [-6.322,-0.91,-0.55],
      [-3.427,4.671,-0.55],
      [0.934,2.983,-0.55],
      [4.929,1.437,-0.55],
      [2.666,-4.39,-0.55],
      [-1.317,-2.848,-0.55],
      [-5.659,-1.167,-0.55],
      [2.666,-4.39,15.011],
      [4.044,-4.923,12.875],
      [-4.031,4.905,13.228],
      [-6.322,-0.91,13.16],
      [-5.659,-1.167,14.191],
      [6.335,0.892,12.845],
      [4.929,1.437,15.024],
      [-1.317,-2.848,15.85],
      [0.934,2.983,15.866],
      [-5.659,-1.167,14.893],
      [-3.427,4.671,14.167],
      [-3.427,4.671,14.905],
    ],
    faces: [
      [2,6,1],
      [6,2,7],
      [5,8,9],
      [9,3,0],
      [7,5,6],
      [5,7,8],
      [9,0,4],
      [5,9,4],
      [11,7,2],
      [7,11,10],
      [13,0,3],
      [0,13,12],
      [13,3,9],
      [9,14,13],
      [1,15,2],
      [11,2,15],
      [6,16,15],
      [15,1,6],
      [10,8,7],
      [8,10,17],
      [5,18,16],
      [16,6,5],
      [14,9,8],
      [14,17,19],
      [17,14,8],
      [20,21,18],
      [5,4,20],
      [20,18,5],
      [21,20,14],
      [14,19,21],
      [0,12,4],
      [20,4,12],
      [10,11,15],
      [15,16,10],
      [10,16,18],
      [18,17,10],
      [17,18,19],
      [21,19,18],
      [20,12,13],
      [13,14,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.036,4.916],[-6.327,-0.9]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.53,0.72],[4.61,6.79,0.58],[8.19,10.37,0.58],[11.24,13.42,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.89,
    sill: true,
    ledge: 4.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-89-amsterdam",
  name: "Marnixkade 89",
  description: "De gevel aan de waterzijde is circa 6,25 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00037/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
