// Nassaukade 68 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164748",
  origin: [120246.65,487873.11],
  groundHeight: 43.602,
  groundSamplePoints: [[7.731,-3.083],[8.337,-1.516],[7.126,-4.65],[8.711,-3.461]],
  groundNapM: 0.612,
  parts: [
  {
    vertices: [
      [5.265,-5.742,-0.55],
      [-7.716,-0.515,-0.55],
      [-5.206,5.718,-0.55],
      [7.688,0.528,-0.55],
      [7.377,-0.276,-0.55],
      [3.916,-5.198,-0.55],
      [7.688,0.528,16.993],
      [-5.206,5.718,17.446],
      [-7.716,-0.515,17.476],
      [3.916,-5.198,17.067],
      [6.46,-0.579,17.023],
      [6.46,-0.579,16.055],
      [7.377,-0.276,14.846],
      [7.377,-0.276,16.997],
      [4.822,-2.99,17.056],
      [5.265,-5.742,14.675],
    ],
    faces: [
      [2,3,4],
      [4,0,5],
      [5,1,2],
      [2,4,5],
      [2,7,6],
      [6,3,2],
      [9,1,5],
      [1,9,8],
      [13,11,12],
      [11,13,10],
      [3,6,12],
      [12,4,3],
      [13,12,6],
      [7,2,1],
      [1,8,7],
      [10,14,11],
      [4,12,15],
      [15,0,4],
      [15,5,0],
      [5,15,9],
      [8,9,14],
      [6,7,10],
      [10,13,6],
      [8,14,7],
      [10,7,14],
      [11,14,12],
      [15,12,14],
      [9,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.261,-5.731],[7.683,0.538]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.38,0.72],[4.46,6.4,0.58],[7.3,9.23,0.58],[10.13,12.07,0.58],[12.97,14.91,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.55,
    sill: true,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-68-amsterdam",
  name: "Nassaukade 68",
  description: "De gevel aan de waterzijde is circa 6,72 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01406/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
