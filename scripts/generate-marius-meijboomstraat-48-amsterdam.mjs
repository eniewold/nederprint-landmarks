// Marius Meijboomstraat 48 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012143982",
  origin: [129311.22,484845.42],
  groundHeight: 45.245,
  groundSamplePoints: [[4.377,4.989],[5.392,4.098],[3.362,5.88],[5.07,5.778]],
  groundNapM: 2.255,
  parts: [
  {
    vertices: [
      [1.456,5.759,-0.55],
      [5.517,2.193,-0.55],
      [-1.44,-5.745,-0.55],
      [-5.511,-2.193,-0.55],
      [-1.925,1.899,-0.55],
      [2.679,-1.044,-0.55],
      [5.517,2.193,9.159],
      [1.456,5.759,9.162],
      [2.679,-1.044,9.104],
      [2.679,-1.044,6.13],
      [-1.486,1.491,9.096],
      [-1.486,1.491,6.142],
      [-5.511,-2.193,6.167],
      [-1.44,-5.745,6.158],
      [-1.925,1.899,6.142],
      [-1.925,1.899,9.096],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [4,2,3],
      [2,4,5],
      [0,7,6],
      [6,1,0],
      [1,6,9],
      [9,5,1],
      [8,9,6],
      [8,11,9],
      [11,8,10],
      [13,3,2],
      [3,13,12],
      [14,0,4],
      [14,15,7],
      [0,14,7],
      [15,14,11],
      [11,10,15],
      [5,9,2],
      [13,2,9],
      [14,4,3],
      [3,12,14],
      [6,7,8],
      [10,8,7],
      [15,10,7],
      [13,9,11],
      [14,12,11],
      [13,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.516,2.192],[1.456,5.757]],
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
  slug: "marius-meijboomstraat-48-amsterdam",
  name: "Marius Meijboomstraat 48",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-31-04_00237/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
