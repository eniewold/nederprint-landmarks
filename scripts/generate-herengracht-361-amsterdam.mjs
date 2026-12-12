// Herengracht 361 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176590",
  origin: [120943.95,486906.1],
  groundHeight: 44.077,
  groundSamplePoints: [[-5.617,0.5],[-5.529,1.792],[-5.704,-0.793],[-6.664,0.571]],
  groundNapM: 1.087,
  parts: [
  {
    vertices: [
      [4.07,-2.942,-0.55],
      [-4.444,-2.161,-0.55],
      [-4.094,3.01,-0.55],
      [4.531,2.108,-0.55],
      [4.293,-0.5,-0.55],
      [-4.276,0.322,-0.55],
      [-4.276,0.322,12.807],
      [-4.444,-2.161,8.6],
      [-4.094,3.01,8.77],
      [4.293,-0.5,12.892],
      [4.531,2.108,8.964],
      [4.07,-2.942,8.748],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,3],
      [10,3,8],
      [7,1,0],
      [0,11,7],
      [4,9,11],
      [11,0,4],
      [6,9,8],
      [10,8,9],
      [11,9,6],
      [6,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.095,2.994],[-4.445,-2.177]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.39,0.72],[4.47,6.23,0.58],[7.13,8.88,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 9.52,
    sill: true,
    ledge: 3.91,
    top: {"center":2.59,"width":4.1,"peak":15.56,"eave":9.37,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-361-amsterdam",
  name: "Herengracht 361",
  description: "De gevel aan de waterzijde is circa 5,18 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01936/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
