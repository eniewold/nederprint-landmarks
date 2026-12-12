// Seranggracht 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012081594",
  origin: [124079.98,487885.56],
  groundHeight: 43.799,
  groundSamplePoints: [[-6.688,1.942],[-6.358,3.077],[-7.019,0.807],[-7.696,2.235]],
  groundNapM: 0.809,
  parts: [
  {
    vertices: [
      [-6.053,-0.705,-0.55],
      [-4.73,3.836,-0.55],
      [5.607,0.832,-0.55],
      [5.452,0.304,-0.55],
      [5.896,0.163,-0.55],
      [4.733,-3.84,-0.55],
      [-6.053,-0.705,12.578],
      [4.733,-3.84,12.56],
      [5.896,0.163,12.596],
      [5.452,0.304,12.596],
      [5.607,0.832,12.601],
      [-4.73,3.836,12.618],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,0,5],
      [0,7,6],
      [4,8,7],
      [7,5,4],
      [3,9,8],
      [8,4,3],
      [2,10,9],
      [9,3,2],
      [1,11,10],
      [10,2,1],
      [6,1,0],
      [1,6,11],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.731,3.835],[-6.053,-0.706]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.95,0.72],[4.14,6.06,0.65],[7.07,8.98,0.65],[9.99,11.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.55,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "seranggracht-1-amsterdam",
  name: "Seranggracht 1",
  description: "De gevel aan de waterzijde is circa 4,73 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02986/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
