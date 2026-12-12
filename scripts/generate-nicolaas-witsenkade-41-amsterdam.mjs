// Nicolaas Witsenkade 41 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171219",
  origin: [121647.88,485707.64],
  groundHeight: 43.973,
  groundSamplePoints: [[-0.362,-6.821],[-1.687,-6.743],[0.963,-6.899],[-0.424,-7.869]],
  groundNapM: 0.983,
  parts: [
  {
    vertices: [
      [2.368,-5.641,-0.55],
      [-2.932,-5.328,-0.55],
      [-2.489,5.561,-0.55],
      [3.051,5.22,-0.55],
      [-2.87,-3.827,-0.55],
      [-2.533,4.464,-0.55],
      [2.701,-0.331,-0.55],
      [-2.489,5.561,11.097],
      [-2.533,4.464,12.265],
      [3.051,5.22,11.134],
      [-2.932,-5.328,11.648],
      [2.368,-5.641,11.659],
      [-2.87,-3.827,12.194],
      [2.701,-0.331,17.045],
      [-2.87,-3.827,13.168],
      [-2.318,-4.099,12.928],
      [0.961,-0.23,17.04],
    ],
    faces: [
      [5,2,3],
      [4,0,1],
      [6,5,3],
      [0,4,6],
      [5,6,4],
      [7,2,5],
      [5,8,7],
      [2,7,3],
      [9,3,7],
      [10,1,0],
      [0,11,10],
      [12,5,4],
      [5,12,8],
      [3,9,6],
      [13,6,9],
      [14,15,12],
      [6,13,11],
      [11,0,6],
      [10,4,1],
      [12,10,14],
      [4,10,12],
      [8,16,9],
      [9,7,8],
      [13,9,16],
      [12,15,16],
      [16,8,12],
      [16,11,13],
      [11,16,15],
      [15,14,10],
      [11,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.932,-5.317],[2.367,-5.629]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.26,0.72],[4.34,6.13,0.58],[7.03,8.83,0.58],[9.73,11.52,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.16,
    sill: true,
    ledge: 3.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenkade-41-amsterdam",
  name: "Nicolaas Witsenkade 41",
  description: "De gevel aan de waterzijde is circa 5,31 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01133/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
