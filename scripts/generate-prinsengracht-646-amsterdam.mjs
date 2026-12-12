// Prinsengracht 646 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179916",
  origin: [121268.68,486116.01],
  groundHeight: 44.467,
  groundSamplePoints: [[1.064,4.691],[-0.246,4.992],[2.373,4.39],[1.299,5.714]],
  groundNapM: 1.477,
  parts: [
  {
    vertices: [
      [1.864,-3.952,-0.55],
      [-3.379,-2.772,-0.55],
      [-1.858,3.991,-0.55],
      [3.381,2.787,-0.55],
      [2.749,-0.021,-0.55],
      [-2.466,1.289,-0.55],
      [2.749,-0.021,14.445],
      [3.381,2.787,10.127],
      [-1.858,3.991,10.303],
      [-2.466,1.289,14.458],
      [-3.379,-2.772,9.085],
      [1.864,-3.952,9.244],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,7],
      [7,3,2],
      [10,5,1],
      [5,10,9],
      [10,1,0],
      [0,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,8],
      [7,8,6],
      [11,6,9],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.38,2.773],[-1.858,3.978]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.43,0.72],[4.62,6.95,0.65],[7.96,10.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.94,
    sill: false,
    ledge: 3.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-646-amsterdam",
  name: "Prinsengracht 646",
  description: "De gevel aan de waterzijde is circa 5,37 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01284/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
