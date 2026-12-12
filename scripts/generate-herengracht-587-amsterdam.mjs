// Herengracht 587 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169212",
  origin: [121650.75,486495.93],
  groundHeight: 44.413,
  groundSamplePoints: [[0.748,-4.849],[1.945,-4.481],[-0.448,-5.217],[1.057,-5.853]],
  groundNapM: 1.423,
  parts: [
  {
    vertices: [
      [3.659,-1.212,-0.55],
      [2.746,-2.835,-0.55],
      [-2.041,-4.307,-0.55],
      [-3.968,2.337,-0.55],
      [2.414,4.115,-0.55],
      [3.249,-1.94,-0.55],
      [-2.362,-3.197,-0.55],
      [1.534,3.869,-0.55],
      [1.534,3.869,18.05],
      [-3.968,2.337,18.042],
      [-2.362,-3.197,18.074],
      [-2.041,-4.307,15.115],
      [2.414,4.115,15.436],
      [2.746,-2.835,15.282],
      [3.659,-1.212,15.719],
      [3.111,-1.589,18.082],
      [3.111,-1.589,17.503],
      [2.917,-1.646,18.082],
      [3.249,-1.94,17.12],
      [3.249,-1.94,17.365],
      [3.208,-1.835,17.406],
    ],
    faces: [
      [6,1,2],
      [6,3,7],
      [7,4,0],
      [1,6,5],
      [5,6,7],
      [5,7,0],
      [3,9,7],
      [8,7,9],
      [11,6,2],
      [6,11,10],
      [7,8,12],
      [12,4,7],
      [11,2,1],
      [1,13,11],
      [4,12,0],
      [14,0,12],
      [16,17,15],
      [18,19,20],
      [15,20,16],
      [0,14,5],
      [18,5,14],
      [19,18,14],
      [9,3,6],
      [6,10,9],
      [5,18,13],
      [13,1,5],
      [14,12,8],
      [20,19,14],
      [8,17,16],
      [20,14,16],
      [8,16,14],
      [9,10,17],
      [17,8,9],
      [17,18,20],
      [20,15,17],
      [17,10,11],
      [18,17,13],
      [13,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.042,-4.295],[2.745,-2.823]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.61,0.72],[4.69,6.81,0.58],[7.71,9.83,0.58],[10.73,12.84,0.58],[13.74,15.86,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.5,
    sill: true,
    ledge: 4.13,
    top: {"center":2.5,"width":3.93,"peak":18.89,"eave":16.35,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-587-amsterdam",
  name: "Herengracht 587",
  description: "De gevel aan de waterzijde is circa 5,01 m breed met tuitgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02174/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
