// Admiralengracht 225 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012114373",
  origin: [118819.8,487186.0],
  groundHeight: 44.275,
  groundSamplePoints: [[7.25,1.364],[7.526,-0.11],[6.974,2.838],[8.282,1.557]],
  groundNapM: 1.285,
  parts: [
  {
    vertices: [
      [5.372,4.057,-0.55],
      [-6.462,1.841,-0.55],
      [-5.341,-4.155,-0.55],
      [-4.121,-3.926,-0.55],
      [-4.14,-3.828,-0.55],
      [6.476,-1.84,-0.55],
      [-2.369,2.607,-0.55],
      [-0.452,2.966,-0.55],
      [6.476,-1.84,13.091],
      [5.372,4.057,13.022],
      [-5.341,-4.155,12.934],
      [-4.121,-3.926,12.95],
      [-4.14,-3.828,12.949],
      [-0.452,2.966,13.762],
      [-0.452,2.966,12.945],
      [-2.369,2.607,12.919],
      [-2.369,2.607,13.346],
      [-6.462,1.841,12.864],
      [-1.077,0.015,12.961],
      [-1.077,0.015,13.582],
      [0.692,0.738,13.972],
      [0.692,0.738,12.981],
    ],
    faces: [
      [7,5,4],
      [4,3,2],
      [4,1,6],
      [5,7,0],
      [1,4,2],
      [4,6,7],
      [0,9,5],
      [8,5,9],
      [10,2,3],
      [3,11,10],
      [4,12,3],
      [11,3,12],
      [15,16,14],
      [7,6,15],
      [13,14,16],
      [14,7,15],
      [7,14,0],
      [9,0,14],
      [17,1,2],
      [2,10,17],
      [1,17,6],
      [15,6,17],
      [16,15,18],
      [18,19,16],
      [14,13,21],
      [20,21,13],
      [19,18,21],
      [21,20,19],
      [12,4,5],
      [5,8,12],
      [13,16,19],
      [19,20,13],
      [10,11,12],
      [15,17,18],
      [9,14,21],
      [12,8,18],
      [10,12,17],
      [9,21,8],
      [12,18,17],
      [21,18,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.475,-1.833],[5.371,4.064]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.07,0.72],[4.26,6.28,0.65],[7.29,9.32,0.65],[10.33,12.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.99,
    sill: false,
    ledge: 3.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-225-amsterdam",
  name: "Admiralengracht 225",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00352/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
