// Nassaukade 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152892",
  origin: [120492.08,488500.95],
  groundHeight: 43.402,
  groundSamplePoints: [[7.355,-2.913],[7.918,-1.522],[6.792,-4.304],[8.328,-3.307]],
  groundNapM: 0.412,
  parts: [
  {
    vertices: [
      [-5.011,5.2,-0.55],
      [7.228,0.375,-0.55],
      [4.978,-5.189,-0.55],
      [-7.217,-0.378,-0.55],
      [-2.912,4.373,-0.55],
      [3.799,1.727,-0.55],
      [1.354,-3.76,-0.55],
      [-5.189,-1.179,-0.55],
      [1.354,-3.76,17.415],
      [1.354,-3.76,17.086],
      [3.799,1.727,17.058],
      [3.799,1.727,17.465],
      [-2.912,4.373,16.953],
      [-5.011,5.2,14.568],
      [-7.217,-0.378,14.61],
      [-5.189,-1.179,16.916],
      [4.978,-5.189,16.544],
      [7.228,0.375,16.545],
    ],
    faces: [
      [7,0,4],
      [2,5,1],
      [5,2,6],
      [0,7,3],
      [6,4,5],
      [4,6,7],
      [10,11,8],
      [8,9,10],
      [4,12,5],
      [10,5,12],
      [11,10,12],
      [13,0,3],
      [3,14,13],
      [14,3,7],
      [7,15,14],
      [1,17,16],
      [16,2,1],
      [5,10,17],
      [17,1,5],
      [16,6,2],
      [6,16,9],
      [0,13,4],
      [12,4,13],
      [15,7,6],
      [9,8,15],
      [15,6,9],
      [17,10,16],
      [9,16,10],
      [13,14,15],
      [15,12,13],
      [11,12,8],
      [15,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.978,-5.189],[7.229,0.375]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.63,0.72],[4.71,6.85,0.58],[7.75,9.88,0.58],[10.78,12.91,0.58],[13.81,15.94,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.58,
    sill: true,
    ledge: 4.15,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-22-amsterdam",
  name: "Nassaukade 22",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01266/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
