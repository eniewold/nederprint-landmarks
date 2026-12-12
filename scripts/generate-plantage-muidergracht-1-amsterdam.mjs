// Plantage Muidergracht 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181036",
  origin: [122418.06,486604.43],
  groundHeight: 43.467,
  groundSamplePoints: [[-2.63,-4.617],[-3.86,-3.913],[-1.399,-5.32],[-3.151,-5.529]],
  groundNapM: 0.477,
  parts: [
  {
    vertices: [
      [0.502,-4.837,-0.55],
      [-4.42,-2.024,-0.55],
      [-0.509,4.862,-0.55],
      [4.421,2.06,-0.55],
      [3.567,0.557,-0.55],
      [2.612,-1.123,-0.55],
      [-2.305,1.7,-0.55],
      [-1.358,3.368,-0.55],
      [-1.358,3.368,12.721],
      [-2.305,1.7,14.57],
      [-0.509,4.862,12.605],
      [3.567,0.557,12.682],
      [4.421,2.06,12.565],
      [-4.42,-2.024,10.514],
      [0.502,-4.837,10.498],
      [2.612,-1.123,14.544],
    ],
    faces: [
      [7,3,4],
      [5,0,1],
      [3,7,2],
      [6,4,5],
      [5,1,6],
      [4,6,7],
      [8,7,6],
      [6,9,8],
      [10,2,7],
      [7,8,10],
      [3,12,4],
      [11,4,12],
      [13,6,1],
      [6,13,9],
      [2,10,12],
      [12,3,2],
      [14,1,0],
      [1,14,13],
      [4,11,5],
      [15,5,11],
      [5,15,14],
      [14,0,5],
      [8,11,12],
      [12,10,8],
      [8,9,11],
      [15,11,9],
      [9,13,15],
      [14,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.421,-2.038],[0.501,-4.852]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.99,0.72],[5.07,7.24,0.58],[8.14,10.31,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 10.95,
    sill: true,
    ledge: 4.51,
    top: {"center":2.83,"width":4.59,"peak":13.78,"eave":10.8,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-muidergracht-1-amsterdam",
  name: "Plantage Muidergracht 1",
  description: "De gevel aan de waterzijde is circa 5,67 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track24_Sphere_00143/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
