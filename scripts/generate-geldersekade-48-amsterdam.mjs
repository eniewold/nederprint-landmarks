// Geldersekade 48 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182471",
  origin: [121914.61,487584.59],
  groundHeight: 44.522,
  groundSamplePoints: [[4.97,-2.486],[4.602,-3.537],[5.339,-1.435],[5.961,-2.834]],
  groundNapM: 1.532,
  parts: [
  {
    vertices: [
      [2.958,-4.138,-0.55],
      [-4.751,0.247,-0.55],
      [-2.615,4.003,-0.55],
      [4.434,0.067,-0.55],
      [2.999,-4.068,-0.55],
      [-3.593,-0.412,-0.55],
      [-1.658,3.469,-0.55],
      [2.999,-4.068,9.369],
      [4.434,0.067,9.475],
      [-4.751,0.247,7.039],
      [-3.593,-0.412,7.193],
      [-1.658,3.469,9.41],
      [-1.658,3.469,7.254],
      [-3.593,-0.412,9.299],
      [-2.615,4.003,7.126],
      [2.958,-4.138,9.367],
    ],
    faces: [
      [5,4,0],
      [6,5,1],
      [1,2,6],
      [5,3,4],
      [3,5,6],
      [3,8,7],
      [7,4,3],
      [9,1,5],
      [5,10,9],
      [13,12,10],
      [12,13,11],
      [2,14,6],
      [12,6,14],
      [12,11,8],
      [3,6,12],
      [12,8,3],
      [9,2,1],
      [2,9,14],
      [4,7,15],
      [15,0,4],
      [10,5,0],
      [10,15,13],
      [15,10,0],
      [10,12,9],
      [14,9,12],
      [8,11,13],
      [15,7,13],
      [8,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.959,-4.141],[4.434,0.063]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.9,0.72],[4.09,5.89,0.65],[6.9,8.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.35,
    sill: false,
    ledge: 3.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-48-amsterdam",
  name: "Geldersekade 48",
  description: "De gevel aan de waterzijde is circa 4,46 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00476/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
