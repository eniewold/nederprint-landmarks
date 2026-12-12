// Prinsengracht 794 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178603",
  origin: [121698.51,486091.99],
  groundHeight: 43.869,
  groundSamplePoints: [[-3.183,10.626],[-1.675,11.061],[-4.692,10.192],[-2.893,9.617]],
  groundNapM: 0.879,
  parts: [
  {
    vertices: [
      [-5.536,7.453,-0.55],
      [0.48,9.259,-0.55],
      [5.568,-7.373,-0.55],
      [-0.543,-9.243,-0.55],
      [4.176,-2.822,-0.55],
      [-1.986,-4.415,-0.55],
      [0.48,9.259,15.892],
      [-5.536,7.453,16.005],
      [5.568,-7.373,13.107],
      [4.176,-2.822,13.376],
      [-1.986,-4.415,13.428],
      [-0.543,-9.243,13.143],
      [4.176,-2.822,15.701],
      [-2.05,-1.781,15.845],
      [-2.05,-1.781,13.568],
      [-1.986,-4.415,15.819],
      [-1.05,-4.244,15.801],
      [-1.05,-4.244,13.417],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [4,9,8],
      [8,2,4],
      [11,5,3],
      [5,11,10],
      [8,3,2],
      [3,8,11],
      [1,6,9],
      [9,4,1],
      [12,9,6],
      [12,14,9],
      [14,12,13],
      [10,0,5],
      [10,15,7],
      [0,10,7],
      [14,13,16],
      [16,17,14],
      [16,10,17],
      [10,16,15],
      [12,6,13],
      [15,16,13],
      [7,13,6],
      [7,15,13],
      [9,14,17],
      [11,8,17],
      [17,10,11],
      [9,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.498,9.189],[-5.536,7.451]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.46,0.72],[4.54,6.53,0.58],[7.43,9.43,0.58],[10.33,12.33,0.58],[13.23,15.23,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.87,
    sill: true,
    ledge: 3.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-794-amsterdam",
  name: "Prinsengracht 794",
  description: "De gevel aan de waterzijde is circa 6,28 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01372/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
