// Nieuwe Herengracht 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182267",
  origin: [121958.94,486592.83],
  groundHeight: 44.276,
  groundSamplePoints: [[2.624,-8.577],[3.927,-8.162],[1.32,-8.993],[2.943,-9.578]],
  groundNapM: 1.286,
  parts: [
  {
    vertices: [
      [-0.392,-8.133,-0.55],
      [-3.49,2.007,-0.55],
      [-4.835,6.469,-0.55],
      [0.439,8.059,-0.55],
      [4.82,-6.471,-0.55],
      [-3.809,3.068,-0.55],
      [1.416,4.821,-0.55],
      [-3.49,2.007,14.896],
      [-0.392,-8.133,15.006],
      [4.82,-6.471,15.055],
      [-4.835,6.469,2.77],
      [-3.809,3.068,2.706],
      [1.416,4.821,14.934],
      [1.416,4.821,2.556],
      [-3.809,3.068,14.885],
      [0.439,8.059,2.617],
    ],
    faces: [
      [6,2,3],
      [1,6,4],
      [4,0,1],
      [2,6,5],
      [5,6,1],
      [7,1,0],
      [0,8,7],
      [8,0,4],
      [4,9,8],
      [11,2,5],
      [2,11,10],
      [11,14,12],
      [12,13,11],
      [13,12,9],
      [4,6,13],
      [13,9,4],
      [11,5,1],
      [11,7,14],
      [7,11,1],
      [2,10,15],
      [15,3,2],
      [3,15,13],
      [13,6,3],
      [9,12,7],
      [7,8,9],
      [14,7,12],
      [10,11,13],
      [13,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.393,-8.122],[4.82,-6.46]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.51,0.72],[4.59,6.42,0.58],[7.32,9.15,0.58],[10.05,11.88,0.58],[12.78,14.61,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.97,
    sill: true,
    ledge: 3.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-herengracht-5-amsterdam",
  name: "Nieuwe Herengracht 5",
  description: "De gevel aan de waterzijde is circa 5,47 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02446/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
