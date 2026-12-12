// Plantage Muidergracht 159 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181735",
  origin: [123013.72,486338.72],
  groundHeight: 43.516,
  groundSamplePoints: [[3.881,-3.988],[5.391,-3.035],[2.372,-4.94],[4.442,-4.876]],
  groundNapM: 0.526,
  parts: [
  {
    vertices: [
      [6.178,-0.942,-0.55],
      [0.14,-4.752,-0.55],
      [-5.504,3.847,-0.55],
      [-4.092,4.774,-0.55],
      [1.683,-3.778,-0.55],
      [4.097,0.216,-0.55],
      [0.14,-4.752,14.777],
      [1.683,-3.778,12.528],
      [1.683,-3.778,14.749],
      [-5.504,3.847,14.42],
      [-4.092,4.774,14.393],
      [4.097,0.216,12.87],
      [4.097,0.216,14.612],
      [6.178,-0.942,12.486],
    ],
    faces: [
      [3,1,2],
      [4,3,5],
      [5,0,4],
      [1,3,4],
      [7,1,4],
      [7,8,6],
      [1,7,6],
      [9,2,1],
      [1,6,9],
      [2,9,10],
      [10,3,2],
      [11,12,8],
      [8,7,11],
      [3,10,11],
      [11,5,3],
      [12,11,10],
      [13,4,0],
      [4,13,7],
      [5,11,13],
      [13,0,5],
      [6,8,10],
      [10,9,6],
      [12,10,8],
      [11,7,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.142,-4.751],[6.18,-0.941]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.39,0.72],[4.47,6.35,0.58],[7.25,9.13,0.58],[10.03,11.91,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.55,
    sill: true,
    ledge: 3.91,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-muidergracht-159-amsterdam",
  name: "Plantage Muidergracht 159",
  description: "De gevel aan de waterzijde is circa 7,14 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01422/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
