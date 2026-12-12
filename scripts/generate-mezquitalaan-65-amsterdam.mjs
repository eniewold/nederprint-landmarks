// Mezquitalaan 65 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012135516",
  origin: [117164.89,486901.69],
  groundHeight: 42.3,
  groundSamplePoints: [[-4.623,1.218],[-4.949,-0.015],[-4.298,2.45],[-5.638,1.486]],
  groundNapM: -0.69,
  parts: [
  {
    vertices: [
      [2.719,-3.331,-0.55],
      [-3.968,-1.581,-0.55],
      [-3.816,-1.002,-0.55],
      [-3.932,-0.97,-0.55],
      [-3.498,0.673,-0.55],
      [-3.381,0.642,-0.55],
      [-2.666,3.35,-0.55],
      [4.021,1.599,-0.55],
      [2.719,-3.331,11.112],
      [4.021,1.599,11.122],
      [-2.666,3.35,11.114],
      [-3.381,0.642,11.109],
      [-3.498,0.673,11.108],
      [-3.932,-0.97,11.105],
      [-3.816,-1.002,11.105],
      [-3.968,-1.581,11.104],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [5,0,2],
      [3,5,2],
      [0,5,7],
      [7,9,8],
      [8,0,7],
      [6,10,7],
      [9,7,10],
      [11,6,5],
      [6,11,10],
      [4,12,5],
      [11,5,12],
      [13,4,3],
      [4,13,12],
      [15,2,1],
      [2,15,14],
      [2,13,3],
      [13,2,14],
      [15,1,0],
      [0,8,15],
      [12,13,11],
      [9,10,11],
      [15,8,14],
      [14,11,13],
      [9,11,8],
      [11,14,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.667,3.338],[-3.969,-1.592]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.58,0.72],[3.77,5.32,0.65],[6.33,7.87,0.65],[8.88,10.43,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.07,
    sill: false,
    ledge: 3.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "mezquitalaan-65-amsterdam",
  name: "Mezquitalaan 65",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00931/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
