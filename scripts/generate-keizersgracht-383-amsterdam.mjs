// Keizersgracht 383 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172345",
  origin: [120789.82,486811.85],
  groundHeight: 43.813,
  groundSamplePoints: [[-6.198,0.362],[-6.25,-0.593],[-6.146,1.317],[-7.247,0.42]],
  groundNapM: 0.823,
  parts: [
  {
    vertices: [
      [4.704,-2.255,-0.55],
      [-4.953,-1.636,-0.55],
      [-4.746,2.184,-0.55],
      [4.91,1.658,-0.55],
      [4.813,-0.186,-0.55],
      [-4.842,0.405,-0.55],
      [-4.842,0.405,13.839],
      [-4.953,-1.636,10.718],
      [-4.746,2.184,10.998],
      [4.91,1.658,10.793],
      [4.813,-0.186,13.737],
      [4.704,-2.255,10.573],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,9],
      [9,3,2],
      [3,9,4],
      [10,4,9],
      [11,1,0],
      [1,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,10],
      [10,9,8],
      [11,10,6],
      [6,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.746,2.199],[-4.954,-1.621]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.28,0.72],[5.36,7.79,0.58],[8.69,11.12,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.76,
    sill: true,
    ledge: 4.8,
    top: {"center":1.91,"width":2.75,"peak":14.66,"eave":11.61,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-383-amsterdam",
  name: "Keizersgracht 383",
  description: "De gevel aan de waterzijde is circa 3,83 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00860/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
