// Nieuwe Achtergracht 71–73 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180463",
  origin: [122387.51,486220.28],
  groundHeight: 43.796,
  groundSamplePoints: [[2.003,-8.282],[5.218,-7.302],[-1.212,-9.262],[2.309,-9.287]],
  groundNapM: 0.806,
  parts: [
  {
    vertices: [
      [8.036,-5.029,-0.55],
      [-4.824,-8.949,-0.55],
      [-8.308,2.785,-0.55],
      [-4.432,4.05,-0.55],
      [-1.088,5.053,-0.55],
      [-2.275,8.853,-0.55],
      [3.306,10.592,-0.55],
      [-4.824,-8.949,15.021],
      [8.036,-5.029,15.083],
      [-2.275,8.853,15.01],
      [-1.088,5.053,15.021],
      [3.306,10.592,15.037],
      [-8.308,2.785,14.986],
      [-4.432,4.05,15.005],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [4,5,6],
      [1,4,0],
      [4,6,0],
      [7,1,0],
      [0,8,7],
      [9,5,4],
      [4,10,9],
      [5,9,6],
      [11,6,9],
      [6,11,0],
      [8,0,11],
      [12,2,1],
      [1,7,12],
      [2,12,3],
      [13,3,12],
      [3,13,4],
      [10,4,13],
      [11,9,10],
      [7,8,10],
      [13,12,7],
      [11,10,8],
      [10,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.821,-8.951],[8.039,-5.031]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.83,0.72],[4.02,5.85,0.65],[6.86,8.68,0.65],[9.69,11.52,0.65],[12.53,14.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.99,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-7173-amsterdam",
  name: "Nieuwe Achtergracht 71–73",
  description: "De gevel aan de waterzijde is circa 13,44 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02346/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
