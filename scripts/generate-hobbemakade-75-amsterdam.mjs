// Hobbemakade 75 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167407",
  origin: [120855.97,485145.96],
  groundHeight: 43.945,
  groundSamplePoints: [[6.944,0.871],[7.334,2.071],[6.554,-0.328],[7.943,0.546]],
  groundNapM: 0.955,
  parts: [
  {
    vertices: [
      [4.88,-1.126,-0.55],
      [-5.039,-3.755,-0.55],
      [-5.95,0.874,-0.55],
      [-4.161,1.302,-0.55],
      [6.44,3.673,-0.55],
      [-5.039,-3.755,15.9],
      [4.88,-1.126,15.771],
      [-4.161,1.302,15.863],
      [-5.95,0.874,15.886],
      [6.44,3.673,15.728],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [6,1,0],
      [1,6,5],
      [2,8,7],
      [7,3,2],
      [8,2,1],
      [1,5,8],
      [3,7,9],
      [9,4,3],
      [4,9,0],
      [6,0,9],
      [8,5,7],
      [9,7,6],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.88,-1.11],[6.441,3.688]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.72,3.94,0.72],[4.65,7.36,0.65],[8.37,11.07,0.65],[12.08,14.78,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.7,
    sill: false,
    ledge: 4.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-75-amsterdam",
  name: "Hobbemakade 75",
  description: "De gevel aan de waterzijde is circa 5,05 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_09-59-09_00540/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
