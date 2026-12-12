// Marius Meijboomstraat 42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012062524",
  origin: [129299.03,484856.1],
  groundHeight: 45.253,
  groundSamplePoints: [[4.388,5.005],[5.403,4.114],[3.374,5.896],[5.081,5.794]],
  groundNapM: 2.263,
  parts: [
  {
    vertices: [
      [1.468,5.774,-0.55],
      [5.528,2.21,-0.55],
      [-1.465,-5.768,-0.55],
      [-5.538,-2.215,-0.55],
      [-1.935,1.893,-0.55],
      [2.25,-1.529,-0.55],
      [1.468,5.774,9.147],
      [-1.935,1.893,6.116],
      [-1.935,1.893,9.095],
      [2.25,-1.529,6.129],
      [2.25,-1.529,9.102],
      [-5.538,-2.215,6.137],
      [5.528,2.21,9.153],
      [-1.465,-5.768,6.151],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [7,4,3],
      [3,11,7],
      [0,6,1],
      [12,1,6],
      [11,3,2],
      [2,13,11],
      [1,12,9],
      [9,5,1],
      [10,9,12],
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
    line: [[5.527,2.208],[1.468,5.773]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.1,0.72],[4.03,5.75,0.65],[6.92,8.64,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.11,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "marius-meijboomstraat-42-amsterdam",
  name: "Marius Meijboomstraat 42",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-31-04_00234/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
