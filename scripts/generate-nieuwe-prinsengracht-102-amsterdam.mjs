// Nieuwe Prinsengracht 102 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181185",
  origin: [122481.44,486321.52],
  groundHeight: 43.996,
  groundSamplePoints: [[-2.577,8.78],[-1.38,9.132],[-3.774,8.427],[-2.874,9.787]],
  groundNapM: 1.006,
  parts: [
  {
    vertices: [
      [-4.593,6.782,-0.55],
      [0.196,8.193,-0.55],
      [4.586,-6.768,-0.55],
      [-0.201,-8.178,-0.55],
      [0.196,8.193,18.819],
      [-4.593,6.782,18.809],
      [4.586,-6.768,17.839],
      [-0.201,-8.178,17.829],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.199,8.19],[-4.59,6.779]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.41,0.72],[4.49,6.5,0.58],[7.4,9.4,0.58],[10.3,12.31,0.58],[13.21,15.21,0.58],[16.11,18.12,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 18.76,
    sill: true,
    ledge: 3.93,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-102-amsterdam",
  name: "Nieuwe Prinsengracht 102",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02525/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
