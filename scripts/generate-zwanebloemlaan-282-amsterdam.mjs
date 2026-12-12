// Zwanebloemlaan 282 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012123365",
  origin: [128453.1,485024.17],
  groundHeight: 43.811,
  groundSamplePoints: [[5.348,6.087],[6.306,5.246],[4.39,6.929],[6.041,6.876]],
  groundNapM: 0.821,
  parts: [
  {
    vertices: [
      [2.542,6.752,-0.55],
      [6.374,3.387,-0.55],
      [-2.54,-6.752,-0.55],
      [-6.371,-3.387,-0.55],
      [-4.874,-1.683,-0.55],
      [-1.021,-5.024,-0.55],
      [2.542,6.752,8.816],
      [-4.874,-1.683,3.144],
      [-4.874,-1.683,8.638],
      [-1.021,-5.024,3.176],
      [-1.021,-5.024,8.606],
      [-2.54,-6.752,3.041],
      [6.374,3.387,8.783],
      [-6.371,-3.387,3.01],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [5,9,11],
      [11,2,5],
      [0,6,12],
      [12,1,0],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [13,4,3],
      [4,13,7],
      [13,3,2],
      [2,11,13],
      [6,8,10],
      [10,12,6],
      [9,7,11],
      [13,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.373,3.39],[2.541,6.756]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.7,0.72],[3.89,5.49,0.65],[6.5,8.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.75,
    sill: false,
    ledge: 3.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-282-amsterdam",
  name: "Zwanebloemlaan 282",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00966/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
