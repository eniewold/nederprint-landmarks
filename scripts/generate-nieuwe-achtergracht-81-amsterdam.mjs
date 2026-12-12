// Nieuwe Achtergracht 81 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180455",
  origin: [122422.58,486229.43],
  groundHeight: 43.789,
  groundSamplePoints: [[2.06,-6.831],[3.402,-6.431],[0.719,-7.232],[2.361,-7.837]],
  groundNapM: 0.799,
  parts: [
  {
    vertices: [
      [4.355,-4.734,-0.55],
      [-1.013,-6.337,-0.55],
      [-4.356,4.732,-0.55],
      [1.006,6.352,-0.55],
      [1.65,4.222,-0.55],
      [-3.723,2.637,-0.55],
      [1.006,6.352,15.438],
      [-4.356,4.732,15.487],
      [-3.723,2.637,15.926],
      [-3.723,2.637,15.654],
      [-1.013,-6.337,16.121],
      [4.355,-4.734,16.102],
      [-0.06,4.21,15.903],
      [-0.06,4.21,15.585],
      [1.65,4.222,15.907],
      [1.65,4.222,15.608],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [2,7,6],
      [6,3,2],
      [9,5,1],
      [9,10,8],
      [10,9,1],
      [7,2,5],
      [5,9,7],
      [11,1,0],
      [1,11,10],
      [9,8,12],
      [12,13,9],
      [13,12,15],
      [14,15,12],
      [3,6,4],
      [15,4,6],
      [15,14,11],
      [0,4,15],
      [15,11,0],
      [7,9,13],
      [15,6,13],
      [7,13,6],
      [8,10,12],
      [14,12,11],
      [10,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.01,-6.34],[4.358,-4.736]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.5,0.72],[4.58,6.62,0.58],[7.52,9.55,0.58],[10.45,12.49,0.58],[13.39,15.42,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.06,
    sill: true,
    ledge: 4.02,
    top: {"center":2.8,"width":4.52,"peak":18.98,"eave":15.91,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-81-amsterdam",
  name: "Nieuwe Achtergracht 81",
  description: "De gevel aan de waterzijde is circa 5,6 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02339/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
