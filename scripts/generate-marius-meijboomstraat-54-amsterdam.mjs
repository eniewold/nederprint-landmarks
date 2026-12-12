// Marius Meijboomstraat 54 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012096781",
  origin: [129323.42,484834.75],
  groundHeight: 45.233,
  groundSamplePoints: [[4.356,4.963],[3.341,5.855],[5.37,4.072],[5.049,5.752]],
  groundNapM: 2.243,
  parts: [
  {
    vertices: [
      [1.436,5.732,-0.55],
      [5.494,2.168,-0.55],
      [-1.423,-5.732,-0.55],
      [-5.496,-2.181,-0.55],
      [-1.905,1.92,-0.55],
      [2.229,-1.562,-0.55],
      [1.436,5.732,9.161],
      [-1.905,1.92,6.145],
      [-1.905,1.92,9.133],
      [2.229,-1.562,6.15],
      [2.229,-1.562,9.132],
      [-5.496,-2.181,6.175],
      [5.494,2.168,9.16],
      [-1.423,-5.732,6.18],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [7,4,3],
      [3,11,7],
      [0,6,12],
      [12,1,0],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [11,3,2],
      [2,13,11],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.494,2.166],[1.435,5.732]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.74,0.65],[6.75,8.48,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.12,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "marius-meijboomstraat-54-amsterdam",
  name: "Marius Meijboomstraat 54",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-31-04_00240/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
