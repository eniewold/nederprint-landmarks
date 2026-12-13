// Sint Olofspoort 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178056",
  origin: [121811.46,487708.36],
  groundHeight: 45.308,
  groundSamplePoints: [[-2.307,3.628],[-2.968,3.216],[-1.647,4.041],[-2.864,4.519]],
  groundNapM: 2.318,
  parts: [
  {
    vertices: [
      [2.937,-1.737,-0.55],
      [0.202,-3.242,-0.55],
      [-2.912,1.661,-0.55],
      [-0.271,3.312,-0.55],
      [-1.426,2.589,-0.55],
      [1.355,-2.608,-0.55],
      [-0.271,3.312,11.679],
      [-1.426,2.589,14.195],
      [2.937,-1.737,11.037],
      [-2.912,1.661,11.354],
      [0.202,-3.242,12.237],
      [1.355,-2.608,14.376],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [4,7,6],
      [6,3,4],
      [3,6,8],
      [8,0,3],
      [2,9,4],
      [7,4,9],
      [9,2,1],
      [1,10,9],
      [8,5,0],
      [5,8,11],
      [10,1,5],
      [5,11,10],
      [6,7,8],
      [11,8,7],
      [9,11,7],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.271,3.309],[-2.913,1.658]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.39,0.72],[4.47,6.36,0.58],[7.26,9.15,0.58],[10.05,11.93,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.57,
    sill: true,
    ledge: 3.91,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-olofspoort-7-amsterdam",
  name: "Sint Olofspoort 7 (Amsterdam)",
  description: "Sint Olofspoort 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01842/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005018?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
