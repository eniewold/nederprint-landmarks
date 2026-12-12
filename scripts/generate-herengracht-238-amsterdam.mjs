// Herengracht 238 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177223",
  origin: [120912.61,487259.88],
  groundHeight: 44.407,
  groundSamplePoints: [[6.242,-0.421],[6.164,-1.499],[6.32,0.657],[7.289,-0.497]],
  groundNapM: 1.417,
  parts: [
  {
    vertices: [
      [-4.753,2.494,-0.55],
      [5.051,1.846,-0.55],
      [4.741,-2.465,-0.55],
      [-5.037,-1.819,-0.55],
      [-0.697,2.226,-0.55],
      [-1.754,-2.036,-0.55],
      [-0.697,2.226,11.047],
      [-0.697,2.226,8.532],
      [-1.754,-2.036,8.54],
      [-1.754,-2.036,11.063],
      [4.741,-2.465,11.202],
      [-4.753,2.494,8.506],
      [-5.037,-1.819,8.519],
      [5.051,1.846,11.17],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [6,7,8],
      [8,9,6],
      [8,5,2],
      [8,10,9],
      [10,8,2],
      [11,0,3],
      [3,12,11],
      [12,3,5],
      [5,8,12],
      [1,13,2],
      [10,2,13],
      [7,6,13],
      [1,4,7],
      [7,13,1],
      [0,11,4],
      [7,4,11],
      [9,10,6],
      [13,6,10],
      [12,8,11],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.74,-2.48],[5.051,1.832]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.6,0.72],[3.79,5.35,0.65],[6.36,7.92,0.65],[8.93,10.49,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.13,
    sill: false,
    ledge: 3.12,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-238-amsterdam",
  name: "Herengracht 238",
  description: "De gevel aan de waterzijde is circa 4,32 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01648/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
