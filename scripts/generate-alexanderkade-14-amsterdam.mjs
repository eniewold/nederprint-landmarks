// Alexanderkade 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181681",
  origin: [123269.26,486313.0],
  groundHeight: 43.984,
  groundSamplePoints: [[1.457,-6.778],[2.924,-6.463],[-0.01,-7.093],[1.677,-7.805]],
  groundNapM: 0.994,
  parts: [
  {
    vertices: [
      [-4.099,4.853,-0.55],
      [1.816,5.898,-0.55],
      [4.105,-4.829,-0.55],
      [3.806,-4.891,-0.55],
      [3.788,-4.798,-0.55],
      [-1.477,-5.913,-0.55],
      [-1.455,-6.012,-0.55],
      [-1.765,-6.089,-0.55],
      [1.816,5.898,17.883],
      [-4.099,4.853,17.893],
      [-1.765,-6.089,18.338],
      [-1.455,-6.012,18.336],
      [-1.477,-5.913,18.332],
      [3.788,-4.798,18.316],
      [3.806,-4.891,18.319],
      [4.105,-4.829,18.319],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [5,1,4],
      [5,7,0],
      [1,5,0],
      [0,9,8],
      [8,1,0],
      [11,7,6],
      [7,11,10],
      [5,12,6],
      [11,6,12],
      [13,5,4],
      [5,13,12],
      [9,0,7],
      [7,10,9],
      [13,4,3],
      [3,14,13],
      [14,3,2],
      [2,15,14],
      [1,8,2],
      [15,2,8],
      [13,14,15],
      [10,11,12],
      [8,9,12],
      [13,15,8],
      [10,12,9],
      [12,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.761,-6.088],[4.108,-4.828]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.06,0.72],[5.14,7.59,0.58],[8.49,10.94,0.58],[11.84,14.28,0.58],[15.18,17.63,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 18.27,
    sill: true,
    ledge: 4.58,
    top: {"center":3.0,"width":4.92,"peak":20.92,"eave":18.12,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-14-amsterdam",
  name: "Alexanderkade 14",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00573/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
