// Nieuwe Achtergracht 51–53 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170297",
  origin: [122343.42,486204.92],
  groundHeight: 44.014,
  groundSamplePoints: [[1.882,-6.245],[-1.487,-7.245],[5.252,-5.245],[2.181,-7.252]],
  groundNapM: 1.024,
  parts: [
  {
    vertices: [
      [8.233,-2.949,-0.55],
      [-5.243,-6.948,-0.55],
      [-8.332,2.909,-0.55],
      [5.339,6.954,-0.55],
      [-5.243,-6.948,14.691],
      [8.233,-2.949,14.688],
      [5.339,6.954,14.586],
      [-8.332,2.909,14.588],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.241,-6.951],[8.237,-2.951]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.77,0.72],[3.96,5.71,0.65],[6.72,8.48,0.65],[9.49,11.24,0.65],[12.25,14.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.65,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-5153-amsterdam",
  name: "Nieuwe Achtergracht 51–53",
  description: "De gevel aan de waterzijde is circa 14,06 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02355/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
