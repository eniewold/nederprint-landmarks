// Prinsengracht 364 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173837",
  origin: [120597.16,486770.47],
  groundHeight: 43.654,
  groundSamplePoints: [[8.213,3.623],[8.31,4.995],[8.116,2.252],[9.261,3.549]],
  groundNapM: 0.664,
  parts: [
  {
    vertices: [
      [-8.844,-4.797,-0.55],
      [-4.839,-2.722,-0.55],
      [-6.008,-0.466,-0.55],
      [7.061,6.457,-0.55],
      [6.674,0.971,-0.55],
      [-7.891,-6.634,-0.55],
      [-4.139,-4.676,-0.55],
      [-4.912,-2.76,-0.55],
      [7.061,6.457,14.784],
      [-6.008,-0.466,14.946],
      [6.674,0.971,14.863],
      [-4.912,-2.76,14.973],
      [-4.912,-2.76,12.869],
      [-4.139,-4.676,12.866],
      [-4.139,-4.676,14.997],
      [-8.844,-4.797,12.841],
      [-4.839,-2.722,14.972],
      [-7.891,-6.634,12.839],
    ],
    faces: [
      [0,6,5],
      [6,0,7],
      [4,2,3],
      [1,4,6],
      [6,7,1],
      [2,4,1],
      [2,9,8],
      [8,3,2],
      [3,8,4],
      [10,4,8],
      [11,12,13],
      [13,14,11],
      [0,15,7],
      [12,7,15],
      [9,2,1],
      [1,16,9],
      [12,11,16],
      [1,7,12],
      [12,16,1],
      [17,0,5],
      [0,17,15],
      [13,6,4],
      [13,10,14],
      [10,13,4],
      [17,5,6],
      [6,13,17],
      [16,11,14],
      [8,9,10],
      [14,10,16],
      [16,10,9],
      [12,15,13],
      [17,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.673,0.975],[7.06,6.461]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.08,0.72],[5.16,7.55,0.58],[8.45,10.83,0.58],[11.73,14.12,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.76,
    sill: true,
    ledge: 4.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-364-amsterdam",
  name: "Prinsengracht 364",
  description: "De gevel aan de waterzijde is circa 5,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02364/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
