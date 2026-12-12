// Entrepotdok 46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170839",
  origin: [122844.54,486848.62],
  groundHeight: 43.718,
  groundSamplePoints: [[-3.345,-5.803],[-2.044,-6.554],[-4.646,-5.051],[-3.87,-6.712]],
  groundNapM: 0.728,
  parts: [
  {
    vertices: [
      [0.071,6.13,-0.55],
      [5.277,3.13,-0.55],
      [-0.071,-6.137,-0.55],
      [-5.275,-3.133,-0.55],
      [3.01,-0.798,-0.55],
      [-2.369,-4.81,-0.55],
      [-4.546,-3.553,-0.55],
      [0.466,0.22,14.962],
      [0.466,0.22,11.573],
      [-1.648,1.066,11.572],
      [-5.275,-3.133,11.423],
      [-4.546,-3.553,11.42],
      [3.01,-0.798,10.806],
      [3.01,-0.798,11.574],
      [2.54,-0.61,11.574],
      [0.071,6.13,11.723],
      [5.277,3.13,11.702],
      [-2.369,-4.81,15.212],
      [-0.071,-6.137,11.168],
    ],
    faces: [
      [4,2,5],
      [6,3,0],
      [0,1,4],
      [4,5,6],
      [6,0,4],
      [8,9,7],
      [11,3,6],
      [3,11,10],
      [12,13,14],
      [7,14,8],
      [10,0,3],
      [0,10,15],
      [0,15,16],
      [16,1,0],
      [18,5,2],
      [5,18,17],
      [11,6,5],
      [5,17,11],
      [4,12,2],
      [18,2,12],
      [1,16,12],
      [12,4,1],
      [13,12,16],
      [11,7,9],
      [7,11,17],
      [7,17,14],
      [18,12,14],
      [18,14,17],
      [8,14,16],
      [10,11,9],
      [13,16,14],
      [9,8,15],
      [15,10,9],
      [16,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.272,-3.131],[-0.068,-6.136]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.01,0.72],[5.2,7.83,0.65],[8.84,11.46,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.82,
    sill: false,
    ledge: 4.25,
    top: {"center":3.0,"width":4.93,"peak":16.29,"eave":11.67,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "entrepotdok-46-amsterdam",
  name: "Entrepotdok 46",
  description: "De gevel aan de waterzijde is circa 6,01 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01791/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
